'use client';

import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Button,
  Chip,
  Paper,
  Divider,
} from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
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
  ChevronRight,
  MonitorCheck,
} from 'lucide-react';

export interface CourseProgram {
  id: string;
  title: string;
  subtitle: string;
  domain: string;
  duration: string;
  mode: string;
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
    mode: 'Classroom & Online Live',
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
    mode: '100% Live Interactive',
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
    mode: '100% Live Interactive',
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
    mode: 'Classroom & Online Live',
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
    mode: '100% Live Interactive',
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
    mode: '1-on-1 Mentorship',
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
    mode: 'Hybrid & Campus',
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
    mode: 'Interactive Workshops',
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
    mode: '1-on-1 Personalized',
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
    mode: 'Dedicated Placement Cell',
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

export default function CoursesSection({ onOpenEnrollModal }: CoursesSectionProps) {
  const [selectedId, setSelectedId] = useState<string>('tally');
  const activeProgram =
    COURSE_PROGRAMS.find((p) => p.id === selectedId) || COURSE_PROGRAMS[0];
  const ActiveIcon = activeProgram.icon;

  return (
    <Box
      id="courses"
      sx={{
        py: { xs: 8, md: 12 },
        background: 'linear-gradient(135deg, #120A2B 0%, #1A1736 50%, #0D061F 100%)',
        color: '#FFFFFF',
        position: 'relative',
      }}
    >
      <Container maxWidth="xl" sx={{ px: { xs: 2.5, sm: 5, md: 8, lg: 10 } }}>
        {/* Section Header */}
        <Box sx={{ textAlign: 'center', maxWidth: 860, mx: 'auto', mb: { xs: 5, md: 7 } }}>
          <Typography
            variant="h2"
            sx={{
              fontWeight: 800,
              fontSize: { xs: '2rem', sm: '2.8rem', md: '3.2rem' },
              mb: 1.5,
              color: '#FFFFFF',
              letterSpacing: '-0.02em',
            }}
          >
            Explore Our Programs &{' '}
            <Box component="span" sx={{ color: '#FFCC33' }}>
              Career Services
            </Box>
          </Typography>

          {/* Gold Underline Accent Bar */}
          <Box
            sx={{
              width: 70,
              height: 4,
              mx: 'auto',
              mb: 3,
              borderRadius: 2,
              background: 'linear-gradient(90deg, #FFCC33 0%, #E5B869 100%)',
              boxShadow: '0 2px 8px rgba(255, 204, 51, 0.4)',
            }}
          />

          <Typography
            variant="body1"
            sx={{
              color: '#E2E8F0',
              fontSize: { xs: '0.95rem', md: '1.05rem' },
              fontWeight: 400,
              lineHeight: 1.7,
            }}
          >
            Select a program from the menu to inspect its curriculum highlights, skills gained, and career roadmap.
          </Typography>
        </Box>

        {/* Split Showcase Layout */}
        <Grid container spacing={3.5} sx={{ alignItems: 'stretch' }}>
          {/* Left Column: Interactive Program Navigation List */}
          <Grid size={{ xs: 12, lg: 5 }}>
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: 1.2,
              }}
            >
              {COURSE_PROGRAMS.map((program, index) => {
                const isSelected = program.id === selectedId;
                const ItemIcon = program.icon;

                return (
                  <Box
                    key={program.id}
                    onClick={() => setSelectedId(program.id)}
                    sx={{
                      p: 2,
                      borderRadius: '12px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 2,
                      backgroundColor: isSelected
                        ? 'rgba(26, 16, 56, 0.95)'
                        : 'rgba(26, 26, 26, 0.6)',
                      border: isSelected
                        ? '1.5px solid #FFCC33'
                        : '1px solid rgba(255, 255, 255, 0.08)',
                      boxShadow: isSelected
                        ? '0 8px 24px rgba(0, 0, 0, 0.5), 0 0 12px rgba(255, 204, 51, 0.18)'
                        : 'none',
                      transition: 'all 0.22s ease',
                      '&:hover': {
                        backgroundColor: isSelected
                          ? 'rgba(26, 16, 56, 0.95)'
                          : 'rgba(32, 28, 48, 0.75)',
                        borderColor: isSelected ? '#FFCC33' : 'rgba(255, 204, 51, 0.4)',
                      },
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Typography
                        variant="caption"
                        sx={{
                          color: isSelected ? '#FFCC33' : '#94A3B8',
                          fontWeight: 800,
                          fontSize: '0.82rem',
                          minWidth: '24px',
                        }}
                      >
                        0{index + 1}
                      </Typography>
                      <Typography
                        variant="subtitle1"
                        sx={{
                          fontWeight: 700,
                          fontSize: '0.98rem',
                          color: isSelected ? '#FFCC33' : '#FFFFFF',
                          lineHeight: 1.3,
                          transition: 'color 0.2s ease',
                        }}
                      >
                        {program.title}
                      </Typography>
                    </Box>

                    <ChevronRight
                      size={18}
                      color={isSelected ? '#FFCC33' : 'rgba(255, 255, 255, 0.3)'}
                      style={{
                        transform: isSelected ? 'translateX(2px)' : 'none',
                        transition: 'transform 0.2s ease, color 0.2s ease',
                        flexShrink: 0,
                      }}
                    />
                  </Box>
                );
              })}
            </Box>
          </Grid>

          {/* Right Column: Dynamic Rich Details Showcase Panel */}
          <Grid size={{ xs: 12, lg: 7 }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProgram.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                style={{ height: '100%' }}
              >
                <Paper
                  elevation={0}
                  sx={{
                    p: { xs: 3, sm: 4.5 },
                    borderRadius: '16px',
                    backgroundColor: '#161424',
                    border: '1.5px solid rgba(255, 204, 51, 0.35)',
                    boxShadow: '0 16px 45px rgba(0, 0, 0, 0.6), 0 0 20px rgba(255, 204, 51, 0.1)',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <Box>
                    {/* Header Row */}
                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        flexWrap: 'wrap',
                        gap: 2,
                        mb: 2.5,
                      }}
                    >
                      <Box>
                        <Typography
                          variant="h4"
                          sx={{
                            fontWeight: 800,
                            color: '#FFFFFF',
                            fontSize: { xs: '1.4rem', sm: '1.75rem' },
                            lineHeight: 1.25,
                          }}
                        >
                          {activeProgram.title}
                        </Typography>
                      </Box>
                    </Box>

                    {/* Meta Info (Duration & Mode) */}
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 3,
                        flexWrap: 'wrap',
                        mb: 2.5,
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
                        <Clock size={16} color="#FFCC33" />
                        <Typography variant="body2" sx={{ color: '#E2E8F0', fontWeight: 600, fontSize: '0.88rem' }}>
                          Duration: <strong style={{ color: '#FFFFFF' }}>{activeProgram.duration}</strong>
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
                        <MonitorCheck size={16} color="#FFCC33" />
                        <Typography variant="body2" sx={{ color: '#E2E8F0', fontWeight: 600, fontSize: '0.88rem' }}>
                          Delivery: <strong style={{ color: '#FFFFFF' }}>{activeProgram.mode}</strong>
                        </Typography>
                      </Box>
                    </Box>

                    {/* Overview Paragraph */}
                    <Typography
                      variant="body1"
                      sx={{
                        color: '#E2E8F0',
                        lineHeight: 1.7,
                        fontSize: '0.96rem',
                        mb: 3,
                      }}
                    >
                      {activeProgram.overview}
                    </Typography>



                    {/* Core Skills & Tools */}
                    <Typography
                      variant="subtitle2"
                      sx={{
                        color: '#FFCC33',
                        fontWeight: 800,
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                        fontSize: '0.8rem',
                        mb: 1.5,
                      }}
                    >
                      Core Skills & Tools
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.2, mb: 3.5 }}>
                      {activeProgram.techStack.map((tech, idx) => (
                        <Box key={idx} sx={{ display: 'flex', alignItems: 'center', gap: 1.4 }}>
                          <Box
                            sx={{
                              width: 6,
                              height: 6,
                              borderRadius: '50%',
                              backgroundColor: '#FFCC33',
                              flexShrink: 0,
                            }}
                          />
                          <Typography
                            variant="body2"
                            sx={{
                              color: '#F1F5F9',
                              fontWeight: 600,
                              fontSize: '0.92rem',
                              lineHeight: 1.4,
                            }}
                          >
                            {tech}
                          </Typography>
                        </Box>
                      ))}
                    </Box>

                    {/* Career Roles */}
                    <Typography
                      variant="subtitle2"
                      sx={{
                        color: '#FFCC33',
                        fontWeight: 800,
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                        fontSize: '0.8rem',
                        mb: 0.8,
                      }}
                    >
                      Target Job Roles
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#CBD5E1', fontWeight: 500, fontSize: '0.9rem' }}>
                      {activeProgram.careerRoles.join(' • ')}
                    </Typography>
                  </Box>

                  {/* Bottom Action Footer */}
                  <Box
                    sx={{
                      pt: 3.5,
                      mt: 3.5,
                      borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: 2,
                    }}
                  >
                    <Box>
                      <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', fontWeight: 600 }}>
                        Ready to start your journey?
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#FFFFFF', fontWeight: 700 }}>
                        Next cohort admissions currently open
                      </Typography>
                    </Box>

                    {/* Enroll Now button with matching 2nd image reference */}
                    <Button
                      variant="contained"
                      endIcon={<ArrowRight size={17} color="#FFCC33" />}
                      onClick={() => onOpenEnrollModal(activeProgram.id)}
                      sx={{
                        background: 'linear-gradient(135deg, #1A1038 0%, #120A2B 100%)',
                        color: '#FFCC33',
                        border: '1.5px solid #FFCC33',
                        borderRadius: '8px',
                        fontWeight: 700,
                        fontSize: '0.95rem',
                        px: 3.5,
                        py: 1.1,
                        textTransform: 'none',
                        boxShadow: '0 4px 14px rgba(10, 5, 25, 0.4)',
                        transition: 'all 0.25s ease',
                        '&:hover': {
                          background: 'linear-gradient(135deg, #24144E 0%, #180D38 100%)',
                          borderColor: '#FFE066',
                          boxShadow: '0 6px 18px rgba(0, 0, 0, 0.5), 0 0 12px rgba(255, 204, 51, 0.25)',
                        },
                      }}
                    >
                      Enroll Now
                    </Button>
                  </Box>
                </Paper>
              </motion.div>
            </AnimatePresence>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
