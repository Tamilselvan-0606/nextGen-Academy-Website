'use client';

import { createTheme } from '@mui/material/styles';

export const darkPalette = {
  mode: 'dark' as const,
  primary: {
    main: '#A855F7',
    light: '#C084FC',
    dark: '#9333EA',
    contrastText: '#FFFFFF',
  },
  secondary: {
    main: '#00F2FE',
    light: '#38BDF8',
    dark: '#0284C7',
    contrastText: '#0B0F19',
  },
  accent: {
    emerald: '#00F5A0',
    amber: '#FFB800',
    rose: '#FF2E93',
  },
  background: {
    default: '#040217',
    paper: '#0C0628',
    glass: 'rgba(12, 6, 40, 0.75)',
    subtle: '#140A38',
  },
  text: {
    primary: '#F8FAFC',
    secondary: '#94A3B8',
  },
};

export const lightPalette = {
  mode: 'light' as const,
  primary: {
    main: '#9333EA',
    light: '#A855F7',
    dark: '#7E22CE',
    contrastText: '#FFFFFF',
  },
  secondary: {
    main: '#0284C7',
    light: '#38BDF8',
    dark: '#0369A1',
    contrastText: '#FFFFFF',
  },
  accent: {
    emerald: '#10B981',
    amber: '#F59E0B',
    rose: '#F43F5E',
  },
  background: {
    default: '#F8FAFC',
    paper: '#FFFFFF',
    glass: 'rgba(255, 255, 255, 0.85)',
    subtle: '#F1F5F9',
  },
  text: {
    primary: '#0F172A',
    secondary: '#475569',
  },
};

export const getCustomTheme = (mode: 'dark' | 'light') => {
  const isDark = mode === 'dark';
  const palette = isDark ? darkPalette : lightPalette;

  return createTheme({
    palette,
    typography: {
      fontFamily: `'Inter', 'Inter Fallback', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`,
      h1: {
        fontWeight: 700,
        fontSize: '2.8rem',
        lineHeight: 1.15,
        letterSpacing: '-0.015em',
      },
      h2: {
        fontWeight: 700,
        fontSize: '2.1rem',
        lineHeight: 1.2,
        letterSpacing: '-0.01em',
      },
      h3: {
        fontWeight: 700,
        fontSize: '1.6rem',
        lineHeight: 1.3,
      },
      h4: {
        fontWeight: 600,
        fontSize: '1.25rem',
      },
      h5: {
        fontWeight: 600,
        fontSize: '1.1rem',
      },
      h6: {
        fontWeight: 600,
        fontSize: '0.975rem',
      },
      body1: {
        fontSize: '1rem',
        lineHeight: 1.6,
      },
      body2: {
        fontSize: '0.875rem',
        lineHeight: 1.5,
      },
      button: {
        textTransform: 'none',
        fontWeight: 600,
      },
    },
    shape: {
      borderRadius: 14,
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: '12px',
            padding: '9px 22px',
            fontSize: '0.925rem',
            boxShadow: 'none',
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            '&:hover': {
              transform: 'translateY(-2px)',
              boxShadow: isDark
                ? '0 8px 25px -5px rgba(168, 85, 247, 0.45)'
                : '0 8px 25px -5px rgba(147, 51, 234, 0.35)',
            },
          },
          contained: {
            background: isDark
              ? 'linear-gradient(135deg, #A855F7 0%, #9333EA 100%)'
              : 'linear-gradient(135deg, #9333EA 0%, #7E22CE 100%)',
            color: '#FFFFFF',
            fontWeight: 700,
          },
          outlined: {
            borderWidth: '1.5px',
            borderColor: isDark ? 'rgba(168, 85, 247, 0.4)' : 'rgba(147, 51, 234, 0.4)',
            backgroundColor: isDark ? 'rgba(20, 10, 50, 0.6)' : 'transparent',
            color: isDark ? '#F8FAFC' : '#0F172A',
            '&:hover': {
              borderWidth: '1.5px',
              borderColor: isDark ? '#C084FC' : '#9333EA',
              backgroundColor: isDark ? 'rgba(168, 85, 247, 0.15)' : 'rgba(147, 51, 234, 0.08)',
            },
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            backgroundColor: isDark ? '#0C0628' : '#FFFFFF',
            borderRadius: '18px',
            border: isDark ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid rgba(0, 0, 0, 0.08)',
            boxShadow: isDark
              ? '0 10px 30px -10px rgba(0, 0, 0, 0.6)'
              : '0 10px 30px -10px rgba(0, 0, 0, 0.05)',
            transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            fontWeight: 600,
            borderRadius: '8px',
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
          },
        },
      },
    },
  });
};
