'use client';

import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  Typography,
  Button,
  TextField,
  FormControl,
  Select,
  MenuItem,
  Stepper,
  Step,
  StepLabel,
  IconButton,
  Alert,
} from '@mui/material';
import { X as CloseIcon, Rocket, CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { COURSE_PROGRAMS } from '@/components/CoursesSection';

interface EnrollmentModalProps {
  open: boolean;
  onClose: () => void;
  preSelectedCourseId?: string;
}

export default function EnrollmentModal({ open, onClose, preSelectedCourseId }: EnrollmentModalProps) {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [selectedCourseId, setSelectedCourseId] = useState<string>(
    preSelectedCourseId || COURSE_PROGRAMS[0].id
  );
  const [batchTime, setBatchTime] = useState<string>('Weekdays');

  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [background, setBackground] = useState('Beginner / Student');

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preSelectedCourseId) {
      setSelectedCourseId(preSelectedCourseId);
    }
  }, [preSelectedCourseId]);

  const selectedCourse =
    COURSE_PROGRAMS.find((c) => c.id === selectedCourseId) || COURSE_PROGRAMS[0];

  const handleNext = () => {
    if (activeStep === 1) {
      setSubmitted(true);
      setActiveStep(2);
      try {
        confetti({
          particleCount: 120,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch (e) {
        console.log('Confetti triggered', e);
      }
    } else {
      setActiveStep((prev) => prev + 1);
    }
  };

  const handleReset = () => {
    setActiveStep(0);
    setSubmitted(false);
    onClose();
  };

  const steps = ['Select Program & Batch', 'Personal Details', 'Confirmation & Counseling'];

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      slotProps={{
        paper: {
          sx: {
            borderRadius: '16px',
            background: 'linear-gradient(135deg, #120A2B 0%, #1A1736 50%, #0D061F 100%)',
            border: '1.5px solid rgba(181, 96, 248, 0.35)',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.7)',
            color: '#FFFFFF',
            p: 1,
          },
        },
      }}
    >
      <DialogTitle sx={{ pb: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Sparkles color="#C084FC" size={24} />
          <Typography variant="h6" sx={{ fontWeight: 800, color: '#FFFFFF' }}>
            NextGen Course Enrollment
          </Typography>
        </Box>
        <IconButton onClick={onClose} size="small" sx={{ color: 'rgba(255, 255, 255, 0.7)', '&:hover': { color: '#C084FC' } }}>
          <CloseIcon size={20} />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ py: 2 }}>
        <Stepper
          activeStep={activeStep}
          alternativeLabel
          sx={{
            mb: 4,
            '& .MuiStepLabel-label': { color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.85rem' },
            '& .MuiStepLabel-label.Mui-active': { color: '#C084FC', fontWeight: 700 },
            '& .MuiStepLabel-label.Mui-completed': { color: '#C084FC' },
            '& .MuiStepIcon-root': { color: 'rgba(255, 255, 255, 0.2)' },
            '& .MuiStepIcon-root.Mui-active': { color: '#B560F8' },
            '& .MuiStepIcon-root.Mui-completed': { color: '#B560F8' },
          }}
        >
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        {activeStep === 0 && (
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, color: '#FFFFFF' }}>
              Choose Program / Service:
            </Typography>
            <FormControl fullWidth sx={{ mb: 3 }}>
              <Select
                value={selectedCourseId}
                onChange={(e) => setSelectedCourseId(e.target.value)}
                MenuProps={{
                  slotProps: {
                    paper: {
                      sx: {
                        backgroundColor: '#1A1A1A',
                        borderRadius: '8px',
                        border: '1px solid rgba(181, 96, 248, 0.25)',
                        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.6)',
                        '& .MuiMenuItem-root': {
                          color: '#FFFFFF',
                          fontWeight: 500,
                          fontSize: '0.92rem',
                          py: 1.2,
                          '&:hover': {
                            backgroundColor: 'rgba(181, 96, 248, 0.16)',
                            color: '#FFFFFF',
                          },
                          '&.Mui-selected': {
                            backgroundColor: 'rgba(181, 96, 248, 0.28)',
                            color: '#FFFFFF',
                            fontWeight: 700,
                            '&:hover': {
                              backgroundColor: 'rgba(181, 96, 248, 0.35)',
                            },
                          },
                        },
                      },
                    },
                  },
                }}
                sx={{
                  borderRadius: '8px',
                  backgroundColor: '#1A1A1A',
                  color: '#FFFFFF',
                  fontWeight: 600,
                  '& fieldset': {
                    borderColor: 'rgba(255, 255, 255, 0.2)',
                  },
                  '&:hover fieldset': {
                    borderColor: '#C084FC',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#C084FC !important',
                  },
                  '& .MuiSelect-icon': {
                    color: '#C084FC',
                  },
                }}
              >
                {COURSE_PROGRAMS.map((course) => (
                  <MenuItem key={course.id} value={course.id}>
                    {course.title}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, color: '#FFFFFF' }}>
              Select Preferred Batch Schedule:
            </Typography>
            <FormControl fullWidth sx={{ mb: 2 }}>
              <Select
                value={batchTime}
                onChange={(e) => setBatchTime(e.target.value)}
                MenuProps={{
                  slotProps: {
                    paper: {
                      sx: {
                        backgroundColor: '#1A1A1A',
                        borderRadius: '8px',
                        border: '1px solid rgba(181, 96, 248, 0.25)',
                        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.6)',
                        '& .MuiMenuItem-root': {
                          color: '#FFFFFF',
                          fontWeight: 500,
                          fontSize: '0.92rem',
                          py: 1.2,
                          '&:hover': {
                            backgroundColor: 'rgba(181, 96, 248, 0.16)',
                            color: '#FFFFFF',
                          },
                          '&.Mui-selected': {
                            backgroundColor: 'rgba(181, 96, 248, 0.28)',
                            color: '#FFFFFF',
                            fontWeight: 700,
                            '&:hover': {
                              backgroundColor: 'rgba(181, 96, 248, 0.35)',
                            },
                          },
                        },
                      },
                    },
                  },
                }}
                sx={{
                  borderRadius: '8px',
                  backgroundColor: '#1A1A1A',
                  color: '#FFFFFF',
                  fontWeight: 600,
                  '& fieldset': {
                    borderColor: 'rgba(255, 255, 255, 0.2)',
                  },
                  '&:hover fieldset': {
                    borderColor: '#C084FC',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#C084FC !important',
                  },
                  '& .MuiSelect-icon': {
                    color: '#C084FC',
                  },
                }}
              >
                <MenuItem value="Weekdays">Weekdays</MenuItem>
                <MenuItem value="Weekends">Weekends</MenuItem>
              </Select>
            </FormControl>

            <Box
              sx={{
                p: 2,
                borderRadius: '8px',
                backgroundColor: 'rgba(181, 96, 248, 0.1)',
                border: '1px solid rgba(181, 96, 248, 0.3)',
              }}
            >
              <Typography variant="body2" sx={{ fontWeight: 700, color: '#C084FC' }}>
                Next Cohort Starts: Oct 15, 2026 (Limited Seats Available)
              </Typography>
              <Typography variant="caption" sx={{ color: '#E2E8F0', display: 'block', mt: 0.5 }}>
                Mode: {selectedCourse.mode}
              </Typography>
            </Box>
          </Box>
        )}

        {activeStep === 1 && (
          <Box component="form">
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, color: '#FFFFFF' }}>
              Full Name:
            </Typography>
            <TextField
              fullWidth
              value={name}
              onChange={(e) => setName(e.target.value)}
              sx={{
                mb: 2.5,
                '& .MuiOutlinedInput-root': {
                  borderRadius: '8px',
                  backgroundColor: '#1A1A1A',
                  color: '#FFFFFF',
                  fontWeight: 500,
                  '& fieldset': { borderColor: 'rgba(255, 255, 255, 0.2)' },
                  '&:hover fieldset': { borderColor: '#FFCC33' },
                  '&.Mui-focused fieldset': { borderColor: '#FFCC33 !important' },
                },
              }}
              required
            />

            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, color: '#FFFFFF' }}>
              Email Address:
            </Typography>
            <TextField
              fullWidth
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              sx={{
                mb: 2.5,
                '& .MuiOutlinedInput-root': {
                  borderRadius: '8px',
                  backgroundColor: '#1A1A1A',
                  color: '#FFFFFF',
                  fontWeight: 500,
                  '& fieldset': { borderColor: 'rgba(255, 255, 255, 0.2)' },
                  '&:hover fieldset': { borderColor: '#FFCC33' },
                  '&.Mui-focused fieldset': { borderColor: '#FFCC33 !important' },
                },
              }}
              required
            />

            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, color: '#FFFFFF' }}>
              Mobile Number (WhatsApp updates):
            </Typography>
            <TextField
              fullWidth
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              sx={{
                mb: 2.5,
                '& .MuiOutlinedInput-root': {
                  borderRadius: '8px',
                  backgroundColor: '#1A1A1A',
                  color: '#FFFFFF',
                  fontWeight: 500,
                  '& fieldset': { borderColor: 'rgba(255, 255, 255, 0.2)' },
                  '&:hover fieldset': { borderColor: '#FFCC33' },
                  '&.Mui-focused fieldset': { borderColor: '#FFCC33 !important' },
                },
              }}
              required
            />

            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, color: '#FFFFFF' }}>
              Current Background:
            </Typography>
            <FormControl fullWidth>
              <Select
                value={background}
                onChange={(e) => setBackground(e.target.value)}
                MenuProps={{
                  slotProps: {
                    paper: {
                      sx: {
                        backgroundColor: '#1A1A1A',
                        borderRadius: '8px',
                        border: '1px solid rgba(181, 96, 248, 0.25)',
                        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.6)',
                        '& .MuiMenuItem-root': {
                          color: '#FFFFFF',
                          fontWeight: 500,
                          fontSize: '0.92rem',
                          py: 1.2,
                          '&:hover': {
                            backgroundColor: 'rgba(181, 96, 248, 0.16)',
                            color: '#FFFFFF',
                          },
                          '&.Mui-selected': {
                            backgroundColor: 'rgba(181, 96, 248, 0.28)',
                            color: '#FFFFFF',
                            fontWeight: 700,
                            '&:hover': {
                              backgroundColor: 'rgba(181, 96, 248, 0.35)',
                            },
                          },
                        },
                      },
                    },
                  },
                }}
                sx={{
                  borderRadius: '8px',
                  backgroundColor: '#1A1A1A',
                  color: '#FFFFFF',
                  fontWeight: 600,
                  '& fieldset': {
                    borderColor: 'rgba(255, 255, 255, 0.2)',
                  },
                  '&:hover fieldset': {
                    borderColor: '#C084FC',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#C084FC !important',
                  },
                  '& .MuiSelect-icon': {
                    color: '#C084FC',
                  },
                }}
              >
                <MenuItem value="Beginner / Student">Final Year CS / Non-CS Student</MenuItem>
                <MenuItem value="Working Professional (Tech)">Software Developer / QA Engineer</MenuItem>
                <MenuItem value="Working Professional (Non-Tech)">Non-IT Professional Career Switcher</MenuItem>
                <MenuItem value="Commerce / Non-Engineering">Commerce Graduate (Tally / Accounting)</MenuItem>
                <MenuItem value="Other">Other</MenuItem>
              </Select>
            </FormControl>
          </Box>
        )}

        {activeStep === 2 && submitted && (
          <Box sx={{ textAlign: 'center', py: 3 }}>
            <Box
              sx={{
                width: 70,
                height: 70,
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 204, 51, 0.15)',
                color: '#FFCC33',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mx: 'auto',
                mb: 2,
              }}
            >
              <CheckCircle2 size={42} />
            </Box>
            <Typography variant="h5" sx={{ fontWeight: 800, mb: 1, color: '#FFCC33' }}>
              Application Successfully Submitted!
            </Typography>
            <Typography variant="body2" sx={{ mb: 2, color: 'rgba(255, 255, 255, 0.9)' }}>
              Congratulations {name || 'Applicant'}! Your enquiry for <strong>{selectedCourse.title}</strong> has been provisionally registered.
            </Typography>
            <Alert
              severity="success"
              sx={{
                borderRadius: 2,
                backgroundColor: 'rgba(255, 204, 51, 0.12)',
                color: '#FFFFFF',
                border: '1px solid rgba(255, 204, 51, 0.4)',
                '& .MuiAlert-icon': { color: '#FFCC33' },
                textAlign: 'left',
                mb: 2,
              }}
            >
              A NextGen Senior Academic Counselor will call you at <strong>{phone || 'your phone number'}</strong> within 2 hours to provide curriculum details, scholarship tokens, and batch schedules.
            </Alert>
          </Box>
        )}
      </DialogContent>

      <DialogActions sx={{ p: 2.5, pt: 1, borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
        {activeStep < 2 ? (
          <>
            <Button
              disabled={activeStep === 0}
              onClick={() => setActiveStep((prev) => prev - 1)}
              sx={{
                color: 'rgba(255, 255, 255, 0.7)',
                borderRadius: '8px',
                fontWeight: 600,
                '&:hover': { color: '#FFFFFF', backgroundColor: 'rgba(255, 255, 255, 0.08)' },
              }}
            >
              Back
            </Button>
            <Button
              variant="contained"
              endIcon={<ArrowRight size={18} color="#FFCC33" />}
              onClick={handleNext}
              disabled={activeStep === 1 && (!name || !email || !phone)}
              sx={{
                background: 'linear-gradient(135deg, #1A1038 0%, #120A2B 100%)',
                color: '#FFCC33',
                border: '1.5px solid #FFCC33',
                borderRadius: '8px',
                fontWeight: 700,
                px: 3,
                boxShadow: '0 4px 14px rgba(10, 5, 25, 0.4)',
                transition: 'all 0.25s ease',
                '&:hover': {
                  background: 'linear-gradient(135deg, #24144E 0%, #180D38 100%)',
                  borderColor: '#FFE066',
                  boxShadow: '0 6px 18px rgba(0, 0, 0, 0.5), 0 0 12px rgba(255, 204, 51, 0.25)',
                },
                '&.Mui-disabled': {
                  background: 'rgba(255, 255, 255, 0.08)',
                  color: 'rgba(255, 255, 255, 0.3)',
                  borderColor: 'rgba(255, 255, 255, 0.1)',
                },
              }}
            >
              {activeStep === 1 ? 'Submit & Lock Seat' : 'Continue'}
            </Button>
          </>
        ) : (
          <Button
            variant="contained"
            onClick={handleReset}
            fullWidth
            sx={{
              background: 'linear-gradient(135deg, #1A1038 0%, #120A2B 100%)',
              color: '#FFCC33',
              border: '1.5px solid #FFCC33',
              borderRadius: '8px',
              fontWeight: 700,
              py: 1.2,
              '&:hover': {
                background: 'linear-gradient(135deg, #24144E 0%, #180D38 100%)',
                borderColor: '#FFE066',
              },
            }}
          >
            Done & Return to Site
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
}
