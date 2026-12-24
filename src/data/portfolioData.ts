export interface NavLinkItem {
  label: string
  href: `#${string}`
  id: string
}

export interface TrustMetric {
  value: string
  label: string
}

export interface ArchitectureNode {
  id: string
  layer: string
  title: string
  detail: string
  metric: string
}

export interface ServiceItem {
  id: string
  index: string
  title: string
  painPoint: string
  fix: string
  outcome: string
  deliverables: string[]
  turnaround: string
}

export interface CaseStudy {
  id: string
  index: string
  client: string
  industry: string
  year: string
  title: string
  summary: string
  problem: string
  built: string
  result: string
  metrics: {
    value: string
    label: string
  }[]
  stack: string[]
  accentHue: number
  // TODO: Replace with live case study / deployed project URLs
  liveUrl: string
  testimonial?: {
    quote: string
    author: string
    role: string
  }
}

export interface ProcessStage {
  step: string
  title: string
  duration: string
  summary: string
  deliverables: string[]
  pricingHint: string
}

export interface ToolItem {
  name: string
  category: string
}

export interface ExperienceItem {
  role: string
  company: string
  period: string
  impact: string
}

export interface EducationItem {
  degree: string
  institution: string
  period: string
  detail: string
}

export interface HackathonItem {
  title: string
  award: string
  year: string
  summary: string
}

export interface CertificateItem {
  name: string
  issuer: string
  year: string
  // TODO: Drop certificate PDF/image files in /public/certificates and link them here
  credentialUrl: string
}

export interface SocialLink {
  label: string
  href: string
  handle: string
}

export const siteConfig = {
  // TODO: Replace with your real name, role, location, and brand monogram
  name: 'Aarav Mehta',
  monogram: 'AM',
  role: 'Independent Web Developer & Product Engineer',
  location: 'Bengaluru, India · Working worldwide',
  timezone: 'IST (UTC+5:30)',
  availability: 'Booking 1 new client for January', // TODO: Update current availability slot
  email: 'hello@aaravmehta.dev', // TODO: Replace with your real business email
  bookingUrl: 'https://cal.com/aaravmehta/intro-call', // TODO: Replace with your real Cal.com / Calendly URL
  siteUrl: 'https://aaravmehta.dev', // TODO: Replace with your production domain
  ogImage: '/images/og-preview.png', // TODO: Add a 1200x630 Open Graph image in public/images/og-preview.png
  seoTitle: 'Aarav Mehta — Independent Web Developer for High-Converting Products',
  seoDescription:
    'I help funded startups and service businesses ship faster websites, cleaner web apps, and measurable conversion gains—with fixed scope and direct engineering ownership.',
  sameAs: [
    // TODO: Replace with your verified profile URLs
    'https://github.com/aaravmehta',
    'https://www.linkedin.com/in/aaravmehta',
    'https://x.com/aaravmehta',
  ],
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/aaravmehta', // TODO: Replace with real GitHub URL
      handle: '@aaravmehta',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/aaravmehta', // TODO: Replace with real LinkedIn URL
      handle: '/in/aaravmehta',
    },
    {
      label: 'X / Twitter',
      href: 'https://x.com/aaravmehta', // TODO: Replace with real X URL
      handle: '@aaravmehta',
    },
  ] satisfies SocialLink[],
  copyrightYear: 2026,
}

export const navLinks: NavLinkItem[] = [
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Work', href: '#work', id: 'work' },
  { label: 'Process', href: '#process', id: 'process' },
  { label: 'Background', href: '#background', id: 'background' },
]

export const heroData = {
  eyebrow: 'Independent Web Engineering',
  headlineLead: 'Websites & web apps built to',
  headlineItalic: 'turn traffic into revenue.',
  subheadline:
    'I partner directly with founders and product teams to replace slow, dated interfaces with fast, accessible, conversion-focused software—scoped clearly and shipped on schedule.',
  primaryCta: 'Book a 20-min call',
  secondaryCta: 'Email me',
  responseSla: 'Replies within 1 business day · No agency layers',
  // TODO: Replace placeholder proof metrics with verified numbers from past engagements
  metrics: [
    { value: '98+', label: 'Avg. Lighthouse score' },
    { value: '2–5 wk', label: 'Fixed-scope delivery' },
    { value: '18+', label: 'Products & sites shipped' },
  ] satisfies TrustMetric[],
  diagram: {
    headerLabel: 'Client Outcome System',
    headerStatus: 'Live Blueprint',
    nodes: [
      {
        id: 'position',
        layer: '01 · Discovery',
        title: 'Clear Positioning & UX Flow',
        detail: 'Audit drop-offs, sharpen messaging, remove booking friction.',
        metric: 'Day 1–3',
      },
      {
        id: 'engineer',
        layer: '02 · Engineering',
        title: 'Type-Safe React & Edge SSR',
        detail: 'Sub-second LCP, accessible semantics, fluid motion system.',
        metric: '99 Perf',
      },
      {
        id: 'convert',
        layer: '03 · Conversion',
        title: 'Measured Growth & Care',
        detail: 'Clean analytics, SEO schema, rapid iteration post-launch.',
        metric: '+34% Leads', // TODO: Replace with verified average outcome metric
      },
    ] satisfies ArchitectureNode[],
    telemetry: [
      { label: 'LCP', value: '0.8s' },
      { label: 'CLS', value: '0.00' },
      { label: 'A11Y', value: 'AA' },
    ],
  },
}

export const servicesData = {
  eyebrow: 'Services',
  title: 'Built around business bottlenecks,',
  titleItalic: 'not billable hours.',
  subtitle:
    'Every engagement starts with what is costing you leads, speed, or engineering velocity—and ends with a measurable improvement in production.',
  items: [
    {
      id: 'marketing-sites',
      index: '01',
      title: 'Conversion-First Websites',
      painPoint:
        'Visitors land from search or referrals, skim a slow or vague site, and leave without booking a call.',
      fix: 'Messaging hierarchy overhaul, custom design system, sub-second SSR build, technical SEO, and frictionless booking/contact flows.',
      outcome:
        'Higher qualified inquiry rate, faster mobile loads, and a brand presence that matches your pricing.',
      deliverables: ['UX & copy structure', 'Responsive design system', 'SEO & schema markup'],
      turnaround: '2–3 weeks',
    },
    {
      id: 'web-apps',
      index: '02',
      title: 'SaaS Frontends & Dashboards',
      painPoint:
        'Your core product feels sluggish or inconsistent, forcing engineers to patch UI bugs instead of shipping features.',
      fix: 'Component library in React & TypeScript, accessible interaction patterns, optimistic state flows, and clean API integration.',
      outcome:
        'Faster onboarding, fewer support tickets, and a codebase your team genuinely enjoys extending.',
      deliverables: ['Typed component kit', 'Interactive dashboards', 'Performance tuning'],
      turnaround: '3–5 weeks',
    },
    {
      id: 'performance-audits',
      index: '03',
      title: 'Speed, A11y & Polish Sprints',
      painPoint:
        'Core Web Vitals are hurting rankings, mobile layouts jitter, and accessibility gaps block enterprise deals.',
      fix: 'Targeted bundle reduction, layout-shift elimination, WCAG AA remediation, and crisp motion restraint using reduced-motion defaults.',
      outcome:
        'Green Lighthouse metrics, stronger search visibility, and enterprise-ready accessibility compliance.',
      deliverables: ['Root-cause audit report', 'PR-ready fixes', 'Before/after benchmarks'],
      turnaround: '1 week',
    },
  ] satisfies ServiceItem[],
}

export const caseStudiesData = {
  eyebrow: 'Selected Work',
  title: 'Real engineering problems,',
  titleItalic: 'clear outcomes.',
  subtitle:
    'Three representative engagements structured around what broke, what shipped, and what changed after launch.',
  // TODO: Replace all case studies, metrics, URLs, and testimonials with your real client projects
  items: [
    {
      id: 'kestrel-billing',
      index: '01',
      client: 'Kestrel Billing',
      industry: 'B2B FinTech SaaS',
      year: '2026',
      title: 'Re-architecting a slow marketing site and self-serve pricing flow',
      summary:
        'A full frontend rebuild focused on page speed, clearer enterprise positioning, and faster demo booking.',
      problem:
        'Their legacy marketing site took 4.8s to paint on mobile, buried plan comparisons across four pages, and lost 68% of pricing visitors before reaching the demo form.',
      built:
        'Designed and engineered a TanStack Start & Tailwind v4 site with an interactive plan estimator, accessible Cal.com booking modal, automated Open Graph tags, and edge-cached SSR.',
      result:
        'Mobile LCP dropped under 1.1s, qualified demo requests grew by 42% in the first 60 days, and the founding team could ship landing experiments in minutes.',
      metrics: [
        { value: '+42%', label: 'Qualified demo bookings' }, // TODO: Verify real metric
        { value: '0.9s', label: 'Mobile LCP' },
        { value: '99', label: 'Performance score' },
      ],
      stack: ['TanStack Start', 'React 19', 'TypeScript', 'Tailwind v4'],
      accentHue: 242,
      liveUrl: 'https://example.com/kestrel',
      testimonial: {
        quote:
          'Aarav thought like a product partner from day one. He spotted two funnel leaks in our pricing flow before writing a single line of code.',
        author: 'Rohan Kulkarni', // TODO: Replace with real client name
        role: 'Co-founder, Kestrel Billing', // TODO: Replace with real client role
      },
    },
    {
      id: 'harbor-clinic',
      index: '02',
      client: 'Harbor Health',
      industry: 'Digital Healthcare',
      year: '2025',
      title: 'Patient intake portal that cut drop-offs during mobile booking',
      summary:
        'Replaced a clunky multi-page PDF form with a calm, WCAG AA compliant guided booking experience.',
      problem:
        'Over half of patients abandoned intake on mobile due to tiny tap targets, confusing insurance validation, and lost progress whenever a tab refreshed.',
      built:
        'Shipped a resilient 3-step booking flow with local draft persistence, keyboard-first navigation, instant inline validation, and clear clinic slot availability.',
      result:
        'Intake completion rose from 44% to 79%, front-desk follow-up calls fell by a third, and the interface passed an external WCAG 2.2 AA review on the first pass.',
      metrics: [
        { value: '79%', label: 'Form completion rate' }, // TODO: Verify real metric
        { value: '-33%', label: 'Support call volume' },
        { value: 'WCAG AA', label: 'Verified on first pass' },
      ],
      stack: ['React', 'TypeScript', 'Motion', 'Radix Primitives'],
      accentHue: 185,
      liveUrl: 'https://example.com/harbor',
    },
    {
      id: 'monolith-docs',
      index: '03',
      client: 'Northline Data',
      industry: 'Developer Infrastructure',
      year: '2025',
      title: 'Unified product console and interactive onboarding sandbox',
      summary:
        'Streamlined API key management, live request logs, and usage alerts into a single responsive workspace.',
      problem:
        'New developers struggled to make their first API call because configuration lived in three disconnected tabs with no live feedback or copyable examples.',
      built:
        'Built a dark-mode liquid-glass console with command-palette navigation, streaming log filters, one-click snippet copying, and optimistic settings mutations.',
      result:
        'Time-to-first-API-call dropped from 19 minutes to under 4 minutes, lifting week-one workspace activation by 28%.',
      metrics: [
        { value: '3.8m', label: 'Time to first API call' }, // TODO: Verify real metric
        { value: '+28%', label: 'Week-1 activation' },
        { value: '0', label: 'Critical UI regressions' },
      ],
      stack: ['TanStack Router', 'TypeScript', 'Tailwind v4', 'Vite'],
      accentHue: 265,
      liveUrl: 'https://example.com/northline',
      testimonial: {
        quote:
          'Rare blend of visual taste and serious engineering discipline. The UI feels effortless even when streaming thousands of log rows.',
        author: 'Maya Lin', // TODO: Replace with real client name
        role: 'VP Engineering, Northline Data', // TODO: Replace with real client role
      },
    },
  ] satisfies CaseStudy[],
}

export const processData = {
  eyebrow: 'How I Work',
  title: 'Predictable process.',
  titleItalic: 'Zero guesswork.',
  subtitle:
    'A simple three-stage engagement model designed for founders who want senior execution without managing a full-time hire.',
  stages: [
    {
      step: '01',
      title: 'Audit',
      duration: '3–5 days',
      summary:
        'We start with a focused diagnostic of your current site or product: conversion leaks, performance bottlenecks, UX clarity, and SEO gaps. You get a ranked action plan you can execute immediately—with or without me.',
      deliverables: [
        'Recorded Loom teardown & prioritized roadmap',
        'Performance, SEO & accessibility baseline',
        'Fixed-price build proposal with clear milestones',
      ],
      pricingHint: 'Fixed fee · Credited if you proceed', // TODO: Add exact audit pricing if desired
    },
    {
      step: '02',
      title: 'Fixed-scope build',
      duration: '2–5 weeks',
      summary:
        'Weekly live staging links, async updates, and direct Slack/email access—no endless status meetings. Everything is scoped upfront so timeline and investment stay locked with zero surprise invoices.',
      deliverables: [
        'Responsive, accessible production frontend',
        'Clean TypeScript repo & documentation',
        'Analytics, metadata & launch verification',
      ],
      pricingHint: 'Fixed scope · 50% start / 50% launch', // TODO: Add starting project rate if desired
    },
    {
      step: '03',
      title: 'Monthly care plan',
      duration: 'Ongoing · Cancel anytime',
      summary:
        'Websites decay when left untouched. After launch, I stay on retainer to ship new landing pages, run conversion experiments, upgrade dependencies, and keep Lighthouse scores in the green.',
      deliverables: [
        'Priority bug fixes & dependency upkeep',
        'Up to 2 landing or UI iterations per month',
        'Quarterly speed, SEO & uptime check-in',
      ],
      pricingHint: 'Monthly retainer · Optional after launch', // TODO: Add monthly retainer rate if desired
    },
  ] satisfies ProcessStage[],
}

export const toolsData = {
  eyebrow: 'Core Stack',
  subtitle: 'Chosen for longevity, speed, and developer ergonomics—not hype.',
  items: [
    { name: 'React 19', category: 'UI' },
    { name: 'TypeScript', category: 'Language' },
    { name: 'TanStack Start', category: 'Full-stack' },
    { name: 'Tailwind CSS v4', category: 'Styling' },
    { name: 'Motion', category: 'Interaction' },
    { name: 'Vite & Nitro', category: 'Build / Edge' },
    { name: 'Node.js', category: 'Runtime' },
    { name: 'PostgreSQL', category: 'Data' },
    { name: 'Figma', category: 'Design' },
    { name: 'Oxlint', category: 'Quality' },
  ] satisfies ToolItem[],
}

export const backgroundData = {
  eyebrow: 'Background',
  title: 'Engineering roots,',
  titleItalic: 'independent craft.',
  subtitle: 'A compact snapshot of where I have built, studied, and earned recognition.',
  experience: [
    // TODO: Replace with your real work experience
    {
      role: 'Independent Web Developer',
      company: 'Self-Employed',
      period: '2024 — Present',
      impact:
        'Partnering with early-stage SaaS founders and agencies on launches, dashboards, and speed overhauls.',
    },
    {
      role: 'Frontend Engineer',
      company: 'Vertex Cloud Systems',
      period: '2022 — 2024',
      impact:
        'Led the shared React design system across 4 web products, cutting UI bundle size by 38% and standardizing WCAG AA patterns.',
    },
    {
      role: 'Software Engineer Intern',
      company: 'Pixelcraft Studio',
      period: '2021 — 2022',
      impact:
        'Built interactive campaign microsites and CMS-backed marketing pages for B2B clients.',
    },
  ] satisfies ExperienceItem[],
  education: [
    // TODO: Replace with your real degree, university, and graduation years
    {
      degree: 'B.Tech in Computer Science & Engineering',
      institution: 'National Institute of Technology',
      period: '2018 — 2022',
      detail: 'First Class with Distinction · Human-Computer Interaction & Web Systems',
    },
  ] satisfies EducationItem[],
  hackathons: [
    // TODO: Replace with your real hackathon wins or notable open-source milestones
    {
      title: 'ETHIndia Buildathon',
      award: 'Finalist · Best UX Track',
      year: '2024',
      summary:
        'Built a zero-friction developer analytics overlay with real-time stream filtering in 36 hours.',
    },
    {
      title: 'React India Hackathon',
      award: '1st Place · Accessibility',
      year: '2023',
      summary: 'Shipped an open-source keyboard navigation auditor and live focus-ring visualizer.',
    },
  ] satisfies HackathonItem[],
  certificates: [
    // TODO: Replace with your real certificates and add files in /public/certificates/
    {
      name: 'Web Accessibility Specialist (WCAG 2.2)',
      issuer: 'Deque / IAAP Prep',
      year: '2025',
      credentialUrl: '/certificates/accessibility-cert.pdf',
    },
    {
      name: 'Meta Front-End Developer Specialization',
      issuer: 'Coursera',
      year: '2023',
      credentialUrl: '/certificates/frontend-cert.pdf',
    },
  ] satisfies CertificateItem[],
}

export const footerData = {
  eyebrow: 'Ready when you are',
  headlineLead: 'Have a product or site that needs to',
  headlineItalic: 'perform like it should?',
  subheadline:
    'Book a 20-minute intro call to walk through your goals, or send a quick note by email. No pitch deck required.',
  primaryCta: 'Book a call',
  secondaryCta: 'Copy email',
  note: 'Currently accepting 1 project for January · Direct senior execution', // TODO: Update availability note
}
