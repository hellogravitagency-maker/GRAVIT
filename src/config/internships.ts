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
  audience: string;
  sprintOutcome: string;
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
    icon: '/assets/certificates/python-development.png',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Pytest'],
    summary:
      'Build clean Python services, typed REST endpoints, data automation scripts, and comprehensive test suites ready for production.',
    deliverables: [
      'Modular FastAPI service with Pydantic validation & OpenAPI docs',
      'Relational PostgreSQL migration & automated Pytest suite',
    ],
    audience: 'CS & engineering students focused on clean APIs',
    sprintOutcome: 'Production-tested Python repo & Swagger spec',
  },
  {
    code: 'GRV-TRK-02',
    slug: 'java-development',
    title: 'Java Development',
    category: 'Engineering',
    duration: '6 Weeks',
    mode: 'Remote / Hybrid',
    icon: '/assets/certificates/java-development.png',
    stack: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Maven'],
    summary:
      'Engineer resilient enterprise backends, role-based REST APIs, and layered domain services using modern Java and Spring Boot.',
    deliverables: [
      'Spring Boot microservice with JWT auth & repository unit tests',
      'Containerized PostgreSQL persistence & structured API docs',
    ],
    audience: 'Students targeting structured backend & enterprise roles',
    sprintOutcome: 'Dockerized Spring Boot service with auth tests',
  },
  {
    code: 'GRV-TRK-03',
    slug: 'full-stack-development',
    title: 'Full Stack Development',
    category: 'Engineering',
    duration: '8 Weeks',
    mode: 'Remote / Hybrid',
    icon: '/assets/certificates/full-stack-development.png',
    stack: ['Next.js', 'TypeScript', 'Tailwind v4', 'Supabase'],
    summary:
      'Architect end-to-end web applications, edge APIs, and role-based administrative portals built to production speed budgets.',
    deliverables: [
      'Typed React/Next.js module with Supabase persistence',
      'Core Web Vitals & WCAG 2.2 AA verification pass',
    ],
    audience: 'Builders shipping complete database-backed web products',
    sprintOutcome: 'Deployed full-stack app + live Lighthouse pass',
  },
  {
    code: 'GRV-TRK-04',
    slug: 'frontend-development',
    title: 'Frontend Development',
    category: 'Engineering',
    duration: '4 Weeks',
    mode: 'Remote / Hybrid',
    icon: '/assets/certificates/frontend-development.png',
    stack: ['React 19', 'TypeScript', 'Tailwind v4', 'GSAP'],
    summary:
      'Craft high-speed, accessible web frontends with optical typography, restrained spring choreography, and zero layout shift.',
    deliverables: [
      'Interactive React UI module respecting reduced-motion',
      'Bundle audit & zero-jank 60fps scroll choreography',
    ],
    audience: 'UI-minded coders who care about speed and motion craft',
    sprintOutcome: 'Accessible 60fps React module & motion kit',
  },
  {
    code: 'GRV-TRK-05',
    slug: 'backend-development',
    title: 'Backend Development',
    category: 'Engineering',
    duration: '6 Weeks',
    mode: 'Remote',
    icon: '/assets/certificates/backend-development.png',
    stack: ['Node.js', 'PostgreSQL', 'Redis', 'Docker'],
    summary:
      'Design scalable API gateways, relational data schemas, caching layers, and resilient asynchronous background workers.',
    deliverables: [
      'Rate-limited REST API with RBAC middleware & audit logs',
      'Containerized service stack & end-to-end integration tests',
    ],
    audience: 'Developers focused on concurrency, caching & schemas',
    sprintOutcome: 'RBAC API gateway with Redis rate-limiting',
  },
  {
    code: 'GRV-TRK-06',
    slug: 'ai-machine-learning',
    title: 'AI & Machine Learning',
    category: 'AI & Data',
    duration: '6 Weeks',
    mode: 'Remote / Hybrid',
    icon: '/assets/certificates/ai-machine-learning.png',
    stack: ['Python', 'PyTorch', 'Scikit-Learn', 'MLflow'],
    summary:
      'Train, evaluate, and serve predictive machine learning models with reproducible feature pipelines and benchmark tracking.',
    deliverables: [
      'Reproducible training & cross-validation pipeline with eval report',
      'Validated inference API endpoint with latency telemetry',
    ],
    audience: 'Students moving from notebooks to real inference APIs',
    sprintOutcome: 'Benchmarked model pipeline + live endpoint',
  },
  {
    code: 'GRV-TRK-07',
    slug: 'gen-ai-agents',
    title: 'Gen AI & AI Agents',
    category: 'AI & Data',
    duration: '6 Weeks',
    mode: 'Remote / Hybrid',
    icon: '/assets/certificates/gen-ai-agents.png',
    stack: ['Python', 'LangGraph', 'n8n', 'pgvector'],
    summary:
      'Build deterministic multi-step AI agent pipelines, RAG retrieval workflows, and webhook-driven structured automations.',
    deliverables: [
      'Citation-grounded RAG & tool-calling workflow with retries',
      'Structured JSON schema validation & evaluation harness',
    ],
    audience: 'Builders engineering reliable LLM workflows & tools',
    sprintOutcome: 'Evaluated RAG & tool-calling agent workflow',
  },
  {
    code: 'GRV-TRK-08',
    slug: 'data-science-analytics',
    title: 'Data Science & Analytics',
    category: 'AI & Data',
    duration: '6 Weeks',
    mode: 'Remote',
    icon: '/assets/certificates/data-science-analytics.png',
    stack: ['Python', 'Pandas', 'SQL', 'Telemetry'],
    summary:
      'Transform raw operational datasets into cleaned analytical models, cohort metrics, and decision-ready executive dashboards.',
    deliverables: [
      'Reproducible SQL & Python ETL pipeline for product telemetry',
      'Interactive KPI & cohort analysis report with documented insights',
    ],
    audience: 'Analysts turning raw product telemetry into clarity',
    sprintOutcome: 'Automated ETL pipeline & cohort telemetry deck',
  },
  {
    code: 'GRV-TRK-09',
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    category: 'Design & Growth',
    duration: '4 Weeks',
    mode: 'Remote / Hybrid',
    icon: '/assets/certificates/ui-ux-design.png',
    stack: ['Figma', 'Design Tokens', 'Prototyping', 'WCAG AA'],
    summary:
      'Design clean editorial interfaces, token-driven component libraries, and accessible user flows that translate straight to code.',
    deliverables: [
      'Tokenized Figma variable kit & component specs',
      'Interactive mobile-first click-through prototype',
    ],
    audience: 'Product designers shipping dev-ready design systems',
    sprintOutcome: 'Tokenized Figma library & clickable flow',
  },
  {
    code: 'GRV-TRK-10',
    slug: 'cybersecurity',
    title: 'Cybersecurity',
    category: 'Cloud & Security',
    duration: '6 Weeks',
    mode: 'Remote',
    icon: '/assets/certificates/cybersecurity.png',
    stack: ['OWASP Top 10', 'AppSec', 'Auth & CSP', 'Auditing'],
    summary:
      'Harden modern web applications and APIs through threat modeling, strict security header policies, and vulnerability testing.',
    deliverables: [
      'OWASP Top 10 audit & authenticated session hardening report',
      'Automated dependency scan, strict CSP & input validation fixes',
    ],
    audience: 'Students learning practical AppSec & defensive hardening',
    sprintOutcome: 'Signed OWASP audit & hardened header policy',
  },
  {
    code: 'GRV-TRK-11',
    slug: 'cloud-devops',
    title: 'Cloud & DevOps',
    category: 'Cloud & Security',
    duration: '6 Weeks',
    mode: 'Remote',
    icon: '/assets/certificates/cloud-devops.png',
    stack: ['Cloudflare Workers', 'Docker', 'CI/CD', 'Linux'],
    summary:
      'Deploy edge middleware, automated GitHub preview pipelines, security headers, and zero-downtime static and API releases.',
    deliverables: [
      'Automated CI build, type-check & preview workflow',
      'Edge worker routing & strict CSP header policy',
    ],
    audience: 'Engineers automating builds, containers & edge deploys',
    sprintOutcome: 'Zero-downtime CI/CD pipeline on edge',
  },
  {
    code: 'GRV-TRK-12',
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    category: 'Design & Growth',
    duration: '4 Weeks',
    mode: 'Remote / Hybrid',
    icon: '/assets/certificates/digital-marketing.png',
    stack: ['Technical SEO', 'GA4 & UTM', 'Content Ops', 'CRO'],
    summary:
      'Execute technical SEO audits, structured product launch campaigns, funnel attribution tracking, and conversion experiments.',
    deliverables: [
      'Technical SEO, schema markup & landing page conversion audit',
      'Multi-channel launch campaign playbook with UTM attribution',
    ],
    audience: 'Growth learners mastering measurable launch ops',
    sprintOutcome: 'Technical SEO audit & UTM attribution playbook',
  },
];

export const WEEKLY_RHYTHM = [
  {
    day: 'Mon',
    phase: 'Sprint Spec',
    detail: 'Pick your scoped studio issue, schema, or Figma brief with clear acceptance checks.',
  },
  {
    day: 'Wed',
    phase: 'Build & Push',
    detail: 'Commit modular code or prototypes to GitHub and open a draft pull request.',
  },
  {
    day: 'Fri',
    phase: 'Senior Review',
    detail: 'Line-by-line feedback on types, edge cases, UI spacing, and performance.',
  },
  {
    day: 'Sun',
    phase: 'Ship & Log',
    detail: 'Merge cleanly, update your build log, and lock milestone sign-off for your record.',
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
