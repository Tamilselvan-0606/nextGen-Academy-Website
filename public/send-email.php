<?php
header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed.']);
    exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);

if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid JSON payload.']);
    exit;
}

$formType   = trim($data['formType'] ?? 'contact');
$name       = trim($data['name'] ?? '');
$email      = trim($data['email'] ?? '');
$phone      = trim($data['phone'] ?? '');
$program    = trim($data['program'] ?? '');
$batchTime  = trim($data['batchTime'] ?? '');
$mode       = trim($data['mode'] ?? '');
$background = trim($data['background'] ?? '');
$comments   = trim($data['comments'] ?? '');

if ($name === '' || $email === '' || $phone === '') {
    http_response_code(400);
    echo json_encode(['error' => 'Name, email, and phone number are required.']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid email address.']);
    exit;
}

$smtpHost = 'mail.thenxtgenacademy.in';
$smtpPort = 465;
$smtpUser = 'reachus@thenxtgenacademy.in';
$smtpPass = 'Welcome@2026#';
$toEmail  = 'reachus@thenxtgenacademy.in';

$isEnrollment = ($formType === 'enrollment');
$subject = $isEnrollment
    ? 'New Course Enrollment: ' . ($program ?: 'Program') . ' - ' . $name
    : 'New Course Enquiry: ' . ($program ?: 'General') . ' - ' . $name;

$rows = [
    ['Full Name', $name],
    ['Email Address', $email],
    ['Mobile / WhatsApp', $phone],
    ['Program / Service', $program ?: 'Not specified'],
];

if ($isEnrollment) {
    $rows[] = ['Preferred Batch', $batchTime ?: 'Not specified'];
    if ($mode !== '') $rows[] = ['Mode', $mode];
    if ($background !== '') $rows[] = ['Current Background', $background];
} elseif ($comments !== '') {
    $rows[] = ['Comments / Query', $comments];
}

$rowsHtml = '';
foreach ($rows as $row) {
    $label = htmlspecialchars($row[0], ENT_QUOTES, 'UTF-8');
    $value = htmlspecialchars($row[1], ENT_QUOTES, 'UTF-8');
    $rowsHtml .= "
      <tr>
        <td style=\"padding: 10px 14px; border-bottom: 1px solid #E2E8F0; font-weight: 700; color: #0B2471; width: 38%; background-color: #F8FAFC;\">{$label}</td>
        <td style=\"padding: 10px 14px; border-bottom: 1px solid #E2E8F0; color: #0A0A0A;\">{$value}</td>
      </tr>";
}

$heading = $isEnrollment ? 'New Course Enrollment Submission' : 'New Course Enquiry & Consultation Request';
$safeEmail = htmlspecialchars($email, ENT_QUOTES, 'UTF-8');

$htmlBody = "
<div style=\"font-family: 'Inter', Arial, sans-serif; max-width: 620px; margin: 0 auto; border: 1px solid #E2E8F0; border-radius: 12px; overflow: hidden; background-color: #FFFFFF;\">
  <div style=\"background-color: #1a1a1a; padding: 20px 24px; text-align: center;\">
    <img src=\"https://thenxtgenacademy.in/Images/image%20copy%202.png\" alt=\"NextGen Academy\" style=\"max-height: 54px; width: auto;\" />
  </div>
  <div style=\"background-color: #0B2471; color: #FFFFFF; padding: 16px 24px;\">
    <h2 style=\"margin: 0; font-size: 18px; font-weight: 700;\">{$heading}</h2>
  </div>
  <div style=\"padding: 24px;\">
    <table style=\"width: 100%; border-collapse: collapse; border: 1px solid #E2E8F0; border-radius: 8px; overflow: hidden;\">
      {$rowsHtml}
    </table>
    <p style=\"margin-top: 20px; font-size: 12px; color: #64748B;\">
      Submitted from NextGen Academy website. Reply directly to <a href=\"mailto:{$safeEmail}\" style=\"color: #0B2471;\">{$safeEmail}</a>.
    </p>
  </div>
</div>";

function smtpRead($socket) {
    $data = '';
    while ($str = fgets($socket, 515)) {
        $data .= $str;
        if (substr($str, 3, 1) === ' ') break;
    }
    return $data;
}

function smtpCmd($socket, $cmd, $expectedCode) {
    fwrite($socket, $cmd . "\r\n");
    $res = smtpRead($socket);
    if (substr($res, 0, 3) !== (string)$expectedCode) {
        throw new Exception("SMTP error after '{$cmd}': {$res}");
    }
    return $res;
}

try {
    $socket = @stream_socket_client("ssl://{$smtpHost}:{$smtpPort}", $errno, $errstr, 15);
    if (!$socket) {
        throw new Exception("Could not connect to SMTP server: {$errstr} ({$errno})");
    }

    smtpRead($socket);
    smtpCmd($socket, 'EHLO thenxtgenacademy.in', 250);
    smtpCmd($socket, 'AUTH LOGIN', 334);
    smtpCmd($socket, base64_encode($smtpUser), 334);
    smtpCmd($socket, base64_encode($smtpPass), 235);
    smtpCmd($socket, "MAIL FROM:<{$smtpUser}>", 250);
    smtpCmd($socket, "RCPT TO:<{$toEmail}>", 250);
    smtpCmd($socket, 'DATA', 354);

    $headers  = "From: NextGen Academy <{$smtpUser}>\r\n";
    $headers .= "To: <{$toEmail}>\r\n";
    $headers .= "Reply-To: {$email}\r\n";
    $headers .= "Subject: =?UTF-8?B?" . base64_encode($subject) . "?=\r\n";
    $headers .= "MIME-Version: 1.0\r\n";
    $headers .= "Content-Type: text/html; charset=UTF-8\r\n";

    $message = $headers . "\r\n" . $htmlBody . "\r\n.";
    smtpCmd($socket, $message, 250);
    smtpCmd($socket, 'QUIT', 221);
    fclose($socket);

    echo json_encode(['success' => true]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => $e->getMessage()]);
}
