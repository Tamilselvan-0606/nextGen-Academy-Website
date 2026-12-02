'use client';

import React from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Button,
} from '@mui/material';
import { Check, BookOpen, Laptop, Wrench, Users } from 'lucide-react';
import { FAQS } from '@/data/academyData';

export default function ExperienceSection() {
  return (
    <>
      {/* WHAT YOU'LL EXPERIENCE / STRUCTURED LEARNING SECTION */}
      <Box
        id="methodology"
        component="section"
        sx={{
          py: { xs: 8, md: 11 },
          backgroundColor: '#FFFFFF',
          color: '#0A0A0A',
        }}
      >
        <Container maxWidth="xl" sx={{ px: { xs: 3, sm: 6, md: 10, lg: 12 } }}>
          {/* 2-Column Split Layout matching Reference Image */}
          <Grid container spacing={{ xs: 5, md: 7 }} sx={{ alignItems: 'center' }}>
            {/* Left Column: Student Group Image + Floating Yellow Badge */}
            <Grid size={{ xs: 12, lg: 6 }}>
              <Box sx={{ position: 'relative' }}>
                <Box
                  component="img"
                  src="/Images/image-students.jpg"
                  alt="NextGen Academy Students Collaborating"
                  sx={{
                    width: '100%',
                    height: { xs: 300, sm: 390, md: 440 },
                    objectFit: 'cover',
                    borderRadius: '14px',
                    display: 'block',
                    boxShadow: '0 20px 45px rgba(15, 23, 42, 0.12)',
                  }}
                />

                {/* Floating Amber/Gold Badge Card */}
                <Box
                  sx={{
                    position: 'absolute',
                    right: { xs: 16, sm: 24 },
                    bottom: { xs: 16, sm: 24 },
                    backgroundColor: '#F59E0B',
                    color: '#0A0A0A',
                    borderRadius: '12px',
                    px: { xs: 2.5, sm: 3 },
                    py: { xs: 2, sm: 2.4 },
                    textAlign: 'center',
                    boxShadow: '0 14px 32px rgba(245, 158, 11, 0.35)',
                    minWidth: { xs: 120, sm: 145 },
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "'Inter', 'Inter Fallback', sans-serif",
                      fontWeight: 800,
                      fontSize: { xs: '1.65rem', sm: '2rem' },
                      lineHeight: 1.05,
                      color: '#0A0A0A',
                      mb: 0.4,
                    }}
                  >
                    100%
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: "'Inter', 'Inter Fallback', sans-serif",
                      fontWeight: 700,
                      fontSize: { xs: '0.78rem', sm: '0.85rem' },
                      lineHeight: 1.3,
                      color: '#0A0A0A',
                    }}
                  >
                    Personal
                    <br />
                    Attention
                  </Typography>
                </Box>
              </Box>
            </Grid>

            {/* Right Column: Existing Content Styled with Hero Font & Theme */}
            <Grid size={{ xs: 12, lg: 6 }}>
              {/* Eyebrow Label matching Hero Section */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2, mb: 1.5 }}>
                <Box
                  sx={{
                    width: 18,
                    height: 3,
                    borderRadius: 2,
                    backgroundColor: '#F59E0B',
                    flexShrink: 0,
                  }}
                />
                <Typography
                  variant="overline"
                  sx={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    color: '#475569',
                    lineHeight: 1,
                  }}
                >
                  STRUCTURED LEARNING
                </Typography>
              </Box>

              {/* Main Heading */}
              <Typography
                variant="h2"
                sx={{
                  fontWeight: 700,
                  fontSize: { xs: '1.95rem', sm: '2.5rem', md: '2.85rem' },
                  lineHeight: 1.15,
                  letterSpacing: '-0.02em',
                  color: '#0A0A0A',
                  mb: 1.2,
                  fontFamily: "'Inter', 'Inter Fallback', sans-serif",
                }}
              >
                More Than Just{' '}
                <Box component="span" sx={{ color: '#bd9c18' }}>
                  Classroom Training.
                </Box>
              </Typography>

              {/* Subheading */}
              <Typography
                variant="h6"
                sx={{
                  fontFamily: "'Inter', 'Inter Fallback', sans-serif",
                  fontWeight: 600,
                  color: '#bd9c18',
                  fontSize: { xs: '1.02rem', sm: '1.15rem' },
                  mb: 2,
                }}
              >
                A Clear Path From Fundamentals to Advanced Skills
              </Typography>

              {/* Existing Body Copy */}
              <Typography
                variant="body1"
                sx={{
                  color: '#475569',
                  fontSize: { xs: '0.95rem', sm: '1rem' },
                  lineHeight: 1.7,
                  fontWeight: 500,
                  mb: 1.8,
                }}
              >
                At NextGen Academy, learning doesn&apos;t stop when the class ends. We create an environment where you can learn, practice, build, experiment, get guidance, and grow at every stage of your journey.
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  color: '#475569',
                  fontSize: { xs: '0.95rem', sm: '1rem' },
                  lineHeight: 1.7,
                  fontWeight: 500,
                  mb: 3,
                }}
              >
                Follow a carefully structured learning journey designed to take you from the basics to real-world development. Each concept builds on the previous one, helping you develop a strong technical foundation without feeling overwhelmed.
              </Typography>

              {/* "You'll experience:" Checklist */}
              <Typography
                variant="subtitle2"
                sx={{
                  fontFamily: "'Inter', 'Inter Fallback', sans-serif",
                  fontWeight: 700,
                  color: '#0A0A0A',
                  fontSize: '0.92rem',
                  mb: 1.5,
                }}
              >
                You&apos;ll experience:
              </Typography>

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.3, mb: 3.5 }}>
                {[
                  'Step-by-step curriculum',
                  'Beginner-friendly fundamentals',
                  'Advanced concepts',
                  'Technology-focused modules',
                  'Practical learning progression',
                ].map((item, i) => (
                  <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 1.4 }}>
                    <Box
                      sx={{
                        width: 22,
                        height: 22,
                        borderRadius: '50%',
                        backgroundColor: '#bd9c18',
                        color: '#FFFFFF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Check size={13} strokeWidth={3} />
                    </Box>
                    <Typography
                      variant="body1"
                      sx={{
                        fontFamily: "'Inter', 'Inter Fallback', sans-serif",
                        fontWeight: 500,
                        color: '#1E293B',
                        fontSize: { xs: '0.92rem', sm: '0.98rem' },
                      }}
                    >
                      {item}
                    </Typography>
                  </Box>
                ))}
              </Box>

              {/* Primary CTA Button matching Hero Section */}
              <Button
                variant="contained"
                href="#courses"
                disableElevation
                sx={{
                  background: '#1a1a1a',
                  backgroundColor: '#1a1a1a',
                  color: '#FFFFFF',
                  fontWeight: 600,
                  fontSize: '0.95rem',
                  textTransform: 'none',
                  borderRadius: '8px',
                  px: 3.5,
                  py: 1.35,
                  boxShadow: '0 6px 18px rgba(11, 36, 113, 0.22)',
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    background: '#2a2a2a',
                    backgroundColor: '#2a2a2a',
                    boxShadow: '0 8px 22px rgba(11, 36, 113, 0.32)',
                    transform: 'translateY(-1px)',
                  },
                }}
              >
                Explore Our Programs
              </Button>
            </Grid>
          </Grid>

          {/* 4-Column Feature Experience Cards Grid (Preserved Content in Hero Theme) */}
          <Grid container spacing={3} sx={{ mt: { xs: 6, md: 8 } }}>
            {[
              {
                icon: BookOpen,
                title: 'Structured Curriculum',
                lead: 'Learn step-by-step from fundamentals to advanced concepts.',
                points: [
                  'Step-by-step progressive roadmap',
                  'Zero prerequisites required to start',
                  'In-depth computer science principles',
                  'System design & scalability modules',
                ],
              },
              {
                icon: Laptop,
                title: 'Practical Sessions',
                lead: 'Apply what you learn through coding exercises.',
                points: [
                  'Hands-on live coding drills every session',
                  'Real-world debugging challenges',
                  'Instant code execution & feedback',
                  'Algorithmic problem-solving labs',
                ],
              },
              {
                icon: Wrench,
                title: 'Project Development',
                lead: 'Build complete applications and portfolio projects.',
                points: [
                  'Full-stack enterprise applications',
                  'Production deployments on AWS & Vercel',
                  'GitHub portfolio & PR collaboration',
                  'End-to-end automated testing suites',
                ],
              },
              {
                icon: Users,
                title: 'Mentorship',
                lead: 'Get guidance when you are stuck or need direction.',
                points: [
                  '1-on-1 personalized doubt clearing',
                  'Senior FAANG & Unicorn engineer mentors',
                  'Weekly code reviews & architecture feedback',
                  'Mock technical interviews & career roadmaps',
                ],
              },
            ].map((col, idx) => {
              const IconComp = col.icon;
              return (
                <Grid key={idx} size={{ xs: 12, sm: 6, lg: 3 }}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 3.2,
                      borderRadius: '14px',
                      backgroundColor: '#F8FAFC',
                      color: '#0A0A0A',
                      border: '1px solid #E2E8F0',
                      boxShadow: '0 6px 20px rgba(15, 23, 42, 0.04)',
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      transition: 'all 0.25s ease',
                      '&:hover': {
                        bordercolor: '#bd9c18',
                        transform: 'translateY(-3px)',
                        boxShadow: '0 14px 32px rgba(11, 36, 113, 0.1)',
                      },
                    }}
                  >
                    {/* Icon Header */}
                    <Box
                      sx={{
                        width: 46,
                        height: 46,
                        borderRadius: '10px',
                        backgroundColor: 'rgba(11, 36, 113, 0.08)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mb: 2,
                      }}
                    >
                      <IconComp size={22} color="#bd9c18" />
                    </Box>

                    {/* Card Title */}
                    <Typography
                      variant="h6"
                      sx={{
                        fontFamily: "'Inter', 'Inter Fallback', sans-serif",
                        fontWeight: 700,
                        color: '#bd9c18',
                        fontSize: '1.08rem',
                        mb: 0.8,
                      }}
                    >
                      {col.title}
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{
                        color: '#475569',
                        fontSize: '0.86rem',
                        lineHeight: 1.55,
                        mb: 2,
                      }}
                    >
                      {col.lead}
                    </Typography>

                    {/* Detailed Content Points */}
                    <Box
                      sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 1.1,
                        mt: 'auto',
                        pt: 2,
                        borderTop: '1px solid #E2E8F0',
                      }}
                    >
                      {col.points.map((pt, pIdx) => (
                        <Box key={pIdx} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                          <Box
                            component="span"
                            sx={{
                              color: '#bd9c18',
                              fontWeight: 800,
                              fontSize: '0.85rem',
                              lineHeight: 1.4,
                              flexShrink: 0,
                            }}
                          >
                            •
                          </Box>
                          <Typography
                            variant="caption"
                            sx={{
                              color: '#475569',
                              fontWeight: 500,
                              fontSize: '0.82rem',
                              lineHeight: 1.45,
                            }}
                          >
                            {pt}
                          </Typography>
                        </Box>
                      ))}
                    </Box>
                  </Paper>
                </Grid>
              );
            })}
          </Grid>
        </Container>
      </Box>


      {/* FREQUENTLY ASKED QUESTIONS SECTION */}
      <Box
        id="faq"
        component="section"
        sx={{
          py: { xs: 7, md: 10 },
          backgroundColor: '#F2E4D3',
          color: '#0A0A0A',
        }}
      >
        <Container maxWidth="xl" sx={{ px: { xs: 3, sm: 5, md: 7, lg: 8 } }}>
          {/* Centered Header Block matching Reference Image & About Us Theme */}
          <Box sx={{ textAlign: 'center', maxWidth: 680, mx: 'auto', mb: { xs: 5, md: 6 } }}>
            <Box
              sx={{
                display: 'inline-block',
                backgroundColor: '#1a1a1a',
                color: '#FFFFFF',
                borderRadius: '999px',
                px: 2.4,
                py: 0.65,
                mb: 2.2,
                fontFamily: "'Inter', 'Inter Fallback', sans-serif",
                fontSize: '0.72rem',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
              }}
            >
              QUICK ANSWERS
            </Box>

            <Typography
              variant="h2"
              sx={{
                fontFamily: "'Inter', 'Inter Fallback', sans-serif",
                fontWeight: 700,
                fontSize: { xs: '1.95rem', sm: '2.5rem', md: '2.9rem' },
                lineHeight: 1.15,
                letterSpacing: '-0.02em',
                color: '#0A0A0A',
              }}
            >
              Frequently Asked{' '}
              <Box component="span" sx={{ color: '#bd9c18' }}>
                Questions
              </Box>
            </Typography>

            <Box
              sx={{
                width: 48,
                height: 3,
                backgroundColor: '#1a1a1a',
                borderRadius: 2,
                mx: 'auto',
                my: 2,
              }}
            />

            <Typography
              variant="body1"
              sx={{
                fontFamily: "'Inter', 'Inter Fallback', sans-serif",
                color: '#475569',
                fontSize: { xs: '0.95rem', md: '1.02rem' },
                fontWeight: 500,
                lineHeight: 1.65,
              }}
            >
              Got questions before you take the next leap in your tech career? Here are answers to what learners ask us most.
            </Typography>
          </Box>

          {/* 5 Numbered Deep Navy Cards Row matching Reference Image */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                sm: 'repeat(2, 1fr)',
                md: 'repeat(3, 1fr)',
                lg: 'repeat(5, 1fr)',
              },
              gap: 2.5,
            }}
          >
            {FAQS.map((faq, index) => (
              <Paper
                key={index}
                elevation={0}
                sx={{
                  height: '100%',
                  borderRadius: '10px',
                  overflow: 'hidden',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid rgba(11, 36, 113, 0.14)',
                  boxShadow: '0 14px 36px rgba(11, 36, 113, 0.16)',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 20px 44px rgba(11, 36, 113, 0.24)',
                  },
                  '&:hover .faq-question-header': {
                    backgroundColor: '#2a2a2a',
                  },
                }}
              >
                {/* Top Half: Question on Blue (#0B2471) Background */}
                <Box
                  className="faq-question-header"
                  sx={{
                    backgroundColor: '#1a1a1a',
                    color: '#FFFFFF',
                    p: 2.8,
                    minHeight: { lg: 185 },
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'background-color 0.25s ease',
                  }}
                >
                  {/* White Number Circle */}
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      backgroundColor: '#FFFFFF',
                      color: '#bd9c18',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: "'Inter', 'Inter Fallback', sans-serif",
                      fontWeight: 700,
                      fontSize: '0.92rem',
                      mb: 2,
                      flexShrink: 0,
                    }}
                  >
                    0{index + 1}
                  </Box>

                  {/* Question Title */}
                  <Typography
                    variant="h6"
                    sx={{
                      fontFamily: "'Inter', 'Inter Fallback', sans-serif",
                      fontWeight: 700,
                      color: '#FFFFFF',
                      fontSize: '0.98rem',
                      lineHeight: 1.38,
                    }}
                  >
                    {faq.question}
                  </Typography>
                </Box>

                {/* Bottom Half: Answer on White (#FFFFFF) Background */}
                <Box
                  sx={{
                    backgroundColor: '#FFFFFF',
                    p: 2.8,
                    flexGrow: 1,
                    display: 'flex',
                    alignItems: 'flex-start',
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{
                      fontFamily: "'Inter', 'Inter Fallback', sans-serif",
                      color: '#475569',
                      fontSize: '0.86rem',
                      fontWeight: 500,
                      lineHeight: 1.65,
                    }}
                  >
                    {faq.answer}
                  </Typography>
                </Box>
              </Paper>
            ))}
          </Box>
        </Container>
      </Box>
    </>
  );
}
