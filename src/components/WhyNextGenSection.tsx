'use client';

import React from 'react';
import { Box, Container, Typography, Grid, Paper } from '@mui/material';
import {
  Laptop,
  Rocket,
  UserCheck,
  Brain,
  Wrench,
  Target,
} from 'lucide-react';

export default function WhyNextGenSection() {
  const practicalBenefits = [
    {
      icon: <Laptop size={20} color="#00F5A0" />,
      title: 'Hands-On Learning',
      desc: 'Learn concepts by actually building applications.',
    },
    {
      icon: <Rocket size={20} color="#00F5A0" />,
      title: 'Project-Based Training',
      desc: 'Work on projects that help you understand how real applications are developed.',
    },
    {
      icon: <UserCheck size={20} color="#00F5A0" />,
      title: 'Guided Mentorship',
      desc: 'Get structured guidance throughout your learning journey.',
    },
    {
      icon: <Brain size={20} color="#00F5A0" />,
      title: 'Modern Technology',
      desc: "Learn technologies and development approaches relevant to today's digital ecosystem.",
    },
    {
      icon: <Wrench size={20} color="#00F5A0" />,
      title: 'Practical Problem Solving',
      desc: 'Develop the ability to understand requirements and solve real development problems.',
    },
    {
      icon: <Target size={20} color="#00F5A0" />,
      title: 'Career Preparation',
      desc: 'Prepare your resume, portfolio, GitHub and technical interview skills.',
    },
  ];

  return (
    <Box
      id="why-nextgen"
      sx={{
        py: { xs: 8, md: 12 },
        backgroundColor: '#1A1A1A',
        color: '#FFFFFF',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
      }}
    >
      <Container maxWidth="xl" sx={{ px: { xs: 4, sm: 8, md: 12, lg: 16 } }}>
        <Grid container spacing={6} sx={{ alignItems: 'center' }}>
          {/* Left Content */}
          <Grid size={{ xs: 12, md: 7 }}>
            {/* Reference Image Dual-Tone Heading Style */}
            <Typography
              variant="h2"
              sx={{
                fontWeight: 800,
                fontSize: { xs: '2.2rem', sm: '2.8rem', md: '3.3rem' },
                lineHeight: 1.15,
                mb: 1.5,
                color: '#FFFFFF',
                fontFamily: "'Inter', 'Inter Fallback', sans-serif",
              }}
            >
              Why{' '}
              <Box component="span" sx={{ color: '#FFCC33' }}>
                NextGen Academy?
              </Box>
            </Typography>

            {/* Gold Underline Accent Bar */}
            <Box
              sx={{
                width: 70,
                height: 4,
                mb: 3.5,
                borderRadius: 2,
                background: 'linear-gradient(90deg, #FFCC33 0%, #E5B869 100%)',
                boxShadow: '0 2px 8px rgba(255, 204, 51, 0.4)',
              }}
            />

            <Typography
              variant="h5"
              sx={{
                fontWeight: 800,
                fontSize: { xs: '1.25rem', md: '1.45rem' },
                mb: 1,
                color: '#F1F5F9',
              }}
            >
              Why Learn With NextGen?
            </Typography>

            <Typography variant="body1" sx={{ color: '#94A3B8', fontSize: '1rem', mb: 4, fontWeight: 500 }}>
              Instead of generic marketing statements, use practical benefits.
            </Typography>

            {/* 6 Practical Benefits Grid */}
            <Grid container spacing={2}>
              {practicalBenefits.map((item, idx) => (
                <Grid key={idx} size={{ xs: 12, sm: 6 }}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 2.5,
                      height: '100%',
                      borderRadius: '16px',
                      background: 'linear-gradient(135deg, rgba(26, 16, 56, 0.85) 0%, rgba(18, 10, 43, 0.95) 100%)',
                      color: '#FFFFFF',
                      border: '1px solid rgba(168, 85, 247, 0.22)',
                      boxShadow: '0 8px 25px rgba(10, 5, 25, 0.5)',
                      transition: 'transform 0.25s ease, border-color 0.25s ease',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        borderColor: '#FFCC33',
                      },
                    }}
                  >
                    <Box
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: '10px',
                        backgroundColor: 'rgba(255, 204, 51, 0.15)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mb: 1.8,
                      }}
                    >
                      {React.cloneElement(item.icon as React.ReactElement<any>, { color: '#FFCC33' })}
                    </Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#FFCC33', mb: 0.8, fontSize: '1rem' }}>
                      {item.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.85)', fontSize: '0.875rem', lineHeight: 1.5, fontWeight: 400 }}>
                      {item.desc}
                    </Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Grid>

          {/* Right Tech Practical Learning Image */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Box
              sx={{
                position: 'relative',
                borderRadius: '20px',
                overflow: 'hidden',
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.5)',
                border: '3px solid rgba(255, 255, 255, 0.15)',
              }}
            >
              <Box
                component="img"
                src="/practical_learning_tech.jpg"
                alt="Practical Hands-On Software Engineering Workstation"
                sx={{
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                  objectFit: 'cover',
                }}
              />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
