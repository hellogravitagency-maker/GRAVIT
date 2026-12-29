export type TrackCategory =
  | 'All'
  | 'Engineering'
  | 'AI & Data'
  | 'Design & Growth'
  | 'Cloud & Security';

export interface BrochureMeta {
  pages: number;
  darkUrl: string;
  printUrl: string;
  darkSizeMb: number;
  printSizeMb: number;
  darkCover: string;
  printCover: string;
}

export interface ProposedInternshipTrack {
  code: string;
  title: string;
  summary: string;
}

export interface InternshipTrack {
  code: string;
  slug: string;
  title: string;
  category: Exclude<TrackCategory, 'All'>;
  duration: string;
  weeksLabel: string;
  mode: string;
  icon: string;
  stack: string[];
  summary: string;
  deliverables: string[];
  audience: string;
  sprintOutcome: string;
  brochure: BrochureMeta;
  internshipTracks: ProposedInternshipTrack[];
  moduleTitles: string[];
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
    "code": "GRV-TRK-01",
    "slug": "python-development",
    "title": "Python Full Course",
    "category": "Engineering",
    "duration": "6 Months",
    "weeksLabel": "26 Weeks",
    "mode": "Cohort + Internship",
    "icon": "/assets/certificates/python-development.png",
    "stack": [
      "Python 3",
      "current stable release",
      "VS Code",
      "terminal"
    ],
    "summary": "From first line of code to deployed, AI-powered applications.",
    "deliverables": [
      "6 structured modules across 24 guided weeks + 2-week capstone",
      "12 GitHub mini projects + 1 final project (e.g. Business Operations Platform)"
    ],
    "audience": "A 6-month path for beginners.",
    "sprintOutcome": "12 mini projects, final capstone (Business Operations Platform) & dual certificates",
    "brochure": {
      "pages": 24,
      "darkUrl": "/brochures/dark/python-development.pdf",
      "printUrl": "/brochures/print/python-development-print.pdf",
      "darkSizeMb": 1.6,
      "printSizeMb": 1.6,
      "darkCover": "/assets/brochures/python-development-dark.webp",
      "printCover": "/assets/brochures/python-development-print.webp"
    },
    "internshipTracks": [
      {
        "code": "TRACK A",
        "title": "Backend and API",
        "summary": "Build and test FastAPI services, database models and documentation."
      },
      {
        "code": "TRACK B",
        "title": "Data and Automation",
        "summary": "Create data pipelines, reports and scheduled business workflows."
      },
      {
        "code": "TRACK C",
        "title": "AI Applications",
        "summary": "Build retrieval and tool- using features with evaluation and safety checks."
      }
    ],
    "moduleTitles": [
      "Python Foundations",
      "Data Structures and Functions",
      "OOP and Pythonic Engineering",
      "Data, Databases and Automation",
      "Web Development with FastAPI",
      "AI and Intelligent Automation"
    ]
  },
  {
    "code": "GRV-TRK-02",
    "slug": "java-development",
    "title": "Java Full Course",
    "category": "Engineering",
    "duration": "6 Months",
    "weeksLabel": "26 Weeks",
    "mode": "Cohort + Internship",
    "icon": "/assets/certificates/java-development.png",
    "stack": [
      "Java 25",
      "Maven",
      "Git and GitHub",
      "JUnit"
    ],
    "summary": "From first line of code to deployed, AI-powered applications.",
    "deliverables": [
      "6 structured modules across 24 guided weeks + 2-week capstone",
      "12 GitHub mini projects + 1 final project (e.g. Business Operations Platform)"
    ],
    "audience": "A 6-month path for beginners.",
    "sprintOutcome": "12 mini projects, final capstone (Business Operations Platform) & dual certificates",
    "brochure": {
      "pages": 24,
      "darkUrl": "/brochures/dark/java-development.pdf",
      "printUrl": "/brochures/print/java-development-print.pdf",
      "darkSizeMb": 1.7,
      "printSizeMb": 1.7,
      "darkCover": "/assets/brochures/java-development-dark.webp",
      "printCover": "/assets/brochures/java-development-print.webp"
    },
    "internshipTracks": [
      {
        "code": "TRACK A",
        "title": "Backend and API",
        "summary": "Build and test Spring Boot services, database models and documentation."
      },
      {
        "code": "TRACK B",
        "title": "Data and Automation",
        "summary": "Create batch jobs, reports and scheduled business workflows."
      },
      {
        "code": "TRACK C",
        "title": "AI Applications",
        "summary": "Build retrieval and tool- using features with evaluation and safety checks."
      }
    ],
    "moduleTitles": [
      "Java Foundations",
      "Object-Oriented Java",
      "Core APIs and Code Quality",
      "Databases and Concurrency",
      "Web Development with Spring Boot",
      "Microservices and AI"
    ]
  },
  {
    "code": "GRV-TRK-03",
    "slug": "full-stack-development",
    "title": "Full Stack Development",
    "category": "Engineering",
    "duration": "6 Months",
    "weeksLabel": "26 Weeks",
    "mode": "Cohort + Internship",
    "icon": "/assets/certificates/full-stack-development.png",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript"
    ],
    "summary": "From first line of code to deployed, AI-powered applications.",
    "deliverables": [
      "6 structured modules across 24 guided weeks + 2-week capstone",
      "12 GitHub mini projects + 1 final project (e.g. Business Operations Platform)"
    ],
    "audience": "A 6-month path for beginners.",
    "sprintOutcome": "12 mini projects, final capstone (Business Operations Platform) & dual certificates",
    "brochure": {
      "pages": 24,
      "darkUrl": "/brochures/dark/full-stack-development.pdf",
      "printUrl": "/brochures/print/full-stack-development-print.pdf",
      "darkSizeMb": 1.7,
      "printSizeMb": 1.7,
      "darkCover": "/assets/brochures/full-stack-development-dark.webp",
      "printCover": "/assets/brochures/full-stack-development-print.webp"
    },
    "internshipTracks": [
      {
        "code": "TRACK A",
        "title": "Frontend",
        "summary": "Build responsive, accessible interfaces with React and TypeScript."
      },
      {
        "code": "TRACK B",
        "title": "Backend and API",
        "summary": "Build and test Node.js services, database models and documentation."
      },
      {
        "code": "TRACK C",
        "title": "Full Stack and AI",
        "summary": "Deliver end-to-end features, including AI ones, with safety checks."
      }
    ],
    "moduleTitles": [
      "Web Foundations",
      "JavaScript and TypeScript",
      "Frontend with React",
      "Backend with Node.js",
      "Databases and Full Stack",
      "Deployment and AI"
    ]
  },
  {
    "code": "GRV-TRK-04",
    "slug": "frontend-development",
    "title": "Frontend Development",
    "category": "Engineering",
    "duration": "6 Months",
    "weeksLabel": "26 Weeks",
    "mode": "Cohort + Internship",
    "icon": "/assets/certificates/frontend-development.png",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript"
    ],
    "summary": "From first line of code to deployed, AI-powered applications.",
    "deliverables": [
      "6 structured modules across 24 guided weeks + 2-week capstone",
      "12 GitHub mini projects + 1 final project (e.g. E-commerce Storefront)"
    ],
    "audience": "A 6-month path for beginners.",
    "sprintOutcome": "12 mini projects, final capstone (E-commerce Storefront) & dual certificates",
    "brochure": {
      "pages": 24,
      "darkUrl": "/brochures/dark/frontend-development.pdf",
      "printUrl": "/brochures/print/frontend-development-print.pdf",
      "darkSizeMb": 1.4,
      "printSizeMb": 1.4,
      "darkCover": "/assets/brochures/frontend-development-dark.webp",
      "printCover": "/assets/brochures/frontend-development-print.webp"
    },
    "internshipTracks": [
      {
        "code": "TRACK A",
        "title": "UI Engineering",
        "summary": "Turn designs into responsive, accessible pages and components."
      },
      {
        "code": "TRACK B",
        "title": "React Applications",
        "summary": "Build typed features, connect APIs and write tests."
      },
      {
        "code": "TRACK C",
        "title": "AI Interfaces",
        "summary": "Build chat and assistant screens with feedback and safety."
      }
    ],
    "moduleTitles": [
      "HTML and Web Foundations",
      "CSS and Responsive Design",
      "JavaScript",
      "TypeScript and React",
      "Advanced React and Next.js",
      "Production and AI Interfaces"
    ]
  },
  {
    "code": "GRV-TRK-05",
    "slug": "backend-development",
    "title": "Backend Development",
    "category": "Engineering",
    "duration": "6 Months",
    "weeksLabel": "26 Weeks",
    "mode": "Cohort + Internship",
    "icon": "/assets/certificates/backend-development.png",
    "stack": [
      "JavaScript",
      "TypeScript",
      "SQL",
      "VS Code"
    ],
    "summary": "From first line of code to deployed, AI-powered applications.",
    "deliverables": [
      "6 structured modules across 24 guided weeks + 2-week capstone",
      "12 GitHub mini projects + 1 final project (e.g. Business Operations API)"
    ],
    "audience": "A 6-month path for beginners.",
    "sprintOutcome": "12 mini projects, final capstone (Business Operations API) & dual certificates",
    "brochure": {
      "pages": 24,
      "darkUrl": "/brochures/dark/backend-development.pdf",
      "printUrl": "/brochures/print/backend-development-print.pdf",
      "darkSizeMb": 1.6,
      "printSizeMb": 1.6,
      "darkCover": "/assets/brochures/backend-development-dark.webp",
      "printCover": "/assets/brochures/backend-development-print.webp"
    },
    "internshipTracks": [
      {
        "code": "TRACK A",
        "title": "Backend and API",
        "summary": "Build and test APIs, database models and documentation."
      },
      {
        "code": "TRACK B",
        "title": "Data and",
        "summary": "Infrastructure Work on databases, queues, deployment and monitoring."
      },
      {
        "code": "TRACK C",
        "title": "AI Services",
        "summary": "Build retrieval and tool- using features with evaluation and safety checks."
      }
    ],
    "moduleTitles": [
      "Programming and Server Foundations",
      "Node.js and APIs",
      "Databases",
      "Security, Testing and Architecture",
      "Scalable Systems",
      "DevOps and AI Services"
    ]
  },
  {
    "code": "GRV-TRK-06",
    "slug": "ai-machine-learning",
    "title": "AI & Machine Learning",
    "category": "AI & Data",
    "duration": "6 Months",
    "weeksLabel": "26 Weeks",
    "mode": "Cohort + Internship",
    "icon": "/assets/certificates/ai-machine-learning.png",
    "stack": [
      "Python 3",
      "current stable release",
      "NumPy",
      "pandas"
    ],
    "summary": "From first line of code to deployed, AI-powered applications.",
    "deliverables": [
      "6 structured modules across 24 guided weeks + 2-week capstone",
      "12 GitHub mini projects + 1 final project (e.g. Customer Churn System)"
    ],
    "audience": "A 6-month path for beginners.",
    "sprintOutcome": "12 mini projects, final capstone (Customer Churn System) & dual certificates",
    "brochure": {
      "pages": 24,
      "darkUrl": "/brochures/dark/ai-machine-learning.pdf",
      "printUrl": "/brochures/print/ai-machine-learning-print.pdf",
      "darkSizeMb": 1.5,
      "printSizeMb": 1.5,
      "darkCover": "/assets/brochures/ai-machine-learning-dark.webp",
      "printCover": "/assets/brochures/ai-machine-learning-print.webp"
    },
    "internshipTracks": [
      {
        "code": "TRACK A",
        "title": "Data and ML",
        "summary": "Prepare data, train models and report results."
      },
      {
        "code": "TRACK B",
        "title": "Deep Learning",
        "summary": "Train and evaluate vision or language models."
      },
      {
        "code": "TRACK C",
        "title": "AI Applications",
        "summary": "Build retrieval and tool- using features with evaluation and safety checks."
      }
    ],
    "moduleTitles": [
      "Python and Math Foundations",
      "Data Preparation and Analysis",
      "Machine Learning",
      "Deep Learning",
      "Language, Vision and Generative AI",
      "MLOps and Responsible AI"
    ]
  },
  {
    "code": "GRV-TRK-07",
    "slug": "gen-ai-agents",
    "title": "Gen AI & AI Agents",
    "category": "AI & Data",
    "duration": "6 Months",
    "weeksLabel": "26 Weeks",
    "mode": "Cohort + Internship",
    "icon": "/assets/certificates/gen-ai-agents.png",
    "stack": [
      "Python 3",
      "current stable release",
      "VS Code",
      "Jupyter"
    ],
    "summary": "From first line of code to deployed, AI-powered applications.",
    "deliverables": [
      "6 structured modules across 24 guided weeks + 2-week capstone",
      "12 GitHub mini projects + 1 final project (e.g. Customer Support Agent)"
    ],
    "audience": "A 6-month path for beginners.",
    "sprintOutcome": "12 mini projects, final capstone (Customer Support Agent) & dual certificates",
    "brochure": {
      "pages": 24,
      "darkUrl": "/brochures/dark/gen-ai-agents.pdf",
      "printUrl": "/brochures/print/gen-ai-agents-print.pdf",
      "darkSizeMb": 1.7,
      "printSizeMb": 1.7,
      "darkCover": "/assets/brochures/gen-ai-agents-dark.webp",
      "printCover": "/assets/brochures/gen-ai-agents-print.webp"
    },
    "internshipTracks": [
      {
        "code": "TRACK A",
        "title": "AI Applications",
        "summary": "Build prompt and retrieval features with sources."
      },
      {
        "code": "TRACK B",
        "title": "Agents and",
        "summary": "Automation Build tool-using agents and business workflows."
      },
      {
        "code": "TRACK C",
        "title": "Evaluation and",
        "summary": "Safety Test, trace and protect AI systems."
      }
    ],
    "moduleTitles": [
      "Python and AI Foundations",
      "LLMs and Prompt Engineering",
      "Retrieval-Augmented Generation",
      "AI Agents",
      "Multi-agent Systems and Automation",
      "Production, Safety and LLMOps"
    ]
  },
  {
    "code": "GRV-TRK-08",
    "slug": "data-science-analytics",
    "title": "Data Science & Analytics",
    "category": "AI & Data",
    "duration": "6 Months",
    "weeksLabel": "26 Weeks",
    "mode": "Cohort + Internship",
    "icon": "/assets/certificates/data-science-analytics.png",
    "stack": [
      "Excel",
      "PostgreSQL and SQL",
      "Python 3",
      "Jupyter"
    ],
    "summary": "From spreadsheets to dashboards, models and business decisions.",
    "deliverables": [
      "6 structured modules across 24 guided weeks + 2-week capstone",
      "12 GitHub mini projects + 1 final project (e.g. Sales Analytics Platform)"
    ],
    "audience": "A 6-month path for beginners.",
    "sprintOutcome": "12 mini projects, final capstone (Sales Analytics Platform) & dual certificates",
    "brochure": {
      "pages": 24,
      "darkUrl": "/brochures/dark/data-science-analytics.pdf",
      "printUrl": "/brochures/print/data-science-analytics-print.pdf",
      "darkSizeMb": 1.7,
      "printSizeMb": 1.7,
      "darkCover": "/assets/brochures/data-science-analytics-dark.webp",
      "printCover": "/assets/brochures/data-science-analytics-print.webp"
    },
    "internshipTracks": [
      {
        "code": "TRACK A",
        "title": "Data Analysis",
        "summary": "Query, clean and explain data for real questions."
      },
      {
        "code": "TRACK B",
        "title": "Business Intelligence",
        "summary": "Model data and build dashboards people use."
      },
      {
        "code": "TRACK C",
        "title": "Data Science",
        "summary": "Train and evaluate predictive models."
      }
    ],
    "moduleTitles": [
      "Spreadsheets and Analytics",
      "SQL and Databases",
      "Python for Data",
      "Visualisation and Business Intelligence",
      "Statistics and Machine Learning",
      "Pipelines and Applied Analytics"
    ]
  },
  {
    "code": "GRV-TRK-09",
    "slug": "ui-ux-design",
    "title": "UI/UX Design",
    "category": "Design & Growth",
    "duration": "6 Months",
    "weeksLabel": "26 Weeks",
    "mode": "Cohort + Internship",
    "icon": "/assets/certificates/ui-ux-design.png",
    "stack": [
      "Figma",
      "FigJam",
      "Contrast checker",
      "screen reader"
    ],
    "summary": "From user research to tested, developer-ready designs.",
    "deliverables": [
      "6 structured modules across 24 guided weeks + 2-week capstone",
      "12 GitHub mini projects + 1 final project (e.g. Healthcare Booking Experience)"
    ],
    "audience": "A 6-month path for beginners.",
    "sprintOutcome": "12 mini projects, final capstone (Healthcare Booking Experience) & dual certificates",
    "brochure": {
      "pages": 24,
      "darkUrl": "/brochures/dark/ui-ux-design.pdf",
      "printUrl": "/brochures/print/ui-ux-design-print.pdf",
      "darkSizeMb": 1.4,
      "printSizeMb": 1.4,
      "darkCover": "/assets/brochures/ui-ux-design-dark.webp",
      "printCover": "/assets/brochures/ui-ux-design-print.webp"
    },
    "internshipTracks": [
      {
        "code": "TRACK A",
        "title": "UX Research",
        "summary": "Plan sessions, gather evidence and report findings."
      },
      {
        "code": "TRACK B",
        "title": "UI Design",
        "summary": "Design screens and components for real products."
      },
      {
        "code": "TRACK C",
        "title": "Design Systems",
        "summary": "Build, document and maintain reusable parts."
      }
    ],
    "moduleTitles": [
      "Design Foundations",
      "User Research",
      "Information Architecture and",
      "Figma and UI Design",
      "Design Systems and Interaction",
      "Testing, Handoff and Portfolio"
    ]
  },
  {
    "code": "GRV-TRK-10",
    "slug": "cybersecurity",
    "title": "Cybersecurity Course",
    "category": "Cloud & Security",
    "duration": "6 Months",
    "weeksLabel": "26 Weeks",
    "mode": "Cohort + Internship",
    "icon": "/assets/certificates/cybersecurity.png",
    "stack": [
      "Linux and Windows",
      "VirtualBox",
      "Wireshark",
      "Nmap"
    ],
    "summary": "From networking basics to defence, testing and reporting.",
    "deliverables": [
      "6 structured modules across 24 guided weeks + 2-week capstone",
      "12 GitHub mini projects + 1 final project (e.g. Security Monitoring Centre)"
    ],
    "audience": "A 6-month path for beginners.",
    "sprintOutcome": "12 mini projects, final capstone (Security Monitoring Centre) & dual certificates",
    "brochure": {
      "pages": 24,
      "darkUrl": "/brochures/dark/cybersecurity.pdf",
      "printUrl": "/brochures/print/cybersecurity-print.pdf",
      "darkSizeMb": 1.7,
      "printSizeMb": 1.7,
      "darkCover": "/assets/brochures/cybersecurity-dark.webp",
      "printCover": "/assets/brochures/cybersecurity-print.webp"
    },
    "internshipTracks": [
      {
        "code": "TRACK A",
        "title": "Security Operations",
        "summary": "Monitor alerts, investigate and document incidents."
      },
      {
        "code": "TRACK B",
        "title": "System Defence",
        "summary": "Harden servers and networks and verify the results."
      },
      {
        "code": "TRACK C",
        "title": "Application Security",
        "summary": "Test authorised applications and help fix findings."
      }
    ],
    "moduleTitles": [
      "Computing and Networking",
      "Security Fundamentals and Scripting",
      "Network and System Defence",
      "Web and Application Security",
      "Security Operations and Incident",
      "Ethical Testing, Cloud and Governance"
    ]
  },
  {
    "code": "GRV-TRK-11",
    "slug": "cloud-devops",
    "title": "Cloud & DevOps",
    "category": "Cloud & Security",
    "duration": "6 Months",
    "weeksLabel": "26 Weeks",
    "mode": "Cohort + Internship",
    "icon": "/assets/certificates/cloud-devops.png",
    "stack": [
      "Linux",
      "Nginx",
      "Bash",
      "Python"
    ],
    "summary": "From the Linux command line to automated, monitored deployments.",
    "deliverables": [
      "6 structured modules across 24 guided weeks + 2-week capstone",
      "12 GitHub mini projects + 1 final project (e.g. Production Web Platform)"
    ],
    "audience": "A 6-month path for beginners.",
    "sprintOutcome": "12 mini projects, final capstone (Production Web Platform) & dual certificates",
    "brochure": {
      "pages": 24,
      "darkUrl": "/brochures/dark/cloud-devops.pdf",
      "printUrl": "/brochures/print/cloud-devops-print.pdf",
      "darkSizeMb": 1.5,
      "printSizeMb": 1.5,
      "darkCover": "/assets/brochures/cloud-devops-dark.webp",
      "printCover": "/assets/brochures/cloud-devops-print.webp"
    },
    "internshipTracks": [
      {
        "code": "TRACK A",
        "title": "Cloud Operations",
        "summary": "Build and maintain cloud resources with code."
      },
      {
        "code": "TRACK B",
        "title": "CI/CD and",
        "summary": "Automation Improve pipelines, containers and releases."
      },
      {
        "code": "TRACK C",
        "title": "Site Reliability",
        "summary": "Monitor services, handle alerts and write runbooks."
      }
    ],
    "moduleTitles": [
      "Linux, Networking and Git",
      "Scripting and Cloud Foundations",
      "Containers and CI/CD",
      "Infrastructure as Code",
      "Kubernetes",
      "Reliability, Security and Cost"
    ]
  },
  {
    "code": "GRV-TRK-12",
    "slug": "digital-marketing",
    "title": "Digital Marketing",
    "category": "Design & Growth",
    "duration": "6 Months",
    "weeksLabel": "26 Weeks",
    "mode": "Cohort + Internship",
    "icon": "/assets/certificates/digital-marketing.png",
    "stack": [
      "Canva",
      "Figma",
      "WordPress",
      "Search Console"
    ],
    "summary": "From audience research to campaigns you can measure.",
    "deliverables": [
      "6 structured modules across 24 guided weeks + 2-week capstone",
      "12 GitHub mini projects + 1 final project (e.g. Product Launch Campaign)"
    ],
    "audience": "A 6-month path for beginners.",
    "sprintOutcome": "12 mini projects, final capstone (Product Launch Campaign) & dual certificates",
    "brochure": {
      "pages": 24,
      "darkUrl": "/brochures/dark/digital-marketing.pdf",
      "printUrl": "/brochures/print/digital-marketing-print.pdf",
      "darkSizeMb": 1.7,
      "printSizeMb": 1.7,
      "darkCover": "/assets/brochures/digital-marketing-dark.webp",
      "printCover": "/assets/brochures/digital-marketing-print.webp"
    },
    "internshipTracks": [
      {
        "code": "TRACK A",
        "title": "Content and Social",
        "summary": "Plan, create and schedule content for real channels."
      },
      {
        "code": "TRACK B",
        "title": "SEO and Website",
        "summary": "Research keywords and improve pages and visibility."
      },
      {
        "code": "TRACK C",
        "title": "Performance",
        "summary": "Marketing Set up, track and report on campaigns."
      }
    ],
    "moduleTitles": [
      "Marketing Foundations",
      "Content and Social Media",
      "Websites and SEO",
      "Paid Advertising",
      "Email, Automation and CRM",
      "Analytics, AI and Strategy"
    ]
  }
];

export const LEARNER_PATH = [
  'Course',
  'Final project',
  'Course certificate',
  'Internship',
  'Internship certificate',
];

export const WEEKLY_RHYTHM = [
  {
    day: '3 HRS',
    phase: 'Learn',
    detail: 'Two focused concept sessions with live coding, walkthroughs, or studio demonstrations.',
  },
  {
    day: '2 HRS',
    phase: 'Practise',
    detail: 'Guided lab directly tied to the week’s topics so every concept becomes muscle memory.',
  },
  {
    day: '3 HRS',
    phase: 'Build',
    detail: 'Hands-on mini project work shipped to GitHub with README, setup steps, and sample output.',
  },
  {
    day: '1–2 HRS',
    phase: 'Review',
    detail: 'Quiz, mentor code review, and doubt clearing before advancing to the next week.',
  },
];

export const PROGRAM_METRICS = [
  { label: 'Duration', value: '6 Months · 26 Weeks' },
  { label: 'Curriculum', value: '6 Modules · 12 Mini Projects' },
  { label: 'Capstone', value: '1 Deployed Final Project' },
  { label: 'Credential', value: 'Course + Internship Cert' },
];

export const PROGRAM_STAGES = [
  {
    title: 'Onboarding',
    desc: 'Team tools, Git workflow, coding standards, and project brief aligned to your chosen track.',
    deliverable: 'Setup complete',
  },
  {
    title: 'Guided tasks',
    desc: 'Small features, fixes, and domain exercises—each reviewed directly by a GRAVIT mentor.',
    deliverable: 'Merged pull requests',
  },
  {
    title: 'Team project',
    desc: 'Plan and build a real product in a small team with weekly demos and written updates.',
    deliverable: 'Working release',
  },
  {
    title: 'Delivery and review',
    desc: 'Documentation, handover, final demonstration, and mentor evaluation for certification.',
    deliverable: 'Final report',
  },
];

export const INTERNSHIP_EVALUATION = [
  { label: 'Task delivery', weight: 30 },
  { label: 'Code & work quality', weight: 25 },
  { label: 'Teamwork and communication', weight: 20 },
  { label: 'Documentation', weight: 15 },
  { label: 'Final presentation', weight: 10 },
];

export const CERTIFICATE_ISSUANCE_FLOW = [
  'Check requirements',
  'Mentor sign-off',
  'Assign ID',
  'Issue',
  'Verify',
];

export const INTERNSHIP_FAQ = [
  {
    id: 'int-faq-1',
    question: 'What is included in each 6-month GRAVIT course and brochure?',
    answer:
      'Every course runs for 6 months (26 weeks) across 6 progressive modules, 24 guided weeks with labs, 12 GitHub mini projects, and 1 deployed final project chosen from 4 real-world options. Each course has its own 24-page Dark Edition and Print Edition PDF brochure you can preview and download directly on its page.',
  },
  {
    id: 'int-faq-2',
    question: 'Do learners receive both a course certificate and an internship certificate?',
    answer:
      'Yes. Learners follow a two-certificate path: first completing the 26-week course and final project rubric to earn the Course Completion Certificate, then entering the post-course internship track (Tracks A, B, or C) to earn the Internship Completion Certificate after mentor evaluation and handover.',
  },
  {
    id: 'int-faq-3',
    question: 'How does GRAVIT verify student certificates?',
    answer:
      'Each issued certificate carries the learner’s name, program, dates, a unique verification ID, and an authorised signature with a QR code pointing to /verify/{certificate_id}. Scanning the QR or entering the ID checks GRAVIT’s live Cloudflare D1 certificate registry.',
  },
  {
    id: 'int-faq-4',
    question: 'Are certificates valid for college academic credit and NOC requirements?',
    answer:
      'Yes. Applications capture your official College Roll Number and Institution Name so your completion records, dates, and public verification status match your university documentation.',
  },
  {
    id: 'int-faq-5',
    question: 'What is the suggested weekly study commitment?',
    answer:
      'Each course brochure recommends 9–10 hours per week split across Learn (3 hrs), Practise (2 hrs), Build (3 hrs), and Review (1–2 hrs). It can be adjusted to batch timetables and college schedules.',
  },
  {
    id: 'int-faq-6',
    question: 'How do I check internship duration, mode, start dates, and eligibility?',
    answer:
      'Post-course internship tracks, onboarding cohorts, and schedules are finalized per batch. Apply directly via your preferred course page or reach GRAVIT on WhatsApp or hello@gravit.agency for upcoming dates and eligibility.',
  },
];
