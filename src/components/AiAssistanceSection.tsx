'use client';

import React from 'react';
import { Box, Container, Typography, Grid, Paper, Button, Chip } from '@mui/material';
import { ShieldCheck, Award, Zap, ArrowRight, UserCheck, Briefcase, FileCode2, MessagesSquare } from 'lucide-react';

interface AiAssistanceSectionProps {
  onOpenEnrollModal: (courseId?: string) => void;
}

export default function AiAssistanceSection({ onOpenEnrollModal }: AiAssistanceSectionProps) {
  return (
    <Box id="ai-assistance" sx={{ py: { xs: 8, md: 12 }, backgroundColor: '#1A1A1A', color: '#FFFFFF', borderTop: '1px solid rgba(255, 255, 255, 0.08)', borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>
      <Container maxWidth="xl" sx={{ px: { xs: 4, sm: 8, md: 12, lg: 16 } }}>
        <Grid container spacing={6} sx={{ alignItems: 'flex-start' }}>
          {/* Left Header Content */}
          <Grid size={{ xs: 12, lg: 5 }}>
            {/* Dual-Tone Main Title matching reference image */}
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
              A Smarter Way to{' '}
              <Box component="span" sx={{ color: '#FFCC33' }}>
                Learn Technology.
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
            <Typography variant="h6" sx={{ color: '#F1F5F9', mb: 2, fontWeight: 700, fontSize: '1.15rem' }}>
              Imagine having a learning companion available whenever you need one.
            </Typography>
            <Typography variant="body1" sx={{ color: '#94A3B8', mb: 4, fontWeight: 400, lineHeight: 1.7 }}>
              With NextGen Academy&apos;s AI-assisted learning experience, you can ask questions, explore concepts, troubleshoot code, generate ideas, and receive guidance throughout your development journey.
            </Typography>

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
              Explore AI Learning Hub
            </Button>
          </Grid>

          {/* Right Journey Stepper Flow */}
          <Grid size={{ xs: 12, lg: 7 }}>
            <Box sx={{ mb: 3 }}>
              <Typography
                variant="overline"
                sx={{
                  fontWeight: 800,
                  letterSpacing: '0.15em',
                  color: '#FFCC33',
                  fontSize: '0.85rem',
                  display: 'block',
                  mb: 0.5,
                }}
              >
                LEARNING JOURNEY STEPS
              </Typography>
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 900,
                  color: '#FFFFFF',
                  fontSize: { xs: '1.5rem', md: '1.8rem' },
                }}
              >
                Ask. Understand. Experiment. Build.
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              {[
                {
                  step: '01',
                  action: 'Ask',
                  desc: 'Get answers to your questions whenever you get stuck.',
                },
                {
                  step: '02',
                  action: 'Understand',
                  desc: 'Turn complicated concepts into simple, practical explanations.',
                },
                {
                  step: '03',
                  action: 'Experiment',
                  desc: 'Explore ideas, approaches, and solutions with AI.',
                },
                {
                  step: '04',
                  action: 'Build',
                  desc: "Apply what you've learned and turn ideas into real-world projects.",
                },
              ].map((item, idx) => (
                <Paper
                  key={idx}
                  elevation={6}
                  sx={{
                    p: 3,
                    borderRadius: '16px',
                    background: 'linear-gradient(135deg, #120A2B 0%, #1A1736 50%, #0D061F 100%)',
                    color: '#FFFFFF',
                    border: '1px solid rgba(181, 96, 248, 0.25)',
                    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.4)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2.5,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateX(6px)',
                      borderColor: '#FFCC33',
                    },
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 900,
                      color: '#C084FC',
                      fontSize: '1.25rem',
                      minWidth: 44,
                      width: 44,
                      height: 44,
                      borderRadius: '50%',
                      backgroundColor: 'rgba(181, 96, 248, 0.15)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      border: '1px solid rgba(181, 96, 248, 0.3)',
                    }}
                  >
                    {item.step}
                  </Typography>

                  <Box sx={{ flexGrow: 1 }}>
                    <Typography variant="h6" sx={{ fontWeight: 800, color: '#FFCC33', fontSize: '1.15rem', mb: 0.5 }}>
                      {item.action}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#CBD5E1', fontSize: '0.925rem', lineHeight: 1.5 }}>
                      {item.desc}
                    </Typography>
                  </Box>
                </Paper>
              ))}
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
