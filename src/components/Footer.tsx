'use client';

import React from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  Divider,
  Chip,
  IconButton,
} from '@mui/material';
import {
  GraduationCap,
  ArrowRight,
  ShieldCheck,
  MapPin,
  Phone,
  Mail,
} from 'lucide-react';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import FacebookIcon from '@mui/icons-material/Facebook';

export default function Footer() {

  return (
    <Box
      id="reach-us"
      component="footer"
      sx={{
        backgroundColor: '#0D081D',
        color: '#FFFFFF',
        position: 'relative',
        overflow: 'hidden',
        borderTop: '1px solid rgba(181, 96, 248, 0.25)',
        pt: { xs: 8, md: 10 },
        pb: 5,
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: '15%',
          width: '500px',
          height: '250px',
          background: 'radial-gradient(ellipse, rgba(168, 85, 247, 0.12) 0%, rgba(0,0,0,0) 70%)',
          pointerEvents: 'none',
          filter: 'blur(50px)',
        },
        '&::after': {
          content: '""',
          position: 'absolute',
          bottom: '10%',
          right: '5%',
          width: '400px',
          height: '200px',
          background: 'radial-gradient(ellipse, rgba(255, 204, 51, 0.08) 0%, rgba(0,0,0,0) 70%)',
          pointerEvents: 'none',
          filter: 'blur(50px)',
        },
      }}
    >
      <Container maxWidth="xl" sx={{ px: { xs: 3, sm: 6, md: 10, lg: 12 }, position: 'relative', zIndex: 1 }}>
        <Grid container spacing={{ xs: 4, md: 5, lg: 6 }} sx={{ mb: 7 }}>
          {/* Brand Column */}
          <Grid size={{ xs: 12, lg: 4 }}>
            <Box
              component="a"
              href="#"
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1.5,
                textDecoration: 'none',
                mb: 2.5,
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
                    color: '#FFFFFF',
                    lineHeight: 1.1,
                  }}
                >
                  NEXTGEN <Box component="span" sx={{ color: '#FFCC33' }}>ACADEMY</Box>
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    color: '#94A3B8',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    display: 'block',
                    mt: 0.3,
                  }}
                >
                  Tech Excellence & Careers
                </Typography>
              </Box>
            </Box>

            <Typography
              variant="body2"
              sx={{
                color: '#94A3B8',
                mb: 3,
                maxWidth: 380,
                lineHeight: 1.75,
                fontSize: '0.94rem',
              }}
            >
              Empowering ambitious college students and tech switchers with industry-grade engineering skills, real production code reviews, and guaranteed placements.
            </Typography>

            <Box sx={{ mt: 3 }}>
              <Typography
                variant="caption"
                sx={{
                  color: '#94A3B8',
                  textTransform: 'uppercase',
                  letterSpacing: '0.12em',
                  fontWeight: 800,
                  fontSize: '0.72rem',
                  display: 'block',
                  mb: 1.5,
                }}
              >
                Connect With Us
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>
                {[
                  {
                    icon: InstagramIcon,
                    label: 'Instagram',
                    color: '#E4405F',
                    href: 'https://instagram.com',
                  },
                  {
                    icon: YouTubeIcon,
                    label: 'YouTube',
                    color: '#FF0000',
                    href: 'https://youtube.com',
                  },
                  {
                    icon: LinkedInIcon,
                    label: 'LinkedIn',
                    color: '#0A66C2',
                    href: 'https://linkedin.com',
                  },
                  {
                    icon: FacebookIcon,
                    label: 'Facebook',
                    color: '#1877F2',
                    href: 'https://facebook.com',
                  },
                ].map(({ icon: Icon, label, color, href }) => (
                  <IconButton
                    key={label}
                    component="a"
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: '10px',
                      backgroundColor: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      color: '#CBD5E1',
                      transition: 'all 0.25s ease',
                      '&:hover': {
                        color: color,
                        backgroundColor: 'rgba(255, 255, 255, 0.1)',
                        borderColor: color,
                        transform: 'translateY(-3px)',
                        boxShadow: `0 6px 18px ${color}33`,
                      },
                    }}
                  >
                    <Icon sx={{ fontSize: 20 }} />
                  </IconButton>
                ))}
              </Box>
            </Box>
          </Grid>

          {/* Programs Column */}
          <Grid size={{ xs: 6, sm: 4, lg: 2 }}>
            <Typography
              variant="subtitle1"
              sx={{
                color: '#FFFFFF',
                mb: 2.5,
                fontWeight: 800,
                fontSize: '1rem',
                letterSpacing: '-0.01em',
                display: 'flex',
                alignItems: 'center',
                gap: 1,
              }}
            >
              Programs
            </Typography>
            <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
              {[
                { name: 'Tally Prime', href: '#courses' },
                { name: 'Front End Development', href: '#courses' },
                { name: 'Back End Development', href: '#courses' },
                { name: 'Full Stack Development', href: '#courses' },
                { name: 'AI Courses', href: '#courses' },
                { name: 'Final Year Projects', href: '#courses' },
                { name: 'Industry Internship', href: '#courses' },
              ].map((item) => (
                <Box component="li" key={item.name} sx={{ mb: 1.5 }}>
                  <Typography
                    component="a"
                    href={item.href}
                    variant="body2"
                    sx={{
                      color: '#94A3B8',
                      textDecoration: 'none',
                      fontSize: '0.88rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 0.8,
                      transition: 'all 0.2s ease',
                      '&:hover': {
                        color: '#FFCC33',
                        transform: 'translateX(4px)',
                      },
                    }}
                  >
                    <ArrowRight size={12} color="#FFCC33" />
                    {item.name}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Grid>

          {/* Quick Links Column */}
          <Grid size={{ xs: 6, sm: 4, lg: 2 }}>
            <Typography
              variant="subtitle1"
              sx={{
                color: '#FFFFFF',
                mb: 2.5,
                fontWeight: 800,
                fontSize: '1rem',
                letterSpacing: '-0.01em',
              }}
            >
              Quick Links
            </Typography>
            <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
              {[
                { name: 'Who We Are', href: '#who-we-are' },
                { name: 'Why NextGen', href: '#why-nextgen' },
                { name: 'Learning Journey', href: '#sandbox' },
                { name: 'AI Assistance', href: '#ai-assistance' },
                { name: 'Mentorship', href: '#methodology' },
                { name: 'FAQ Questions', href: '#faq' },
                { name: 'Reach Us', href: '/reach-us' },
              ].map((item) => (
                <Box component="li" key={item.name} sx={{ mb: 1.5 }}>
                  <Typography
                    component="a"
                    href={item.href}
                    variant="body2"
                    sx={{
                      color: '#94A3B8',
                      textDecoration: 'none',
                      fontSize: '0.88rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 0.8,
                      transition: 'all 0.2s ease',
                      '&:hover': {
                        color: '#C084FC',
                        transform: 'translateX(4px)',
                      },
                    }}
                  >
                    <ArrowRight size={12} color="#C084FC" />
                    {item.name}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Grid>

          {/* Contact Details Column */}
          <Grid size={{ xs: 12, sm: 6, lg: 3.5 }}>
            <Typography
              variant="subtitle1"
              sx={{
                color: '#FFFFFF',
                mb: 2.5,
                fontWeight: 800,
                fontSize: '1rem',
                letterSpacing: '-0.01em',
              }}
            >
              Contact Details
            </Typography>

            <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
              {/* Campus Address */}
              <Box component="li" sx={{ mb: 1.8 }}>
                <Box
                  sx={{
                    color: '#94A3B8',
                    fontSize: '0.88rem',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 1.2,
                    lineHeight: 1.6,
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      color: '#FFCC33',
                    },
                  }}
                >
                  <MapPin size={16} color="#FFCC33" style={{ marginTop: 3, flexShrink: 0 }} />
                  <Typography variant="body2" sx={{ color: 'inherit', fontSize: '0.88rem', lineHeight: 1.55 }}>
                    3rd Floor, Kendy Plaza, TVS Street, V.Nagar, Rasipuram, Namakkal – 637 408
                  </Typography>
                </Box>
              </Box>

              {/* Phone / WhatsApp */}
              <Box component="li" sx={{ mb: 1.8 }}>
                <Box
                  component="a"
                  href="tel:+919080185828"
                  sx={{
                    color: '#94A3B8',
                    textDecoration: 'none',
                    fontSize: '0.88rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.2,
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      color: '#FFCC33',
                      transform: 'translateX(4px)',
                    },
                  }}
                >
                  <Phone size={15} color="#FFCC33" style={{ flexShrink: 0 }} />
                  <Typography variant="body2" sx={{ color: 'inherit', fontSize: '0.88rem', fontWeight: 600 }}>
                    +91 9080185828 &nbsp;|&nbsp; +91 9449117729
                  </Typography>
                </Box>
              </Box>

              {/* Email */}
              <Box component="li" sx={{ mb: 2 }}>
                <Box
                  component="a"
                  href="mailto:admissions@nextgenacademy.edu.in"
                  sx={{
                    color: '#94A3B8',
                    textDecoration: 'none',
                    fontSize: '0.88rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.2,
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      color: '#FFCC33',
                      transform: 'translateX(4px)',
                    },
                  }}
                >
                  <Mail size={15} color="#FFCC33" style={{ flexShrink: 0 }} />
                  <Typography variant="body2" sx={{ color: 'inherit', fontSize: '0.88rem' }}>
                    admissions@nextgenacademy.edu.in
                  </Typography>
                </Box>
              </Box>

              {/* Certification Badge */}
              <Box component="li" sx={{ mt: 2.2 }}>
                <Chip
                  icon={<ShieldCheck size={14} color="#C084FC" />}
                  label="ISO 9001:2025 Certified Institute"
                  size="small"
                  sx={{
                    backgroundColor: 'rgba(181, 96, 248, 0.12)',
                    color: '#C084FC',
                    fontWeight: 700,
                    fontSize: '0.75rem',
                    border: '1px solid rgba(181, 96, 248, 0.25)',
                    '& .MuiChip-icon': { ml: 1 },
                  }}
                />
              </Box>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.08)', mb: 3.5 }} />

        {/* Footer Bottom Bar */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          <Typography variant="body2" sx={{ color: '#64748B', fontSize: '0.85rem' }}>
            © {new Date().getFullYear()} NextGen Academy Inc. All rights reserved. Crafted for future technology leaders.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
