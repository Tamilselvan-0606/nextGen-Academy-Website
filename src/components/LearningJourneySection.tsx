'use client';

import React from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Chip,
} from '@mui/material';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Code2,
  Layers,
  FolderGit2,
  Trophy,
  TrendingUp,
  ArrowDown,
} from 'lucide-react';
import { useColorMode } from '@/theme/ThemeRegistry';

export default function LearningJourneySection() {
  const { mode } = useColorMode();
  const isDark = mode === 'dark';

  const timelineSteps = [
    {
      step: '01',
      title: 'Learn',
      description: 'Understand the fundamentals with structured 100% live interactive classes.',
      icon: BookOpen,
    },
    {
      step: '02',
      title: 'Practice',
      description: 'Strengthen your skills through real-world exercises and code drills.',
      icon: Code2,
    },
    {
      step: '03',
      title: 'Build',
      description: 'Create real-world production-grade SaaS applications and automated test suites.',
      icon: Layers,
    },
    {
      step: '04',
      title: 'Showcase',
      description: 'Build your portfolio and GitHub profile to impress recruiters.',
      icon: FolderGit2,
    },
    {
      step: '05',
      title: 'Prepare',
      description: 'Work on mock technical interviews, system design drills, and ATS resumes.',
      icon: Trophy,
    },
    {
      step: '06',
      title: 'Grow',
      description: 'Continue learning, land high-paying roles, and accelerate your tech career.',
      icon: TrendingUp,
    },
  ];

  return (
    <Box
      id="sandbox"
      sx={{
        py: { xs: 8, md: 12 },
        background: 'linear-gradient(135deg, #120A2B 0%, #1A1736 50%, #0D061F 100%)',
        color: '#FFFFFF',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="xl" sx={{ px: { xs: 4, sm: 8, md: 12, lg: 16 } }}>
        {/* Dual-Tone Main Title Header */}
        <Box sx={{ textAlign: 'center', maxWidth: 850, mx: 'auto', mb: 8 }}>
          <Typography
            variant="h2"
            sx={{
              fontWeight: 800,
              fontSize: { xs: '2.2rem', sm: '2.8rem', md: '3.4rem' },
              mb: 1.5,
              color: '#FFFFFF',
              fontFamily: "'Inter', 'Inter Fallback', sans-serif",
            }}
          >
            Learning{' '}
            <Box component="span" sx={{ color: '#FFCC33' }}>
              Journey
            </Box>
          </Typography>

          {/* Gold Underline Accent Bar */}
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
            variant="h5"
            sx={{
              fontWeight: 700,
              color: '#FFFFFF',
              fontSize: { xs: '1.2rem', md: '1.45rem' },
            }}
          >
            From Beginner to Builder
          </Typography>
        </Box>

        {/* Animated Timeline Grid Container */}
        <Box sx={{ position: 'relative', maxWidth: 900, mx: 'auto' }}>
          {timelineSteps.map((stepItem, index) => {
            const IconComp = stepItem.icon;
            const isLast = index === timelineSteps.length - 1;

            return (
              <React.Fragment key={stepItem.step}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Paper
                    elevation={8}
                    sx={{
                      p: { xs: 2.5, sm: 3.5 },
                      borderRadius: '20px',
                      backgroundColor: '#242424',
                      color: '#FFFFFF',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      boxShadow: '0 12px 35px rgba(0, 0, 0, 0.4)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: { xs: 2, sm: 3 },
                      transition: 'transform 0.3s ease, border-color 0.3s ease',
                      '&:hover': {
                        transform: 'translateY(-4px) scale(1.01)',
                        borderColor: '#FFCC33',
                      },
                    }}
                  >
                    {/* Step Number Badge */}
                    <Box
                      sx={{
                        width: { xs: 44, sm: 52 },
                        height: { xs: 44, sm: 52 },
                        minWidth: { xs: 44, sm: 52 },
                        borderRadius: '50%',
                        backgroundColor: 'rgba(181, 96, 248, 0.15)',
                        color: '#C084FC',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 900,
                        fontSize: { xs: '1.1rem', sm: '1.25rem' },
                        flexShrink: 0,
                        border: '1px solid rgba(181, 96, 248, 0.3)',
                      }}
                    >
                      {stepItem.step}
                    </Box>

                    {/* Step Content */}
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography
                        variant="h5"
                        sx={{
                          fontWeight: 800,
                          color: '#FFCC33',
                          fontSize: { xs: '1.2rem', sm: '1.45rem' },
                          mb: 0.5,
                        }}
                      >
                        {stepItem.title}
                      </Typography>
                      <Typography
                        variant="body1"
                        sx={{
                          color: '#CBD5E1',
                          fontSize: { xs: '0.9rem', sm: '1rem' },
                          fontWeight: 500,
                          lineHeight: 1.5,
                        }}
                      >
                        {stepItem.description}
                      </Typography>
                    </Box>

                    {/* Right Icon Badge */}
                    <Box
                      sx={{
                        width: { xs: 42, sm: 50 },
                        height: { xs: 42, sm: 50 },
                        borderRadius: '12px',
                        backgroundColor: 'rgba(255, 204, 51, 0.12)',
                        display: { xs: 'none', sm: 'flex' },
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        border: '1px solid rgba(255, 204, 51, 0.25)',
                      }}
                    >
                      <IconComp size={24} color="#FFCC33" />
                    </Box>
                  </Paper>
                </motion.div>

                {/* Animated Down Arrow Connector between steps */}
                {!isLast && (
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'center',
                      py: 1.8,
                    }}
                  >
                    <motion.div
                      animate={{ y: [0, 5, 0] }}
                      transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
                    >
                      <Box
                        sx={{
                          width: 36,
                          height: 36,
                          borderRadius: '50%',
                          backgroundColor: 'rgba(255, 204, 51, 0.12)',
                          border: '1.5px solid #FFCC33',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <ArrowDown size={20} color="#FFCC33" />
                      </Box>
                    </motion.div>
                  </Box>
                )}
              </React.Fragment>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
}
