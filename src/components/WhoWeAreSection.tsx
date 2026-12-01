'use client';

import React from 'react';
import { Box, Container, Typography, Grid, Paper } from '@mui/material';
import { motion } from 'framer-motion';
import { BookOpen, Zap, Award } from 'lucide-react';

const VALUE_CARDS = [
  {
    title: 'Learn Continuously',
    description: 'Master modern technology stack & tools continuously.',
    icon: BookOpen,
    iconColor: '#38BDF8',
    offsetMd: 0,
  },
  {
    title: 'Build Fearlessly',
    description: 'Turn ideas into real applications and projects.',
    icon: Zap,
    iconColor: '#bd9c18',
    offsetMd: 2.5,
  },
  {
    title: 'Grow Together',
    description: 'Accelerate through mentorship, community, and practice.',
    icon: Award,
    iconColor: '#34D399',
    offsetMd: 5,
  },
];

export default function WhoWeAreSection() {
  return (
    <Box
      id="who-we-are"
      component="section"
      sx={{
        py: { xs: 6, md: 8.5 },
        backgroundColor: '#F2E4D3',
        color: '#0A0A0A',
      }}
    >
      <Container maxWidth="xl" sx={{ px: { xs: 3, sm: 6, md: 10, lg: 12 } }}>
        {/* Top 2-Column About Content & Classroom Image */}
        <Grid container spacing={{ xs: 4, md: 6 }} sx={{ alignItems: 'center' }}>
          {/* Left Column: Content */}
          <Grid size={{ xs: 12, lg: 6 }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
            >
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
                  WHO WE ARE
                </Typography>
              </Box>

              {/* Main Title */}
              <Typography
                variant="h2"
                sx={{
                  fontWeight: 700,
                  fontSize: { xs: '2rem', sm: '2.6rem', md: '3rem' },
                  lineHeight: 1.15,
                  letterSpacing: '-0.02em',
                  mb: 2,
                  color: '#0A0A0A',
                  fontFamily: "'Inter', 'Inter Fallback', sans-serif",
                }}
              >
                About{' '}
                <Box component="span" sx={{ color: '#bd9c18' }}>
                  NextGen
                </Box>
              </Typography>

              {/* Tagline */}
              <Typography
                variant="h5"
                sx={{
                  fontFamily: "'Inter', 'Inter Fallback', sans-serif",
                  fontWeight: 600,
                  color: '#bd9c18',
                  fontSize: { xs: '1.1rem', md: '1.3rem' },
                  mb: 2.5,
                }}
              >
                We Believe Learning Should Lead to Building.
              </Typography>

              {/* Paragraph Descriptions */}
              <Typography
                variant="body1"
                sx={{
                  color: '#1E293B',
                  fontSize: '1.02rem',
                  fontWeight: 600,
                  mb: 2,
                  lineHeight: 1.65,
                }}
              >
                NextGen Academy was created with a simple goal — to help learners develop practical technology skills that go beyond theory.
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  color: '#475569',
                  fontSize: '0.98rem',
                  fontWeight: 500,
                  lineHeight: 1.7,
                }}
              >
                From web development and mobile applications to Artificial Intelligence and data technologies, we focus on learning through practice, projects and continuous improvement.
              </Typography>
            </motion.div>
          </Grid>

          {/* Right Column: Classroom Training Image */}
          <Grid size={{ xs: 12, lg: 6 }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.15 }}
            >
              <Box
                sx={{
                  position: 'relative',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  boxShadow: '0 20px 50px rgba(15, 23, 42, 0.12)',
                  border: '1px solid #E2E8F0',
                }}
              >
                <Box
                  component="img"
                  src="/Images/about-us-image.png"
                  alt="NextGen Academy - Classroom Training"
                  sx={{
                    width: '100%',
                    height: { xs: 280, sm: 340, md: 360 },
                    objectFit: 'cover',
                    display: 'block',
                    transition: 'transform 0.5s ease',
                    '&:hover': {
                      transform: 'scale(1.03)',
                    },
                  }}
                />
              </Box>
            </motion.div>
          </Grid>
        </Grid>

        {/* Bottom 3 Staggered Value Cards matching Reference Image */}
        <Box sx={{ mt: { xs: 4, md: 4.5 } }}>
          <Typography
            variant="subtitle1"
            sx={{
              fontFamily: "'Inter', 'Inter Fallback', sans-serif",
              fontWeight: 700,
              color: '#bd9c18',
              textAlign: 'center',
              fontSize: '1.05rem',
              mb: { xs: 2.5, md: 3 },
            }}
          >
            Three values:
          </Typography>

          <Grid container spacing={3.5} sx={{ maxWidth: 980, mx: 'auto', alignItems: 'flex-start' }}>
            {VALUE_CARDS.map((card, index) => {
              const IconComp = card.icon;

              return (
                <Grid key={card.title} size={{ xs: 12, md: 4 }}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: index * 0.1 }}
                  >
                    <Paper
                      elevation={0}
                      sx={{
                        mt: { xs: 0, md: card.offsetMd },
                        px: 3.5,
                        py: 4.5,
                        borderRadius: '12px',
                        background: '#1a1a1a',
                        backgroundColor: '#1a1a1a',
                        border: '1px solid rgba(255, 255, 255, 0.14)',
                        boxShadow: '0 14px 36px rgba(11, 36, 113, 0.24)',
                        textAlign: 'center',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        minHeight: { md: 240 },
                        justifyContent: 'center',
                        transition: 'transform 0.25s ease, box-shadow 0.25s ease, background-color 0.25s ease, border-color 0.25s ease',
                        '&:hover': {
                          transform: 'translateY(-5px)',
                          background: '#2a2a2a',
                          backgroundColor: '#2a2a2a',
                          borderColor: 'rgba(255, 255, 255, 0.28)',
                          boxShadow: '0 20px 45px rgba(11, 36, 113, 0.34)',
                        },
                      }}
                    >
                      <Box
                        sx={{
                          mb: 2,
                          color: card.iconColor,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <IconComp size={38} strokeWidth={1.9} />
                      </Box>

                      <Typography
                        variant="h6"
                        sx={{
                          fontFamily: "'Inter', 'Inter Fallback', sans-serif",
                          fontWeight: 700,
                          color: '#FFFFFF',
                          fontSize: '1.08rem',
                          mb: 1.2,
                        }}
                      >
                        {card.title}
                      </Typography>

                      <Typography
                        variant="body2"
                        sx={{
                          fontFamily: "'Inter', 'Inter Fallback', sans-serif",
                          color: '#E2E8F0',
                          fontWeight: 500,
                          fontSize: '0.9rem',
                          lineHeight: 1.65,
                        }}
                      >
                        {card.description}
                      </Typography>
                    </Paper>
                  </motion.div>
                </Grid>
              );
            })}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}
