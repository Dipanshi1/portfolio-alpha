export interface NavLinkItem {
  label: string
  href: `#${string}`
  id: string
}

export interface TrustPillar {
  value: string
  label: string
}

export interface ArchitectureNode {
  id: string
  layer: string
  title: string
  detail: string
  tag: string
}

export interface ServiceItem {
  id: string
  index: string
  title: string
  tag: string
  painPoint: string
  fix: string
  outcome: string
  deliverables: string[]
}

export interface CaseStudyHighlight {
  label: string
  value: string
}

export interface CaseStudy {
  id: string
  index: string
  client: string
  industry: string
  title: string
  summary: string
  problem: string
  built: string
  result: string
  highlights: CaseStudyHighlight[]
  stack: string[]
  accentHue: number
  liveUrl?: string
  repoUrl?: string
}

export interface ProcessStage {
  step: string
  title: string
  badge: string
  summary: string
  deliverables: string[]
  hint: string
}

export interface ToolGroup {
  category: string
  items: string[]
}

export interface ExperienceItem {
  role: string
  organization: string
  impact: string
}

export interface EducationItem {
  degree: string
  institution: string
  period: string
}

export interface TrainingItem {
  name: string
  issuer: string
  program?: string
  period?: string
  issued?: string
  certificateId?: string
  certificateUrl?: string
  detail: string
}

export interface CertificationLink {
  label: string
  href: string
}

export interface CertificationItem {
  name: string
  issuer: string
  type?: string
  links: CertificationLink[]
}

export interface SocialLink {
  label: string
  href: string
  handle: string
}

export const siteConfig = {
  name: 'Dipanshi Gupta',
  monogram: 'DG',
  role: 'AI & Full-Stack Engineer',
  location: 'Ghaziabad, India',
  timezone: 'IST (UTC+5:30)',
  availability: 'Open to internships, engineering opportunities, and select freelance projects',
  email: 'dipanshiigupta@gmail.com',
  siteUrl: '',
  ogImage: '',
  seoTitle: 'Dipanshi Gupta — AI & Full-Stack Engineer',
  seoDescription:
    'AI & Full-Stack Engineer based in Ghaziabad, India. I build AI-powered applications, full-stack web experiences, and reliable backend systems around real-world problems.',
  sameAs: [
    'https://github.com/Dipanshi1',
    'https://www.linkedin.com/in/dipanshi-gupta/',
    'https://x.com/dipanshig28',
    'https://me.developers.google.com/u/111250964267643470729',
  ],
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/Dipanshi1',
      handle: '@Dipanshi1',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/dipanshi-gupta/',
      handle: '/in/dipanshi-gupta',
    },
    {
      label: 'X / Twitter',
      href: 'https://x.com/dipanshig28',
      handle: '@dipanshig28',
    },
    {
      label: 'Google Developer',
      href: 'https://me.developers.google.com/u/111250964267643470729',
      handle: '111250964267643470729',
    },
  ] satisfies SocialLink[],
  copyrightYear: 2026,
}

export const navLinks: NavLinkItem[] = [
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Work', href: '#work', id: 'work' },
  { label: 'Process', href: '#process', id: 'process' },
  { label: 'Background', href: '#background', id: 'background' },
  { label: 'Contact', href: '#contact', id: 'contact' },
]

export const heroData = {
  eyebrow: 'AI & FULL-STACK ENGINEER · INDIA',
  headlineLead: 'I build intelligent products that turn complex problems into',
  headlineItalic: 'practical solutions.',
  subheadline:
    'AI-powered applications, full-stack experiences, and backend systems—designed with thoughtful engineering and built around real-world needs.',
  primaryCta: 'Explore selected work',
  primaryCtaHref: '#work',
  secondaryCta: 'Get in touch',
  metrics: [
    { value: 'AI products', label: 'Applied AI & NLP' },
    { value: 'Web engineering', label: 'Frontend & backend' },
    { value: 'Product thinking', label: 'Problem to solution' },
  ] satisfies TrustPillar[],
  diagram: {
    headerLabel: 'Engineering Approach',
    headerStatus: 'End-to-End',
    nodes: [
      {
        id: 'understand',
        layer: '01 · Understand',
        title: 'Problem & Requirements',
        detail: 'Clarify user needs, edge cases, and desired outcomes before writing code.',
        tag: 'Scope',
      },
      {
        id: 'build',
        layer: '02 · Build',
        title: 'AI, APIs & Interfaces',
        detail: 'Develop full-stack apps, REST APIs, and applied AI/NLP workflows in milestones.',
        tag: 'System',
      },
      {
        id: 'deliver',
        layer: '03 · Deliver',
        title: 'Testing & Clean Handover',
        detail: 'Verify functionality, deploy where applicable, and document the codebase.',
        tag: 'Ship',
      },
    ] satisfies ArchitectureNode[],
    telemetry: [
      { label: 'Focus', value: 'AI + Web' },
      { label: 'Stack', value: 'TS · PY' },
      { label: 'Base', value: 'IN · IST' },
    ],
  },
}

export const servicesData = {
  eyebrow: 'Services',
  title: 'Problems I help',
  titleItalic: 'teams & founders solve.',
  subtitle:
    'Practical engineering across full-stack web apps, applied AI features, and backend APIs—scoped around what you actually need built.',
  items: [
    {
      id: 'full-stack-apps',
      index: '01',
      title: 'Full-stack application development',
      tag: 'Full-Stack',
      painPoint: 'Need a web application but don’t know where to start.',
      fix: 'End-to-end web applications using React, Next.js, Python, and REST APIs—connecting clean interfaces with dependable backend logic.',
      outcome: 'A working, structured web application ready for real users and future iteration.',
      deliverables: [
        'Frontend & backend architecture',
        'React / Next.js interface',
        'REST API integration',
      ],
    },
    {
      id: 'ai-features',
      index: '02',
      title: 'AI-powered features & LLM applications',
      tag: 'AI / NLP',
      painPoint: 'Need to integrate AI into a product.',
      fix: 'Applied AI capabilities built with RAG pipelines, NLP workflows, and evaluation-aware LLM integrations focused on practical reliability.',
      outcome: 'Useful AI features grounded in real workflows rather than fragile prototypes.',
      deliverables: [
        'RAG & evidence retrieval flows',
        'NLP query classification',
        'Evaluation-aware LLM workflows',
      ],
    },
    {
      id: 'backend-apis',
      index: '03',
      title: 'Python backend & REST API development',
      tag: 'Backend',
      painPoint: 'Backend APIs are missing or need development.',
      fix: 'Python backend services with FastAPI, request validation, SQLite persistence, clear error handling, and maintainable endpoint design.',
      outcome: 'Clean, predictable APIs that are straightforward to test, connect, and extend.',
      deliverables: [
        'FastAPI REST endpoints',
        'Request validation & error handling',
        'SQLite data layer',
      ],
    },
    {
      id: 'frontend-ui',
      index: '04',
      title: 'Responsive frontend & UI implementation',
      tag: 'Frontend',
      painPoint: 'Existing interfaces feel confusing or outdated.',
      fix: 'Translating Figma designs and requirements into clean, responsive, accessible React and Tailwind CSS interfaces.',
      outcome: 'A clearer, more usable product experience across desktop and mobile screens.',
      deliverables: [
        'Figma to React & Tailwind UI',
        'Responsive layouts',
        'Accessible markup & interaction',
      ],
    },
    {
      id: 'mvp-development',
      index: '05',
      title: 'Product prototyping & MVP development',
      tag: 'MVP',
      painPoint: 'Need to turn an idea into a working MVP.',
      fix: 'Focused end-to-end scope delivered in tested milestones—prioritizing core functionality first with clear documentation and handover.',
      outcome: 'A functional MVP you can validate, demo, and iterate on with confidence.',
      deliverables: [
        'Scoped milestone plan',
        'Tested core workflows',
        'Documentation & clean handover',
      ],
    },
  ] satisfies ServiceItem[],
}

export const caseStudiesData = {
  eyebrow: 'Selected Work',
  title: 'Real engineering problems,',
  titleItalic: 'practical builds.',
  subtitle:
    'Selected projects across applied AI, full-stack product engineering, LLM evaluation, and backend fundamentals.',
  items: [
    {
      id: 'manaksetu',
      index: '01',
      client: 'ManakSetu',
      industry: 'Featured · AI & Product Engineering',
      title:
        'Turning complex Indian standards and procurement requirements into structured intelligence',
      summary:
        'An AI-powered platform focused on helping users navigate complex Indian standards and procurement requirements through structured evidence retrieval.',
      problem:
        'Indian standards and procurement requirements are dense and spread across technical documentation, making it slow and error-prone to locate relevant details and understand what applies.',
      built:
        'Contributed to Smart India Hackathon team leadership, frontend implementation, and backend/API integration within an architecture combining Next.js, React, FastAPI, AI/RAG evidence retrieval workflows, and Qdrant.',
      result:
        'Delivered a working end-to-end application that organizes evidence retrieval into a clear, usable interface—turning unstructured requirements into navigable product intelligence.',
      highlights: [
        { label: 'Contribution', value: 'Team leadership, frontend & API integration' },
        { label: 'Workflow', value: 'AI/RAG evidence retrieval with Qdrant' },
        { label: 'Architecture', value: 'Next.js & React UI · FastAPI backend' },
      ],
      stack: ['Next.js', 'React', 'FastAPI', 'AI/RAG', 'Qdrant'],
      accentHue: 242,
      liveUrl: 'https://project-manak-setu.vercel.app',
      repoUrl: 'https://github.com/Dipanshi1/ManakSetu',
    },
    {
      id: 'university-chatbot',
      index: '02',
      client: 'University Student Support Chatbot',
      industry: 'AI / NLP',
      title: 'Making university information more accessible through NLP-based query classification',
      summary:
        'An interactive student support assistant that classifies university-related queries into structured intents using classical NLP.',
      problem:
        'Students frequently need answers to common academic and administrative questions that are scattered across notices, portals, and documents.',
      built:
        'Built a 26-intent NLP classification pipeline using TF-IDF vectorization and LinearSVC, backed by an experimental setup for model evaluation and deployed as a Streamlit web application.',
      result:
        'Shipped a reproducible, publicly accessible NLP application that demonstrates structured data preparation, model evaluation, and end-to-end deployment.',
      highlights: [
        { label: 'Intent scope', value: '26 university support intents' },
        { label: 'Model pipeline', value: 'TF-IDF + LinearSVC' },
        { label: 'Validation', value: 'Structured experimental & evaluation setup' },
      ],
      stack: ['Python', 'Scikit-learn', 'NLP', 'Streamlit'],
      accentHue: 185,
      liveUrl: 'https://universityaichatbotsystem.streamlit.app/',
      repoUrl: 'https://github.com/Dipanshi1/ai_chatbot_system',
    },
    {
      id: 'student-management-api',
      index: '03',
      client: 'Student Management API',
      industry: 'Backend Fundamentals',
      title: 'Independently implemented REST API grounded in backend engineering fundamentals',
      summary:
        'A self-contained FastAPI service demonstrating request validation, authentication, error handling, and clean API structure.',
      problem:
        'Wanted to build a clean, reliable backend service from scratch to apply core API design principles, data validation, and predictable error handling.',
      built:
        'Designed and implemented REST endpoints with Python and FastAPI, integrating SQLite persistence, input validation, authentication flows, and structured error responses.',
      result:
        'Produced a clear, maintainable backend codebase reflecting practical fundamentals ready to extend into full-stack applications.',
      highlights: [
        { label: 'Framework', value: 'Python & FastAPI REST architecture' },
        { label: 'Reliability', value: 'Validation, auth & error handling' },
        { label: 'Persistence', value: 'SQLite database layer' },
      ],
      stack: ['Python', 'FastAPI', 'REST APIs', 'SQLite'],
      accentHue: 210,
      repoUrl: 'https://github.com/Dipanshi1/student-management-api',
    },
    {
      id: 'arbiter',
      index: '04',
      client: 'Arbiter',
      industry: 'Backend · Research Engineering',
      title: 'Exploring cost-aware and quality-aware compute allocation across multiple LLMs',
      summary:
        'A backend and research engineering project focused on multi-LLM routing policies and reproducible evaluation infrastructure.',
      problem:
        'Routing every request to a single large model increases compute cost unnecessarily, while ad-hoc routing lacks the visibility needed to reason about quality and consistency.',
      built:
        'Implemented routing policies along with evaluation infrastructure, telemetry collection, deterministic replay support, and automated testing to inspect system behavior systematically.',
      result:
        'Established a reproducible engineering testbed for evaluating how different routing strategies balance cost and quality across multiple language models.',
      highlights: [
        { label: 'Routing', value: 'Cost-aware & quality-aware policies' },
        { label: 'Observability', value: 'Telemetry & deterministic replay' },
        { label: 'Quality', value: 'Evaluation & automated testing suite' },
      ],
      stack: ['Python', 'LLM Evaluation', 'Routing', 'Testing Infrastructure'],
      accentHue: 265,
      repoUrl: 'https://github.com/Dipanshi1/arbiter',
    },
  ] satisfies CaseStudy[],
}

export const processData = {
  eyebrow: 'How I Work',
  title: 'Clear process.',
  titleItalic: 'Thoughtful execution.',
  subtitle:
    'A straightforward three-stage workflow focused on understanding the problem, building reliably, and handing over clean work.',
  stages: [
    {
      step: '01',
      title: 'Understand',
      badge: 'Stage 01',
      summary: 'Discuss the problem, requirements, and desired outcome.',
      deliverables: [
        'Clarify goals, users, and constraints',
        'Define practical technical scope',
        'Align on what done looks like',
      ],
      hint: 'Problem clarity first',
    },
    {
      step: '02',
      title: 'Build',
      badge: 'Stage 02',
      summary: 'Develop the solution in clear milestones, testing functionality along the way.',
      deliverables: [
        'Focused implementation in manageable steps',
        'Frontend, backend, and AI integration as needed',
        'Functional checks at each milestone',
      ],
      hint: 'Transparent progress',
    },
    {
      step: '03',
      title: 'Deliver',
      badge: 'Stage 03',
      summary: 'Deploy where applicable, document the work, and provide a clean handover.',
      deliverables: [
        'Deployment setup where applicable',
        'Readable code & setup documentation',
        'Clean handover for ongoing use',
      ],
      hint: 'Built to be maintained',
    },
  ] satisfies ProcessStage[],
}

export const toolsData = {
  eyebrow: 'Core Stack',
  subtitle: 'Technologies and tools grouped by capability across AI, backend, and web engineering.',
  groups: [
    {
      category: 'Frontend',
      items: ['React', 'Next.js', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'],
    },
    {
      category: 'Backend',
      items: ['Python', 'FastAPI', 'REST APIs', 'SQLite'],
    },
    {
      category: 'AI / ML',
      items: ['Pandas', 'Scikit-learn', 'NLP', 'TF-IDF', 'OpenCV', 'LLM Applications'],
    },
    {
      category: 'Tools',
      items: ['Git', 'GitHub', 'Figma', 'Streamlit'],
    },
    {
      category: 'Cloud',
      items: ['AWS Fundamentals'],
    },
  ] satisfies ToolGroup[],
}

export const backgroundData = {
  eyebrow: 'Background',
  title: 'Engineering foundations,',
  titleItalic: 'hands-on leadership.',
  subtitle: 'A snapshot of my leadership roles, project training, and academic background.',
  experience: [
    {
      role: 'Design Lead',
      organization: 'GDG on Campus ABESEC',
      impact:
        'Leading design initiatives and visual communication for the campus developer community.',
    },
    {
      role: 'SIH Team Leadership & Frontend/API Integration',
      organization: 'ManakSetu',
      impact:
        'Contributed to Smart India Hackathon team leadership, building the frontend interface and integrating backend APIs for an AI-assisted standards intelligence platform.',
    },
  ] satisfies ExperienceItem[],
  education: [
    {
      degree: 'B.Tech in Computer Science & Engineering (CSE)',
      institution: 'ABES Engineering College',
      period: 'Graduation: 2028',
    },
  ] satisfies EducationItem[],
  training: [
    {
      name: 'Project-Based Training',
      issuer: 'HCLTech–NASSCOM',
      program: 'AI-Powered Chatbot for University Student Support',
      period: 'Sep 2, 2026 – Nov 30, 2026',
      issued: 'Nov 23, 2026',
      certificateId: 'HCL-ABES-00659',
      certificateUrl:
        'https://drive.google.com/file/d/180hBMXF-7CCy1xQiYdZu8FPlyaonkQWx/view?usp=sharing',
      detail: 'Hands-on training centered around applied software and project execution.',
    },
  ] satisfies TrainingItem[],
  certifications: [
    {
      name: 'AWS Academy Graduate – Cloud Foundations',
      issuer: 'AWS Academy',
      type: 'Training Badge',
      links: [
        {
          label: 'View badge',
          href: 'https://www.credly.com/badges/4e8d2c57-927b-4a14-a3af-bf4eda9de222/public_url',
        },
        {
          label: 'Certificate',
          href: 'https://drive.google.com/file/d/1-dhUFYDxmY42AJF46i9-Euxq2ihQ4NTw/view?usp=sharing',
        },
      ],
    },
    {
      name: 'AWS Academy Graduate – Cloud Architecting',
      issuer: 'AWS Academy',
      type: 'Training Badge',
      links: [
        {
          label: 'View badge',
          href: 'https://www.credly.com/badges/7250c06e-65ae-4e1c-80b3-90b2a8b71392/public_url',
        },
        {
          label: 'Certificate',
          href: 'https://drive.google.com/file/d/16kP8oVBOfEVCll7jgqFP8mH2XMVrI4AG/view?usp=sharing',
        },
      ],
    },
    {
      name: 'Exploratory Data Analysis',
      issuer: 'FutureSkills Prime (NASSCOM)',
      links: [
        {
          label: 'View credential',
          href: 'https://www.futureskillsprime.in/iDH/user/credential/view/32914-eeaee6d5-c3a1-11f1-bcca-005056b48b54',
        },
      ],
    },
  ] satisfies CertificationItem[],
}

export const footerData = {
  eyebrow: 'Get in touch',
  headlineLead: 'Have a problem worth solving or a team that',
  headlineItalic: 'builds with care?',
  subheadline:
    'I’m open to internships, engineering opportunities, and select freelance projects. Reach out directly by email to start a conversation.',
  primaryCta: 'Get in touch',
  secondaryCta: 'Copy email',
  note: 'Ghaziabad, India · Replies directly via dipanshiigupta@gmail.com',
}
