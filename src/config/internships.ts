export type TrackCategory =
  | 'All'
  | 'Engineering'
  | 'AI & Data'
  | 'Design & Growth'
  | 'Cloud & Security';

export interface InternshipTrack {
  code: string;
  slug: string;
  title: string;
  category: Exclude<TrackCategory, 'All'>;
  duration: string;
  mode: string;
  icon: string;
  stack: string[];
  summary: string;
  deliverables: string[];
}

export const TRACK_CATEGORIES: TrackCategory[] = [
  'All',
  'Engineering',
  'AI & Data',
  'Design & Growth',
  'Cloud & Security',
];

export const INTERNSHIP_TRACKS: InternshipTrack[] = [
  {
    code: 'GRV-TRK-01',
    slug: 'python-development',
    title: 'Python Development',
    category: 'Engineering',
    duration: '6 Weeks',
    mode: 'Remote',
    icon: '/assets/internships/python-development.webp',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Pytest'],
    summary:
      'Build clean Python services, typed REST endpoints, data automation scripts, and comprehensive test suites ready for production.',
    deliverables: [
      'Modular FastAPI service with Pydantic validation & OpenAPI docs',
      'Relational PostgreSQL migration & automated Pytest suite',
    ],
  },
  {
    code: 'GRV-TRK-02',
    slug: 'java-development',
    title: 'Java Development',
    category: 'Engineering',
    duration: '6 Weeks',
    mode: 'Remote / Hybrid',
    icon: '/assets/internships/java-development.webp',
    stack: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Maven'],
    summary:
      'Engineer resilient enterprise backends, role-based REST APIs, and layered domain services using modern Java and Spring Boot.',
    deliverables: [
      'Spring Boot microservice with JWT auth & repository unit tests',
      'Containerized PostgreSQL persistence & structured API docs',
    ],
  },
  {
    code: 'GRV-TRK-03',
    slug: 'full-stack-development',
    title: 'Full Stack Development',
    category: 'Engineering',
    duration: '8 Weeks',
    mode: 'Remote / Hybrid',
    icon: '/assets/internships/full-stack-development.webp',
    stack: ['Next.js', 'TypeScript', 'Tailwind v4', 'Supabase'],
    summary:
      'Architect end-to-end web applications, edge APIs, and role-based administrative portals built to production speed budgets.',
    deliverables: [
      'Typed React/Next.js module with Supabase persistence',
      'Core Web Vitals & WCAG 2.2 AA verification pass',
    ],
  },
  {
    code: 'GRV-TRK-04',
    slug: 'frontend-development',
    title: 'Frontend Development',
    category: 'Engineering',
    duration: '4 Weeks',
    mode: 'Remote / Hybrid',
    icon: '/assets/internships/frontend-development.webp',
    stack: ['React 19', 'TypeScript', 'Tailwind v4', 'GSAP'],
    summary:
      'Craft high-speed, accessible web frontends with optical typography, restrained spring choreography, and zero layout shift.',
    deliverables: [
      'Interactive React UI module respecting reduced-motion',
      'Bundle audit & zero-jank 60fps scroll choreography',
    ],
  },
  {
    code: 'GRV-TRK-05',
    slug: 'backend-development',
    title: 'Backend Development',
    category: 'Engineering',
    duration: '6 Weeks',
    mode: 'Remote',
    icon: '/assets/internships/backend-development.webp',
    stack: ['Node.js', 'PostgreSQL', 'Redis', 'Docker'],
    summary:
      'Design scalable API gateways, relational data schemas, caching layers, and resilient asynchronous background workers.',
    deliverables: [
      'Rate-limited REST API with RBAC middleware & audit logs',
      'Containerized service stack & end-to-end integration tests',
    ],
  },
  {
    code: 'GRV-TRK-06',
    slug: 'ai-machine-learning',
    title: 'AI & Machine Learning',
    category: 'AI & Data',
    duration: '6 Weeks',
    mode: 'Remote / Hybrid',
    icon: '/assets/internships/ai-machine-learning.webp',
    stack: ['Python', 'PyTorch', 'Scikit-Learn', 'MLflow'],
    summary:
      'Train, evaluate, and serve predictive machine learning models with reproducible feature pipelines and benchmark tracking.',
    deliverables: [
      'Reproducible training & cross-validation pipeline with eval report',
      'Validated inference API endpoint with latency telemetry',
    ],
  },
  {
    code: 'GRV-TRK-07',
    slug: 'gen-ai-agents',
    title: 'Gen AI & AI Agents',
    category: 'AI & Data',
    duration: '6 Weeks',
    mode: 'Remote / Hybrid',
    icon: '/assets/internships/gen-ai-agents.webp',
    stack: ['Python', 'LangGraph', 'n8n', 'pgvector'],
    summary:
      'Build deterministic multi-step AI agent pipelines, RAG retrieval workflows, and webhook-driven structured automations.',
    deliverables: [
      'Citation-grounded RAG & tool-calling workflow with retries',
      'Structured JSON schema validation & evaluation harness',
    ],
  },
  {
    code: 'GRV-TRK-08',
    slug: 'data-science-analytics',
    title: 'Data Science & Analytics',
    category: 'AI & Data',
    duration: '6 Weeks',
    mode: 'Remote',
    icon: '/assets/internships/data-science-analytics.webp',
    stack: ['Python', 'Pandas', 'SQL', 'Telemetry'],
    summary:
      'Transform raw operational datasets into cleaned analytical models, cohort metrics, and decision-ready executive dashboards.',
    deliverables: [
      'Reproducible SQL & Python ETL pipeline for product telemetry',
      'Interactive KPI & cohort analysis report with documented insights',
    ],
  },
  {
    code: 'GRV-TRK-09',
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    category: 'Design & Growth',
    duration: '4 Weeks',
    mode: 'Remote / Hybrid',
    icon: '/assets/internships/ui-ux-design.webp',
    stack: ['Figma', 'Design Tokens', 'Prototyping', 'WCAG AA'],
    summary:
      'Design clean editorial interfaces, token-driven component libraries, and accessible user flows that translate straight to code.',
    deliverables: [
      'Tokenized Figma variable kit & component specs',
      'Interactive mobile-first click-through prototype',
    ],
  },
  {
    code: 'GRV-TRK-10',
    slug: 'cybersecurity',
    title: 'Cybersecurity',
    category: 'Cloud & Security',
    duration: '6 Weeks',
    mode: 'Remote',
    icon: '/assets/internships/cybersecurity.webp',
    stack: ['OWASP Top 10', 'AppSec', 'Auth & CSP', 'Auditing'],
    summary:
      'Harden modern web applications and APIs through threat modeling, strict security header policies, and vulnerability testing.',
    deliverables: [
      'OWASP Top 10 audit & authenticated session hardening report',
      'Automated dependency scan, strict CSP & input validation fixes',
    ],
  },
  {
    code: 'GRV-TRK-11',
    slug: 'cloud-devops',
    title: 'Cloud & DevOps',
    category: 'Cloud & Security',
    duration: '6 Weeks',
    mode: 'Remote',
    icon: '/assets/internships/cloud-devops.webp',
    stack: ['Cloudflare Workers', 'Docker', 'CI/CD', 'Linux'],
    summary:
      'Deploy edge middleware, automated GitHub preview pipelines, security headers, and zero-downtime static and API releases.',
    deliverables: [
      'Automated CI build, type-check & preview workflow',
      'Edge worker routing & strict CSP header policy',
    ],
  },
  {
    code: 'GRV-TRK-12',
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    category: 'Design & Growth',
    duration: '4 Weeks',
    mode: 'Remote / Hybrid',
    icon: '/assets/internships/digital-marketing.webp',
    stack: ['Technical SEO', 'GA4 & UTM', 'Content Ops', 'CRO'],
    summary:
      'Execute technical SEO audits, structured product launch campaigns, funnel attribution tracking, and conversion experiments.',
    deliverables: [
      'Technical SEO, schema markup & landing page conversion audit',
      'Multi-channel launch campaign playbook with UTM attribution',
    ],
  },
];

export const PROGRAM_METRICS = [
  { label: 'Duration', value: '4 – 8 Weeks' },
  { label: 'Format', value: 'Remote & Hybrid' },
  { label: 'Deliverables', value: 'PRs & Live Builds' },
  { label: 'Credential', value: 'Unique ID + QR Proof' },
];

export const PROGRAM_STAGES = [
  {
    title: 'Track Matching',
    desc: 'Submit your roll number, academic institution, and preferred engineering track. We evaluate your GitHub or design portfolio rather than generic resumes.',
    deliverable: 'Cohort onboarding brief',
  },
  {
    title: 'Guided Sprints',
    desc: 'Join focused 1-week build cycles working on real studio modules, internal tooling, or sandboxed client architectures under senior review.',
    deliverable: 'Weekly merged PRs',
  },
  {
    title: 'Architecture & Code Review',
    desc: 'Receive direct line-by-line feedback on TypeScript safety, accessibility, layout precision, and system reliability from GRAVIT engineers.',
    deliverable: 'Signed milestone evaluation',
  },
  {
    title: 'Verified Credential Issuance',
    desc: 'Graduates receive a course-specific certificate stamped with their college roll number, completion dates, and a scannable QR tied to this registry.',
    deliverable: 'Public Registry ID & QR',
  },
];

export const INTERNSHIP_FAQ = [
  {
    id: 'int-faq-1',
    question: 'How does GRAVIT verify student internship certificates?',
    answer:
      'Every issued GRAVIT certificate carries a unique Credential ID (for example, GRV-INT-2026-A8K92X) and an embedded QR code pointing directly to /verify/{certificate_id}. Scanning the code or entering the ID checks our Cloudflare D1 certificate registry in real time and displays the intern name, course, duration, issue date, and verification status.',
  },
  {
    id: 'int-faq-2',
    question: 'Are certificates valid for college academic credit and NOC requirements?',
    answer:
      'Yes. Each application captures your official College Roll Number and Institution Name so your completion certificate, attendance duration, and public verification record match your university records.',
  },
  {
    id: 'int-faq-3',
    question: 'What is the time commitment and work mode?',
    answer:
      'Tracks run for 4 to 8 weeks. Most tracks are remote-first with asynchronous standups and scheduled mentor reviews, while Bengaluru-based cohorts offer optional hybrid studio sessions in Indiranagar.',
  },
  {
    id: 'int-faq-4',
    question: 'Do I need a finished portfolio to apply?',
    answer:
      'A GitHub profile, deployed side project, or Figma link helps us match you to the right complexity level, though strong fundamentals and clear problem-solving matter more than polished resumes.',
  },
  {
    id: 'int-faq-5',
    question: 'What happens if a certificate ID shows Record Not Found or Revoked?',
    answer:
      'Double-check the Credential ID printed at the bottom-left of the certificate (including hyphens). If a valid graduate record fails to appear or requires correction, email hello@gravit.agency with the roll number and certificate copy.',
  },
];
