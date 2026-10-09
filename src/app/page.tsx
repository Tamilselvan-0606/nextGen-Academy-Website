'use client';

import React, { useState } from 'react';
import { Box } from '@mui/material';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import WhoWeAreSection from '@/components/WhoWeAreSection';
import CoursesSection from '@/components/CoursesSection';
import WhyNextGenSection from '@/components/WhyNextGenSection';
import LearningJourneySection from '@/components/LearningJourneySection';
import AiAssistanceSection from '@/components/AiAssistanceSection';
import ExperienceSection from '@/components/ExperienceSection';
import Footer from '@/components/Footer';
import EnrollmentModal from '@/components/EnrollmentModal';

export default function Home() {
  const [enrollModalOpen, setEnrollModalOpen] = useState(false);
  const [selectedCourseForEnroll, setSelectedCourseForEnroll] = useState<string | undefined>(undefined);

  const handleOpenEnroll = (courseId?: string) => {
    setSelectedCourseForEnroll(courseId);
    setEnrollModalOpen(true);
  };

  const handleCloseEnroll = () => {
    setEnrollModalOpen(false);
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Sticky Header Navbar */}
      <Navbar onOpenEnrollModal={handleOpenEnroll} />

      {/* Hero Section */}
      <HeroSection onOpenEnrollModal={handleOpenEnroll} />

      {/* Who We Are / About NextGen Section */}
      <WhoWeAreSection />

      {/* Courses Section */}
      <CoursesSection onOpenEnrollModal={handleOpenEnroll} />

      {/* Why NextGen Section */}
      <WhyNextGenSection />

      {/* Learning Journey Section */}
      <LearningJourneySection />

      {/* AI Assistance Section */}
      <AiAssistanceSection onOpenEnrollModal={handleOpenEnroll} />

      {/* What You'll Experience & Testimonials Section */}
      <ExperienceSection />

      {/* Footer */}
      <Footer />

      {/* Multi-Step Enrollment Wizard Modal */}
      <EnrollmentModal
        open={enrollModalOpen}
        onClose={handleCloseEnroll}
        preSelectedCourseId={selectedCourseForEnroll}
      />
    </Box>
  );
}
