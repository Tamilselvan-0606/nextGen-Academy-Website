'use client';

import React from 'react';
import { Box, Container, Typography, Grid, Paper } from '@mui/material';
import { motion } from 'framer-motion';
import { BookOpen, Zap, Award } from 'lucide-react';

export default function WhoWeAreSection() {
  return (
    <Box
      id="who-we-are"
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
          {/* Left Column: Content */}
          <Grid size={{ xs: 12, lg: 6.5 }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {/* Dual-Tone Main Title */}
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
                About{' '}
                <Box component="span" sx={{ color: '#FFCC33' }}>
                  NextGen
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

              {/* Tagline */}
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 700,
                  color: '#F1F5F9',
                  fontSize: { xs: '1.15rem', md: '1.35rem' },
                  mb: 3,
                }}
              >
                We Believe Learning Should Lead to Building.
              </Typography>

              {/* Paragraph Descriptions */}
              <Typography
                variant="body1"
                sx={{
                  color: '#E2E8F0',
                  fontSize: '1.05rem',
                  fontWeight: 600,
                  mb: 2,
                  lineHeight: 1.6,
                }}
              >
                NextGen Academy was created with a simple goal — to help learners develop practical technology skills that go beyond theory.
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  color: '#94A3B8',
                  fontSize: '0.975rem',
                  fontWeight: 400,
                  mb: 4,
                  lineHeight: 1.65,
                }}
              >
                From web development and mobile applications to Artificial Intelligence and data technologies, we focus on learning through practice, projects and continuous improvement.
              </Typography>

              {/* 3 Pillar Feature Cards (Three values) */}
              <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#FFCC33', mb: 2 }}>
                Three values:
              </Typography>

              <Grid container spacing={2.5}>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 2.5,
                      height: '100%',
                      borderRadius: '14px',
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
                        width: 42,
                        height: 42,
                        borderRadius: '10px',
                        backgroundColor: 'rgba(255, 204, 51, 0.15)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mb: 1.8,
                      }}
                    >
                      <BookOpen size={22} color="#FFCC33" />
                    </Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#FFCC33', mb: 0.8 }}>
                      Learn Continuously
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.85)', lineHeight: 1.5, fontSize: '0.875rem' }}>
                      Master modern technology stack & tools continuously.
                    </Typography>
                  </Paper>
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 2.5,
                      height: '100%',
                      borderRadius: '14px',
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
                        width: 42,
                        height: 42,
                        borderRadius: '10px',
                        backgroundColor: 'rgba(255, 204, 51, 0.15)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mb: 1.8,
                      }}
                    >
                      <Zap size={22} color="#FFCC33" />
                    </Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#FFCC33', mb: 0.8 }}>
                      Build Fearlessly
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.85)', lineHeight: 1.5, fontSize: '0.875rem' }}>
                      Turn ideas into real applications and projects.
                    </Typography>
                  </Paper>
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 2.5,
                      height: '100%',
                      borderRadius: '14px',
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
                        width: 42,
                        height: 42,
                        borderRadius: '10px',
                        backgroundColor: 'rgba(255, 204, 51, 0.15)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mb: 1.8,
                      }}
                    >
                      <Award size={22} color="#FFCC33" />
                    </Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#FFCC33', mb: 0.8 }}>
                      Grow Together
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.85)', lineHeight: 1.5, fontSize: '0.875rem' }}>
                      Accelerate through mentorship, community, and practice.
                    </Typography>
                  </Paper>
                </Grid>
              </Grid>
            </motion.div>
          </Grid>

          {/* Right Column: High Quality Robot Image */}
          <Grid size={{ xs: 12, lg: 5.5 }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Box
                sx={{
                  position: 'relative',
                  borderRadius: '20px',
                  overflow: 'hidden',
                  boxShadow: '0 20px 50px rgba(13, 68, 59, 0.2)',
                  border: '3px solid #FFFFFF',
                }}
              >
                <Box
                  component="img"
                  src="/tech_robot_about.jpg"
                  alt="NextGen Academy - Technology Robot"
                  sx={{
                    width: '100%',
                    height: { xs: 320, sm: 420, md: 480 },
                    objectFit: 'cover',
                    display: 'block',
                    transition: 'transform 0.5s ease',
                    '&:hover': {
                      transform: 'scale(1.03)',
                    },
                  }}
                />
                {/* Floating Overlay Badge */}
                <Box
                  sx={{
                    position: 'absolute',
                    bottom: 24,
                    left: 24,
                    right: 24,
                    backgroundColor: 'rgba(26, 26, 26, 0.92)',
                    backdropFilter: 'blur(10px)',
                    p: 2.5,
                    borderRadius: '14px',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)',
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Box
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: '50%',
                        backgroundColor: '#FFCC33',
                        color: '#1A1A1A',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 800,
                      }}
                    >
                      ✓
                    </Box>
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#FFFFFF' }}>
                        100% Live Real-World Engineering Projects
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.75)', fontWeight: 600 }}>
                        Full Stack • Web • AI Assistance • Soft Skills
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </Box>
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
