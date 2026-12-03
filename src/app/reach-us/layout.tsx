import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Reach Us | NextGen Academy Contact Rasipuram',
  description:
    'Contact NextGen Academy in Rasipuram, Namakkal. Visit 3rd Floor, Kendy Plaza, call +91 8925495828, or email reachus@thenxtgenacademy.in for admissions, career counseling, and course details.',
  keywords: [
    'NextGen Academy contact Rasipuram',
    'NextGen Academy admission',
    'NextGen Academy Rasipuram',
    'IT training institute near Namakkal',
    'Career counselling for students in Rasipuram',
  ],
  alternates: {
    canonical: '/reach-us',
  },
  openGraph: {
    title: 'Reach Us | NextGen Academy Rasipuram',
    description:
      'Get in touch with NextGen Academy in Rasipuram for Full Stack, Frontend, Backend, AI, Tally Prime, Internships, and Final Year Projects.',
    url: '/reach-us',
  },
};

export default function ReachUsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
