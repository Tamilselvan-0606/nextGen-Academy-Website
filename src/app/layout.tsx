import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import ThemeRegistry from '@/theme/ThemeRegistry';
import StructuredData from '@/components/StructuredData';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://thenxtgenacademy.in';

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "NextGen Academy | Building Tomorrow's Software Engineering & QA Talent",
    template: '%s | NextGen Academy',
  },
  description:
    'Empower your career with NextGen Academy in Rasipuram, Namakkal. Learn Full Stack, Frontend, Backend, AI & LLM Engineering, and Tally Prime with live 1-on-1 mentorship & placement support.',
  keywords: [
    // 1. Tally & Accounting Training
    'Tally course in Rasipuram',
    'Tally training institute in Rasipuram',
    'Tally Prime training in Rasipuram',
    'Accounting courses in Rasipuram',
    'GST training in Rasipuram',
    'Tally with GST course',
    'Computer accounting classes in Rasipuram',
    'Tally course for beginners',
    'Practical Tally training',
    'Accounting software training near me',
    // 2. Frontend Development
    'Frontend development course in Rasipuram',
    'Frontend training institute in Rasipuram',
    'HTML CSS JavaScript course',
    'React JS training in Rasipuram',
    'Web design course in Rasipuram',
    'Website development training',
    'UI development course',
    'HTML training for beginners',
    'CSS training in Rasipuram',
    'JavaScript programming classes',
    // 3. Backend Development
    'Backend development course in Rasipuram',
    'Backend training institute',
    'Node.js training in Rasipuram',
    'Python backend development course',
    'Java backend development training',
    'PHP development course',
    'MySQL training in Rasipuram',
    'Database management course',
    'API development training',
    'Server-side programming course',
    // 4. Full Stack Development
    'Full stack development course in Rasipuram',
    'Full stack training institute in Rasipuram',
    'Full stack developer course',
    'MERN stack course in Rasipuram',
    'React Node.js training',
    'Full stack web development training',
    'Full stack course for beginners',
    'Professional web development course',
    'Full stack programming classes',
    'Practical full stack development training',
    // 5. Career Guidance & Placement
    'Career guidance in Rasipuram',
    'Career counselling for students in Rasipuram',
    'Career development institute in Rasipuram',
    'IT career guidance for students',
    'Career guidance after graduation',
    'Job placement assistance in Rasipuram',
    'Placement training institute in Rasipuram',
    'Interview preparation training',
    'Resume building training',
    'IT job preparation for freshers',
    'Campus placement training',
    'Aptitude training for placements',
    'Technical interview preparation',
    'Career development for college students',
    'Job readiness training for freshers',
    // 6. Artificial Intelligence Courses
    'AI courses in Rasipuram',
    'Artificial intelligence training institute',
    'AI training in Rasipuram',
    'Generative AI course in Rasipuram',
    'ChatGPT training course',
    'Prompt engineering course',
    'Machine learning training',
    'Python AI course',
    'AI tools training for students',
    'AI courses for beginners',
    'Practical AI training',
    'Data science course in Rasipuram',
    'AI project training for students',
    'Learn artificial intelligence',
    'AI skills development course',
    // 7. Internship Training
    'Internship training in Rasipuram',
    'IT internship in Rasipuram',
    'Software development internship',
    'Web development internship',
    'Python internship training',
    'Full stack developer internship',
    'Internship for college students',
    'Internship for engineering students',
    'Technical internship training',
    'Practical internship for students',
    'Internship certificate training',
    'Industry-oriented internship',
    'Summer internship in Rasipuram',
    'Internship opportunities for freshers',
    'Project-based internship training',
    // 8. Final Year Projects
    'Final year projects in Rasipuram',
    'Final year project training institute',
    'Engineering final year projects',
    'Computer science final year projects',
    'IT final year projects',
    'Python final year projects',
    'Java final year projects',
    'AI final year projects',
    'Machine learning final year projects',
    'Web development final year projects',
    'Full stack final year projects',
    'Final year project guidance',
    'Student project development training',
    'College project assistance',
    'Final year project ideas for students',
    // 9. Soft Skills Training
    'Soft skills training in Rasipuram',
    'Communication skills training',
    'English communication classes in Rasipuram',
    'Personality development classes',
    'Interview skills training',
    'Public speaking training',
    'Group discussion training',
    'Leadership skills training',
    'Professional communication training',
    'Workplace skills training',
    'Confidence building classes',
    'Presentation skills training',
    'Corporate soft skills training',
    'Employability skills training',
    'Communication skills for college students',
    // 10. Local & Brand Keywords
    'NextGen Academy Rasipuram',
    'NextGen Academy courses',
    'NextGen Academy admission',
    'NextGen Academy Tally training',
    'NextGen Academy IT courses',
    'Best IT training institute in Rasipuram',
    'Best software training institute in Rasipuram',
    'Best programming institute in Rasipuram',
    'Skill development centre in Rasipuram',
    'Job oriented training in Rasipuram',
    'Software courses near Rasipuram',
    'IT training near Namakkal',
    'Computer courses near Rasipuram',
    'Professional training institute near me',
    'Career training academy in Rasipuram',
  ],
  authors: [{ name: 'NextGen Academy', url: BASE_URL }],
  creator: 'NextGen Academy',
  publisher: 'NextGen Academy',
  category: 'Education',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: BASE_URL,
    siteName: 'NextGen Academy',
    title: "NextGen Academy | Building Tomorrow's Software Engineering & QA Talent",
    description:
      'Hands-on technology training, 1-on-1 mentorship, real-world projects, and placement assistance in Rasipuram, Namakkal.',
  },
  twitter: {
    card: 'summary_large_image',
    title: "NextGen Academy | Building Tomorrow's Software Engineering & QA Talent",
    description:
      'Learn Full Stack, Frontend, Backend, AI & LLM Engineering, and Tally Prime with live mentorship & placement support.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body style={{ margin: 0, padding: 0 }}>
        <StructuredData />
        <ThemeRegistry>{children}</ThemeRegistry>
      </body>
    </html>
  );
}
