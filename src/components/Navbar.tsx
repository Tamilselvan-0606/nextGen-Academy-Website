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
import { usePathname } from 'next/navigation';
import { useColorMode } from '@/theme/ThemeRegistry';
import { COURSES } from '@/data/coursesData';

interface NavbarProps {
  onOpenEnrollModal: (courseId?: string) => void;
}

export default function Navbar({ onOpenEnrollModal }: NavbarProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { toggleColorMode, mode } = useColorMode();
  const pathname = usePathname();
  const isReachUs = pathname?.replace(/\/+$/, '') === '/reach-us';
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState(isReachUs ? '/reach-us' : '/#who-we-are');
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
      if (isReachUs || window.location.pathname.replace(/\/+$/, '') === '/reach-us') {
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
  }, [isReachUs]);

  const filteredCourses = COURSES.filter((c) =>
    c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.skillsGained.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <>
      <AppBar
        position="fixed"
        elevation={scrolled ? 2 : 0}
        sx={{
          backgroundColor: '#1a1a1a',
          backdropFilter: 'blur(16px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          transition: 'all 0.3s ease',
          top: 0,
          zIndex: 1100,
        }}
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{ justifyContent: 'space-between', height: { xs: 80, md: 96 } }}>
            {/* Brand Logo */}
            <Box
              component="a"
              href="#"
              sx={{
                display: 'flex',
                alignItems: 'center',
                textDecoration: 'none',
              }}
            >
              <Box
                component="img"
                src="/Images/image copy 2.png"
                alt="NextGen Academy"
                sx={{
                  width: { xs: 170, sm: 220, md: 260 },
                  height: 'auto',
                  maxHeight: { xs: 68, md: 84 },
                  objectFit: 'contain',
                  display: 'block',
                  filter: 'none',
                  transition: 'transform 0.3s ease',
                  '&:hover': {
                    transform: 'scale(1.03)',
                  },
                }}
              />
            </Box>

            {/* Desktop Navigation Links with Framer Motion Sliding Transition */}
            <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 0.5, ml: 'auto' }}>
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
                          color: isActive ? '#FACC15' : '#FFFFFF',
                          fontSize: { md: '0.84rem', lg: '0.925rem' },
                          fontWeight: isActive ? 800 : 500,
                          whiteSpace: 'nowrap',
                          px: { md: 1.1, lg: 1.8 },
                          py: 0.8,
                          borderRadius: '8px',
                          transition: 'color 0.25s ease',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 0.8,
                          '&:hover': {
                            color: '#FACC15',
                            backgroundColor: 'transparent',
                            boxShadow: 'none',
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
                              backgroundColor: '#FACC15',
                              boxShadow: 'none',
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
                            backgroundColor: 'rgba(11, 36, 113, 0.08)',
                            border: '1px solid rgba(11, 36, 113, 0.25)',
                            zIndex: 1,
                            pointerEvents: 'none',
                          }}
                        />
                      )}
                    </Box>
                  );
                })}
              </Box>

            {/* Right Action CTAs */}
            <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center', gap: 1.5, ml: 'auto' }}>
              {/* Mobile Drawer Toggle */}
              <IconButton
                  aria-label="Open navigation menu"
                  onClick={() => setDrawerOpen(true)}
                  sx={{
                    color: '#FFFFFF',
                    '&:hover': {
                      color: '#bd9c18',
                      backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    },
                  }}
                >
                  <MenuIcon size={26} />
                </IconButton>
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
              width: { xs: 280, sm: 300 },
              backgroundColor: '#1a1a1a',
              color: '#FFFFFF',
              borderLeft: '1px solid rgba(255, 255, 255, 0.08)',
              p: 3,
            },
          },
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            pb: 2,
            mb: 2,
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 700, color: '#FFFFFF', fontSize: '1.05rem' }}>
            NextGen Navigation
          </Typography>
          <IconButton
            aria-label="Close navigation menu"
            onClick={() => setDrawerOpen(false)}
            sx={{
              color: '#FFFFFF',
              '&:hover': {
                color: '#bd9c18',
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
              },
            }}
          >
            <CloseIcon size={22} />
          </IconButton>
        </Box>

        <List disablePadding>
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
                    borderRadius: '10px',
                    py: 1.1,
                    px: 2,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.2,
                    backgroundColor: 'transparent',
                    transition: 'background-color 0.2s ease',
                    '&:hover': {
                      backgroundColor: 'rgba(255, 255, 255, 0.06)',
                    },
                  }}
                >
                  {isActive && (
                    <Box
                      sx={{
                        width: 6,
                        height: 6,
                        borderRadius: '50%',
                        backgroundColor: '#bd9c18',
                        flexShrink: 0,
                      }}
                    />
                  )}
                  <ListItemText
                    primary={link.name}
                    slotProps={{
                      primary: {
                        sx: {
                          fontWeight: isActive ? 700 : 500,
                          fontSize: '0.95rem',
                          color: isActive ? '#bd9c18' : '#FFFFFF',
                        },
                      },
                    }}
                  />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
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
