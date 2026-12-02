'use client';

import React from 'react';
import { Box, Container, Typography, Grid, Paper } from '@mui/material';
import {
  MessagesSquare,
  BookOpen,
  Sparkles,
  Code2,
} from 'lucide-react';

const AI_STEPS = [
  {
    step: '01',
    action: 'Ask',
    desc: 'Get answers to your questions whenever you get stuck.',
    icon: MessagesSquare,
  },
  {
    step: '02',
    action: 'Understand',
    desc: 'Turn complicated concepts into simple, practical explanations.',
    icon: BookOpen,
  },
  {
    step: '03',
    action: 'Experiment',
    desc: 'Explore ideas, approaches, and solutions with AI.',
    icon: Sparkles,
  },
  {
    step: '04',
    action: 'Build',
    desc: "Apply what you've learned and turn ideas into real-world projects.",
    icon: Code2,
  },
];

export default function AiAssistanceSection() {
  return (
    <Box
      id="ai-assistance"
      component="section"
      sx={{
        py: { xs: 7, md: 10 },
        backgroundColor: '#F2E4D3',
        color: '#0A0A0A',
      }}
    >
      <Container maxWidth="xl" sx={{ px: { xs: 3, sm: 6, md: 10, lg: 12 } }}>
        {/* Centered Header Block matching Reference Image & About Us Theme */}
        <Box sx={{ textAlign: 'center', maxWidth: 760, mx: 'auto', mb: { xs: 5, md: 6 } }}>
          {/* Navy Pill Badge */}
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
            LEARNING JOURNEY STEPS
          </Box>

          {/* Main Heading */}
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
            A Smarter Way to{' '}
            <Box component="span" sx={{ color: '#bd9c18' }}>
              Learn Technology.
            </Box>
          </Typography>

          {/* Short Accent Divider Line */}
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
            variant="h6"
            sx={{
              fontFamily: "'Inter', 'Inter Fallback', sans-serif",
              fontWeight: 600,
              color: '#bd9c18',
              fontSize: { xs: '1.02rem', md: '1.15rem' },
              mb: 1.2,
            }}
          >
            Ask. Understand. Experiment. Build.
          </Typography>

          <Typography
            variant="body1"
            sx={{
              fontFamily: "'Inter', 'Inter Fallback', sans-serif",
              color: '#475569',
              fontSize: { xs: '0.94rem', md: '1rem' },
              fontWeight: 500,
              lineHeight: 1.7,
            }}
          >
            Imagine having a learning companion available whenever you need one. With NextGen Academy&apos;s AI-assisted learning experience, you can ask questions, explore concepts, troubleshoot code, generate ideas, and receive guidance throughout your development journey.
          </Typography>
        </Box>

        {/* 4 Equal-Height Deep Navy Cards matching Reference Image */}
        <Grid container spacing={3}>
          {AI_STEPS.map((item) => {
            const IconComp = item.icon;

            return (
              <Grid key={item.step} size={{ xs: 12, sm: 6, lg: 3 }}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 3.5,
                    height: '100%',
                    borderRadius: '10px',
                    backgroundColor: '#1a1a1a',
                    color: '#FFFFFF',
                    border: '1px solid rgba(255, 255, 255, 0.14)',
                    boxShadow: '0 14px 36px rgba(11, 36, 113, 0.24)',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'transform 0.25s ease, background-color 0.25s ease, box-shadow 0.25s ease',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      backgroundColor: '#2a2a2a',
                      boxShadow: '0 20px 44px rgba(11, 36, 113, 0.34)',
                    },
                  }}
                >
                  {/* White Circular Icon Badge */}
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: '50%',
                      backgroundColor: '#FFFFFF',
                      color: '#bd9c18',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mb: 2.5,
                      flexShrink: 0,
                    }}
                  >
                    <IconComp size={22} strokeWidth={1.9} />
                  </Box>

                  {/* Card Title */}
                  <Typography
                    variant="h6"
                    sx={{
                      fontFamily: "'Inter', 'Inter Fallback', sans-serif",
                      fontWeight: 700,
                      color: '#bd9c18',
                      fontSize: '1.12rem',
                      mb: 1.2,
                    }}
                  >
                    {item.step}. {item.action}
                  </Typography>

                  {/* Card Description */}
                  <Typography
                    variant="body2"
                    sx={{
                      fontFamily: "'Inter', 'Inter Fallback', sans-serif",
                      color: '#E2E8F0',
                      fontSize: '0.9rem',
                      fontWeight: 500,
                      lineHeight: 1.65,
                    }}
                  >
                    {item.desc}
                  </Typography>
                </Paper>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </Box>
  );
}
