'use client';

import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Dialog,
  DialogContent,
  IconButton,
} from '@mui/material';
import { motion } from 'framer-motion';
import { PlayCircle, X, ArrowRight, Sparkles } from 'lucide-react';

interface HeroSectionProps {
  onOpenEnrollModal?: (courseId?: string) => void;
}

const STUDENT_AVATARS = [
  { src: '/Images/avatar-1.jpg', alt: 'NextGen Academy Student 1' },
  { src: '/Images/avatar-2.jpg', alt: 'NextGen Academy Student 2' },
  { src: '/Images/avatar-3.jpg', alt: 'NextGen Academy Student 3' },
];

export default function HeroSection({ onOpenEnrollModal }: HeroSectionProps) {
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <>
      <Box
        component="section"
        sx={{
          position: 'relative',
          width: '100%',
          minHeight: { xs: 'calc(100dvh - 80px)', md: 'calc(100dvh - 96px)' },
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
          backgroundColor: '#FFFFFF',
          backgroundImage: 'url("/Images/hero-student-v2.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: { xs: '72% top', sm: '65% top', md: 'center 15%' },
          backgroundRepeat: 'no-repeat',
          py: { xs: 7, md: 8 },
        }}
      >
        {/* Left-to-Right Soft White Readability Fade */}
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            background: {
              xs: 'linear-gradient(90deg, rgba(255, 255, 255, 0.96) 0%, rgba(255, 255, 255, 0.9) 55%, rgba(255, 255, 255, 0.55) 100%)',
              md: 'linear-gradient(90deg, rgba(255, 255, 255, 0.99) 0%, rgba(255, 255, 255, 0.96) 33%, rgba(255, 255, 255, 0.72) 48%, rgba(255, 255, 255, 0) 66%)',
            },
            pointerEvents: 'none',
            zIndex: 1,
          }}
        />

        <Container
          maxWidth="xl"
          sx={{
            px: { xs: 3, sm: 6, md: 10, lg: 12 },
            position: 'relative',
            zIndex: 2,
          }}
        >
          <Box sx={{ maxWidth: { xs: '100%', sm: 500, md: 560 } }}>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
            >
              {/* Eyebrow Label */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2, mb: 2 }}>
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
                  SHAPE YOUR FUTURE
                </Typography>
              </Box>

              {/* Main Headline */}
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: '2.35rem', sm: '3rem', md: '3.65rem' },
                  fontWeight: 700,
                  lineHeight: 1.08,
                  letterSpacing: '-0.025em',
                  color: '#0A0A0A',
                  mb: 1.5,
                  fontFamily: "'Inter', 'Inter Fallback', sans-serif",
                }}
              >
                Build the Skills.
                <Box
                  component="span"
                  sx={{
                    display: 'block',
                    color: '#bd9c18',
                    mt: 0.4,
                  }}
                >
                  Build the Future.
                </Box>
              </Typography>

              {/* Tagline */}
              <Typography
                variant="h2"
                sx={{
                  fontSize: { xs: '1.15rem', sm: '1.35rem', md: '1.55rem' },
                  fontWeight: 720,
                  lineHeight: 1.3,
                  letterSpacing: '-0.015em',
                  color: '#1E293B',
                  mb: 2,
                  fontFamily: "'Inter', 'Inter Fallback', sans-serif",
                }}
              >
                Your Journey Into Technology{' '}
                <Box component="span" sx={{ color: '#bd9c18' }}>
                  Starts Here.
                </Box>
              </Typography>

              {/* Subtitle */}
              <Typography
                variant="body1"
                sx={{
                  fontSize: { xs: '0.96rem', md: '1.05rem' },
                  color: '#475569',
                  lineHeight: 1.65,
                  fontWeight: 500,
                  mb: 4,
                  maxWidth: 470,
                }}
              >
                Expert guidance. Smart strategies. Personal attention.
                <br />
                Your success is our mission.
              </Typography>

              {/* CTA Buttons */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap', mb: 4.5 }}>
                <Button
                  variant="contained"
                  href="#courses"
                  disableElevation
                  sx={{
                    background: '#1a1a1a',
                    backgroundColor: '#1a1a1a',
                    color: '#FFFFFF',
                    fontWeight: 600,
                    fontSize: '0.95rem',
                    textTransform: 'none',
                    borderRadius: '8px',
                    px: 3.5,
                    py: 1.35,
                    boxShadow: '0 6px 18px rgba(0, 0, 0, 0.22)',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      background: '#2a2a2a',
                      backgroundColor: '#2a2a2a',
                      boxShadow: '0 8px 22px rgba(0, 0, 0, 0.32)',
                      transform: 'translateY(-1px)',
                    },
                  }}
                >
                  Explore Courses
                </Button>

                <Button
                  variant="outlined"
                  startIcon={<PlayCircle size={18} strokeWidth={2} />}
                  onClick={() => setVideoOpen(true)}
                  sx={{
                    backgroundColor: '#FFFFFF',
                    color: '#1E293B',
                    borderColor: '#CBD5E1',
                    fontWeight: 600,
                    fontSize: '0.95rem',
                    textTransform: 'none',
                    borderRadius: '8px',
                    px: 3,
                    py: 1.35,
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      backgroundColor: '#F8FAFC',
                      borderColor: '#bd9c18',
                      color: '#bd9c18',
                      boxShadow: '0 4px 14px rgba(189, 156, 24, 0.25)',
                      transform: 'translateY(-1px)',
                    },
                  }}
                >
                  Watch Video
                </Button>
              </Box>

              {/* Student Social Proof */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.6 }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  {STUDENT_AVATARS.map((avatar, index) => (
                    <Box
                      key={avatar.src}
                      component="img"
                      src={avatar.src}
                      alt={avatar.alt}
                      sx={{
                        width: 34,
                        height: 34,
                        borderRadius: '50%',
                        objectFit: 'cover',
                        border: '2px solid #FFFFFF',
                        ml: index === 0 ? 0 : '-10px',
                        boxShadow: '0 2px 6px rgba(15, 23, 42, 0.14)',
                        backgroundColor: '#E2E8F0',
                      }}
                    />
                  ))}
                </Box>
                <Typography
                  variant="body2"
                  sx={{
                    color: '#475569',
                    fontSize: '0.9rem',
                    fontWeight: 500,
                  }}
                >
                  Join 5000+ Successful Students
                </Typography>
              </Box>
            </motion.div>
          </Box>
        </Container>
      </Box>

      {/* Campus & Learning Preview Dialog */}
      <Dialog
        open={videoOpen}
        onClose={() => setVideoOpen(false)}
        maxWidth="md"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              borderRadius: 4,
              backgroundColor: '#0D061F',
              color: '#FFFFFF',
              border: '1px solid rgba(255, 204, 51, 0.25)',
              overflow: 'hidden',
            },
          },
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            px: 3,
            py: 2,
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Sparkles size={18} color="#FFCC33" />
            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
              Inside NextGen Academy
            </Typography>
          </Box>
          <IconButton onClick={() => setVideoOpen(false)} sx={{ color: '#CBD5E1' }}>
            <X size={20} />
          </IconButton>
        </Box>
        <DialogContent sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h5" sx={{ fontWeight: 800, mb: 1.5, color: '#FFFFFF' }}>
            Experience Practical, Career-Ready Learning
          </Typography>
          <Typography variant="body1" sx={{ color: '#CBD5E1', maxWidth: 560, mx: 'auto', mb: 3.5, lineHeight: 1.7 }}>
            Join live mentor-led engineering sessions, real-world project reviews, and structured placement preparation tailored for your tech career.
          </Typography>
          <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap' }}>
            <Button
              variant="contained"
              endIcon={<ArrowRight size={18} />}
              onClick={() => {
                setVideoOpen(false);
                onOpenEnrollModal?.();
              }}
              sx={{
                backgroundColor: '#FFCC33',
                color: '#0D061F',
                fontWeight: 700,
                px: 3,
                py: 1.2,
                borderRadius: '8px',
                '&:hover': { backgroundColor: '#FDE047' },
              }}
            >
              Book a Free Demo Session
            </Button>
            <Button
              variant="outlined"
              href="#courses"
              onClick={() => setVideoOpen(false)}
              sx={{
                borderColor: 'rgba(255, 255, 255, 0.25)',
                color: '#FFFFFF',
                fontWeight: 600,
                px: 3,
                py: 1.2,
                borderRadius: '8px',
                '&:hover': { borderColor: '#FFCC33', color: '#FFCC33' },
              }}
            >
              Browse Courses
            </Button>
          </Box>
        </DialogContent>
      </Dialog>
    </>
  );
}
