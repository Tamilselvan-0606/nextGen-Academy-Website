'use client';

import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Slider,
  Chip,
  Avatar,
  Rating,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  useTheme,
} from '@mui/material';
import { motion } from 'framer-motion';
import { TrendingUp, Sparkles, Rocket, Search, Code, CheckCircle, BookOpen, Laptop, Wrench, Users, ArrowRight, ChevronDown, HelpCircle } from 'lucide-react';
import { ACADEMY_STATS, HIRING_PARTNERS, TESTIMONIALS, FAQS } from '@/data/academyData';
import { useColorMode } from '@/theme/ThemeRegistry';

export default function ExperienceSection() {
  const theme = useTheme();
  const { mode } = useColorMode();
  const isDark = mode === 'dark';

  const [currentSalary, setCurrentSalary] = useState<number>(4); // in LPA

  // Average NextGen graduate receives 180% to 220% hike
  const projectedSalary = Math.round(currentSalary * 2.8 * 10) / 10;
  const salaryHike = Math.round(((projectedSalary - currentSalary) / currentSalary) * 100);

  return (
    <>
      {/* WHAT YOU'LL EXPERIENCE / STRUCTURED LEARNING SECTION (Purple Theme BG) */}
      <Box
        id="methodology"
        sx={{
          py: { xs: 8, md: 12 },
          background: 'linear-gradient(135deg, #120A2B 0%, #1A1736 50%, #0D061F 100%)',
          color: '#FFFFFF',
        }}
      >
        <Container maxWidth="xl" sx={{ px: { xs: 4, sm: 8, md: 12, lg: 16 } }}>
          {/* Header */}
          <Box sx={{ textAlign: 'center', maxWidth: 850, mx: 'auto', mb: 7 }}>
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
              More Than Just{' '}
              <Box component="span" sx={{ color: '#FFCC33' }}>
                Classroom Training.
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
            <Typography variant="body1" sx={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '1.05rem', lineHeight: 1.7, maxWidth: 780, mx: 'auto' }}>
              At NextGen Academy, learning doesn&apos;t stop when the class ends. We create an environment where you can learn, practice, build, experiment, get guidance, and grow at every stage of your journey.
            </Typography>
          </Box>

          {/* Main Structured Learning Feature Showcase Box */}
          <Paper
            elevation={8}
            sx={{
              p: { xs: 3.5, sm: 5, md: 6 },
              borderRadius: '24px',
              backgroundColor: '#242424',
              color: '#FFFFFF',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              boxShadow: '0 16px 45px rgba(0, 0, 0, 0.45)',
            }}
          >
            <Grid container spacing={5} sx={{ alignItems: 'center' }}>
              {/* Left Column: Heading & Description */}
              <Grid size={{ xs: 12, lg: 6.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                  <Typography variant="h4" component="span" sx={{ fontSize: '2rem' }}>
                    📚
                  </Typography>
                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: 800,
                      color: '#FFFFFF',
                      fontSize: { xs: '1.5rem', sm: '1.9rem', md: '2.1rem' },
                    }}
                  >
                    Structured Learning
                  </Typography>
                </Box>

                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 700,
                    color: '#FFCC33',
                    mb: 2,
                    fontSize: { xs: '1.1rem', sm: '1.25rem' },
                  }}
                >
                  A Clear Path From Fundamentals to Advanced Skills
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    color: '#CBD5E1',
                    fontSize: { xs: '0.98rem', sm: '1.05rem' },
                    lineHeight: 1.75,
                    mb: 3,
                  }}
                >
                  Follow a carefully structured learning journey designed to take you from the basics to real-world development. Each concept builds on the previous one, helping you develop a strong technical foundation without feeling overwhelmed.
                </Typography>
              </Grid>

              {/* Right Column: "You'll experience" Cards List */}
              <Grid size={{ xs: 12, lg: 5.5 }}>
                <Box
                  sx={{
                    backgroundColor: '#1E1E1E',
                    p: { xs: 3, sm: 3.5 },
                    borderRadius: '16px',
                    border: '1px solid rgba(181, 96, 248, 0.25)',
                    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.3)',
                  }}
                >
                  <Typography
                    variant="subtitle1"
                    sx={{
                      fontWeight: 800,
                      color: '#FFCC33',
                      mb: 2.5,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                      fontSize: '1.08rem',
                    }}
                  >
                    <Sparkles size={20} color="#FFCC33" />
                    You&apos;ll experience:
                  </Typography>

                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.8 }}>
                    {[
                      'Step-by-step curriculum',
                      'Beginner-friendly fundamentals',
                      'Advanced concepts',
                      'Technology-focused modules',
                      'Practical learning progression',
                    ].map((item, i) => (
                      <Box
                        key={i}
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 1.5,
                          p: 1.2,
                          px: 1.8,
                          borderRadius: '10px',
                          backgroundColor: 'rgba(181, 96, 248, 0.08)',
                          border: '1px solid rgba(181, 96, 248, 0.18)',
                          transition: 'all 0.2s ease',
                          '&:hover': {
                            backgroundColor: 'rgba(181, 96, 248, 0.15)',
                            transform: 'translateX(4px)',
                          },
                        }}
                      >
                        <Box
                          sx={{
                            width: 24,
                            height: 24,
                            borderRadius: '50%',
                            backgroundColor: '#B560F8',
                            color: '#FFFFFF',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                            fontWeight: 800,
                            fontSize: '0.75rem',
                          }}
                        >
                          ✓
                        </Box>
                        <Typography
                          variant="body1"
                          sx={{
                            fontWeight: 700,
                            color: '#FFFFFF',
                            fontSize: { xs: '0.92rem', sm: '1rem' },
                          }}
                        >
                          {item}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </Paper>

          {/* 4-Column Feature Experience Cards Grid */}
          <Grid container spacing={3.5} sx={{ mt: 5 }}>
            {[
              {
                icon: BookOpen,
                emoji: '📚',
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
                emoji: '💻',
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
                emoji: '🛠',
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
                emoji: '🤝',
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
                    elevation={6}
                    sx={{
                      p: 3.5,
                      borderRadius: '20px',
                      backgroundColor: '#242424',
                      color: '#FFFFFF',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      boxShadow: '0 12px 35px rgba(0, 0, 0, 0.4)',
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      transition: 'border-color 0.25s ease',
                      '&:hover': {
                        borderColor: '#FFCC33',
                      },
                    }}
                  >
                    {/* Icon Header */}
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                      <Box
                        sx={{
                          width: 44,
                          height: 44,
                          borderRadius: '12px',
                          backgroundColor: 'rgba(255, 204, 51, 0.15)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <IconComp size={24} color="#FFCC33" />
                      </Box>
                      <Typography variant="h5" component="span">
                        {col.emoji}
                      </Typography>
                    </Box>

                    {/* Card Title */}
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 800,
                        color: '#FFFFFF',
                        fontSize: '1.2rem',
                        mb: 2,
                      }}
                    >
                      {col.title}
                    </Typography>

                    {/* Detailed Content Points */}
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.2, mt: 'auto', pt: 2, borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}>
                      {col.points.map((pt, pIdx) => (
                        <Box key={pIdx} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                          <Box
                            component="span"
                            sx={{
                              color: '#C084FC',
                              fontWeight: 900,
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
                              color: '#CBD5E1',
                              fontWeight: 600,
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
      <Box id="faq" sx={{ py: { xs: 8, md: 12 }, backgroundColor: '#1A1A1A', color: '#FFFFFF', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
        <Container maxWidth="lg" sx={{ px: { xs: 4, sm: 8, md: 10 } }}>
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography
              variant="h2"
              sx={{
                fontWeight: 800,
                fontSize: { xs: '2.2rem', sm: '2.8rem', md: '3.2rem' },
                mb: 1.5,
                color: '#FFFFFF',
                fontFamily: "'Inter', 'Inter Fallback', sans-serif",
              }}
            >
              Frequently Asked{' '}
              <Box component="span" sx={{ color: '#FFCC33' }}>
                Questions
              </Box>
            </Typography>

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
              sx={{
                color: '#94A3B8',
                fontSize: { xs: '1rem', md: '1.1rem' },
                maxWidth: 680,
                mx: 'auto',
                lineHeight: 1.6,
              }}
            >
              Got questions before you take the next leap in your tech career? Here are answers to what learners ask us most.
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {FAQS.map((faq, index) => (
              <Accordion
                key={index}
                disableGutters
                elevation={0}
                sx={{
                  backgroundColor: '#161424',
                  borderRadius: '12px !important',
                  border: '1px solid rgba(181, 96, 248, 0.25)',
                  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.4)',
                  overflow: 'hidden',
                  transition: 'all 0.25s ease',
                  '&:before': { display: 'none' },
                  '&:hover': {
                    borderColor: '#C084FC',
                    boxShadow: '0 10px 30px rgba(181, 96, 248, 0.2)',
                  },
                  '&.Mui-expanded': {
                    borderColor: '#FFCC33',
                    boxShadow: '0 10px 32px rgba(255, 204, 51, 0.15)',
                  },
                }}
              >
                <AccordionSummary
                  expandIcon={<ChevronDown size={20} color="#FFCC33" />}
                  sx={{
                    px: { xs: 2.5, sm: 3.5 },
                    py: 1,
                    '& .MuiAccordionSummary-content': {
                      my: 1.2,
                    },
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box
                      sx={{
                        width: 32,
                        height: 32,
                        borderRadius: '8px',
                        backgroundColor: 'rgba(255, 204, 51, 0.12)',
                        color: '#FFCC33',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 800,
                        fontSize: '0.85rem',
                        flexShrink: 0,
                      }}
                    >
                      Q{index + 1}
                    </Box>
                    <Typography
                      variant="subtitle1"
                      sx={{
                        fontWeight: 700,
                        color: '#FFFFFF',
                        fontSize: { xs: '1rem', sm: '1.08rem' },
                      }}
                    >
                      {faq.question}
                    </Typography>
                  </Box>
                </AccordionSummary>
                <AccordionDetails
                  sx={{
                    px: { xs: 2.5, sm: 3.5 },
                    pt: 0.5,
                    pb: 3,
                    borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                  }}
                >
                  <Typography
                    variant="body1"
                    sx={{
                      color: '#E2E8F0',
                      lineHeight: 1.7,
                      fontSize: { xs: '0.92rem', sm: '0.98rem' },
                      pl: { sm: 6 },
                    }}
                  >
                    {faq.answer}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </Box>
        </Container>
      </Box>
    </>
  );
}
