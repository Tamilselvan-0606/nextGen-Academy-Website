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
        backgroundColor: '#1a1a1a',
        color: '#FFFFFF',
        position: 'relative',
        overflow: 'hidden',
        borderTop: '1px solid rgba(255, 204, 51, 0.25)',
        pt: { xs: 8, md: 10 },
        pb: 5,
      }}
    >
      <Container maxWidth="xl" sx={{ px: { xs: 3, sm: 6, md: 10, lg: 12 }, position: 'relative', zIndex: 1 }}>
        <Grid container spacing={{ xs: 4, md: 5, lg: 6 }} sx={{ mb: 7 }}>
          {/* Brand Column */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Box
              component="a"
              href="#"
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                textDecoration: 'none',
                mb: 3,
              }}
            >
              <Box
                component="img"
                src="/Images/image copy 2.png"
                alt="NextGen Academy"
                sx={{
                  width: { xs: 200, sm: 260, md: 300 },
                  height: 'auto',
                  maxHeight: { xs: 85, md: 105 },
                  objectFit: 'contain',
                  display: 'block',
                  transition: 'transform 0.3s ease',
                  '&:hover': {
                    transform: 'scale(1.03)',
                  },
                }}
              />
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
                    href: 'https://www.instagram.com/nextgenacademy77?dmpr=MWlzb3hsNjVjMGU0cA%3D%3D',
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
                    href: 'https://www.facebook.com/people/Nextgen-Academy/61596009791534/',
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
          <Grid size={{ xs: 6, sm: 4, md: 2.5, lg: 2 }}>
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
          <Grid size={{ xs: 6, sm: 4, md: 2.5, lg: 2 }}>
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

          {/* Contact Details Column */}
          <Grid size={{ xs: 12, sm: 4, md: 3, lg: 3.5 }}>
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
                  href="tel:+918925495828"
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
                    +91 8925495828
                  </Typography>
                </Box>
              </Box>

              {/* Email */}
              <Box component="li" sx={{ mb: 2 }}>
                <Box
                  component="a"
                  href="mailto:reachus@thenxtgenacademy.in"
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
                    reachus@thenxtgenacademy.in
                  </Typography>
                </Box>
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
