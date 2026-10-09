import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import ThemeRegistry from '@/theme/ThemeRegistry';

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'NextGen Academy | Building Tomorrow\'s Software Engineering & QA Talent',
  description:
    'Empower your career with NextGen Academy. Learn Full Stack, Frontend, Backend, Mobile Apps, QA Automation, and AI Engineering with live mentorship & guaranteed placement support.',
  keywords: [
    'NextGen Academy',
    'Full Stack Course',
    'Software Testing Course',
    'QA Automation Training',
    'React Next.js Masterclass',
    'Backend System Design',
    'Mobile App Development',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body style={{ margin: 0, padding: 0 }}>
        <ThemeRegistry>{children}</ThemeRegistry>
      </body>
    </html>
  );
}
