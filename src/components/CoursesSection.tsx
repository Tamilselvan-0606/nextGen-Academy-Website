'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  IconButton,
  Dialog,
  DialogContent,
  Chip,
  Divider,
} from '@mui/material';
import {
  Clock,
  ArrowRight,
  Code2,
  Cpu,
  Layers,
  Sparkles,
  Compass,
  Award,
  GraduationCap,
  Users2,
  FileCheck,
  Briefcase,
  CheckCircle2,
  X,
} from 'lucide-react';

export interface CourseProgram {
  id: string;
  title: string;
  subtitle: string;
  domain: string;
  duration: string;
  shortDuration: string;
  mode: string;
  image: string;
  icon: React.ElementType;
  overview: string;
  highlights: string[];
  techStack: string[];
  careerRoles: string[];
}

export const COURSE_PROGRAMS: CourseProgram[] = [
  {
    id: 'tally',
    title: 'Tally Prime',
    subtitle: 'Financial accounting, GST filing, TDS compliance & computerized auditing.',
    domain: 'Accounting & Finance',
    duration: '2.5 Months (10 Weeks)',
    shortDuration: '2.5 Months',
    mode: 'Classroom & Online Live',
    image: '/Images/courses/tally.jpg',
    icon: FileCheck,
    overview:
      'Master industry-standard corporate accounting with Tally Prime 4.0. Designed for commerce graduates, aspiring accountants, and entrepreneurs to manage real company ledgers, taxation, payroll, and auditing compliance.',
    highlights: [
      'End-to-end GST filing (GSTR-1, GSTR-3B, GSTR-9) & E-Way bills generation',
      'Multi-warehouse stock inventory tracking & aging analytics',
      'TDS / TCS deductions, challan generation, and quarterly e-returns',
      'Hands-on auditing practice on actual enterprise transactional data',
    ],
    techStack: ['Tally Prime 4.0', 'Double Entry', 'GST Invoicing', 'TDS / TCS', 'Payroll & PF/ESI', 'Balance Sheet Audit'],
    careerRoles: ['Accounts Executive', 'Tally Specialist', 'GST Consultant', 'Audit Assistant'],
  },
  {
    id: 'frontend',
    title: 'Front End Development',
    subtitle: 'Modern high-performance web apps with React 19, Next.js & TypeScript.',
    domain: 'Frontend Engineering',
    duration: '4 Months (16 Weeks)',
    shortDuration: '4 Months',
    mode: '100% Live Interactive',
    image: '/Images/courses/frontend.jpg',
    icon: Code2,
    overview:
      'Master frontend software development from core web mechanics and responsive design to building production-ready, lightning-fast web applications using React 19, Next.js 15, and TypeScript.',
    highlights: [
      'Deep dive into Modern JavaScript (ES6+), Event Loop, and TypeScript Strict Mode',
      'Component state orchestration with React 19, Custom Hooks, and Zustand',
      'Server-Side Rendering (SSR) and Static Generation (SSG) with Next.js App Router',
      'Responsive design systems, micro-interactions, and accessibility standards',
    ],
    techStack: ['React 19', 'Next.js 15', 'TypeScript', 'Tailwind CSS', 'MUI', 'Zustand', 'React Query'],
    careerRoles: ['Frontend Developer', 'UI Engineer', 'React Specialist', 'Web Application Engineer'],
  },
  {
    id: 'backend',
    title: 'Back End Development',
    subtitle: 'Scalable microservices, REST & GraphQL APIs, database architecture.',
    domain: 'Backend & Systems',
    duration: '4 Months (16 Weeks)',
    shortDuration: '4 Months',
    mode: '100% Live Interactive',
    image: '/Images/courses/backend.jpg',
    icon: Layers,
    overview:
      'Learn how to architect high-throughput backend services that power modern web and mobile apps. Focus on API design, secure authentication, relational and NoSQL database modeling, caching, and cloud deployments.',
    highlights: [
      'Scalable REST & GraphQL API design with Node.js, Express, and Python FastAPI',
      'Database schema modeling & optimization with PostgreSQL, MongoDB, and Prisma ORM',
      'JWT tokens, OAuth2, role-based access control (RBAC), and enterprise API security',
      'Redis in-memory caching, message queues, and Docker containerization',
    ],
    techStack: ['Node.js', 'Python FastAPI', 'PostgreSQL', 'MongoDB', 'Prisma ORM', 'Docker', 'Redis', 'JWT / OAuth'],
    careerRoles: ['Backend Engineer', 'API Developer', 'Node.js Developer', 'Database Specialist'],
  },
  {
    id: 'fullstack',
    title: 'Full Stack Development',
    subtitle: 'End-to-end engineering from responsive frontend to cloud databases & DevOps.',
    domain: 'Full Stack Engineering',
    duration: '6 Months (24 Weeks)',
    shortDuration: '6 Months',
    mode: 'Classroom & Online Live',
    image: '/Images/courses/fullstack-v2.jpg',
    icon: Briefcase,
    overview:
      'Our flagship software engineering program designed to transform learners into production-ready engineers. Covers every layer of modern software development from frontend to backend, cloud hosting, and automated testing.',
    highlights: [
      'Complete MERN + Next.js stack with TypeScript end-to-end type safety',
      '12+ production-grade portfolio projects built from scratch to cloud deployment',
      'DevOps workflows: Docker, GitHub Actions CI/CD pipelines, AWS EC2 & S3 deployment',
      'Extensive Data Structures & Algorithms (DSA) and system design interview training',
    ],
    techStack: ['React 19', 'Next.js 15', 'Node.js', 'TypeScript', 'PostgreSQL', 'MongoDB', 'Docker', 'AWS Cloud', 'DSA'],
    careerRoles: ['Full Stack Developer', 'Software Engineer', 'MERN Stack Developer', 'Technical Consultant'],
  },
  {
    id: 'ai-courses',
    title: 'AI Courses & LLM Engineering',
    subtitle: 'Generative AI, RAG pipelines, LangChain, autonomous multi-agents & fine-tuning.',
    domain: 'Artificial Intelligence',
    duration: '4.5 Months (18 Weeks)',
    shortDuration: '4.5 Months',
    mode: '100% Live Interactive',
    image: '/Images/courses/ai-v2.jpg',
    icon: Cpu,
    overview:
      'Master the future of technology. Dive deep into Python for AI, prompt engineering, vector embeddings, LangChain, autonomous multi-agent systems, and deploying custom LLM microservices to GPU clouds.',
    highlights: [
      'Vector databases (Pinecone, Qdrant) & semantic search pipeline engineering',
      'Production RAG architecture with document parsing, chunking, and precision metrics',
      'Autonomous multi-agent orchestration using LangGraph, CrewAI, and AutoGen',
      'Fine-tuning open models (Llama 3, Mistral) via PEFT/QLoRA and vLLM inference hosting',
    ],
    techStack: ['Python for AI', 'LangChain', 'CrewAI', 'RAG / Pinecone', 'Llama 3 / OpenAI', 'vLLM', 'FastAPI'],
    careerRoles: ['AI Engineer', 'LLM Developer', 'Generative AI Specialist', 'AI Solutions Architect'],
  },
  {
    id: 'final-year-projects',
    title: 'Final Yr Projects (BE, B.Tech, MCA, BCA)',
    subtitle: 'Academic capstone projects with IEEE papers, source code & viva coaching.',
    domain: 'Academic Capstones',
    duration: '1 to 2 Months Flexible',
    shortDuration: '1 - 2 Months',
    mode: '1-on-1 Mentorship',
    image: '/Images/courses/projects.jpg',
    icon: GraduationCap,
    overview:
      'Get hands-on mentorship from senior software engineers to build standout final year academic capstone projects. We guide students through system design, documentation, synopsis approval, implementation, and viva presentation.',
    highlights: [
      'Cutting-edge domains: AI/ML, Cloud Computing, Full Stack Web, IoT, and Blockchain',
      'Complete IEEE standard documentation, synopsis, UML diagrams, and SRS reports',
      '100% explained clean source code with line-by-line understanding sessions',
      'Mock viva examinations, presentation slide deck coaching, and execution readiness',
    ],
    techStack: ['IEEE Architecture', 'Full Stack / AI', 'SRS Documentation', 'Git', 'Viva Coaching', 'Live Hosting'],
    careerRoles: ['Project Ready Graduate', 'Junior Software Engineer', 'Research Associate'],
  },
  {
    id: 'internship',
    title: 'Industry Internship Program',
    subtitle: 'Work on live client repositories, Agile sprint cycles & get verified experience.',
    domain: 'Industry Experience',
    duration: '3 to 6 Months',
    shortDuration: '3 - 6 Months',
    mode: 'Hybrid & Campus',
    image: '/Images/courses/internship.jpg',
    icon: Sparkles,
    overview:
      'Bridge the gap between theoretical learning and corporate software engineering. Interns work alongside senior developers on real projects, participate in Agile sprints, write production pull requests, and gain verifiable experience.',
    highlights: [
      'Direct contribution to commercial applications and active client repositories',
      'Daily Agile scrums, sprint planning, Jira ticket tracking, and code reviews',
      'Official Experience Letter and Letter of Recommendation (LOR) upon completion',
      'Stipend opportunities for top performing engineering interns',
    ],
    techStack: ['Agile / Scrum', 'GitHub PRs', 'Production Testing', 'Jira Workflows', 'Client APIs', 'Release Mgmt'],
    careerRoles: ['Software Intern', 'Junior Web Developer', 'Associate Consultant'],
  },
  {
    id: 'soft-skills',
    title: 'Soft Skills Training',
    subtitle: 'Executive communication, public speaking, negotiation & corporate etiquette.',
    domain: 'Professional Growth',
    duration: '1 Month (4 Weeks)',
    shortDuration: '1 Month',
    mode: 'Interactive Workshops',
    image: '/Images/courses/softskills.jpg',
    icon: Users2,
    overview:
      'Technical excellence is only half the battle. Our corporate soft skills training instills confident communication, business email etiquette, cross-cultural collaboration, and emotional intelligence required to thrive in tech workplaces.',
    highlights: [
      'Overcoming hesitation & building commanding public speaking confidence',
      'Corporate email drafting, Slack/Teams etiquette, and technical presentation skills',
      'Constructive feedback handling, conflict resolution, and active listening',
      'Group discussions (GD) practice with real corporate interview topics',
    ],
    techStack: ['Public Speaking', 'Corporate Etiquette', 'Mock GDs', 'Executive Presence', 'Time Management'],
    careerRoles: ['Impactful Team Member', 'Team Lead Aspirant', 'Client-Facing Specialist'],
  },
  {
    id: 'carrier-guidance',
    title: 'Career Guidance & Mentorship',
    subtitle: '1-on-1 roadmap planning, domain selection, skill gap audit & transition roadmaps.',
    domain: 'Strategic Advisory',
    duration: 'Continuous Mentorship',
    shortDuration: 'Continuous',
    mode: '1-on-1 Personalized',
    image: '/Images/courses/guidance-v3.jpg',
    icon: Compass,
    overview:
      'Confused about whether to choose Full Stack, Cloud, Data, or AI? Our seasoned industry mentors sit down with you 1-on-1 to analyze your background, evaluate current market hiring trends, and build an actionable career trajectory.',
    highlights: [
      'Detailed skill gap evaluation and customized milestone roadmap creation',
      'Tech stack market value analysis (salary bands, hiring frequency, company expectations)',
      'Transition strategies for non-IT professionals and career-gap candidates',
      'Quarterly milestone checkpoints and continuous guidance until goal realization',
    ],
    techStack: ['1-on-1 Roadmaps', 'Skill Gap Audit', 'Market Analysis', 'Career Switching Guide', 'Benchmarking'],
    careerRoles: ['Targeted Career Trajectory', 'Industry-Ready Professional'],
  },
  {
    id: 'placement-assistance',
    title: 'Placement Assistance & Interview Prep',
    subtitle: 'ATS resume revamp, LinkedIn branding, GitHub review & mock interview rounds.',
    domain: '100% Job Ready',
    duration: 'Till You Get Placed',
    shortDuration: 'Till Placed',
    mode: 'Dedicated Placement Cell',
    image: '/Images/courses/placement-v3.jpg',
    icon: Award,
    overview:
      'We do not stop until you land your dream tech job. Our dedicated Placement Support team connects graduates directly with 250+ hiring partner tech startups and MNCs while polishing every element of your interview readiness.',
    highlights: [
      'ATS-compliant resume rewriting and LinkedIn profile search optimization',
      'GitHub portfolio curation highlighting live deployed production applications',
      'Rigorous technical mock interviews with senior engineers from Tier-1 companies',
      'Direct interview referrals, drive coordination, and offer salary negotiation guidance',
    ],
    techStack: ['ATS Resumes', 'LinkedIn Branding', 'GitHub Showcases', 'DSA Tech Mocks', '250+ Hiring Partners'],
    careerRoles: ['Placed Software Professional', 'High-Growth Tech Associate'],
  },
];

interface CoursesSectionProps {
  onOpenEnrollModal: (courseId?: string) => void;
}

const TOTAL_DOTS = 3;

function scrollTrackToSlide(el: HTMLDivElement | null, dotIndex: number) {
  if (!el) return;
  const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
  el.scrollTo({
    left: (maxScroll * dotIndex) / (TOTAL_DOTS - 1),
    behavior: 'smooth',
  });
}

function scrollTrackNextCard(el: HTMLDivElement | null) {
  if (!el) return;
  const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
  const firstCard = el.firstElementChild as HTMLElement | null;
  const step = firstCard ? firstCard.offsetWidth + 24 : el.clientWidth;
  const nextLeft = el.scrollLeft + step;
  el.scrollTo({
    left: nextLeft >= maxScroll - 8 ? 0 : nextLeft,
    behavior: 'smooth',
  });
}

export default function CoursesSection({ onOpenEnrollModal }: CoursesSectionProps) {
  const [detailProgram, setDetailProgram] = useState<CourseProgram | null>(null);
  const [activeDot, setActiveDot] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const activeDotRef = useRef(0);
  const isModalOpen = Boolean(detailProgram);

  const scrollToDot = useCallback((dotIndex: number) => {
    scrollTrackToSlide(trackRef.current, dotIndex);
    activeDotRef.current = dotIndex;
    setActiveDot(dotIndex);
  }, []);

  useEffect(() => {
    if (isPaused || isModalOpen) return;
    const timer = setInterval(() => {
      const el = trackRef.current;
      if (el && el.clientWidth < 900) {
        scrollTrackNextCard(el);
        return;
      }
      const next = (activeDotRef.current + 1) % TOTAL_DOTS;
      scrollTrackToSlide(el, next);
      activeDotRef.current = next;
      setActiveDot(next);
    }, 3500);
    return () => clearInterval(timer);
  }, [isPaused, isModalOpen]);

  const handleTrackScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    const ratio = el.scrollLeft / maxScroll;
    const nextDot = ratio < 0.25 ? 0 : ratio < 0.75 ? 1 : 2;
    activeDotRef.current = nextDot;
    setActiveDot(nextDot);
  };

  return (
    <>
      <Box
        id="courses"
        component="section"
        sx={{
          py: { xs: 8, md: 11 },
          backgroundColor: '#FFFFFF',
          backgroundImage: 'radial-gradient(circle at 12% 18%, rgba(11, 36, 113, 0.03) 0%, transparent 45%)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Container maxWidth="xl" sx={{ px: { xs: 3, sm: 6, md: 10, lg: 12 } }}>
          {/* Section Header */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: { xs: 'flex-start', md: 'flex-end' },
              flexDirection: { xs: 'column', md: 'row' },
              gap: 3,
              mb: { xs: 4.5, md: 6 },
            }}
          >
            <Box sx={{ maxWidth: 680 }}>
              {/* Eyebrow Label matching Hero Section */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2, mb: 1.5 }}>
                <Box
                  sx={{
                    width: 18,
                    height: 3,
                    borderRadius: 2,
                    backgroundColor: '#F59E0B',
                    flexShrink: 0,
                  }}
                />
                <Typography
                  variant="overline"
                  sx={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    color: '#475569',
                    lineHeight: 1,
                  }}
                >
                  OUR PROGRAMS
                </Typography>
              </Box>

              {/* Heading matching Hero font & colors */}
              <Typography
                variant="h2"
                sx={{
                  fontWeight: 700,
                  fontSize: { xs: '1.95rem', sm: '2.5rem', md: '2.9rem' },
                  lineHeight: 1.15,
                  letterSpacing: '-0.02em',
                  color: '#0A0A0A',
                  mb: 1.5,
                  fontFamily: "'Inter', 'Inter Fallback', sans-serif",
                }}
              >
                Explore Our Programs &{' '}
                <Box component="span" sx={{ color: '#bd9c18' }}>
                  Career Services.
                </Box>
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  color: '#475569',
                  fontSize: { xs: '0.95rem', md: '1.02rem' },
                  fontWeight: 500,
                  lineHeight: 1.65,
                }}
              >
                Click any program card to inspect its curriculum highlights, tools, and career roadmap.
              </Typography>
            </Box>
          </Box>

          {/* Horizontal Card Track */}
          <Box
            ref={trackRef}
            onScroll={handleTrackScroll}
            onPointerEnter={(e) => {
              if (e.pointerType !== 'touch') setIsPaused(true);
            }}
            onPointerLeave={(e) => {
              if (e.pointerType !== 'touch') setIsPaused(false);
            }}
            sx={{
              display: 'flex',
              gap: 3,
              overflowX: 'auto',
              pb: 2,
              pt: 1,
              px: 0.5,
              scrollSnapType: 'x mandatory',
              scrollBehavior: 'smooth',
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              '&::-webkit-scrollbar': {
                display: 'none',
              },
            }}
          >
            {COURSE_PROGRAMS.map((program) => {
              const ItemIcon = program.icon;

              return (
                <Box
                  key={program.id}
                  sx={{
                    position: 'relative',
                    overflow: 'hidden',
                    flex: '0 0 auto',
                    width: { xs: 280, sm: 300, md: 315 },
                    minHeight: { xs: 400, sm: 420, md: 440 },
                    scrollSnapAlign: 'start',
                    borderRadius: '12px',
                    p: 2,
                    display: 'flex',
                    flexDirection: 'column',
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E2E8F0',
                    boxShadow: '0 8px 24px rgba(15, 23, 42, 0.06)',
                    transition: 'transform 0.3s ease, border-color 0.35s ease, box-shadow 0.35s ease',
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      height: '0%',
                      backgroundColor: '#1a1a1a',
                      transition: 'height 0.42s cubic-bezier(0.22, 1, 0.36, 1)',
                      zIndex: 0,
                    },
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      bordercolor: '#bd9c18',
                      boxShadow: '0 18px 36px rgba(11, 36, 113, 0.24)',
                    },
                    '&:hover::before': {
                      height: '100%',
                    },
                    '&:hover .course-card-icon': {
                      color: '#FFFFFF',
                      backgroundColor: 'rgba(255, 255, 255, 0.14)',
                    },
                    '&:hover .course-card-title': {
                      color: '#FFFFFF',
                    },
                    '&:hover .course-card-cta': {
                      color: '#FFFFFF',
                    },
                  }}
                >
                  {/* Top Header Row: Line Icon + Program Title */}
                  <Box
                    sx={{
                      position: 'relative',
                      zIndex: 1,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1.5,
                      mb: 2,
                      minHeight: 44,
                    }}
                  >
                    <Box
                      className="course-card-icon"
                      sx={{
                        width: 42,
                        height: 42,
                        borderRadius: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        color: '#bd9c18',
                        backgroundColor: 'rgba(11, 36, 113, 0.06)',
                        transition: 'color 0.3s ease, background-color 0.3s ease',
                      }}
                    >
                      <ItemIcon size={25} strokeWidth={1.6} />
                    </Box>

                    <Typography
                      variant="h6"
                      className="course-card-title"
                      sx={{
                        fontFamily: "'Inter', 'Inter Fallback', sans-serif",
                        fontWeight: 700,
                        fontSize: '0.95rem',
                        lineHeight: 1.3,
                        color: '#0A0A0A',
                        transition: 'color 0.3s ease',
                      }}
                    >
                      {program.title}
                    </Typography>
                  </Box>

                  {/* Image Container with Overlapping Duration Pill */}
                  <Box sx={{ position: 'relative', zIndex: 1, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                    <Box
                      sx={{
                        position: 'absolute',
                        top: -12,
                        left: 10,
                        zIndex: 2,
                        backgroundColor: '#FFFFFF',
                        color: '#0A0A0A',
                        px: 1.6,
                        py: 0.45,
                        borderRadius: '6px',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        fontFamily: "'Inter', 'Inter Fallback', sans-serif",
                        boxShadow: '0 3px 10px rgba(15, 23, 42, 0.12)',
                        border: '1px solid #E2E8F0',
                      }}
                    >
                      {program.shortDuration}
                    </Box>

                    <Box
                      component="img"
                      src={program.image}
                      alt={program.title}
                      sx={{
                        width: '100%',
                        flexGrow: 1,
                        height: { xs: 255, sm: 275, md: 295 },
                        objectFit: 'cover',
                        borderRadius: '8px',
                        display: 'block',
                      }}
                    />
                  </Box>

                  {/* Plain Text Know More Link */}
                  <Box
                    role="button"
                    tabIndex={0}
                    onClick={() => setDetailProgram(program)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setDetailProgram(program);
                      }
                    }}
                    className="course-card-cta"
                    sx={{
                      position: 'relative',
                      zIndex: 1,
                      mt: 2.2,
                      mb: 0.4,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 0.8,
                      alignSelf: 'center',
                      cursor: 'pointer',
                      color: '#bd9c18',
                      fontFamily: "'Inter', 'Inter Fallback', sans-serif",
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      transition: 'color 0.3s ease',
                      '& .course-card-arrow': {
                        transition: 'transform 0.25s ease',
                      },
                      '&:hover .course-card-arrow': {
                        transform: 'translateX(4px)',
                      },
                    }}
                  >
                    <span>Know More</span>
                    <ArrowRight size={14} className="course-card-arrow" />
                  </Box>
                </Box>
              );
            })}
          </Box>

          {/* 3 Centered Pagination Dots */}
          <Box
            onPointerEnter={(e) => {
              if (e.pointerType !== 'touch') setIsPaused(true);
            }}
            onPointerLeave={(e) => {
              if (e.pointerType !== 'touch') setIsPaused(false);
            }}
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: 1.2,
              mt: 3,
            }}
          >
            {[0, 1, 2].map((dotIdx) => {
              const isActive = activeDot === dotIdx;
              return (
                <Box
                  key={dotIdx}
                  component="button"
                  type="button"
                  aria-label={`Go to slide ${dotIdx + 1}`}
                  onClick={() => scrollToDot(dotIdx)}
                  sx={{
                    width: isActive ? 28 : 10,
                    height: 10,
                    p: 0,
                    border: 'none',
                    borderRadius: '999px',
                    cursor: 'pointer',
                    backgroundColor: isActive ? '#bd9c18' : '#CBD5E1',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      backgroundColor: isActive ? '#bd9c18' : '#94A3B8',
                    },
                  }}
                />
              );
            })}
          </Box>
        </Container>
      </Box>

      {/* Program Details & Enrollment Dialog */}
      <Dialog
        open={Boolean(detailProgram)}
        onClose={() => setDetailProgram(null)}
        maxWidth="md"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              borderRadius: '16px',
              backgroundColor: '#FFFFFF',
              color: '#0A0A0A',
              border: '1px solid #E2E8F0',
              boxShadow: '0 24px 60px rgba(15, 23, 42, 0.2)',
              overflow: 'hidden',
            },
          },
        }}
      >
        {detailProgram && (
          <>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                px: { xs: 3, sm: 4 },
                py: 2.5,
                backgroundColor: '#1a1a1a',
                color: '#FFFFFF',
              }}
            >
              <Box>
                <Typography
                  variant="overline"
                  sx={{
                    color: '#bd9c18',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    fontSize: '0.72rem',
                    display: 'block',
                  }}
                >
                  {detailProgram.domain}
                </Typography>
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 700,
                    fontFamily: "'Inter', 'Inter Fallback', sans-serif",
                    color: '#FFFFFF',
                  }}
                >
                  {detailProgram.title}
                </Typography>
              </Box>
              <IconButton onClick={() => setDetailProgram(null)} sx={{ color: '#FFFFFF' }}>
                <X size={22} />
              </IconButton>
            </Box>

            <DialogContent sx={{ p: { xs: 3, sm: 4 } }}>
              {/* Meta Info */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap', mb: 2.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
                  <Clock size={16} color="#bd9c18" />
                  <Typography variant="body2" sx={{ color: '#475569', fontWeight: 500 }}>
                    Duration: <strong style={{ color: '#0A0A0A' }}>{detailProgram.duration}</strong>
                  </Typography>
                </Box>
              </Box>

              <Typography variant="body1" sx={{ color: '#475569', lineHeight: 1.7, mb: 3 }}>
                {detailProgram.overview}
              </Typography>

              {/* Key Highlights */}
              <Typography
                variant="subtitle2"
                sx={{
                  color: '#bd9c18',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  fontSize: '0.78rem',
                  mb: 1.2,
                }}
              >
                Curriculum Highlights
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 3 }}>
                {detailProgram.highlights.map((item, idx) => (
                  <Box key={idx} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.2 }}>
                    <CheckCircle2 size={17} color="#bd9c18" style={{ marginTop: 2, flexShrink: 0 }} />
                    <Typography variant="body2" sx={{ color: '#1E293B', fontWeight: 500, lineHeight: 1.55 }}>
                      {item}
                    </Typography>
                  </Box>
                ))}
              </Box>

              {/* Core Skills & Tools */}
              <Typography
                variant="subtitle2"
                sx={{
                  color: '#bd9c18',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  fontSize: '0.78rem',
                  mb: 1.2,
                }}
              >
                Core Skills & Tools
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 3 }}>
                {detailProgram.techStack.map((tech) => (
                  <Chip
                    key={tech}
                    label={tech}
                    size="small"
                    sx={{
                      backgroundColor: '#F1F5F9',
                      color: '#bd9c18',
                      fontWeight: 600,
                      border: '1px solid #CBD5E1',
                    }}
                  />
                ))}
              </Box>

              <Typography variant="body2" sx={{ color: '#475569', mb: 3 }}>
                <strong style={{ color: '#0A0A0A' }}>Target Job Roles:</strong>{' '}
                {detailProgram.careerRoles.join(' • ')}
              </Typography>

              <Divider sx={{ mb: 3 }} />

              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
                <Box>
                  <Typography variant="caption" sx={{ color: '#475569', display: 'block', fontWeight: 600 }}>
                    Ready to start your journey?
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#0A0A0A', fontWeight: 700 }}>
                    Admissions currently open at NextGen Academy
                  </Typography>
                </Box>

                <Button
                  variant="contained"
                  disableElevation
                  endIcon={<ArrowRight size={17} />}
                  onClick={() => {
                    const id = detailProgram.id;
                    setDetailProgram(null);
                    onOpenEnrollModal(id);
                  }}
                  sx={{
                    background: '#1a1a1a',
                    backgroundColor: '#1a1a1a',
                    color: '#FFFFFF',
                    borderRadius: '8px',
                    fontWeight: 600,
                    fontSize: '0.95rem',
                    px: 3.5,
                    py: 1.2,
                    textTransform: 'none',
                    '&:hover': {
                      background: '#2a2a2a',
                      backgroundColor: '#2a2a2a',
                    },
                  }}
                >
                  Enroll Now
                </Button>
              </Box>
            </DialogContent>
          </>
        )}
      </Dialog>
    </>
  );
}
