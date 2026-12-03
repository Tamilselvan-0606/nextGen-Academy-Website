import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import path from 'path';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      formType = 'contact',
      name = '',
      email = '',
      phone = '',
      program = '',
      batchTime = '',
      mode = '',
      background = '',
      comments = '',
    } = body;

    if (!name || !email || !phone) {
      return NextResponse.json(
        { error: 'Name, email, and phone number are required.' },
        { status: 400 }
      );
    }

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email address.' },
        { status: 400 }
      );
    }

    const smtpHost = process.env.SMTP_HOST || 'mail.thenxtgenacademy.in';
    const smtpPort = Number(process.env.SMTP_PORT || 465);
    const smtpUser = process.env.SMTP_USER || 'reachus@thenxtgenacademy.in';
    const smtpPass = process.env.SMTP_PASS;
    const toAddress = process.env.MAIL_TO || 'reachus@thenxtgenacademy.in';

    if (!smtpPass) {
      return NextResponse.json(
        { error: 'SMTP_PASS is not configured on the server.' },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const isEnrollment = formType === 'enrollment';
    const subject = isEnrollment
      ? `New Course Enrollment: ${program || 'Program'} — NextGen Academy`
      : `New Course Enquiry: ${program || 'General'} — NextGen Academy`;

    const rows: Array<[string, string]> = [
      ['Full Name', name],
      ['Email Address', email],
      ['Mobile / WhatsApp', phone],
      ['Program / Service', program || 'Not specified'],
    ];

    if (isEnrollment) {
      rows.push(['Preferred Batch', batchTime || 'Not specified']);
      if (mode) rows.push(['Mode', mode]);
      if (background) rows.push(['Current Background', background]);
    } else if (comments) {
      rows.push(['Comments / Query', comments]);
    }

    const rowsHtml = rows
      .map(
        ([label, value]) => `
          <tr>
            <td style="padding: 10px 14px; border-bottom: 1px solid #E2E8F0; font-weight: 700; color: #0B2471; width: 38%; background-color: #F8FAFC;">${label}</td>
            <td style="padding: 10px 14px; border-bottom: 1px solid #E2E8F0; color: #0A0A0A;">${String(value).replace(/</g, '&lt;').replace(/>/g, '&gt;')}</td>
          </tr>
        `
      )
      .join('');

    const html = `
      <div style="font-family: 'Inter', Arial, sans-serif; max-width: 620px; margin: 0 auto; border: 1px solid #E2E8F0; border-radius: 12px; overflow: hidden; background-color: #FFFFFF;">
        <div style="background-color: #1a1a1a; padding: 20px 24px; text-align: center;">
          <img src="cid:nextgen-logo" alt="NextGen Academy" style="max-height: 54px; width: auto;" />
        </div>
        <div style="background-color: #0B2471; color: #FFFFFF; padding: 16px 24px;">
          <h2 style="margin: 0; font-size: 18px; font-weight: 700;">
            ${isEnrollment ? 'New Course Enrollment Submission' : 'New Course Enquiry & Consultation Request'}
          </h2>
        </div>
        <div style="padding: 24px;">
          <table style="width: 100%; border-collapse: collapse; border: 1px solid #E2E8F0; border-radius: 8px; overflow: hidden;">
            ${rowsHtml}
          </table>
          <p style="margin-top: 20px; font-size: 12px; color: #64748B;">
            Submitted from NextGen Academy website. Reply directly to <a href="mailto:${email}" style="color: #0B2471;">${email}</a>.
          </p>
        </div>
      </div>
    `;

    const logoPath = path.join(process.cwd(), 'public', 'Images', 'image copy 2.png');

    await transporter.sendMail({
      from: `"NextGen Academy" <${smtpUser}>`,
      to: toAddress,
      cc: email,
      replyTo: email,
      subject,
      html,
      attachments: [
        {
          filename: 'nextgen-logo.png',
          path: logoPath,
          cid: 'nextgen-logo',
        },
      ],
    });

    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    console.error('Failed to send email:', error);
    const message = error instanceof Error ? error.message : 'Failed to send email. Please try again later.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}