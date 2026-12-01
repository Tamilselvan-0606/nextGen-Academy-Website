'use client';

import React from 'react';
import { Box, Container, Typography, Grid, Button } from '@mui/material';
import { Check, ArrowRight } from 'lucide-react';

const PRACTICAL_BENEFITS = [
  {
    title: 'Hands-On Learning',
    desc: 'Learn concepts by actually building real-world applications from day one.',
  },
  {
    title: 'Project-Based Training',
    desc: 'Work on guided capstone projects that help you understand how production applications are developed.',
  },
  {
    title: 'Guided Mentorship',
    desc: 'Get structured, 1-on-1 guidance from experienced engineers throughout your learning journey.',
  },
  {
    title: 'Modern Technology',
    desc: "Learn modern technologies and development approaches relevant to today's digital ecosystem.",
  },
  {
    title: 'Practical Problem Solving',
    desc: 'Develop the ability to understand requirements and solve real engineering challenges.',
  },
  {
    title: 'Career Preparation',
    desc: 'Prepare your ATS resume, live portfolio, GitHub profile, and technical interview skills.',
  },
];

export default function WhyNextGenSection() {
  return (
    <Box
      id="why-nextgen"
      component="section"
      sx={{
        py: { xs: 7, md: 10 },
        backgroundColor: '#F2E4D3',
        color: '#0A0A0A',
      }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 3, sm: 6, md: 8 } }}>
        {/* Centered Header matching Reference Image & About Us Theme */}
        <Box sx={{ textAlign: 'center', mb: { xs: 5, md: 7 } }}>
          <Typography
            variant="h2"
            sx={{
              fontFamily: "'Inter', 'Inter Fallback', sans-serif",
              fontWeight: 700,
              fontSize: { xs: '1.95rem', sm: '2.4rem', md: '2.75rem' },
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
              color: '#0A0A0A',
              mb: 1.5,
            }}
          >
            Why{' '}
            <Box component="span" sx={{ color: '#bd9c18' }}>
              NextGen Academy?
            </Box>
          </Typography>

          {/* Centered Short Underline */}
          <Box
            sx={{
              width: 56,
              height: 3,
              mx: 'auto',
              borderRadius: 2,
              backgroundColor: '#1a1a1a',
            }}
          />
        </Box>

        {/* 2-Column Layout matching Reference Image */}
        <Grid container spacing={{ xs: 5, md: 8 }} sx={{ alignItems: 'flex-start' }}>
          {/* Left Column: Headline, Copy & CTA */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Typography
              variant="h3"
              sx={{
                fontFamily: "'Inter', 'Inter Fallback', sans-serif",
                fontWeight: 700,
                fontSize: { xs: '1.6rem', sm: '1.85rem', md: '2.05rem' },
                lineHeight: 1.25,
                letterSpacing: '-0.015em',
                color: '#0A0A0A',
                mb: 2.5,
              }}
            >
              Why Learn With{' '}
              <Box component="span" sx={{ color: '#bd9c18' }}>
                NextGen?
              </Box>
            </Typography>

            <Typography
              variant="body1"
              sx={{
                fontFamily: "'Inter', 'Inter Fallback', sans-serif",
                color: '#1E293B',
                fontSize: '0.98rem',
                lineHeight: 1.7,
                fontWeight: 500,
                mb: 2,
              }}
            >
              Unlock your potential with NextGen Academy&apos;s hands-on software engineering, AI, and career-readiness programs built around real industry expectations.
            </Typography>

            <Typography
              variant="body1"
              sx={{
                fontFamily: "'Inter', 'Inter Fallback', sans-serif",
                color: '#475569',
                fontSize: '0.96rem',
                lineHeight: 1.7,
                fontWeight: 500,
                mb: 3.5,
              }}
            >
              With practical problem solving, personalized mentorship, and structured portfolio preparation, your journey into technology starts here.
            </Typography>

            <Button
              variant="contained"
              href="#courses"
              disableElevation
              endIcon={<ArrowRight size={17} />}
              sx={{
                background: '#1a1a1a',
                backgroundColor: '#1a1a1a',
                color: '#FFFFFF',
                fontFamily: "'Inter', 'Inter Fallback', sans-serif",
                fontWeight: 600,
                fontSize: '0.9rem',
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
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
              Discover More
            </Button>
          </Grid>

          {/* Right Column: Vertical Timeline List with Navy Checkmarks */}
          <Grid size={{ xs: 12, md: 7 }}>
            <Box
              sx={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                gap: 3.2,
              }}
            >
              {/* Subtle Vertical Connecting Line */}
              <Box
                sx={{
                  position: 'absolute',
                  left: 15,
                  top: 16,
                  bottom: 24,
                  width: '1.5px',
                  backgroundColor: 'rgba(11, 36, 113, 0.2)',
                  zIndex: 0,
                }}
              />

              {PRACTICAL_BENEFITS.map((item) => (
                <Box
                  key={item.title}
                  sx={{
                    position: 'relative',
                    zIndex: 1,
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 2.5,
                  }}
                >
                  {/* Solid Navy Checkmark Circle */}
                  <Box
                    sx={{
                      width: 32,
                      height: 32,
                      borderRadius: '50%',
                      backgroundColor: '#bd9c18',
                      color: '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      mt: 0.2,
                      boxShadow: '0 4px 12px rgba(189, 156, 24, 0.25)',
                    }}
                  >
                    <Check size={16} strokeWidth={2.8} />
                  </Box>

                  {/* Title & Description */}
                  <Box>
                    <Typography
                      variant="h6"
                      sx={{
                        fontFamily: "'Inter', 'Inter Fallback', sans-serif",
                        fontWeight: 700,
                        color: '#0A0A0A',
                        fontSize: '1.05rem',
                        lineHeight: 1.3,
                        mb: 0.6,
                      }}
                    >
                      {item.title}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        fontFamily: "'Inter', 'Inter Fallback', sans-serif",
                        color: '#475569',
                        fontSize: '0.92rem',
                        fontWeight: 500,
                        lineHeight: 1.65,
                      }}
                    >
                      {item.desc}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
