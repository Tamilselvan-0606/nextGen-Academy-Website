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
  Alert,
} from '@mui/material';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  MessageSquare,
  Building2,
  Headphones,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import EnrollmentModal from '@/components/EnrollmentModal';

export default function ReachUsPage() {
  const [enrollModalOpen, setEnrollModalOpen] = useState(false);
  const [selectedCourseForEnroll, setSelectedCourseForEnroll] = useState<string | undefined>(undefined);

  // Form State
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState('Full Stack Web Development');
  const [preferredMode, setPreferredMode] = useState('Online Live Interactive');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !phone) return;
    setIsSubmitted(true);
  };

  const handleOpenEnroll = (courseId?: string) => {
    setSelectedCourseForEnroll(courseId);
    setEnrollModalOpen(true);
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#0D061F' }}>
      {/* Sticky Header */}
      <Navbar onOpenEnrollModal={handleOpenEnroll} />

      {/* Main Hero & Content Area */}
      <Box
        sx={{
          py: { xs: 8, md: 12 },
          background: 'linear-gradient(135deg, #120A2B 0%, #1A1736 50%, #0D061F 100%)',
          color: '#FFFFFF',
          flexGrow: 1,
        }}
      >
        <Container maxWidth="xl" sx={{ px: { xs: 4, sm: 8, md: 12, lg: 16 } }}>
          {/* Header */}
          <Box sx={{ textAlign: 'center', maxWidth: 850, mx: 'auto', mb: 8 }}>
            <Typography
              variant="h2"
              sx={{
                fontWeight: 800,
                fontSize: { xs: '2.2rem', sm: '2.9rem', md: '3.5rem' },
                lineHeight: 1.15,
                mb: 1.5,
                color: '#FFFFFF',
                fontFamily: "'Inter', 'Inter Fallback', sans-serif",
              }}
            >
              Get in Touch with{' '}
              <Box component="span" sx={{ color: '#FFCC33' }}>
                NextGen Academy.
              </Box>
            </Typography>

            {/* Gold Underline Bar */}
            <Box
              sx={{
                width: 70,
                height: 4,
                mx: 'auto',
                mb: 3,
                borderRadius: 2,
                background: 'linear-gradient(90deg, #FFCC33 0%, #E5B869 100%)',
                boxShadow: '0 2px 8px rgba(255, 204, 51, 0.4)',
              }}
            />

            <Typography
              variant="body1"
              sx={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '1.1rem', maxWidth: 720, mx: 'auto', lineHeight: 1.7 }}
            >
              Have questions about curriculums, batch timings, scholarships, or career placement support? Speak directly with our senior academic counselors.
            </Typography>
          </Box>

          <Grid container spacing={5} sx={{ alignItems: 'stretch' }}>
            {/* Left Column: Quick Enquiries & Academy Info */}
            <Grid size={{ xs: 12, lg: 5 }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, height: '100%' }}>
                {/* Contact Information Paper */}
                <Paper
                  elevation={10}
                  sx={{
                    p: { xs: 3.5, sm: 4.5 },
                    borderRadius: '20px',
                    background: 'linear-gradient(135deg, #120A2B 0%, #1A1736 50%, #0D061F 100%)',
                    color: '#FFFFFF',
                    border: '1px solid rgba(181, 96, 248, 0.25)',
                    boxShadow: '0 20px 50px rgba(0, 0, 0, 0.55)',
                    flexGrow: 1,
                  }}
                >
                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 800,
                      color: '#FFFFFF',
                      mb: 1,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1.2,
                    }}
                  >
                    <Building2 size={26} color="#FFCC33" />
                    Academy Headquarters
                  </Typography>

                  <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.7)', mb: 3.5, fontWeight: 500 }}>
                    Visit our state-of-the-art tech campus or get in touch via phone and email.
                  </Typography>

                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {/* Campus Address */}
                    <Box
                      sx={{
                        p: 2,
                        borderRadius: '14px',
                        backgroundColor: 'rgba(20, 10, 48, 0.65)',
                        border: '1px solid rgba(181, 96, 248, 0.2)',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 2.2,
                        transition: 'all 0.25s ease',
                        '&:hover': {
                          borderColor: '#FFCC33',
                          backgroundColor: 'rgba(255, 204, 51, 0.05)',
                        },
                      }}
                    >
                      <Box
                        sx={{
                          width: 46,
                          height: 46,
                          borderRadius: '50%',
                          backgroundColor: 'rgba(255, 204, 51, 0.12)',
                          color: '#FFCC33',
                          border: '1.5px solid rgba(255, 204, 51, 0.35)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <MapPin size={22} color="#FFCC33" />
                      </Box>
                      <Box sx={{ flexGrow: 1 }}>
                        <Typography variant="caption" sx={{ color: '#FFCC33', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block', mb: 0.3 }}>
                          Campus Address
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#F1F5F9', fontWeight: 600, lineHeight: 1.5 }}>
                          3rd Floor, Kendy Plaza, TVS Street, V.Nagar, Rasipuram, Namakkal – 637 408
                        </Typography>
                      </Box>
                    </Box>

                    {/* Call / WhatsApp */}
                    <Box
                      sx={{
                        p: 2,
                        borderRadius: '14px',
                        backgroundColor: 'rgba(20, 10, 48, 0.65)',
                        border: '1px solid rgba(181, 96, 248, 0.2)',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 2.2,
                        transition: 'all 0.25s ease',
                        '&:hover': {
                          borderColor: '#FFCC33',
                          backgroundColor: 'rgba(255, 204, 51, 0.05)',
                        },
                      }}
                    >
                      <Box
                        sx={{
                          width: 46,
                          height: 46,
                          borderRadius: '50%',
                          backgroundColor: 'rgba(255, 204, 51, 0.12)',
                          color: '#FFCC33',
                          border: '1.5px solid rgba(255, 204, 51, 0.35)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <Phone size={22} color="#FFCC33" />
                      </Box>
                      <Box sx={{ flexGrow: 1 }}>
                        <Typography variant="caption" sx={{ color: '#FFCC33', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block', mb: 0.3 }}>
                          Call / WhatsApp
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#F1F5F9', fontWeight: 700, lineHeight: 1.5 }}>
                          +91 –  9080185828 <Box component="span" sx={{ color: '#64748B', mx: 0.5 }}>|</Box>+91 –  9449117729
                        </Typography>
                      </Box>
                    </Box>

                    {/* Official Admissions Desk */}
                    <Box
                      sx={{
                        p: 2,
                        borderRadius: '14px',
                        backgroundColor: 'rgba(20, 10, 48, 0.65)',
                        border: '1px solid rgba(181, 96, 248, 0.2)',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 2.2,
                        transition: 'all 0.25s ease',
                        '&:hover': {
                          borderColor: '#FFCC33',
                          backgroundColor: 'rgba(255, 204, 51, 0.05)',
                        },
                      }}
                    >
                      <Box
                        sx={{
                          width: 46,
                          height: 46,
                          borderRadius: '50%',
                          backgroundColor: 'rgba(255, 204, 51, 0.12)',
                          color: '#FFCC33',
                          border: '1.5px solid rgba(255, 204, 51, 0.35)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <Mail size={22} color="#FFCC33" />
                      </Box>
                      <Box sx={{ flexGrow: 1 }}>
                        <Typography variant="caption" sx={{ color: '#FFCC33', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block', mb: 0.3 }}>
                          Official Admissions Desk
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#F1F5F9', fontWeight: 700, lineHeight: 1.5 }}>
                          admissions@nextgenacademy.edu.in
                        </Typography>
                      </Box>
                    </Box>

                    {/* Counseling Hours */}
                    <Box
                      sx={{
                        p: 2,
                        borderRadius: '14px',
                        backgroundColor: 'rgba(20, 10, 48, 0.65)',
                        border: '1px solid rgba(181, 96, 248, 0.2)',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 2.2,
                        transition: 'all 0.25s ease',
                        '&:hover': {
                          borderColor: '#FFCC33',
                          backgroundColor: 'rgba(255, 204, 51, 0.05)',
                        },
                      }}
                    >
                      <Box
                        sx={{
                          width: 46,
                          height: 46,
                          borderRadius: '50%',
                          backgroundColor: 'rgba(255, 204, 51, 0.12)',
                          color: '#FFCC33',
                          border: '1.5px solid rgba(255, 204, 51, 0.35)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <Clock size={22} color="#FFCC33" />
                      </Box>
                      <Box sx={{ flexGrow: 1 }}>
                        <Typography variant="caption" sx={{ color: '#FFCC33', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block', mb: 0.3 }}>
                          Counseling Hours
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#F1F5F9', fontWeight: 700, lineHeight: 1.5 }}>
                          Mon-Fri: 10:00 AM – 7:00 PM IST
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </Paper>

              </Box>
            </Grid>

            {/* Right Column: Interactive Enquiry Contact Form */}
            <Grid size={{ xs: 12, lg: 7 }}>
              <Paper
                elevation={10}
                sx={{
                  p: { xs: 3.5, sm: 5 },
                  borderRadius: '20px',
                  background: 'linear-gradient(135deg, #120A2B 0%, #1A1736 50%, #0D061F 100%)',
                  color: '#FFFFFF',
                  border: '1px solid rgba(181, 96, 248, 0.25)',
                  boxShadow: '0 20px 50px rgba(0, 0, 0, 0.55)',
                  height: '100%',
                }}
              >
                <Box sx={{ mb: 3.5, display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <MessageSquare size={26} color="#C084FC" />
                  <Box>
                    <Typography variant="h5" sx={{ fontWeight: 800, color: '#FFFFFF' }}>
                      Course Enquiry & Consultation Form
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                      Fill in your details below and we will get back to you with custom learning plans & fee structures.
                    </Typography>
                  </Box>
                </Box>

                {isSubmitted ? (
                  <Box sx={{ textAlign: 'center', py: 6 }}>
                    <Box
                      sx={{
                        width: 72,
                        height: 72,
                        borderRadius: '50%',
                        backgroundColor: 'rgba(181, 96, 248, 0.2)',
                        color: '#C084FC',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mx: 'auto',
                        mb: 2.5,
                      }}
                    >
                      <CheckCircle2 size={44} />
                    </Box>
                    <Typography variant="h4" sx={{ fontWeight: 800, mb: 1.5, color: '#C084FC' }}>
                      Enquiry Submitted Successfully!
                    </Typography>
                    <Typography variant="body1" sx={{ color: 'rgba(255, 255, 255, 0.9)', mb: 3, maxWidth: 480, mx: 'auto' }}>
                      Thank you, <strong>{fullName}</strong>. An academic counselor will contact you via WhatsApp & Call at <strong>{phone}</strong> within 2 hours.
                    </Typography>
                    <Button
                      variant="contained"
                      onClick={() => setIsSubmitted(false)}
                      sx={{
                        borderRadius: '8px',
                        fontWeight: 800,
                        background: 'linear-gradient(90deg, #B560F8 0%, #9333EA 100%)',
                        border: '1px solid #B560F8',
                        color: '#FFFFFF',
                        px: 4,
                        py: 1.2,
                        '&:hover': {
                          background: 'linear-gradient(90deg, #A855F7 0%, #7E22CE 100%)',
                        },
                      }}
                    >
                      Submit Another Enquiry
                    </Button>
                  </Box>
                ) : (
                  <Box component="form" onSubmit={handleSubmit}>
                    <Grid container spacing={2.5}>
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, color: '#FFFFFF' }}>
                          Full Name:
                        </Typography>
                        <TextField
                          fullWidth
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          required
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              borderRadius: '8px',
                              backgroundColor: '#1A1A1A',
                              color: '#FFFFFF',
                              fontWeight: 500,
                              '& fieldset': {
                                borderColor: 'rgba(255, 255, 255, 0.15)',
                              },
                              '&:hover fieldset': {
                                borderColor: '#FFCC33',
                              },
                              '&.Mui-focused fieldset': {
                                borderColor: '#FFCC33',
                                borderWidth: '1.5px',
                              },
                            },
                          }}
                        />
                      </Grid>

                      <Grid size={{ xs: 12, sm: 6 }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, color: '#FFFFFF' }}>
                          Email Address:
                        </Typography>
                        <TextField
                          fullWidth
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              borderRadius: '8px',
                              backgroundColor: '#1A1A1A',
                              color: '#FFFFFF',
                              fontWeight: 500,
                              '& fieldset': {
                                borderColor: 'rgba(255, 255, 255, 0.15)',
                              },
                              '&:hover fieldset': {
                                borderColor: '#FFCC33',
                              },
                              '&.Mui-focused fieldset': {
                                borderColor: '#FFCC33',
                                borderWidth: '1.5px',
                              },
                            },
                          }}
                        />
                      </Grid>

                      <Grid size={{ xs: 12, sm: 6 }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, color: '#FFFFFF' }}>
                          Mobile Number (WhatsApp updates):
                        </Typography>
                        <TextField
                          fullWidth
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          required
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              borderRadius: '8px',
                              backgroundColor: '#1A1A1A',
                              color: '#FFFFFF',
                              fontWeight: 500,
                              '& fieldset': {
                                borderColor: 'rgba(255, 255, 255, 0.15)',
                              },
                              '&:hover fieldset': {
                                borderColor: '#FFCC33',
                              },
                              '&.Mui-focused fieldset': {
                                borderColor: '#FFCC33',
                                borderWidth: '1.5px',
                              },
                            },
                          }}
                        />
                      </Grid>

                      <Grid size={{ xs: 12, sm: 6 }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, color: '#FFFFFF' }}>
                          Program of Interest:
                        </Typography>
                        <FormControl fullWidth>
                          <Select
                            value={interest}
                            onChange={(e) => setInterest(e.target.value)}
                            MenuProps={{
                              slotProps: {
                                paper: {
                                  sx: {
                                    background: 'linear-gradient(135deg, #120A2B 0%, #1A1736 100%)',
                                    borderRadius: '12px',
                                    border: '1px solid rgba(181, 96, 248, 0.25)',
                                    boxShadow: '0 15px 40px rgba(0, 0, 0, 0.7)',
                                    '& .MuiMenuItem-root': {
                                      color: '#E2E8F0',
                                      fontWeight: 500,
                                      fontSize: '0.92rem',
                                      py: 1.2,
                                      '&:hover': {
                                        backgroundColor: 'rgba(181, 96, 248, 0.18)',
                                        color: '#FFFFFF',
                                      },
                                      '&.Mui-selected': {
                                        backgroundColor: 'rgba(181, 96, 248, 0.28)',
                                        color: '#FFFFFF',
                                        fontWeight: 700,
                                        '&:hover': {
                                          backgroundColor: 'rgba(181, 96, 248, 0.35)',
                                        },
                                      },
                                    },
                                  },
                                },
                              },
                            }}
                            sx={{
                              borderRadius: '8px',
                              backgroundColor: '#1A1A1A',
                              color: '#FFFFFF',
                              fontWeight: 500,
                              '& fieldset': {
                                borderColor: 'rgba(255, 255, 255, 0.15)',
                              },
                              '&:hover fieldset': {
                                borderColor: '#FFCC33',
                              },
                              '&.Mui-focused fieldset': {
                                borderColor: '#FFCC33 !important',
                                borderWidth: '1.5px',
                              },
                              '& .MuiSelect-icon': {
                                color: '#FFCC33',
                              },
                            }}
                          >
                            <MenuItem value="Tally Prime">Tally Prime</MenuItem>
                            <MenuItem value="Front End Development">Front End Development (React 19 & Next.js)</MenuItem>
                            <MenuItem value="Back End Development">Back End Development (Node.js & Python FastAPI)</MenuItem>
                            <MenuItem value="Full Stack Development">Full Stack Development (MERN + Next.js)</MenuItem>
                            <MenuItem value="AI Courses & LLM Engineering">AI Courses & LLM Engineering</MenuItem>
                            <MenuItem value="Final Yr Projects">Final Yr Projects (BE, B.Tech, MCA, BCA)</MenuItem>
                            <MenuItem value="Industry Internship Program">Industry Internship Program</MenuItem>
                            <MenuItem value="Soft Skills Training">Soft Skills Training</MenuItem>
                            <MenuItem value="Career Guidance & Mentorship">Career Guidance & Mentorship</MenuItem>
                            <MenuItem value="Placement Assistance & Interview Prep">Placement Assistance & Interview Prep</MenuItem>
                          </Select>
                        </FormControl>
                      </Grid>



                      <Grid size={{ xs: 12 }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, color: '#FFFFFF' }}>
                          Your Query or Message (Optional):
                        </Typography>
                        <TextField
                          fullWidth
                          multiline
                          rows={3.5}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              borderRadius: '8px',
                              backgroundColor: '#1A1A1A',
                              color: '#FFFFFF',
                              fontWeight: 500,
                              '& fieldset': {
                                borderColor: 'rgba(255, 255, 255, 0.15)',
                              },
                              '&:hover fieldset': {
                                borderColor: '#FFCC33',
                              },
                              '&.Mui-focused fieldset': {
                                borderColor: '#FFCC33',
                                borderWidth: '1.5px',
                              },
                            },
                          }}
                        />
                      </Grid>

                      <Grid size={{ xs: 12 }} sx={{ mt: 1 }}>
                        <Button
                          fullWidth
                          type="submit"
                          variant="contained"
                          endIcon={<ArrowRight size={18} color="#FFCC33" />}
                          sx={{
                            borderRadius: '8px',
                            fontWeight: 700,
                            fontSize: '1rem',
                            py: 1.4,
                            background: 'linear-gradient(135deg, #1A1038 0%, #120A2B 100%)',
                            color: '#FFCC33',
                            border: '1.5px solid #FFCC33',
                            boxShadow: '0 4px 14px rgba(10, 5, 25, 0.4)',
                            transition: 'all 0.25s ease',
                            '&:hover': {
                              background: 'linear-gradient(135deg, #24144E 0%, #180D38 100%)',
                              borderColor: '#FFE066',
                              boxShadow: '0 6px 18px rgba(0, 0, 0, 0.5), 0 0 12px rgba(255, 204, 51, 0.25)',
                            },
                          }}
                        >
                          Submit Course Enquiry
                        </Button>
                      </Grid>
                    </Grid>
                  </Box>
                )}
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Footer */}
      <Footer />

      {/* Enrollment Wizard Modal */}
      <EnrollmentModal
        open={enrollModalOpen}
        onClose={() => setEnrollModalOpen(false)}
        preSelectedCourseId={selectedCourseForEnroll}
      />
    </Box>
  );
}
