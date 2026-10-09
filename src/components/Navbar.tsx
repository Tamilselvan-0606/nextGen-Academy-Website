'use client';

import React, { useState, useEffect } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Container,
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  InputAdornment,
  Chip,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Menu as MenuIcon,
  X as CloseIcon,
  Search as SearchIcon,
  Rocket,
  GraduationCap,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useColorMode } from '@/theme/ThemeRegistry';
import { COURSES } from '@/data/coursesData';

interface NavbarProps {
  onOpenEnrollModal: (courseId?: string) => void;
}

export default function Navbar({ onOpenEnrollModal }: NavbarProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { toggleColorMode, mode } = useColorMode();
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState('/#who-we-are');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const navLinks = [
    { name: 'Who We Are', href: '/#who-we-are', id: 'who-we-are' },
    { name: 'Courses', href: '/#courses', id: 'courses' },
    { name: 'Why NextGen', href: '/#why-nextgen', id: 'why-nextgen' },
    { name: 'Learning Journey', href: '/#sandbox', id: 'sandbox' },
    { name: 'AI Assistance', href: '/#ai-assistance', id: 'ai-assistance' },
    { name: 'Mentorship', href: '/#methodology', id: 'methodology' },
    { name: 'Reach Us', href: '/reach-us', id: 'reach-us' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Scroll Spy for sections
      if (window.location.pathname === '/reach-us') {
        setActiveHash('/reach-us');
        return;
      }

      const sectionIds = ['who-we-are', 'courses', 'why-nextgen', 'sandbox', 'ai-assistance', 'methodology'];
      const scrollPosition = window.scrollY + 200;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          if (scrollPosition >= top) {
            setActiveHash(`/#${id}`);
            return;
          }
        }
      }

      if (window.scrollY < 300) {
        setActiveHash('/#who-we-are');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredCourses = COURSES.filter((c) =>
    c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.skillsGained.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <>
      <AppBar
        position="sticky"
        elevation={scrolled ? 8 : 0}
        sx={{
          backgroundColor: scrolled
            ? mode === 'dark'
              ? 'rgba(4, 2, 23, 0.92)'
              : 'rgba(255, 255, 255, 0.95)'
            : 'rgba(4, 2, 23, 0.7)',
          backdropFilter: 'blur(16px)',
          borderBottom: `1px solid ${mode === 'dark' ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)'}`,
          transition: 'all 0.3s ease',
          top: 0,
          zIndex: 1100,
        }}
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{ justifyContent: 'space-between', height: { xs: 70, md: 80 } }}>
            {/* Brand Logo */}
            <Box
              component="a"
              href="#"
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1.5,
                textDecoration: 'none',
              }}
            >
              <Box
                sx={{
                  width: 44,
                  height: 44,
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #A855F7 0%, #00F2FE 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 20px rgba(168, 85, 247, 0.4)',
                }}
              >
                <GraduationCap color="#040217" size={26} strokeWidth={2.5} />
              </Box>
              <Box>
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 800,
                    fontSize: { xs: '1.25rem', md: '1.45rem' },
                    letterSpacing: '-0.02em',
                    background:
                      mode === 'dark'
                        ? 'linear-gradient(135deg, #FFFFFF 40%, #C084FC 100%)'
                        : 'linear-gradient(135deg, #0F172A 40%, #9333EA 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    lineHeight: 1.1,
                  }}
                >
                  NEXTGEN <span style={{ color: '#A855F7' }}>ACADEMY</span>
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    fontSize: '0.68rem',
                    fontWeight: 600,
                    letterSpacing: '0.12em',
                    color: theme.palette.text.secondary,
                    display: 'block',
                    textTransform: 'uppercase',
                  }}
                >
                  Software Dev & QA Excellence
                </Typography>
              </Box>
            </Box>

            {/* Desktop Navigation Links with Framer Motion Sliding Transition */}
            {!isMobile && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                {navLinks.map((link) => {
                  const isActive = activeHash === link.href;
                  return (
                    <Box key={link.name} sx={{ position: 'relative' }}>
                      <Button
                        href={link.href}
                        onClick={() => setActiveHash(link.href)}
                        sx={{
                          position: 'relative',
                          zIndex: 2,
                          color: isActive ? '#FFCC33' : '#E2E8F0',
                          fontSize: '0.925rem',
                          fontWeight: isActive ? 800 : 500,
                          px: 1.8,
                          py: 0.8,
                          borderRadius: '8px',
                          transition: 'color 0.25s ease',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 0.8,
                          '&:hover': {
                            color: '#FFCC33',
                            backgroundColor: 'transparent',
                          },
                        }}
                      >
                        {isActive && (
                          <motion.div
                            layoutId="active-nav-dot"
                            transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                            style={{
                              width: 6,
                              height: 6,
                              borderRadius: '50%',
                              backgroundColor: '#FFCC33',
                              boxShadow: '0 0 8px #FFCC33',
                            }}
                          />
                        )}
                        {link.name}
                      </Button>

                      {/* Animated Sliding Pill Background */}
                      {isActive && (
                        <motion.div
                          layoutId="active-nav-pill"
                          transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                          style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            borderRadius: 8,
                            backgroundColor: 'rgba(255, 204, 51, 0.12)',
                            border: '1px solid rgba(255, 204, 51, 0.35)',
                            zIndex: 1,
                            pointerEvents: 'none',
                          }}
                        />
                      )}
                    </Box>
                  );
                })}
              </Box>
            )}

            {/* Right Action CTAs */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              {/* Mobile Drawer Toggle */}
              {isMobile && (
                <IconButton
                  onClick={() => setDrawerOpen(true)}
                  sx={{ color: theme.palette.text.primary }}
                >
                  <MenuIcon size={26} />
                </IconButton>
              )}
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Navigation Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        slotProps={{
          paper: {
            sx: {
              width: 300,
              backgroundColor: theme.palette.background.paper,
              p: 3,
            },
          },
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            NextGen Navigation
          </Typography>
          <IconButton onClick={() => setDrawerOpen(false)}>
            <CloseIcon size={24} />
          </IconButton>
        </Box>

        <List>
          {navLinks.map((link) => {
            const isActive = activeHash === link.href;
            return (
              <ListItem key={link.name} disablePadding sx={{ mb: 1 }}>
                <ListItemButton
                  component="a"
                  href={link.href}
                  onClick={() => {
                    setActiveHash(link.href);
                    setDrawerOpen(false);
                  }}
                  sx={{
                    borderRadius: 2,
                    backgroundColor: isActive ? 'rgba(255, 204, 51, 0.12)' : 'transparent',
                    border: isActive ? '1px solid rgba(255, 204, 51, 0.3)' : '1px solid transparent',
                  }}
                >
                  <ListItemText
                    primary={link.name}
                    slotProps={{
                      primary: {
                        sx: {
                          fontWeight: isActive ? 800 : 600,
                          color: isActive ? '#FFCC33' : theme.palette.text.primary,
                        },
                      },
                    }}
                  />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>

        <Box sx={{ mt: 4 }}>
          <Button
            fullWidth
            variant="contained"
            color="primary"
            startIcon={<Rocket size={18} />}
            onClick={() => {
              setDrawerOpen(false);
              onOpenEnrollModal();
            }}
          >
            Apply Now
          </Button>
        </Box>
      </Drawer>

      {/* Course Search Modal */}
      <Dialog
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        maxWidth="sm"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              borderRadius: 4,
              backgroundColor: theme.palette.background.paper,
              p: 1,
            },
          },
        }}
      >
        <DialogTitle sx={{ pb: 1 }}>
          <TextField
            fullWidth
            autoFocus
            placeholder="Search courses by skill (e.g. Next.js, Selenium, Python, React)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon size={22} color={theme.palette.primary.main} />
                  </InputAdornment>
                ),
                endAdornment: searchQuery ? (
                  <InputAdornment position="end">
                    <IconButton size="small" onClick={() => setSearchQuery('')}>
                      <CloseIcon size={18} />
                    </IconButton>
                  </InputAdornment>
                ) : null,
                sx: { borderRadius: 3 },
              },
            }}
          />
        </DialogTitle>
        <DialogContent sx={{ pt: 2, maxHeight: 400 }}>
          {filteredCourses.length === 0 ? (
            <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 4 }}>
              No matching courses found for &quot;{searchQuery}&quot;.
            </Typography>
          ) : (
            filteredCourses.map((course) => (
              <Box
                key={course.id}
                onClick={() => {
                  setSearchOpen(false);
                  onOpenEnrollModal(course.id);
                }}
                sx={{
                  p: 2,
                  mb: 1.5,
                  borderRadius: 3,
                  border: `1px solid ${theme.palette.divider}`,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    backgroundColor: mode === 'dark' ? 'rgba(168, 85, 247, 0.08)' : 'rgba(147, 51, 234, 0.08)',
                    transform: 'translateX(4px)',
                  },
                }}
              >
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                    {course.title}
                  </Typography>
                  <Chip label={course.badge} size="small" color="primary" variant="outlined" />
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  {course.subtitle}
                </Typography>
                <Box sx={{ display: 'flex', gap: 0.8, flexWrap: 'wrap' }}>
                  {course.skillsGained.slice(0, 4).map((skill) => (
                    <Chip key={skill} label={skill} size="small" sx={{ fontSize: '0.75rem', height: 22 }} />
                  ))}
                </Box>
              </Box>
            ))
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
