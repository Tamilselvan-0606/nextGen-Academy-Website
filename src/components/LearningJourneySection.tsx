'use client';

import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Dialog,
  DialogContent,
  IconButton,
  Button,
} from '@mui/material';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Code2,
  Layers,
  FolderGit2,
  Trophy,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  X,
} from 'lucide-react';

interface JourneyStep {
  step: string;
  title: string;
  description: string;
  icon: React.ElementType;
  iconColor: string;
  iconBg: string;
  details: string[];
}

const TIMELINE_STEPS: JourneyStep[] = [
  {
    step: '01',
    title: 'Learn',
    description: 'Understand the fundamentals with structured 100% live interactive classes.',
    icon: BookOpen,
    iconColor: '#bd9c18',
    iconBg: 'rgba(11, 36, 113, 0.1)',
    details: [
      'Concept-first live classes led by experienced industry engineers',
      'Small batch sizes with real-time doubt resolution and personal attention',
      'Recorded session backups and structured notes for anytime revision',
    ],
  },
  {
    step: '02',
    title: 'Practice',
    description: 'Strengthen your skills through real-world exercises and code drills.',
    icon: Code2,
    iconColor: '#15803D',
    iconBg: 'rgba(21, 128, 61, 0.1)',
    details: [
      'Daily hands-on coding assignments and debugging challenges',
      'Guided lab exercises designed around real workplace scenarios',
      'Weekly progress check-ins and personalized mentor feedback',
    ],
  },
  {
    step: '03',
    title: 'Build',
    description: 'Create real-world production-grade SaaS applications and automated test suites.',
    icon: Layers,
    iconColor: '#EA580C',
    iconBg: 'rgba(234, 88, 12, 0.1)',
    details: [
      'End-to-end capstone applications built from scratch to deployment',
      'Clean architecture, API integration, and industry best practices',
      'Code reviews conducted by senior developers to sharpen code quality',
    ],
  },
  {
    step: '04',
    title: 'Showcase',
    description: 'Build your portfolio and GitHub profile to impress recruiters.',
    icon: FolderGit2,
    iconColor: '#7E22CE',
    iconBg: 'rgba(126, 34, 206, 0.1)',
    details: [
      'Curated GitHub repositories with clear READMEs and live project demos',
      'Personal portfolio website highlighting your technical strengths',
      'Project presentation coaching so you explain your work with confidence',
    ],
  },
  {
    step: '05',
    title: 'Prepare',
    description: 'Work on mock technical interviews, system design drills, and ATS resumes.',
    icon: Trophy,
    iconColor: '#0284C7',
    iconBg: 'rgba(2, 132, 199, 0.1)',
    details: [
      'ATS-optimized resume crafting and LinkedIn profile positioning',
      '1-on-1 technical & HR mock interviews with detailed scorecards',
      'DSA problem solving, aptitude prep, and communication polishing',
    ],
  },
  {
    step: '06',
    title: 'Grow',
    description: 'Continue learning, land high-paying roles, and accelerate your tech career.',
    icon: TrendingUp,
    iconColor: '#bd9c18',
    iconBg: 'rgba(11, 36, 113, 0.1)',
    details: [
      'Dedicated placement drives and referrals with hiring partners',
      'Continuous career mentorship even after you start your first role',
      'Lifelong alumni network and upskilling resources as tech evolves',
    ],
  },
];

export default function LearningJourneySection() {
  const [selectedStep, setSelectedStep] = useState<JourneyStep | null>(null);

  return (
    <>
      <Box
        id="sandbox"
        component="section"
        sx={{
          py: { xs: 8, md: 11 },
          backgroundColor: '#F8FAFC',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Container maxWidth="xl" sx={{ px: { xs: 3, sm: 5, md: 7, lg: 8 } }}>
          {/* Section Header matching Hero Section Typography & Colors */}
          <Box sx={{ textAlign: 'center', maxWidth: 680, mx: 'auto', mb: { xs: 5, md: 6.5 } }}>
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1.2,
                mb: 1.5,
              }}
            >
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
                FROM BEGINNER TO BUILDER
              </Typography>
            </Box>

            <Typography
              variant="h2"
              sx={{
                fontWeight: 700,
                fontSize: { xs: '1.95rem', sm: '2.5rem', md: '2.9rem' },
                lineHeight: 1.15,
                letterSpacing: '-0.02em',
                color: '#0A0A0A',
                mb: 1.5,
                fontFamily: "'Inter', 'Inter Fallback', sans-serif",
              }}
            >
              Learning{' '}
              <Box component="span" sx={{ color: '#bd9c18' }}>
                Journey.
              </Box>
            </Typography>

            <Typography
              variant="body1"
              sx={{
                color: '#475569',
                fontSize: { xs: '0.95rem', md: '1.02rem' },
                fontWeight: 500,
                lineHeight: 1.65,
              }}
            >
              A structured six-step roadmap taking you from core fundamentals to your dream tech role.
            </Typography>
          </Box>

          {/* Horizontal Cards Grid matching Reference UI */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                sm: 'repeat(2, 1fr)',
                md: 'repeat(3, 1fr)',
                lg: 'repeat(6, 1fr)',
              },
              gap: 2.5,
            }}
          >
            {TIMELINE_STEPS.map((stepItem, index) => {
              const IconComp = stepItem.icon;

              return (
                <Box
                  key={stepItem.step}
                  component={motion.div}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  onClick={() => setSelectedStep(stepItem)}
                  sx={{
                    backgroundColor: '#FFFFFF',
                    borderRadius: '14px',
                    border: '1px solid #E2E8F0',
                    px: 2.5,
                    py: 3.5,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    cursor: 'pointer',
                    boxShadow: '0 6px 20px rgba(15, 23, 42, 0.04)',
                    transition: 'transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      bordercolor: '#bd9c18',
                      boxShadow: '0 14px 32px rgba(11, 36, 113, 0.1)',
                    },
                    '&:hover .journey-arrow': {
                      transform: 'translateX(4px)',
                    },
                  }}
                >
                  {/* Pastel Circular Icon */}
                  <Box
                    sx={{
                      width: 56,
                      height: 56,
                      borderRadius: '50%',
                      backgroundColor: stepItem.iconBg,
                      color: stepItem.iconColor,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mb: 2.2,
                      flexShrink: 0,
                    }}
                  >
                    <IconComp size={24} strokeWidth={1.8} />
                  </Box>

                  {/* Title */}
                  <Typography
                    variant="h6"
                    sx={{
                      fontFamily: "'Inter', 'Inter Fallback', sans-serif",
                      fontWeight: 700,
                      fontSize: '1.05rem',
                      color: '#0A0A0A',
                      mb: 1,
                    }}
                  >
                    {stepItem.title}
                  </Typography>

                  {/* Short Description */}
                  <Typography
                    variant="body2"
                    sx={{
                      fontFamily: "'Inter', 'Inter Fallback', sans-serif",
                      fontSize: '0.86rem',
                      lineHeight: 1.55,
                      color: '#475569',
                      fontWeight: 500,
                      mb: 2.5,
                      flexGrow: 1,
                    }}
                  >
                    {stepItem.description}
                  </Typography>

                  {/* Centered Learn More Link */}
                  <Box
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 0.6,
                      color: '#bd9c18',
                      fontFamily: "'Inter', 'Inter Fallback', sans-serif",
                      fontSize: '0.86rem',
                      fontWeight: 600,
                      mt: 'auto',
                    }}
                  >
                    <span>Learn More</span>
                    <ArrowRight
                      size={15}
                      className="journey-arrow"
                      style={{ transition: 'transform 0.2s ease' }}
                    />
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Container>
      </Box>

      {/* Step Details Modal */}
      <Dialog
        open={Boolean(selectedStep)}
        onClose={() => setSelectedStep(null)}
        maxWidth="sm"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              borderRadius: '16px',
              backgroundColor: '#FFFFFF',
              color: '#0A0A0A',
              border: '1px solid #E2E8F0',
              boxShadow: '0 24px 60px rgba(15, 23, 42, 0.2)',
              overflow: 'hidden',
            },
          },
        }}
      >
        {selectedStep && (
          <>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                px: 3,
                py: 2.5,
                backgroundColor: '#1a1a1a',
                color: '#FFFFFF',
              }}
            >
              <Box>
                <Typography
                  variant="overline"
                  sx={{
                    color: '#bd9c18',
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    fontSize: '0.72rem',
                    display: 'block',
                  }}
                >
                  STEP {selectedStep.step} • LEARNING JOURNEY
                </Typography>
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 700,
                    fontFamily: "'Inter', 'Inter Fallback', sans-serif",
                    color: '#FFFFFF',
                  }}
                >
                  {selectedStep.title}
                </Typography>
              </Box>
              <IconButton onClick={() => setSelectedStep(null)} sx={{ color: '#FFFFFF' }}>
                <X size={20} />
              </IconButton>
            </Box>

            <DialogContent sx={{ p: 3.5 }}>
              <Typography variant="body1" sx={{ color: '#475569', lineHeight: 1.7, mb: 2.5, fontWeight: 500 }}>
                {selectedStep.description}
              </Typography>

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.2, mb: 3 }}>
                {selectedStep.details.map((detail, idx) => (
                  <Box key={idx} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.2 }}>
                    <CheckCircle2 size={17} color="#bd9c18" style={{ marginTop: 2, flexShrink: 0 }} />
                    <Typography variant="body2" sx={{ color: '#1E293B', fontWeight: 500, lineHeight: 1.55 }}>
                      {detail}
                    </Typography>
                  </Box>
                ))}
              </Box>

              <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                <Button
                  variant="contained"
                  href="#courses"
                  disableElevation
                  onClick={() => setSelectedStep(null)}
                  endIcon={<ArrowRight size={16} />}
                  sx={{
                    background: '#1a1a1a',
                    backgroundColor: '#1a1a1a',
                    color: '#FFFFFF',
                    borderRadius: '8px',
                    fontWeight: 600,
                    textTransform: 'none',
                    px: 3,
                    py: 1,
                    '&:hover': {
                      background: '#2a2a2a',
                      backgroundColor: '#2a2a2a',
                    },
                  }}
                >
                  Explore Courses
                </Button>
              </Box>
            </DialogContent>
          </>
        )}
      </Dialog>
    </>
  );
}
