export interface Module {
  title: string;
  duration: string;
  topics: string[];
}

export interface Project {
  title: string;
  description: string;
  techStack: string[];
  image: string;
}

export interface Course {
  id: string;
  title: string;
  subtitle: string;
  category: 'fullstack' | 'frontend' | 'backend' | 'ai';
  categoryLabel: string;
  badge: string;
  rating: number;
  reviewsCount: number;
  studentsEnrolled: number;
  duration: string;
  level: 'Beginner to Advanced' | 'Intermediate to Pro' | 'All Levels' | 'Intermediate to Advanced';
  originalPrice: number;
  discountedPrice: number;
  emiStartsAt: number;
  nextBatchDate: string;
  seatsLeft: number;
  description: string;
  highlights: string[];
  skillsGained: string[];
  modules: Module[];
  projects: Project[];
  color: string;
  gradient: string;
  popular?: boolean;
}

export const COURSES: Course[] = [
  // ================= FULL STACK DEV (2 COURSES) =================
  {
    id: 'fullstack-mastery',
    title: 'Full Stack Web Development (MERN + Next.js)',
    subtitle: 'Master Frontend, Backend, Cloud Deployment, and System Design with Next.js 15 & Node.js',
    category: 'fullstack',
    categoryLabel: 'Full Stack Dev',
    badge: '🔥 Bestseller',
    popular: true,
    rating: 4.9,
    reviewsCount: 1420,
    studentsEnrolled: 3850,
    duration: '6 Months (24 Weeks)',
    level: 'Beginner to Advanced',
    originalPrice: 49999,
    discountedPrice: 29999,
    emiStartsAt: 2499,
    nextBatchDate: 'Oct 15, 2026',
    seatsLeft: 6,
    description:
      'Comprehensive industry-aligned program designed to turn beginners into Production-Ready Full Stack Software Engineers. Learn React, Next.js, Node.js, Express, MongoDB, PostgreSQL, GraphQL, Docker, and AWS.',
    highlights: [
      '100% Live Interactive Coding Sessions & 1-on-1 Mentorship',
      '12+ Real-World Production Projects',
      'Dedicated Placement Assistance & Guaranteed Mock Interviews',
      'System Design & Algorithmic Problem Solving (DSA)',
    ],
    skillsGained: [
      'TypeScript',
      'React.js',
      'Next.js 15',
      'Node.js',
      'Express.js',
      'MongoDB',
      'PostgreSQL',
      'Prisma ORM',
      'Docker',
      'AWS Deployments',
    ],
    modules: [
      {
        title: 'Module 1: Web Fundamentals & Modern JavaScript (ES6+)',
        duration: '3 Weeks',
        topics: ['Semantic HTML5 & CSS3', 'JavaScript Engine & Event Loop', 'Async/Await & Fetch API', 'DOM Manipulation'],
      },
      {
        title: 'Module 2: Frontend Mastery with React 19 & Next.js 15',
        duration: '5 Weeks',
        topics: ['React Components & Custom Hooks', 'State Management (Zustand/Redux)', 'Next.js App Router & SSR', 'Server Actions'],
      },
      {
        title: 'Module 3: Backend Engineering & Microservices',
        duration: '5 Weeks',
        topics: ['RESTful API Design', 'Node.js & Express Framework', 'MongoDB & PostgreSQL', 'JWT & OAuth Authentication'],
      },
      {
        title: 'Module 4: DevOps, Cloud & System Design',
        duration: '4 Weeks',
        topics: ['Docker Containerization', 'AWS S3, EC2 & Cloudfront', 'System Architecture & Caching', 'CI/CD Pipelines'],
      },
    ],
    projects: [
      {
        title: 'Cloud-Based AI Document SaaS',
        description: 'Multi-tenant SaaS with real-time PDF processing, OpenAI embeddings, and Stripe payment gateway.',
        techStack: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Stripe', 'Docker'],
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
      },
    ],
    color: '#00F2FE',
    gradient: 'linear-gradient(135deg, #00F2FE 0%, #4FACFE 100%)',
  },
  {
    id: 'fullstack-python',
    title: 'Python Full Stack Software Engineering',
    subtitle: 'Build Enterprise Scalable Web Apps using Python, Django, FastAPI, React & PostgreSQL',
    category: 'fullstack',
    categoryLabel: 'Full Stack Dev',
    badge: '⚡ High Growth',
    rating: 4.8,
    reviewsCount: 950,
    studentsEnrolled: 2200,
    duration: '5 Months (20 Weeks)',
    level: 'Beginner to Advanced',
    originalPrice: 44999,
    discountedPrice: 26999,
    emiStartsAt: 2199,
    nextBatchDate: 'Oct 22, 2026',
    seatsLeft: 8,
    description:
      'Master Python backend architecture combined with modern React frontend interfaces. Build high-concurrency APIs with FastAPI, relational database schemas with Django ORM, and automated deployment pipelines.',
    highlights: [
      'Comprehensive Python 3.12 Deep Dive & Async I/O',
      'High-Speed Microservices with FastAPI & Celery Tasks',
      'React 19 & Modern UI Development',
      'Database Optimization & Redis Caching',
    ],
    skillsGained: [
      'Python 3.12',
      'Django REST',
      'FastAPI',
      'React.js',
      'PostgreSQL',
      'Celery & Redis',
      'Docker',
      'GraphQL',
    ],
    modules: [
      {
        title: 'Module 1: Advanced Python & Object Oriented Architecture',
        duration: '4 Weeks',
        topics: ['Python Data Structures & OOP', 'Decorators, Generators & Context Managers', 'Asyncio & Concurrency', 'Unit Testing with PyTest'],
      },
      {
        title: 'Module 2: Django & FastAPI Web Services',
        duration: '5 Weeks',
        topics: ['Django ORM & Relational Schema Design', 'REST Framework & Serializers', 'FastAPI High Performance Async Endpoints', 'Authentication & JWT'],
      },
      {
        title: 'Module 3: Frontend Integration with React',
        duration: '5 Weeks',
        topics: ['React Component Trees', 'State Management & Hooks', 'API Consumption & Axios', 'Responsive Layouts'],
      },
      {
        title: 'Module 4: Deployment & Distributed Workflows',
        duration: '4 Weeks',
        topics: ['Celery Asynchronous Task Queues', 'Dockerization & Gunicorn', 'AWS Elastic Beanstalk Deployment', 'CI/CD Pipelines'],
      },
    ],
    projects: [
      {
        title: 'Fintech Wealth Management Portal',
        description: 'Real-time stock portfolio tracker with async stock alert engine powered by Python, FastAPI, and React.',
        techStack: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'Redis', 'Docker'],
        image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80',
      },
    ],
    color: '#38BDF8',
    gradient: 'linear-gradient(135deg, #38BDF8 0%, #0284C7 100%)',
  },

  // ================= FRONTEND (2 COURSES) =================
  {
    id: 'frontend-engineer',
    title: 'Frontend Engineering Masterclass (React 19 & Next.js)',
    subtitle: 'Craft Pixel-Perfect UIs with React 19, Next.js 15, TypeScript, MUI & Design Systems',
    category: 'frontend',
    categoryLabel: 'Frontend',
    badge: '🌟 Top Rated',
    popular: true,
    rating: 4.9,
    reviewsCount: 1120,
    studentsEnrolled: 2900,
    duration: '4 Months (16 Weeks)',
    level: 'Beginner to Advanced',
    originalPrice: 39999,
    discountedPrice: 22999,
    emiStartsAt: 1899,
    nextBatchDate: 'Oct 20, 2026',
    seatsLeft: 9,
    description:
      'Become a high-paying UI/UX Frontend Architect. Master advanced React patterns, Framer Motion animations, state management architecture, MUI, Web Performance Optimization, and Accessibility.',
    highlights: [
      'Master Advanced CSS, Material UI & Design Tokens',
      'Build High Performance 60fps Web Apps & Micro-Animations',
      'Frontend System Design & Core Web Vitals (100/100 Lighthouse)',
      'State Management with Zustand & React Query',
    ],
    skillsGained: [
      'React 19',
      'Next.js 15',
      'TypeScript',
      'Material UI',
      'Framer Motion',
      'Zustand',
      'Tailwind CSS',
      'Web Performance',
    ],
    modules: [
      {
        title: 'Module 1: Advanced Modern JavaScript & TypeScript',
        duration: '3 Weeks',
        topics: ['Generics & Deep Type Systems', 'Functional Programming', 'ES Next Features', 'Browser Rendering Path'],
      },
      {
        title: 'Module 2: React 19 Deep Dive & State Architecture',
        duration: '4 Weeks',
        topics: ['Concurrent Mode & Transitions', 'Compound Components', 'State Machines & Zustand', 'Custom Hook Libraries'],
      },
      {
        title: 'Module 3: Enterprise UI Frameworks & Animations',
        duration: '4 Weeks',
        topics: ['Material UI Component Customization', 'Design Tokens & Themes', 'Framer Motion Micro-interactions', 'Responsive Layouts'],
      },
      {
        title: 'Module 4: Next.js App Router & Production Launch',
        duration: '5 Weeks',
        topics: ['Server vs Client Components', 'Streaming Boundaries', 'Lighthouse 100/100 Web Vitals', 'Testing with Jest & RTL'],
      },
    ],
    projects: [
      {
        title: 'Crypto Analytics Dashboard',
        description: 'Real-time WebSocket market ticker with interactive Canvas charts, dark mode MUI theme, and custom widgets.',
        techStack: ['React 19', 'TypeScript', 'MUI', 'Chart.js', 'Framer Motion'],
        image: 'https://images.unsplash.com/photo-1642543492481-44e81e3914a7?auto=format&fit=crop&w=800&q=80',
      },
    ],
    color: '#7F00FF',
    gradient: 'linear-gradient(135deg, #7F00FF 0%, #E100FF 100%)',
  },
  {
    id: 'frontend-ui-ux',
    title: 'Modern UI/UX Architecture & Creative Frontend',
    subtitle: 'Build Stunning Interactive Interfaces with Vue.js, Tailwind, WebGL & Micro-Frontend Systems',
    category: 'frontend',
    categoryLabel: 'Frontend',
    badge: '✨ Trending',
    rating: 4.8,
    reviewsCount: 780,
    studentsEnrolled: 1850,
    duration: '3.5 Months (14 Weeks)',
    level: 'All Levels',
    originalPrice: 35999,
    discountedPrice: 19999,
    emiStartsAt: 1599,
    nextBatchDate: 'Oct 28, 2026',
    seatsLeft: 7,
    description:
      'Master the art of creative web development. Build interactive 3D web applications, micro-frontends, scalable design systems, and responsive layouts using Vue 3, Nuxt.js, Tailwind CSS, and Three.js.',
    highlights: [
      'Vue 3 Composition API & Nuxt 3 Framework',
      'Tailwind CSS & Component Architecture',
      '3D Interactive Web Experiences with Three.js & Canvas',
      'Micro-Frontend Architecture with Module Federation',
    ],
    skillsGained: [
      'Vue 3',
      'Nuxt 3',
      'Tailwind CSS',
      'Three.js',
      'HTML5 Canvas',
      'JavaScript ES6+',
      'Pinia State',
      'Vite Build Engine',
    ],
    modules: [
      {
        title: 'Module 1: Vue 3 & Modern UI Component Design',
        duration: '3 Weeks',
        topics: ['Composition API & Script Setup', 'Reactivity System Deep Dive', 'Pinia State Management', 'Tailwind Utilities'],
      },
      {
        title: 'Module 2: Creative Web Animations & 3D Canvas',
        duration: '4 Weeks',
        topics: ['GSAP Timeline Animations', 'HTML5 Canvas & Particle Systems', 'Three.js 3D Viewports', 'Scroll-driven Animations'],
      },
      {
        title: 'Module 3: Enterprise Nuxt 3 & SSR',
        duration: '4 Weeks',
        topics: ['Nuxt 3 Server Routes', 'SEO Optimization & Meta Engine', 'Headless CMS Integration', 'Edge Deployment'],
      },
      {
        title: 'Module 4: Micro-Frontends & Design Tokens',
        duration: '3 Weeks',
        topics: ['Module Federation Architecture', 'Figma to Code Automation', 'Accessibility (a11y) Standards', 'Storybook Documentation'],
      },
    ],
    projects: [
      {
        title: 'Interactive 3D Product Showcase',
        description: 'Immersive 3D e-commerce landing page with real-time model customizer, custom shaders, and smooth GSAP transitions.',
        techStack: ['Vue 3', 'Nuxt 3', 'Three.js', 'GSAP', 'Tailwind CSS'],
        image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80',
      },
    ],
    color: '#EC4899',
    gradient: 'linear-gradient(135deg, #EC4899 0%, #8B5CF6 100%)',
  },

  // ================= BACKEND (2 COURSES) =================
  {
    id: 'backend-system-design',
    title: 'Backend Engineering & Distributed Systems',
    subtitle: 'Architect High-Throughput APIs with Node.js, Go, PostgreSQL, Redis, Kafka & Kubernetes',
    category: 'backend',
    categoryLabel: 'Backend',
    badge: '🚀 Advanced',
    popular: true,
    rating: 4.9,
    reviewsCount: 850,
    studentsEnrolled: 1950,
    duration: '4 Months (16 Weeks)',
    level: 'Intermediate to Pro',
    originalPrice: 44999,
    discountedPrice: 26999,
    emiStartsAt: 2199,
    nextBatchDate: 'Oct 18, 2026',
    seatsLeft: 4,
    description:
      'Learn how tech giants like Netflix, Uber, and Stripe build bulletproof backend infrastructure. Master database indexing, query optimization, message queues, microservices, and system architecture.',
    highlights: [
      'Scale APIs from 1K to 1M RPM (Requests Per Minute)',
      'SQL, NoSQL & Distributed Caching Strategies',
      'Event-Driven Architecture with Apache Kafka',
      'System Design Case Studies (Uber, WhatsApp, YouTube)',
    ],
    skillsGained: [
      'Node.js & Go',
      'PostgreSQL',
      'Redis Caching',
      'Apache Kafka',
      'gRPC & REST',
      'Docker & K8s',
      'System Design',
      'Database Indexing',
    ],
    modules: [
      {
        title: 'Module 1: Advanced Node.js & Go Concurrency',
        duration: '4 Weeks',
        topics: ['Node.js Event Loop & Cluster', 'Goroutines & Concurrency in Go', 'gRPC Protocol Buffers', 'RESTful API Standards'],
      },
      {
        title: 'Module 2: Database Performance Tuning',
        duration: '4 Weeks',
        topics: ['PostgreSQL Indexing & Execution Plans', 'ACID Transactions & Locks', 'NoSQL Modeling with MongoDB', 'Sharding & Replication'],
      },
      {
        title: 'Module 3: Distributed Event-Driven Systems',
        duration: '4 Weeks',
        topics: ['Apache Kafka Event Streams', 'Redis Caching Patterns', 'Rate Limiting & Circuit Breakers', 'API Gateways'],
      },
      {
        title: 'Module 4: Cloud Infrastructure & DevOps',
        duration: '4 Weeks',
        topics: ['Kubernetes Orchestration', 'Terraform IaC', 'Prometheus & Grafana', 'High Availability Deployment'],
      },
    ],
    projects: [
      {
        title: 'Distributed Payment Processing Engine',
        description: 'Idempotent transaction engine using Go, PostgreSQL, Redis distributed locks, and Kafka event streaming.',
        techStack: ['Go', 'PostgreSQL', 'Redis', 'Kafka', 'Docker'],
        image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80',
      },
    ],
    color: '#00F5A0',
    gradient: 'linear-gradient(135deg, #00F5A0 0%, #00B4D8 100%)',
  },
  {
    id: 'backend-java-microservices',
    title: 'Java Spring Boot & Cloud Microservices Architecture',
    subtitle: 'Build Enterprise Resilient Backends with Java 21, Spring Boot 3, Spring Cloud, PostgreSQL & AWS',
    category: 'backend',
    categoryLabel: 'Backend',
    badge: '🏢 Enterprise Standard',
    rating: 4.85,
    reviewsCount: 1040,
    studentsEnrolled: 2600,
    duration: '4.5 Months (18 Weeks)',
    level: 'Intermediate to Advanced',
    originalPrice: 47999,
    discountedPrice: 28999,
    emiStartsAt: 2399,
    nextBatchDate: 'Oct 24, 2026',
    seatsLeft: 5,
    description:
      'Master the backbone of corporate tech stacks. Build enterprise-grade REST APIs and microservices using Java 21, Spring Boot 3, Spring Security, Hibernate ORM, RabbitMQ, and AWS Cloud services.',
    highlights: [
      'Modern Java 21 Virtual Threads & Concurrency',
      'Spring Boot 3, JPA/Hibernate & Spring Security',
      'Distributed Tracing & Resilience with Resilience4j',
      'AWS Cloud Deployment & Dockerization',
    ],
    skillsGained: [
      'Java 21',
      'Spring Boot 3',
      'Spring Cloud',
      'Hibernate ORM',
      'PostgreSQL',
      'RabbitMQ',
      'Docker',
      'AWS ECS',
    ],
    modules: [
      {
        title: 'Module 1: Java 21 Core & Object-Oriented Architecture',
        duration: '4 Weeks',
        topics: ['Java 21 Features & Virtual Threads', 'Collections & Streams API', 'Design Patterns in Java', 'Unit Testing with JUnit 5 & Mockito'],
      },
      {
        title: 'Module 2: Spring Boot 3 & Relational Databases',
        duration: '4 Weeks',
        topics: ['Spring IoC & Dependency Injection', 'Spring Data JPA & Hibernate', 'PostgreSQL Query Optimization', 'REST API Design & Swagger'],
      },
      {
        title: 'Module 3: Microservices & Spring Cloud',
        duration: '5 Weeks',
        topics: ['Eureka Service Discovery', 'Spring Cloud Gateway & Auth', 'Distributed Tracing (Zipkin/Sleuth)', 'RabbitMQ Messaging'],
      },
      {
        title: 'Module 4: Security, Docker & AWS Cloud',
        duration: '5 Weeks',
        topics: ['Spring Security 6 & OAuth2/JWT', 'Dockerization & Multi-stage Builds', 'AWS RDS & ECS Deployment', 'CI/CD Pipelines'],
      },
    ],
    projects: [
      {
        title: 'Enterprise Banking Microservices Core',
        description: 'Multi-service banking platform with OAuth2 single sign-on, transaction auditing, and async notification bus.',
        techStack: ['Java 21', 'Spring Boot 3', 'Spring Cloud', 'PostgreSQL', 'RabbitMQ', 'Docker'],
        image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80',
      },
    ],
    color: '#10B981',
    gradient: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
  },

  // ================= AI COURSES (2 COURSES) =================
  {
    id: 'ai-llm-engineering',
    title: 'AI & LLM Application Engineering',
    subtitle: 'Build Enterprise AI Agents, RAG Pipelines, LangChain Apps & Vector Database Solutions',
    category: 'ai',
    categoryLabel: 'AI Courses',
    badge: '🌟 Future-Proof',
    popular: true,
    rating: 4.95,
    reviewsCount: 520,
    studentsEnrolled: 1100,
    duration: '4 Months (16 Weeks)',
    level: 'Intermediate to Advanced',
    originalPrice: 54999,
    discountedPrice: 32999,
    emiStartsAt: 2699,
    nextBatchDate: 'Oct 25, 2026',
    seatsLeft: 7,
    description:
      'Learn how to leverage AI models, LLMs, LangChain, LlamaIndex, Pinecone, and PyTorch to build production-grade Generative AI agents and intelligent data pipelines.',
    highlights: [
      'Build Autonomous AI Agents & RAG Systems',
      'Fine-Tuning Open Source LLMs (Llama 3, Mistral)',
      'Vector Databases: Pinecone, Qdrant & Milvus',
      'Deploy Production AI Services on Cloud GPUs',
    ],
    skillsGained: [
      'Python for AI',
      'OpenAI API',
      'LangChain',
      'RAG Architecture',
      'Pinecone / Qdrant',
      'Prompt Engineering',
      'FastAPI',
      'PyTorch',
    ],
    modules: [
      {
        title: 'Module 1: Python for AI & Large Language Models',
        duration: '4 Weeks',
        topics: ['Advanced Python Async IO', 'OpenAI & Anthropic APIs', 'Embeddings & Tokenization', 'Prompt Engineering'],
      },
      {
        title: 'Module 2: RAG Architecture & Vector DBs',
        duration: '4 Weeks',
        topics: ['Chunking & Semantic Search', 'Pinecone & Qdrant Setup', 'Hybrid Keyword/Vector Search', 'RAG Precision Metrics'],
      },
      {
        title: 'Module 3: LangChain & Autonomous AI Agents',
        duration: '4 Weeks',
        topics: ['LangChain Expression Language', 'LangGraph Multi-Agent Systems', 'Tool & Function Calling', 'Autonomous Execution Agents'],
      },
      {
        title: 'Module 4: Fine-Tuning & GPU Cloud MLOps',
        duration: '4 Weeks',
        topics: ['PEFT / QLoRA Fine-tuning', 'Model Serving with vLLM', 'FastAPI Microservices', 'Monitoring with LangSmith'],
      },
    ],
    projects: [
      {
        title: 'Autonomous Code Review & Legal Audit AI Agent',
        description: 'Multi-agent system that ingests repository files, performs automated security audits, and generates unit tests.',
        techStack: ['Python', 'LangChain', 'Pinecone', 'FastAPI', 'Llama 3', 'Streamlit'],
        image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
      },
    ],
    color: '#00F2FE',
    gradient: 'linear-gradient(135deg, #00F2FE 0%, #7F00FF 100%)',
  },
  {
    id: 'ai-generative-agents',
    title: 'Generative AI & Autonomous Multi-Agent Systems',
    subtitle: 'Master Deep Learning, Computer Vision, Multi-Agent Systems & Hugging Face Transformers',
    category: 'ai',
    categoryLabel: 'AI Courses',
    badge: '🤖 cutting-Edge',
    rating: 4.9,
    reviewsCount: 640,
    studentsEnrolled: 1450,
    duration: '4.5 Months (18 Weeks)',
    level: 'Intermediate to Pro',
    originalPrice: 59999,
    discountedPrice: 34999,
    emiStartsAt: 2899,
    nextBatchDate: 'Oct 30, 2026',
    seatsLeft: 6,
    description:
      'Master deep learning foundations and build cutting-edge multi-agent AI ecosystems. Learn PyTorch, Transformer models, Computer Vision, Reinforcement Learning, and Multi-Agent Orchestration.',
    highlights: [
      'Deep Learning & PyTorch Model Architectures',
      'Hugging Face Transformers & Vision Models',
      'Multi-Agent System Orchestration with AutoGen & CrewAI',
      'Deploying LLM APIs with Trition & TensorRT',
    ],
    skillsGained: [
      'PyTorch',
      'Hugging Face',
      'CrewAI',
      'AutoGen',
      'Computer Vision',
      'Transformers',
      'FastAPI',
      'MLOps',
    ],
    modules: [
      {
        title: 'Module 1: Deep Learning Foundations & PyTorch',
        duration: '4 Weeks',
        topics: ['Neural Networks from Scratch', 'PyTorch Tensors & Autograd', 'Convolutional Neural Networks (CNNs)', 'Optimization Algorithms'],
      },
      {
        title: 'Module 2: Transformer Architecture & Hugging Face',
        duration: '4 Weeks',
        topics: ['Self-Attention Mechanics', 'BERT, GPT & T5 Architectures', 'Hugging Face Datasets & Trainers', 'Model Compression & Quantization'],
      },
      {
        title: 'Module 3: Multi-Agent Systems (CrewAI & AutoGen)',
        duration: '5 Weeks',
        topics: ['Multi-Agent Collaboration Protocols', 'Task Delegation & Memory Systems', 'Autonomous Web Research Agents', 'Human-in-the-Loop AI'],
      },
      {
        title: 'Module 4: Enterprise MLOps & Production Pipelines',
        duration: '5 Weeks',
        topics: ['Model Registry with MLflow', 'Dockerized GPU Containerization', 'Kubernetes AI Workloads', 'Model Monitoring'],
      },
    ],
    projects: [
      {
        title: 'Enterprise Autonomous Research & Support Swarm',
        description: 'Collaborative AI swarm that researches tech documentation, writes bug fixes, and opens GitHub Pull Requests.',
        techStack: ['Python', 'CrewAI', 'PyTorch', 'Hugging Face', 'FastAPI', 'Docker'],
        image: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=800&q=80',
      },
    ],
    color: '#8B5CF6',
    gradient: 'linear-gradient(135deg, #8B5CF6 0%, #D946EF 100%)',
  },
];
