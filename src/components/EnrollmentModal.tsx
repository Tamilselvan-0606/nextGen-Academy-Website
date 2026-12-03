'use client';

import React, { useState } from 'react';
import {
  Dialog,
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
import { X as CloseIcon, CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { COURSE_PROGRAMS } from '@/components/CoursesSection';

interface EnrollmentModalProps {
  open: boolean;
  onClose: () => void;
  preSelectedCourseId?: string;
}

const FONT_FAMILY = "'Inter', 'Inter Fallback', sans-serif";

const selectMenuProps = {
  slotProps: {
    paper: {
      sx: {
        backgroundColor: '#FFFFFF',
        borderRadius: '8px',
        border: '1px solid #E2E8F0',
        boxShadow: '0 12px 32px rgba(15, 23, 42, 0.14)',
        '& .MuiMenuItem-root': {
          fontFamily: FONT_FAMILY,
          color: '#0A0A0A',
          fontWeight: 500,
          fontSize: '0.82rem',
          py: 1,
          '&:hover': {
            backgroundColor: '#F1F5F9',
            color: '#bd9c18',
          },
          '&.Mui-selected': {
            backgroundColor: 'rgba(11, 36, 113, 0.08)',
            color: '#bd9c18',
            fontWeight: 700,
            '&:hover': {
              backgroundColor: 'rgba(11, 36, 113, 0.14)',
            },
          },
        },
      },
    },
  },
};

const selectSx = {
  fontFamily: FONT_FAMILY,
  borderRadius: '8px',
  backgroundColor: '#F2E4D3',
  color: '#bd9c18',
  fontWeight: 600,
  fontSize: '0.85rem',
  '& fieldset': {
    borderColor: '#CBD5E1',
  },
  '&:hover fieldset': {
    borderColor: '#bd9c18',
  },
  '&.Mui-focused fieldset': {
    borderColor: '#bd9c18 !important',
  },
  '& .MuiSelect-icon': {
    color: '#bd9c18',
  },
};

const inputSx = {
  mb: 2.5,
  '& .MuiOutlinedInput-root': {
    fontFamily: FONT_FAMILY,
    borderRadius: '8px',
    backgroundColor: '#F2E4D3',
    color: '#0A0A0A',
    fontWeight: 500,
    '& fieldset': { borderColor: '#CBD5E1' },
    '&:hover fieldset': { borderColor: '#bd9c18' },
    '&.Mui-focused fieldset': { borderColor: '#bd9c18 !important' },
  },
};

const fieldLabelSx = {
  fontFamily: FONT_FAMILY,
  fontWeight: 700,
  mb: 1,
  color: '#0A0A0A',
};

const primaryBtnSx = {
  background: '#1a1a1a',
  backgroundColor: '#1a1a1a',
  color: '#FFFFFF',
  fontFamily: FONT_FAMILY,
  borderRadius: '8px',
  fontWeight: 600,
  textTransform: 'none',
  px: 3,
  py: 1.1,
  boxShadow: '0 6px 18px rgba(11, 36, 113, 0.22)',
  transition: 'all 0.2s ease',
  '&:hover': {
    background: '#2a2a2a',
    backgroundColor: '#2a2a2a',
    boxShadow: '0 8px 22px rgba(11, 36, 113, 0.32)',
  },
  '&.Mui-disabled': {
    background: '#E2E8F0',
    backgroundColor: '#E2E8F0',
    color: '#94A3B8',
    boxShadow: 'none',
  },
};

export default function EnrollmentModal({ open, onClose, preSelectedCourseId }: EnrollmentModalProps) {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [prevPreSelectedCourseId, setPrevPreSelectedCourseId] = useState(preSelectedCourseId);
  const [selectedCourseId, setSelectedCourseId] = useState<string>(
    preSelectedCourseId || COURSE_PROGRAMS[0].id
  );
  const [batchTime, setBatchTime] = useState<string>('Weekdays');

  if (preSelectedCourseId !== prevPreSelectedCourseId) {
    setPrevPreSelectedCourseId(preSelectedCourseId);
    if (preSelectedCourseId) {
      setSelectedCourseId(preSelectedCourseId);
    }
  }

  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [background, setBackground] = useState('Beginner / Student');

  const [submitted, setSubmitted] = useState(false);

  const selectedCourse =
    COURSE_PROGRAMS.find((c) => c.id === selectedCourseId) || COURSE_PROGRAMS[0];

  const isStep2Valid =
    Boolean(name.trim()) &&
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email.trim()) &&
    /^\d{10}$/.test(phone);

  const handleNext = async () => {
    if (activeStep === 1) {
      if (!isStep2Valid) return;
      try {
        await fetch(process.env.NODE_ENV === 'production' ? '/send-email.php' : '/api/send-email', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            formType: 'enrollment',
            name,
            email,
            phone,
            program: selectedCourse.title,
            batchTime,
            mode: selectedCourse.mode,
            background,
          }),
        });
      } catch (err) {
        console.error('Enrollment email request failed:', err);
      }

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
            backgroundColor: '#FFFFFF',
            border: '1px solid #E2E8F0',
            boxShadow: '0 24px 60px rgba(15, 23, 42, 0.22)',
            color: '#0A0A0A',
            overflow: 'hidden',
          },
        },
      }}
    >
      {/* Header Bar */}
      <Box
        sx={{
          px: 3,
          py: 2.2,
          backgroundColor: '#1a1a1a',
          color: '#FFFFFF',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>
          <Sparkles color="#FACC15" size={22} />
          <Typography
            variant="h6"
            sx={{
              fontFamily: FONT_FAMILY,
              fontWeight: 700,
              color: '#FFFFFF',
              fontSize: '1.1rem',
            }}
          >
            NextGen Course Enrollment
          </Typography>
        </Box>
        <IconButton
          onClick={onClose}
          size="small"
          sx={{ color: 'rgba(255, 255, 255, 0.8)', '&:hover': { color: '#FFFFFF' } }}
        >
          <CloseIcon size={20} />
        </IconButton>
      </Box>

      <DialogContent sx={{ p: { xs: 2.5, sm: 3.5 } }}>
        <Stepper
          activeStep={activeStep}
          alternativeLabel
          sx={{
            mb: 4,
            '& .MuiStepLabel-label': {
              fontFamily: FONT_FAMILY,
              color: '#64748B',
              fontSize: '0.82rem',
              fontWeight: 500,
            },
            '& .MuiStepLabel-label.Mui-active': { color: '#bd9c18', fontWeight: 700 },
            '& .MuiStepLabel-label.Mui-completed': { color: '#bd9c18', fontWeight: 600 },
            '& .MuiStepIcon-root': { color: '#E2E8F0' },
            '& .MuiStepIcon-text': { fill: '#475569', fontWeight: 700 },
            '& .MuiStepIcon-root.Mui-active': { color: '#bd9c18' },
            '& .MuiStepIcon-root.Mui-active .MuiStepIcon-text': { fill: '#FFFFFF' },
            '& .MuiStepIcon-root.Mui-completed': { color: '#bd9c18' },
            '& .MuiStepConnector-line': { borderColor: '#E2E8F0' },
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
            <Typography variant="subtitle2" sx={fieldLabelSx}>
              Choose Program / Service:
            </Typography>
            <FormControl fullWidth sx={{ mb: 3 }}>
              <Select
                value={selectedCourseId}
                onChange={(e) => setSelectedCourseId(e.target.value)}
                MenuProps={selectMenuProps}
                sx={selectSx}
              >
                {COURSE_PROGRAMS.map((course) => (
                  <MenuItem key={course.id} value={course.id}>
                    {course.title}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <Typography variant="subtitle2" sx={fieldLabelSx}>
              Select Preferred Batch Schedule:
            </Typography>
            <FormControl fullWidth sx={{ mb: 2.5 }}>
              <Select
                value={batchTime}
                onChange={(e) => setBatchTime(e.target.value)}
                MenuProps={selectMenuProps}
                sx={selectSx}
              >
                <MenuItem value="Weekdays">Weekdays</MenuItem>
                <MenuItem value="Weekends">Weekends</MenuItem>
              </Select>
            </FormControl>

            <Box
              sx={{
                p: 2,
                borderRadius: '8px',
                backgroundColor: '#F2E4D3',
                border: '1px solid rgba(11, 36, 113, 0.2)',
              }}
            >
              <Typography variant="body2" sx={{ fontFamily: FONT_FAMILY, fontWeight: 700, color: '#bd9c18' }}>
                Next Batch Starts: Oct 15, 2026 (Limited Seats Available)
              </Typography>
              <Typography variant="caption" sx={{ fontFamily: FONT_FAMILY, color: '#475569', display: 'block', mt: 0.5, fontWeight: 500 }}>
                Mode: {selectedCourse.mode}
              </Typography>
            </Box>
          </Box>
        )}

        {activeStep === 1 && (
          <Box component="form">
            <Typography variant="subtitle2" sx={fieldLabelSx}>
              Full Name *:
            </Typography>
            <TextField
              fullWidth
              value={name}
              onChange={(e) => setName(e.target.value.replace(/[0-9]/g, ''))}
              sx={inputSx}
              required
            />

            <Typography variant="subtitle2" sx={fieldLabelSx}>
              Email Address *:
            </Typography>
            <TextField
              fullWidth
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={Boolean(email) && !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email.trim())}
              helperText={
                email && !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email.trim())
                  ? 'Enter a valid email (e.g., name@example.com)'
                  : ''
              }
              sx={inputSx}
              required
            />

            <Typography variant="subtitle2" sx={fieldLabelSx}>
              Mobile Number (WhatsApp updates) *:
            </Typography>
            <TextField
              fullWidth
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
              slotProps={{
                htmlInput: {
                  maxLength: 10,
                  inputMode: 'numeric',
                  pattern: '[0-9]{10}',
                },
              }}
              error={Boolean(phone) && !/^\d{10}$/.test(phone)}
              helperText={
                phone && !/^\d{10}$/.test(phone) ? 'Enter a valid 10-digit mobile number' : ''
              }
              sx={inputSx}
              required
            />

            <Typography variant="subtitle2" sx={fieldLabelSx}>
              Current Background:
            </Typography>
            <FormControl fullWidth>
              <Select
                value={background}
                onChange={(e) => setBackground(e.target.value)}
                MenuProps={selectMenuProps}
                sx={selectSx}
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
          <Box sx={{ textAlign: 'center', py: 2.5 }}>
            <Box
              sx={{
                width: 68,
                height: 68,
                borderRadius: '50%',
                backgroundColor: 'rgba(11, 36, 113, 0.08)',
                color: '#bd9c18',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mx: 'auto',
                mb: 2,
              }}
            >
              <CheckCircle2 size={38} />
            </Box>
            <Typography variant="h5" sx={{ fontFamily: FONT_FAMILY, fontWeight: 700, mb: 1, color: '#0A0A0A' }}>
              Application Successfully Submitted!
            </Typography>
            <Typography variant="body2" sx={{ fontFamily: FONT_FAMILY, mb: 2.5, color: '#475569', fontWeight: 500 }}>
              Congratulations {name || 'Applicant'}! Your enquiry for{' '}
              <strong style={{ color: '#bd9c18' }}>{selectedCourse.title}</strong> has been provisionally registered.
            </Typography>
            <Alert
              severity="success"
              sx={{
                borderRadius: '8px',
                backgroundColor: '#F2E4D3',
                color: '#1E293B',
                border: '1px solid #CBD5E1',
                fontFamily: FONT_FAMILY,
                '& .MuiAlert-icon': { color: '#bd9c18' },
                textAlign: 'left',
              }}
            >
              A NextGen Senior Academic Counselor will call you at <strong>{phone || 'your phone number'}</strong> within 2 hours to provide curriculum details, scholarship tokens, and batch schedules.
            </Alert>
          </Box>
        )}
      </DialogContent>

      <DialogActions sx={{ px: { xs: 2.5, sm: 3.5 }, py: 2, borderTop: '1px solid #E2E8F0', backgroundColor: '#F8FAFC' }}>
        {activeStep < 2 ? (
          <>
            <Button
              disabled={activeStep === 0}
              onClick={() => setActiveStep((prev) => prev - 1)}
              sx={{
                fontFamily: FONT_FAMILY,
                color: '#475569',
                borderRadius: '8px',
                fontWeight: 600,
                textTransform: 'none',
                '&:hover': { color: '#0A0A0A', backgroundColor: '#E2E8F0' },
              }}
            >
              Back
            </Button>
            <Button
              variant="contained"
              disableElevation
              endIcon={<ArrowRight size={18} />}
              onClick={handleNext}
              disabled={activeStep === 1 && !isStep2Valid}
              sx={primaryBtnSx}
            >
              {activeStep === 1 ? 'Submit & Lock Seat' : 'Continue'}
            </Button>
          </>
        ) : (
          <Button
            variant="contained"
            disableElevation
            onClick={handleReset}
            fullWidth
            sx={primaryBtnSx}
          >
            Done & Return to Site
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
}
