'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Box, Container, Typography, Button, Grid, Chip, Paper, useTheme } from '@mui/material';
import { motion, useInView, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, ShieldCheck, Zap, Award, GraduationCap, BookOpen, Building2, Star } from 'lucide-react';
import { useColorMode } from '@/theme/ThemeRegistry';

// Animated Count-Up Number Component
function AnimatedCounter({ target, suffix = '', prefix = '', decimals = 0 }: { target: number; suffix?: string; prefix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const spring = useSpring(0, { duration: 2500, bounce: 0 });

  useEffect(() => {
    if (isInView) {
      spring.set(target);
    }
  }, [isInView, spring, target]);

  const display = useTransform(spring, (latest) =>
    `${prefix}${latest.toFixed(decimals)}${suffix}`
  );

  return <motion.span ref={ref}>{display}</motion.span>;
}

interface HeroSectionProps {
  onOpenEnrollModal: (courseId?: string) => void;
}

export default function HeroSection({ onOpenEnrollModal }: HeroSectionProps) {
  const theme = useTheme();
  const { mode } = useColorMode();
  const isDark = mode === 'dark';

  const [activeTech, setActiveTech] = useState<string | null>(null);

  // Outer circular tech nodes for the orbital hub
  const techNodes = [
    { name: 'Next.js', angle: 0 },
    { name: 'AWS', angle: 45 },
    { name: 'React', angle: 90 },
    { name: 'Kotlin', angle: 135 },
    { name: 'Python', angle: 180 },
    { name: 'Vue.js', angle: 225 },
    { name: 'Java', angle: 270 },
    { name: 'Selenium', angle: 315 },
  ];

  // Statistics cards data with numeric targets for smooth counter animation
  const statsData = [
    { label: 'Students Trained & Placed', numericValue: 15, suffix: 'k+', prefix: '', decimals: 0, icon: GraduationCap },
    { label: 'Courses Offered', numericValue: 50, suffix: '+', prefix: '', decimals: 0, icon: BookOpen },
    { label: 'Hiring Company Partners', numericValue: 450, suffix: '+', prefix: '', decimals: 0, icon: Building2 },
    { label: 'Google & Student Rating', numericValue: 4.9, suffix: '', prefix: '', decimals: 1, icon: Star },
  ];

  return (
    <>
      <Box
        sx={{
          position: 'relative',
          minHeight: { xs: 'auto', md: 'calc(100vh - 75px)', lg: '850px' },
          display: 'flex',
          alignItems: 'center',
          pt: { xs: 8, md: 12, lg: 14 },
          pb: { xs: 9, md: 13, lg: 15 },
          overflow: 'hidden',
          backgroundColor: '#040217',
          backgroundImage: 'linear-gradient(180deg, rgba(4, 2, 23, 0.88) 0%, rgba(4, 2, 23, 0.82) 50%, rgba(4, 2, 23, 0.96) 100%), url("/Images/image.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          color: '#FFFFFF',
        }}
      >
        {/* Subtle Ambient Glow Effects over the Image */}
        <Box
          sx={{
            position: 'absolute',
            top: '-10%',
            left: '20%',
            width: 500,
            height: 500,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(168, 85, 247, 0.25) 0%, rgba(147, 51, 234, 0.08) 50%, transparent 80%)',
            filter: 'blur(90px)',
            pointerEvents: 'none',
          }}
        />

        <Container maxWidth="xl" sx={{ px: { xs: 4, sm: 8, md: 12, lg: 16 }, position: 'relative', zIndex: 2, width: '100%' }}>
          <Grid container spacing={5} sx={{ alignItems: 'center' }}>
            {/* Left Side Content */}
            <Grid size={{ xs: 12, lg: 6.5 }}>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                {/* Badge */}
                <Box sx={{ mb: 2.5 }}>
                  <Chip
                    icon={
                      <Box
                        sx={{
                          width: 7,
                          height: 7,
                          borderRadius: '50%',
                          backgroundColor: '#C084FC',
                          boxShadow: '0 0 8px #C084FC',
                          ml: 1,
                        }}
                      />
                    }
                    label="NEXTGEN ACADEMY • LEARN. BUILD. GROW."
                    sx={{
                      px: 1.2,
                      py: 1.8,
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      letterSpacing: '0.08em',
                      borderRadius: '50px',
                      backgroundColor: 'rgba(20, 10, 50, 0.75)',
                      color: '#D8B4FE',
                      border: '1px solid rgba(168, 85, 247, 0.35)',
                      backdropFilter: 'blur(8px)',
                    }}
                  />
                </Box>

                {/* Headline */}
                <Typography
                  variant="h1"
                  sx={{
                    fontSize: { xs: '2.1rem', sm: '2.8rem', md: '3.4rem' },
                    fontWeight: 700,
                    letterSpacing: '-0.015em',
                    lineHeight: 1.18,
                    mb: 2.5,
                    color: '#FFFFFF',
                    fontFamily: "'Inter', 'Inter Fallback', sans-serif",
                  }}
                >
                  Build the Skills. Build the{' '}
                  <Box
                    component="span"
                    sx={{
                      color: '#FFCC33',
                      display: 'inline-block',
                      fontWeight: 700,
                    }}
                  >
                    Future.
                  </Box>
                  <Box
                    component="span"
                    sx={{
                      display: 'block',
                      mt: 1,
                      fontSize: { xs: '1.25rem', sm: '1.5rem', md: '1.85rem' },
                      fontWeight: 600,
                      color: '#FFFFFF',
                      letterSpacing: '-0.01em',
                    }}
                  >
                    Your Journey Into Technology{' '}
                    <Box
                      component="span"
                      sx={{
                        color: '#FFCC33',
                        display: 'inline-block',
                      }}
                    >
                      Starts Here.
                    </Box>
                  </Box>
                </Typography>

                {/* Secondary Description */}
                <Box sx={{ maxWidth: 580, mb: 3.5, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  <Typography
                    variant="body1"
                    sx={{
                      fontSize: { xs: '0.875rem', md: '0.95rem' },
                      color: '#CBD5E1',
                      lineHeight: 1.6,
                      fontWeight: 600,
                    }}
                  >
                    Master modern technologies through practical, project-based training in Full Stack Development, AI, Frontend and Backend Development and more.
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      fontSize: { xs: '0.875rem', md: '0.95rem' },
                      color: '#CBD5E1',
                      lineHeight: 1.6,
                      fontWeight: 600,
                    }}
                  >
                    Whether you&apos;re starting from scratch or looking to upgrade your existing skills, our courses are designed to help you learn, build and grow with confidence.
                  </Typography>
                </Box>

                {/* Action Buttons */}
                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 5 }}>
                  <Button
                    variant="contained"
                    size="large"
                    endIcon={<ArrowRight size={18} color="#FFCC33" />}
                    onClick={() => onOpenEnrollModal()}
                    sx={{
                      py: 1.4,
                      px: 3.5,
                      fontSize: '0.975rem',
                      fontWeight: 700,
                      borderRadius: '8px',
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
                    Start Your Journey
                  </Button>
                  <Button
                    variant="outlined"
                    size="large"
                    href="#courses"
                    sx={{
                      py: 1.5,
                      px: 3,
                      fontSize: '0.975rem',
                      fontWeight: 600,
                      borderRadius: '12px',
                      borderColor: 'rgba(168, 85, 247, 0.4)',
                      color: '#F8FAFC',
                      backgroundColor: 'rgba(20, 10, 50, 0.5)',
                      '&:hover': {
                        borderColor: '#C084FC',
                        backgroundColor: 'rgba(168, 85, 247, 0.15)',
                      },
                    }}
                  >
                    Explore Courses
                  </Button>
                </Box>

                {/* Trust Badges */}
                <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap', alignItems: 'center' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <ShieldCheck size={18} color="#00F5A0" />
                    <Typography variant="body2" sx={{ fontWeight: 600, color: '#E2E8F0', fontSize: '0.875rem' }}>
                      100% Placement Support
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Zap size={18} color="#FFB800" />
                    <Typography variant="body2" sx={{ fontWeight: 600, color: '#E2E8F0', fontSize: '0.875rem' }}>
                      0% Interest Monthly EMIs
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Award size={18} color="#00F2FE" />
                    <Typography variant="body2" sx={{ fontWeight: 600, color: '#E2E8F0', fontSize: '0.875rem' }}>
                      450+ Hiring Partners
                    </Typography>
                  </Box>
                </Box>
              </motion.div>
            </Grid>

            {/* Right Side Tech Orbital Graphic */}
            <Grid size={{ xs: 12, lg: 5.5 }}>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: [0, -12, 0, 10, 0],
                }}
                transition={{
                  opacity: { duration: 0.7, delay: 0.15 },
                  scale: { duration: 0.7, delay: 0.15 },
                  y: { repeat: Infinity, duration: 6, ease: 'easeInOut' },
                }}
              >
                <Box
                  sx={{
                    position: 'relative',
                    width: { xs: 280, sm: 340, md: 380 },
                    height: { xs: 280, sm: 340, md: 380 },
                    mx: 'auto',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {/* Orbital Radar Rings */}
                  <Box
                    sx={{
                      position: 'absolute',
                      width: '100%',
                      height: '100%',
                      borderRadius: '50%',
                      border: '1.5px dashed rgba(168, 85, 247, 0.35)',
                      animation: 'spin 35s linear infinite',
                      '@keyframes spin': {
                        '0%': { transform: 'rotate(0deg)' },
                        '100%': { transform: 'rotate(360deg)' },
                      },
                    }}
                  />
                  <Box
                    sx={{
                      position: 'absolute',
                      width: '72%',
                      height: '72%',
                      borderRadius: '50%',
                      border: '1px solid rgba(168, 85, 247, 0.22)',
                      animation: 'spinReverse 25s linear infinite',
                      '@keyframes spinReverse': {
                        '0%': { transform: 'rotate(360deg)' },
                        '100%': { transform: 'rotate(0deg)' },
                      },
                    }}
                  />

                  {/* Central Circle Core ("OUR TECH") */}
                  <motion.div
                    animate={{
                      scale: [1, 1.04, 1],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 3.5,
                      ease: 'easeInOut',
                    }}
                    style={{ zIndex: 15 }}
                  >
                    <Paper
                      elevation={20}
                      sx={{
                        width: { xs: 105, sm: 135 },
                        height: { xs: 105, sm: 135 },
                        borderRadius: '50%',
                        backgroundColor: '#FFFFFF',
                        color: '#0B0F19',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 0 45px rgba(168, 85, 247, 0.6)',
                        textAlign: 'center',
                        p: 1.5,
                        border: '3px solid #C084FC',
                      }}
                    >
                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: 800,
                          fontSize: { xs: '0.95rem', sm: '1.15rem' },
                          lineHeight: 1.1,
                          letterSpacing: '0.04em',
                          color: '#0B0F19',
                        }}
                      >
                        OUR <br />
                        <span style={{ color: '#7E22CE' }}>TECH</span>
                      </Typography>

                      {/* Indicator Dots */}
                      <Box sx={{ display: 'flex', gap: 0.5, mt: 0.8 }}>
                        {[...Array(5)].map((_, i) => (
                          <Box
                            key={i}
                            sx={{
                              width: 5,
                              height: 5,
                              borderRadius: '50%',
                              backgroundColor: '#9333EA',
                              opacity: i === 2 ? 1 : 0.5,
                            }}
                          />
                        ))}
                      </Box>
                    </Paper>
                  </motion.div>

                  {/* Outer Orbiting Container for Tech Nodes */}
                  <Box
                    sx={{
                      position: 'absolute',
                      width: '100%',
                      height: '100%',
                      top: 0,
                      left: 0,
                      animation: 'orbitRotate 28s linear infinite',
                      pointerEvents: 'none',
                      '@keyframes orbitRotate': {
                        '0%': { transform: 'rotate(0deg)' },
                        '100%': { transform: 'rotate(360deg)' },
                      },
                      '&:hover': {
                        animationPlayState: 'paused',
                      },
                    }}
                  >
                    {techNodes.map((node) => {
                      const radius = 135;
                      const radians = (node.angle * Math.PI) / 180;
                      const x = Math.cos(radians) * radius;
                      const y = Math.sin(radians) * radius;

                      return (
                        <Box
                          key={node.name}
                          sx={{
                            position: 'absolute',
                            left: `calc(50% + ${x}px - 31px)`,
                            top: `calc(50% + ${y}px - 31px)`,
                            pointerEvents: 'auto',
                            animation: 'counterRotate 28s linear infinite',
                            '@keyframes counterRotate': {
                              '0%': { transform: 'rotate(0deg)' },
                              '100%': { transform: 'rotate(-360deg)' },
                            },
                          }}
                        >
                          <motion.div whileHover={{ scale: 1.2 }}>
                            <Paper
                              elevation={6}
                              onMouseEnter={() => setActiveTech(node.name)}
                              onMouseLeave={() => setActiveTech(null)}
                              sx={{
                                width: { xs: 52, sm: 62 },
                                height: { xs: 52, sm: 62 },
                                borderRadius: '50%',
                                backgroundColor: '#FFFFFF',
                                color: '#0B0F19',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontWeight: 700,
                                fontSize: { xs: '0.7rem', sm: '0.8rem' },
                                textAlign: 'center',
                                boxShadow: '0 6px 20px rgba(0, 0, 0, 0.35)',
                                border: activeTech === node.name ? '2.5px solid #FFCC33' : '2px solid #C084FC',
                                transition: 'all 0.25s ease',
                                cursor: 'pointer',
                              }}
                            >
                              {node.name}
                            </Paper>
                          </motion.div>
                        </Box>
                      );
                    })}
                  </Box>
                </Box>
              </motion.div>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </>
  );
}

