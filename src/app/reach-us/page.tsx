'use client';

import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  TextField,
  Button,
  FormControl,
  Select,
  MenuItem,
  Divider,
  IconButton,
  Alert,
} from '@mui/material';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  MessageCircle,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import EnrollmentModal from '@/components/EnrollmentModal';

const FONT_FAMILY = "'Inter', 'Inter Fallback', sans-serif";

const fieldLabelSx = {
  fontFamily: FONT_FAMILY,
  fontWeight: 700,
  mb: 0.75,
  color: '#0A0A0A',
  fontSize: '0.88rem',
};

const inputSx = {
  '& .MuiOutlinedInput-root': {
    fontFamily: FONT_FAMILY,
    borderRadius: '8px',
    backgroundColor: '#F2E4D3',
    color: '#0B2471',
    fontSize: '0.9rem',
    fontWeight: 600,
    '& fieldset': {
      borderColor: '#CBD5E1',
    },
    '&:hover fieldset': {
      borderColor: '#0B2471',
    },
    '&.Mui-focused fieldset': {
      borderColor: '#0B2471',
      borderWidth: '1.5px',
    },
  },
  '& .MuiInputBase-input::placeholder': {
    color: '#0B2471',
    opacity: 0.75,
  },
};

export default function ReachUsPage() {
  const [enrollModalOpen, setEnrollModalOpen] = useState(false);

  // Form State
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email.trim())) {
      setSubmitError('Please enter a valid email address (e.g., name@example.com).');
      return;
    }

    if (!/^\d{10}$/.test(phone)) {
      setSubmitError('Please enter a valid 10-digit mobile number.');
      return;
    }

    try {
      const res = await fetch(process.env.NODE_ENV === 'production' ? '/send-email.php' : '/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formType: 'contact',
          name: fullName,
          email,
          phone,
          program: interest,
          comments: message,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setSubmitError(data.error || 'Failed to send email. Please try again.');
        return;
      }
      setIsSubmitted(true);
    } catch (err) {
      console.error('Contact email request failed:', err);
      setSubmitError('Network error while sending email. Please try again.');
    }
  };

  const handleOpenEnroll = () => {
    setEnrollModalOpen(true);
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#FFFFFF',
        fontFamily: FONT_FAMILY,
      }}
    >
      {/* Sticky Header */}
      <Navbar onOpenEnrollModal={handleOpenEnroll} />

      {/* Main Content Area */}
      <Box
        sx={{
          py: { xs: 6, md: 9 },
          backgroundColor: '#FFFFFF',
          color: '#0A0A0A',
          flexGrow: 1,
        }}
      >
        <Container maxWidth="xl" sx={{ px: { xs: 3, sm: 6, md: 10, lg: 14 } }}>
          {/* Page Header */}
          <Box sx={{ textAlign: 'center', maxWidth: 820, mx: 'auto', mb: 6 }}>
            <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
              <Box sx={{ width: 24, height: 3, borderRadius: 2, backgroundColor: '#F59E0B' }} />
              <Typography
                variant="caption"
                sx={{
                  fontFamily: FONT_FAMILY,
                  fontWeight: 700,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: '#475569',
                  fontSize: '0.8rem',
                }}
              >
                REACH US
              </Typography>
            </Box>

            <Typography
              variant="h2"
              sx={{
                fontWeight: 800,
                fontSize: { xs: '2.1rem', sm: '2.7rem', md: '3.1rem' },
                lineHeight: 1.15,
                letterSpacing: '-0.02em',
                mb: 1.5,
                color: '#0A0A0A',
                fontFamily: FONT_FAMILY,
              }}
            >
              Get in Touch with{' '}
              <Box component="span" sx={{ color: '#bd9c18' }}>
                NextGen Academy.
              </Box>
            </Typography>

            <Typography
              variant="body1"
              sx={{
                color: '#475569',
                fontSize: '1.02rem',
                fontWeight: 500,
                maxWidth: 680,
                mx: 'auto',
                lineHeight: 1.65,
                fontFamily: FONT_FAMILY,
              }}
            >
              Have questions about curriculums, batch timings, scholarships, or career placement support? Speak directly with our senior academic counselors.
            </Typography>
          </Box>

          {/* Top Row: Image Card + Info Card */}
          <Grid container spacing={4} sx={{ alignItems: 'stretch', mb: 5 }}>
            {/* Left Column: Contact Desk Image */}
            <Grid size={{ xs: 12, lg: 7 }}>
              <Box
                sx={{
                  position: 'relative',
                  borderRadius: '14px',
                  overflow: 'hidden',
                  height: { xs: 340, sm: 420, lg: '100%' },
                  minHeight: { lg: 440 },
                  boxShadow: '0 14px 36px rgba(15, 23, 42, 0.1)',
                }}
              >
                <Box
                  component="img"
                  src="/Images/contact-desk.jpg"
                  alt="NextGen Academy Admissions & Advisory Desk"
                  sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
                <Box
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    background:
                      'linear-gradient(180deg, rgba(11, 36, 113, 0) 45%, rgba(10, 15, 35, 0.82) 100%)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    p: { xs: 3, sm: 4 },
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{
                      fontFamily: FONT_FAMILY,
                      fontWeight: 700,
                      color: '#FFFFFF',
                      mb: 0.5,
                    }}
                  >
                    Admissions &amp; Career Advisory Desk
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      fontFamily: FONT_FAMILY,
                      color: 'rgba(255, 255, 255, 0.88)',
                      maxWidth: 520,
                    }}
                  >
                    Visit our Rasipuram campus for curriculum guidance, batch schedules, and career placement support.
                  </Typography>
                </Box>
              </Box>
            </Grid>

            {/* Right Column: Contact Details Card */}
            <Grid size={{ xs: 12, lg: 5 }}>
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 3.5, sm: 4.5 },
                  borderRadius: '14px',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E2E8F0',
                  boxShadow: '0 14px 36px rgba(15, 23, 42, 0.06)',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <Box>
                  <Typography
                    variant="caption"
                    sx={{
                      fontFamily: FONT_FAMILY,
                      fontWeight: 700,
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      color: '#64748B',
                      display: 'block',
                      mb: 2.5,
                    }}
                  >
                    NEXTGEN ACADEMY
                  </Typography>

                  {/* Campus Address */}
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, mb: 2.5 }}>
                    <Box
                      sx={{
                        width: 38,
                        height: 38,
                        borderRadius: '50%',
                        backgroundColor: '#bd9c18',
                        color: '#FFFFFF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        mt: 0.3,
                      }}
                    >
                      <MapPin size={18} />
                    </Box>
                    <Box>
                      <Typography
                        variant="subtitle1"
                        sx={{ fontFamily: FONT_FAMILY, fontWeight: 700, color: '#0A0A0A', lineHeight: 1.3 }}
                      >
                        Academy Headquarters
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ fontFamily: FONT_FAMILY, color: '#475569', mt: 0.4, lineHeight: 1.55 }}
                      >
                        3rd Floor, Kendy Plaza, TVS Street, V.Nagar,
                        <br />
                        Rasipuram, Namakkal – 637 408
                      </Typography>
                    </Box>
                  </Box>

                  <Divider sx={{ borderColor: '#E2E8F0', my: 2.5 }} />

                  {/* Phone Number */}
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2.2 }}>
                    <Box
                      sx={{
                        width: 38,
                        height: 38,
                        borderRadius: '50%',
                        backgroundColor: '#bd9c18',
                        color: '#FFFFFF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Phone size={18} />
                    </Box>
                    <Box>
                      <Typography
                        variant="caption"
                        sx={{
                          fontFamily: FONT_FAMILY,
                          fontWeight: 700,
                          color: '#64748B',
                          textTransform: 'uppercase',
                          letterSpacing: '0.06em',
                          display: 'block',
                        }}
                      >
                        PHONE NUMBER
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ fontFamily: FONT_FAMILY, fontWeight: 700, color: '#0A0A0A' }}
                      >
                        +91 8925495828
                      </Typography>
                    </Box>
                  </Box>

                  {/* Email */}
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2.2 }}>
                    <Box
                      sx={{
                        width: 38,
                        height: 38,
                        borderRadius: '50%',
                        backgroundColor: '#bd9c18',
                        color: '#FFFFFF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Mail size={18} />
                    </Box>
                    <Box sx={{ minWidth: 0 }}>
                      <Typography
                        variant="caption"
                        sx={{
                          fontFamily: FONT_FAMILY,
                          fontWeight: 700,
                          color: '#64748B',
                          textTransform: 'uppercase',
                          letterSpacing: '0.06em',
                          display: 'block',
                        }}
                      >
                        E-MAIL
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          fontFamily: FONT_FAMILY,
                          fontWeight: 600,
                          color: '#0B2471',
                          overflowWrap: 'anywhere',
                          wordBreak: 'break-word',
                        }}
                      >
                        reachus@thenxtgenacademy.in
                      </Typography>
                    </Box>
                  </Box>

                  {/* Counseling Hours */}
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box
                      sx={{
                        width: 38,
                        height: 38,
                        borderRadius: '50%',
                        backgroundColor: '#bd9c18',
                        color: '#FFFFFF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Clock size={18} />
                    </Box>
                    <Box>
                      <Typography
                        variant="caption"
                        sx={{
                          fontFamily: FONT_FAMILY,
                          fontWeight: 700,
                          color: '#64748B',
                          textTransform: 'uppercase',
                          letterSpacing: '0.06em',
                          display: 'block',
                        }}
                      >
                        COUNSELING HOURS
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ fontFamily: FONT_FAMILY, fontWeight: 600, color: '#0A0A0A' }}
                      >
                        Mon-Fri: 10:00 AM – 7:00 PM IST
                      </Typography>
                    </Box>
                  </Box>
                </Box>

                <Box>
                  <Divider sx={{ borderColor: '#E2E8F0', my: 2.5 }} />
                  <Typography
                    variant="caption"
                    sx={{
                      fontFamily: FONT_FAMILY,
                      fontWeight: 700,
                      color: '#64748B',
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      display: 'block',
                      mb: 1.5,
                    }}
                  >
                    CONNECT WITH US
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1.5 }}>
                    <IconButton
                      component="a"
                      href="https://www.facebook.com/share/17b4Y4m43Z/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Facebook"
                      sx={{
                        width: 38,
                        height: 38,
                        backgroundColor: '#bd9c18',
                        color: '#FFFFFF',
                        '&:hover': { backgroundColor: '#081B58' },
                      }}
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                      </svg>
                    </IconButton>
                    <IconButton
                      component="a"
                      href="https://www.instagram.com/the_nextgen_academy_?igsh=bmU3MW40ZHRsZm9y"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                      sx={{
                        width: 38,
                        height: 38,
                        backgroundColor: '#bd9c18',
                        color: '#FFFFFF',
                        '&:hover': { backgroundColor: '#081B58' },
                      }}
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                      </svg>
                    </IconButton>
                    <IconButton
                      component="a"
                      href="https://wa.me/918925495828"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="WhatsApp"
                      sx={{
                        width: 38,
                        height: 38,
                        backgroundColor: '#bd9c18',
                        color: '#FFFFFF',
                        '&:hover': { backgroundColor: '#081B58' },
                      }}
                    >
                      <MessageCircle size={18} />
                    </IconButton>
                  </Box>
                </Box>
              </Paper>
            </Grid>
          </Grid>

          {/* Bottom Row: Full-Width Message Card */}
          <Paper
            elevation={0}
            sx={{
              borderRadius: '14px',
              overflow: 'hidden',
              backgroundColor: '#FFFFFF',
              border: '1px solid #E2E8F0',
              boxShadow: '0 14px 36px rgba(15, 23, 42, 0.08)',
            }}
          >
            {/* Header Bar */}
            <Box
              sx={{
                backgroundColor: '#1a1a1a',
                color: '#FFFFFF',
                px: { xs: 3, sm: 5 },
                py: 3,
                textAlign: 'center',
              }}
            >
              <Typography
                variant="h4"
                sx={{
                  fontFamily: FONT_FAMILY,
                  fontWeight: 800,
                  color: '#FFFFFF',
                  mb: 0.75,
                }}
              >
                Send Us a Message
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  fontFamily: FONT_FAMILY,
                  color: 'rgba(255, 255, 255, 0.85)',
                  fontSize: '0.95rem',
                }}
              >
                Fill in the details below and our academic counselors will get back to you promptly.
              </Typography>
            </Box>

            <Box sx={{ p: { xs: 3.5, sm: 5 } }}>

              {isSubmitted ? (
                <Box sx={{ textAlign: 'center', py: 3 }}>
                  <Box
                    sx={{
                      width: 60,
                      height: 60,
                      borderRadius: '50%',
                      backgroundColor: 'rgba(11, 36, 113, 0.08)',
                      color: '#0B2471',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mx: 'auto',
                      mb: 2,
                    }}
                  >
                    <CheckCircle2 size={34} />
                  </Box>
                  <Typography
                    variant="h5"
                    sx={{ fontFamily: FONT_FAMILY, fontWeight: 700, mb: 1, color: '#0A0A0A' }}
                  >
                    Enquiry Submitted Successfully!
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      fontFamily: FONT_FAMILY,
                      color: '#475569',
                      mb: 3,
                      maxWidth: 480,
                      mx: 'auto',
                    }}
                  >
                    Thank you, <strong style={{ color: '#0B2471' }}>{fullName}</strong>. An academic counselor will contact you via WhatsApp &amp; Call at <strong style={{ color: '#0B2471' }}>{phone}</strong> within 2 hours.
                  </Typography>
                  <Button
                    variant="contained"
                    onClick={() => setIsSubmitted(false)}
                    sx={{
                      borderRadius: '8px',
                      fontWeight: 700,
                      fontFamily: FONT_FAMILY,
                      background: '#1a1a1a',
                      backgroundColor: '#1a1a1a',
                      color: '#FFFFFF',
                      px: 4,
                      py: 1.1,
                      '&:hover': {
                        background: '#081B58',
                        backgroundColor: '#081B58',
                      },
                    }}
                  >
                    Submit Another Enquiry
                  </Button>
                </Box>
              ) : (
                <Box component="form" onSubmit={handleSubmit}>
                  {submitError && (
                    <Alert severity="error" sx={{ mb: 3, borderRadius: '8px', fontFamily: FONT_FAMILY }}>
                      {submitError}
                    </Alert>
                  )}
                  <Grid container rowSpacing={3} columnSpacing={2.5} sx={{ alignItems: 'flex-start' }}>
                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
                      <Typography variant="subtitle2" sx={fieldLabelSx}>
                        Name *
                      </Typography>
                      <TextField
                        fullWidth
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value.replace(/[0-9]/g, ''))}
                        required
                        sx={inputSx}
                      />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
                      <Typography variant="subtitle2" sx={fieldLabelSx}>
                        Email *
                      </Typography>
                      <TextField
                        fullWidth
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        error={Boolean(email) && !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email.trim())}
                        helperText={
                          email && !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email.trim())
                            ? 'Enter a valid email (e.g., name@example.com)'
                            : ''
                        }
                        required
                        sx={inputSx}
                      />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
                      <Typography variant="subtitle2" sx={fieldLabelSx}>
                        Mobile Number *
                      </Typography>
                      <TextField
                        fullWidth
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                        slotProps={{
                          htmlInput: {
                            maxLength: 10,
                            inputMode: 'numeric',
                            pattern: '[0-9]{10}',
                          },
                        }}
                        error={Boolean(phone) && !/^\d{10}$/.test(phone)}
                        helperText={
                          phone && !/^\d{10}$/.test(phone) ? 'Enter a valid 10-digit mobile number' : ''
                        }
                        required
                        sx={inputSx}
                      />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
                      <Typography variant="subtitle2" sx={fieldLabelSx}>
                        Program *
                      </Typography>
                      <FormControl fullWidth>
                        <Select
                          displayEmpty
                          value={interest}
                          onChange={(e) => setInterest(e.target.value)}
                          MenuProps={{
                            slotProps: {
                              paper: {
                                sx: {
                                  backgroundColor: '#FFFFFF',
                                  borderRadius: '10px',
                                  border: '1px solid #E2E8F0',
                                  boxShadow: '0 12px 32px rgba(15, 23, 42, 0.14)',
                                  '& .MuiMenuItem-root': {
                                    fontFamily: FONT_FAMILY,
                                    color: '#0A0A0A',
                                    fontWeight: 500,
                                    fontSize: '0.85rem',
                                    py: 1,
                                    '&:hover': {
                                      backgroundColor: '#F1F5F9',
                                      color: '#0B2471',
                                    },
                                    '&.Mui-selected': {
                                      backgroundColor: 'rgba(11, 36, 113, 0.08)',
                                      color: '#0B2471',
                                      fontWeight: 700,
                                      '&:hover': {
                                        backgroundColor: 'rgba(11, 36, 113, 0.14)',
                                      },
                                    },
                                  },
                                },
                              },
                            },
                          }}
                          renderValue={(selected) =>
                            selected ? (
                              selected
                            ) : (
                              <span style={{ color: 'rgba(11, 36, 113, 0.7)' }}>Select Program</span>
                            )
                          }
                          sx={{
                            fontFamily: FONT_FAMILY,
                            borderRadius: '8px',
                            backgroundColor: '#F2E4D3',
                            color: '#0B2471',
                            fontSize: '0.9rem',
                            fontWeight: 600,
                            '& fieldset': { borderColor: 'rgba(11, 36, 113, 0.2)' },
                            '&:hover fieldset': { borderColor: '#FFFFFF' },
                            '&.Mui-focused fieldset': {
                              borderColor: '#F59E0B !important',
                              borderWidth: '1.5px',
                            },
                            '& .MuiSelect-icon': { color: '#bd9c18' },
                          }}
                        >
                          <MenuItem value="Tally Prime">Tally Prime</MenuItem>
                          <MenuItem value="Front End Development">Front End Development</MenuItem>
                          <MenuItem value="Back End Development">Back End Development</MenuItem>
                          <MenuItem value="Full Stack Development">Full Stack Development</MenuItem>
                          <MenuItem value="AI Courses & LLM Engineering">AI Courses &amp; LLM Engineering</MenuItem>
                          <MenuItem value="Final Yr Projects">Final Yr Projects</MenuItem>
                          <MenuItem value="Industry Internship Program">Industry Internship Program</MenuItem>
                          <MenuItem value="Soft Skills Training">Soft Skills Training</MenuItem>
                          <MenuItem value="Career Guidance & Mentorship">Career Guidance &amp; Mentorship</MenuItem>
                          <MenuItem value="Placement Assistance & Interview Prep">Placement Assistance &amp; Interview Prep</MenuItem>
                        </Select>
                      </FormControl>
                    </Grid>

                    <Grid size={{ xs: 12 }}>
                      <Typography variant="subtitle2" sx={fieldLabelSx}>
                        Comments
                      </Typography>
                      <TextField
                        fullWidth
                        multiline
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        sx={inputSx}
                      />
                    </Grid>
                  </Grid>

                  <Box sx={{ mt: 3, display: 'flex', justifyContent: 'center' }}>
                    <Button
                      type="submit"
                      variant="contained"
                      endIcon={<Send size={16} />}
                      sx={{
                        borderRadius: '8px',
                        fontWeight: 700,
                        fontSize: '0.92rem',
                        fontFamily: FONT_FAMILY,
                        px: 4.5,
                        py: 1.2,
                        background: '#1a1a1a',
                        backgroundColor: '#1a1a1a',
                        color: '#FFFFFF',
                        boxShadow: '0 4px 12px rgba(11, 36, 113, 0.25)',
                        textTransform: 'none',
                        '&:hover': {
                          background: '#081B58',
                          backgroundColor: '#081B58',
                        },
                      }}
                    >
                      Submit Message
                    </Button>
                  </Box>
                </Box>
              )}
            </Box>
          </Paper>
        </Container>
      </Box>

      {/* Footer */}
      <Footer />

      {/* Course Enrollment Modal */}
      <EnrollmentModal open={enrollModalOpen} onClose={() => setEnrollModalOpen(false)} />
    </Box>
  );
}
