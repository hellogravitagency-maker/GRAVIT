// Auto-extracted from P:/GRAVIT-main/Gravit_All_12_Courses PDFs (24 pages x 12 courses).
// Source of truth: official Dark & Print edition course curriculum brochures.

export interface CourseStat {
  value: string;
  label: string;
}

export interface CoursePlanItem {
  title: string;
  summary: string;
  weeks: string;
}

export interface WeeklyRhythmItem {
  hours: string;
  phase: string;
  detail: string;
}

export interface ToolkitRow {
  category: string;
  tools: string;
}

export interface WeekTopic {
  code: string;
  title: string;
}

export interface CourseWeek {
  code: string;
  title: string;
  topics: WeekTopic[];
  lab: string;
}

export interface MiniProject {
  code: string;
  title: string;
  summary: string;
  mustHave: string[];
  skills: string;
  stretchGoal: string;
}

export interface CourseModule {
  number: number;
  weeksRange: string;
  title: string;
  tagline: string;
  outcome: string;
  weeks: CourseWeek[];
  projects: MiniProject[];
}

export interface FinalProjectOption {
  option: string;
  title: string;
  summary: string;
  deliverables: string[];
  stack: string;
}

export interface MilestoneItem {
  timing: string;
  phase: string;
  detail: string;
}

export interface RubricItem {
  label: string;
  weight: number;
}

export interface InternshipSubTrack {
  code: string;
  title: string;
  summary: string;
}

export interface InternshipPractiseItem {
  skill: string;
  detail: string;
}

export interface WorkPlanStage {
  step: string;
  title: string;
  detail: string;
  output: string;
}

export interface CertRequirement {
  label: string;
  detail: string;
}

export interface CareerCard {
  eyebrow: string;
  title: string;
  detail: string;
}

export interface InterviewTopic {
  area: string;
  items: string;
}

export interface CourseBrochure {
  pages: number;
  darkUrl: string;
  printUrl: string;
  darkSizeMb: number;
  printSizeMb: number;
  darkCover: string;
  printCover: string;
}

export type CourseCategory =
  | 'Engineering'
  | 'AI & Data'
  | 'Design & Growth'
  | 'Cloud & Security';

export interface CourseCatalogEntry {
  slug: string;
  code: string;
  category: CourseCategory;
  title: string;
  subtitle: string;
  icon: string;
  duration: string;
  weeksCount: number;
  modulesCount: number;
  miniProjectsCount: number;
  finalProjectsCount: number;
  stats: CourseStat[];
  brochure: CourseBrochure;
  plan: {
    heading: string;
    lead: string;
    items: CoursePlanItem[];
    learnerPath: string[];
  };
  delivery: {
    note: string;
    weeklyRhythm: WeeklyRhythmItem[];
    toolkit: ToolkitRow[];
    buildLoop: string[];
  };
  modules: CourseModule[];
  finalProject: {
    note: string;
    options: FinalProjectOption[];
  };
  milestones: {
    milestones: MilestoneItem[];
    rubric: RubricItem[];
  };
  internship: {
    tracks: InternshipSubTrack[];
    practise: InternshipPractiseItem[];
    howToJoin: string[];
    note: string;
  };
  workPlan: {
    stages: WorkPlanStage[];
    evaluation: RubricItem[];
  };
  certification: {
    courseRequirements: CertRequirement[];
    internshipRequirements: CertRequirement[];
    issuanceFlow: string[];
    note: string;
  };
  career: {
    cards: CareerCard[];
    interviewTopics: InterviewTopic[];
  };
  gettingReady: {
    checklist: string[];
    habits: string[];
  };
}

export const COURSE_CATALOG: CourseCatalogEntry[] = [
  {
    "slug": "python-development",
    "code": "GRV-TRK-01",
    "category": "Engineering",
    "title": "Python Full Course",
    "subtitle": "From first line of code to deployed, AI-powered applications.",
    "stats": [
      {
        "value": "6",
        "label": "months"
      },
      {
        "value": "26",
        "label": "weeks"
      },
      {
        "value": "6",
        "label": "modules"
      },
      {
        "value": "12",
        "label": "mini projects"
      },
      {
        "value": "1",
        "label": "final project"
      }
    ],
    "brochure": {
      "pages": 24,
      "darkUrl": "/brochures/dark/python-development.pdf",
      "printUrl": "/brochures/print/python-development-print.pdf",
      "darkSizeMb": 1.6,
      "printSizeMb": 1.6,
      "darkCover": "/assets/brochures/python-development-dark.webp",
      "printCover": "/assets/brochures/python-development-print.webp"
    },
    "plan": {
      "heading": "The course plan",
      "lead": "A 6-month path for beginners. No earlier programming experience is assumed. Each module builds on the one before and ends in two working projects. Python Foundations",
      "items": [
        {
          "title": "Python Foundations",
          "summary": "Write, run and debug small interactive programs with confidence.",
          "weeks": "Weeks 1–4"
        },
        {
          "title": "Data Structures and Functions",
          "summary": "Choose the right data structure and build modular programs that save data.",
          "weeks": "Weeks 5–8"
        },
        {
          "title": "OOP and Pythonic Engineering",
          "summary": "Build a tested, typed, well-structured Python package and publish it on GitHub.",
          "weeks": "Weeks 9–12"
        },
        {
          "title": "Data, Databases and Automation",
          "summary": "Collect data from APIs and files, store it in SQL and turn it into reports.",
          "weeks": "Weeks 13–16"
        },
        {
          "title": "Web Development with FastAPI",
          "summary": "Design, test and deploy a REST API backed by a database.",
          "weeks": "Weeks 17–20"
        },
        {
          "title": "AI and Intelligent Automation",
          "summary": "Build reliable AI features with retrieval, tools, evaluation and cost control.",
          "weeks": "Weeks 21–24"
        },
        {
          "title": "Final Project",
          "summary": "Plan, build, test, deploy and present one complete product.",
          "weeks": "Weeks 25–26"
        }
      ],
      "learnerPath": [
        "Course",
        "Final project",
        "Course certificate",
        "Internship",
        "Internship certificate"
      ]
    },
    "delivery": {
      "note": "Suggested pace: 9–10 hours a week. Adjust it to your batch timetable.",
      "weeklyRhythm": [
        {
          "hours": "3 HOURS",
          "phase": "Learn",
          "detail": "Two concept sessions with live coding"
        },
        {
          "hours": "2 HOURS",
          "phase": "Practise",
          "detail": "Guided lab on the week’s topics"
        },
        {
          "hours": "3 HOURS",
          "phase": "Build",
          "detail": "Mini project work"
        },
        {
          "hours": "1–2 HOURS",
          "phase": "Review",
          "detail": "Quiz, code review and doubt clearing"
        }
      ],
      "toolkit": [
        {
          "category": "Language",
          "tools": "Python 3, current stable release"
        },
        {
          "category": "Editor",
          "tools": "VS Code, terminal, Python debugger"
        },
        {
          "category": "Version control",
          "tools": "Git and GitHub"
        },
        {
          "category": "Quality",
          "tools": "pytest, Ruff, mypy"
        },
        {
          "category": "Data",
          "tools": "SQLite, PostgreSQL, NumPy, pandas, Matplotlib"
        },
        {
          "category": "Web",
          "tools": "FastAPI, Pydantic, SQLAlchemy, Alembic, httpx"
        },
        {
          "category": "Automation",
          "tools": "requests, BeautifulSoup, openpyxl, Redis queues"
        },
        {
          "category": "Dashboards",
          "tools": "Streamlit, for the analytics final project"
        },
        {
          "category": "Delivery",
          "tools": "Docker, GitHub Actions, a cloud host"
        },
        {
          "category": "AI",
          "tools": "An LLM API, embeddings, pgvector or Chroma"
        }
      ],
      "buildLoop": [
        "Brief",
        "Design",
        "Build",
        "Test",
        "Review",
        "Publish"
      ]
    },
    "modules": [
      {
        "number": 1,
        "weeksRange": "Weeks 1–4",
        "title": "Python Foundations",
        "tagline": "Think in steps, write clean first programs.",
        "outcome": "Write, run and debug small interactive programs with confidence.",
        "weeks": [
          {
            "code": "W01",
            "title": "Setup and first programs",
            "topics": [
              {
                "code": "1.1",
                "title": "How programs run; installing Python and VS Code"
              },
              {
                "code": "1.2",
                "title": "REPL, scripts and the terminal"
              },
              {
                "code": "1.3",
                "title": "Variables, naming and comments"
              },
              {
                "code": "1.4",
                "title": "print(), input() and f-strings"
              }
            ],
            "lab": "Personal profile card printed from user input"
          },
          {
            "code": "W02",
            "title": "Data types and operators",
            "topics": [
              {
                "code": "2.1",
                "title": "int, float, bool, str and None"
              },
              {
                "code": "2.2",
                "title": "Arithmetic, comparison and logical operators"
              },
              {
                "code": "2.3",
                "title": "Type conversion and precedence"
              },
              {
                "code": "2.4",
                "title": "String indexing, slicing and methods"
              }
            ],
            "lab": "Unit and temperature converter"
          },
          {
            "code": "W03",
            "title": "Decisions and loops",
            "topics": [
              {
                "code": "3.1",
                "title": "if / elif / else and match-case"
              },
              {
                "code": "3.2",
                "title": "for, while, range()"
              },
              {
                "code": "3.3",
                "title": "break, continue, loop else"
              },
              {
                "code": "3.4",
                "title": "Truthiness and input validation"
              }
            ],
            "lab": "Multiplication tables and pattern printing"
          },
          {
            "code": "W04",
            "title": "Problem solving and debugging",
            "topics": [
              {
                "code": "4.1",
                "title": "Pseudocode and flowcharts"
              },
              {
                "code": "4.2",
                "title": "Reading tracebacks"
              },
              {
                "code": "4.3",
                "title": "Debugger: breakpoints and stepping"
              },
              {
                "code": "4.4",
                "title": "PEP 8 style; Git init, add, commit"
              }
            ],
            "lab": "Fix a set of deliberately broken scripts"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 01",
            "title": "Smart Calculator",
            "summary": "A terminal calculator that keeps running until the user quits.",
            "mustHave": [
              "Basic and advanced operations",
              "Bad input and divide-by-zero handling",
              "History of the session’s results"
            ],
            "skills": "Loops, conditionals, strings",
            "stretchGoal": "Expression mode such as 12*4+3"
          },
          {
            "code": "MINI PROJECT 02",
            "title": "Number Guessing Arena",
            "summary": "A guessing game with difficulty levels and scoring.",
            "mustHave": [
              "Easy, medium and hard ranges",
              "Limited attempts with hints",
              "Score across multiple rounds"
            ],
            "skills": "random module, loops, validation",
            "stretchGoal": "Computer guesses your number by binary search"
          }
        ]
      },
      {
        "number": 2,
        "weeksRange": "Weeks 5–8",
        "title": "Data Structures and Functions",
        "tagline": "Organise data and break problems into reusable parts.",
        "outcome": "Choose the right data structure and build modular programs that save data.",
        "weeks": [
          {
            "code": "W05",
            "title": "Lists and tuples",
            "topics": [
              {
                "code": "5.1",
                "title": "Creating, indexing and slicing"
              },
              {
                "code": "5.2",
                "title": "List methods, sorting and searching"
              },
              {
                "code": "5.3",
                "title": "Tuples and unpacking"
              },
              {
                "code": "5.4",
                "title": "Mutability, copies and references"
              }
            ],
            "lab": "Student marks analyser"
          },
          {
            "code": "W06",
            "title": "Sets and dictionaries",
            "topics": [
              {
                "code": "6.1",
                "title": "Set operations and uniqueness"
              },
              {
                "code": "6.2",
                "title": "Dictionary methods and iteration"
              },
              {
                "code": "6.3",
                "title": "Nested data"
              },
              {
                "code": "6.4",
                "title": "List, set and dict comprehensions"
              }
            ],
            "lab": "Word frequency counter"
          },
          {
            "code": "W07",
            "title": "Functions",
            "topics": [
              {
                "code": "7.1",
                "title": "Parameters, return values, defaults"
              },
              {
                "code": "7.2",
                "title": "*args and **kwargs"
              },
              {
                "code": "7.3",
                "title": "Scope (LEGB) and lambdas"
              },
              {
                "code": "7.4",
                "title": "map, filter, sorted with key; recursion"
              }
            ],
            "lab": "Refactor earlier labs into functions"
          },
          {
            "code": "W08",
            "title": "Modules, files and errors",
            "topics": [
              {
                "code": "8.1",
                "title": "Imports, packages, standard library"
              },
              {
                "code": "8.2",
                "title": "Text, CSV and JSON files with pathlib"
              },
              {
                "code": "8.3",
                "title": "try / except / finally, raising errors"
              },
              {
                "code": "8.4",
                "title": "Virtual environments and pip"
              }
            ],
            "lab": "Log file reader with a summary report"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 03",
            "title": "Contact Book",
            "summary": "A persistent contact manager that runs in the terminal.",
            "mustHave": [
              "Add, search, edit and delete",
              "Saved to JSON",
              "Duplicate and format checks"
            ],
            "skills": "Dictionaries, functions, files",
            "stretchGoal": "Import and export CSV"
          },
          {
            "code": "MINI PROJECT 04",
            "title": "Expense Tracker",
            "summary": "Record spending and see where the money goes.",
            "mustHave": [
              "Categories and dates",
              "Monthly totals and filters",
              "Report exported to CSV"
            ],
            "skills": "CSV, datetime, comprehensions",
            "stretchGoal": "Budget limits with warnings"
          }
        ]
      },
      {
        "number": 3,
        "weeksRange": "Weeks 9–12",
        "title": "OOP and Pythonic Engineering",
        "tagline": "Design with objects and work like a professional developer.",
        "outcome": "Build a tested, typed, well-structured Python package and publish it on GitHub.",
        "weeks": [
          {
            "code": "W09",
            "title": "Classes and objects",
            "topics": [
              {
                "code": "9.1",
                "title": "Classes, instances and attributes"
              },
              {
                "code": "9.2",
                "title": "__init__ and methods"
              },
              {
                "code": "9.3",
                "title": "Class and static methods"
              },
              {
                "code": "9.4",
                "title": "Encapsulation and properties"
              }
            ],
            "lab": "Bank account model"
          },
          {
            "code": "W10",
            "title": "Inheritance and design",
            "topics": [
              {
                "code": "10.1",
                "title": "Inheritance and super()"
              },
              {
                "code": "10.2",
                "title": "Polymorphism and abstract classes"
              },
              {
                "code": "10.3",
                "title": "Composition over inheritance"
              },
              {
                "code": "10.4",
                "title": "Dunder methods, dataclasses, enums"
              }
            ],
            "lab": "Shapes and employee hierarchies"
          },
          {
            "code": "W11",
            "title": "Advanced Python",
            "topics": [
              {
                "code": "11.1",
                "title": "Iterators and generators"
              },
              {
                "code": "11.2",
                "title": "Decorators and closures"
              },
              {
                "code": "11.3",
                "title": "Context managers"
              },
              {
                "code": "11.4",
                "title": "collections, itertools, functools"
              }
            ],
            "lab": "Timing and retry decorators"
          },
          {
            "code": "W12",
            "title": "Quality and collaboration",
            "topics": [
              {
                "code": "12.1",
                "title": "Type hints and mypy"
              },
              {
                "code": "12.2",
                "title": "Unit tests with pytest and fixtures"
              },
              {
                "code": "12.3",
                "title": "Logging and linting with Ruff"
              },
              {
                "code": "12.4",
                "title": "Git branches, pull requests, README"
              }
            ],
            "lab": "Add tests to an existing project"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 05",
            "title": "Library Management System",
            "summary": "An object-oriented system for books, members and loans.",
            "mustHave": [
              "Issue, return and search",
              "Due dates and fines",
              "Data saved between runs"
            ],
            "skills": "Classes, inheritance, exceptions",
            "stretchGoal": "Role-based menus for admin and member"
          },
          {
            "code": "MINI PROJECT 06",
            "title": "CLI Task Manager",
            "summary": "A command-line to-do tool packaged like a real product.",
            "mustHave": [
              "argparse subcommands",
              "Priorities and due dates",
              "pytest test suite and README"
            ],
            "skills": "Packaging, testing, type hints",
            "stretchGoal": "Installable with pip from GitHub"
          }
        ]
      },
      {
        "number": 4,
        "weeksRange": "Weeks 13–16",
        "title": "Data, Databases and Automation",
        "tagline": "Store, fetch, analyse and automate real information.",
        "outcome": "Collect data from APIs and files, store it in SQL and turn it into reports.",
        "weeks": [
          {
            "code": "W13",
            "title": "SQL and databases",
            "topics": [
              {
                "code": "13.1",
                "title": "Tables, keys and relationships"
              },
              {
                "code": "13.2",
                "title": "SELECT, JOIN, GROUP BY"
              },
              {
                "code": "13.3",
                "title": "sqlite3 and safe parameterised queries"
              },
              {
                "code": "13.4",
                "title": "Introduction to PostgreSQL"
              }
            ],
            "lab": "Design and query a store database"
          },
          {
            "code": "W14",
            "title": "APIs and the web",
            "topics": [
              {
                "code": "14.1",
                "title": "HTTP methods and status codes"
              },
              {
                "code": "14.2",
                "title": "requests, JSON and authentication"
              },
              {
                "code": "14.3",
                "title": "Secrets and environment variables"
              },
              {
                "code": "14.4",
                "title": "Scraping with BeautifulSoup, respecting site rules"
              }
            ],
            "lab": "Currency and weather API client"
          },
          {
            "code": "W15",
            "title": "Data analysis",
            "topics": [
              {
                "code": "15.1",
                "title": "NumPy arrays"
              },
              {
                "code": "15.2",
                "title": "pandas Series and DataFrames"
              },
              {
                "code": "15.3",
                "title": "Cleaning, grouping and merging"
              },
              {
                "code": "15.4",
                "title": "Charts with Matplotlib"
              }
            ],
            "lab": "Explore a sales dataset"
          },
          {
            "code": "W16",
            "title": "Automation and concurrency",
            "topics": [
              {
                "code": "16.1",
                "title": "File, Excel and email automation"
              },
              {
                "code": "16.2",
                "title": "Scheduling scripts"
              },
              {
                "code": "16.3",
                "title": "Regular expressions"
              },
              {
                "code": "16.4",
                "title": "Threads, processes and asyncio basics"
              }
            ],
            "lab": "Automatic folder organiser"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 07",
            "title": "Weather and News Dashboard",
            "summary": "A tool that gathers live data and keeps a history.",
            "mustHave": [
              "Two or more public APIs",
              "Results cached in SQLite",
              "Graceful handling of failures"
            ],
            "skills": "APIs, SQL, environment variables",
            "stretchGoal": "Daily summary by email"
          },
          {
            "code": "MINI PROJECT 08",
            "title": "Sales Insight Report",
            "summary": "Turn a messy spreadsheet into a clear business report.",
            "mustHave": [
              "Cleaning pipeline",
              "Key metrics and charts",
              "One-command Excel or PDF export"
            ],
            "skills": "pandas, Matplotlib, automation",
            "stretchGoal": "Scheduled weekly run"
          }
        ]
      },
      {
        "number": 5,
        "weeksRange": "Weeks 17–20",
        "title": "Web Development with FastAPI",
        "tagline": "Ship secure, documented back ends that others can use.",
        "outcome": "Design, test and deploy a REST API backed by a database.",
        "weeks": [
          {
            "code": "W17",
            "title": "Web and API fundamentals",
            "topics": [
              {
                "code": "17.1",
                "title": "Client, server and REST design"
              },
              {
                "code": "17.2",
                "title": "FastAPI routes and parameters"
              },
              {
                "code": "17.3",
                "title": "Pydantic models and validation"
              },
              {
                "code": "17.4",
                "title": "Automatic API documentation"
              }
            ],
            "lab": "In-memory notes API"
          },
          {
            "code": "W18",
            "title": "Persistence",
            "topics": [
              {
                "code": "18.1",
                "title": "SQLAlchemy models and sessions"
              },
              {
                "code": "18.2",
                "title": "CRUD and relationships"
              },
              {
                "code": "18.3",
                "title": "Migrations with Alembic"
              },
              {
                "code": "18.4",
                "title": "Pagination and filtering"
              }
            ],
            "lab": "Move the notes API to PostgreSQL"
          },
          {
            "code": "W19",
            "title": "Security and structure",
            "topics": [
              {
                "code": "19.1",
                "title": "Password hashing"
              },
              {
                "code": "19.2",
                "title": "JWT and OAuth2 flows"
              },
              {
                "code": "19.3",
                "title": "Roles, CORS and rate limits"
              },
              {
                "code": "19.4",
                "title": "Routers, services, dependency injection"
              }
            ],
            "lab": "Add login and roles"
          },
          {
            "code": "W20",
            "title": "Testing and deployment",
            "topics": [
              {
                "code": "20.1",
                "title": "API tests with TestClient"
              },
              {
                "code": "20.2",
                "title": "Docker and Compose"
              },
              {
                "code": "20.3",
                "title": "CI with GitHub Actions"
              },
              {
                "code": "20.4",
                "title": "Cloud deployment; Django overview"
              }
            ],
            "lab": "Containerise and deploy"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 09",
            "title": "URL Shortener",
            "summary": "A small, fast web service with click tracking.",
            "mustHave": [
              "Create and redirect short links",
              "Click statistics",
              "Input validation and tests"
            ],
            "skills": "FastAPI, SQL, testing",
            "stretchGoal": "Custom aliases and expiry dates"
          },
          {
            "code": "MINI PROJECT 10",
            "title": "Blog API",
            "summary": "A multi-user content back end.",
            "mustHave": [
              "Sign-up, login and roles",
              "Posts, comments and tags",
              "Deployed with live documentation"
            ],
            "skills": "Auth, relationships, Docker",
            "stretchGoal": "Simple front end that uses the API"
          }
        ]
      },
      {
        "number": 6,
        "weeksRange": "Weeks 21–24",
        "title": "AI and Intelligent Automation",
        "tagline": "Add language models and agents to working software.",
        "outcome": "Build reliable AI features with retrieval, tools, evaluation and cost control.",
        "weeks": [
          {
            "code": "W21",
            "title": "Workflow automation",
            "topics": [
              {
                "code": "21.1",
                "title": "Webhooks and event-driven design"
              },
              {
                "code": "21.2",
                "title": "Background tasks and queues"
              },
              {
                "code": "21.3",
                "title": "Retries and idempotency"
              },
              {
                "code": "21.4",
                "title": "Monitoring and alerts"
              }
            ],
            "lab": "Form-to-notification pipeline"
          },
          {
            "code": "W22",
            "title": "Working with LLM APIs",
            "topics": [
              {
                "code": "22.1",
                "title": "How language models behave"
              },
              {
                "code": "22.2",
                "title": "Prompt design"
              },
              {
                "code": "22.3",
                "title": "Structured output with Pydantic"
              },
              {
                "code": "22.4",
                "title": "Streaming, errors, tokens and cost"
              }
            ],
            "lab": "Email classifier with structured output"
          },
          {
            "code": "W23",
            "title": "Retrieval (RAG)",
            "topics": [
              {
                "code": "23.1",
                "title": "Embeddings and similarity"
              },
              {
                "code": "23.2",
                "title": "Chunking documents"
              },
              {
                "code": "23.3",
                "title": "Vector search with pgvector or Chroma"
              },
              {
                "code": "23.4",
                "title": "Grounded answers with sources"
              }
            ],
            "lab": "Question answering over course notes"
          },
          {
            "code": "W24",
            "title": "Agents and responsible AI",
            "topics": [
              {
                "code": "24.1",
                "title": "Tool calling and agent loops"
              },
              {
                "code": "24.2",
                "title": "Guardrails and human approval"
              },
              {
                "code": "24.3",
                "title": "Prompt injection and data privacy"
              },
              {
                "code": "24.4",
                "title": "Evaluating outputs; final project proposal"
              }
            ],
            "lab": "Agent that uses two Python tools"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 11",
            "title": "Document Q&A Bot",
            "summary": "Ask questions about your own files and get sourced answers.",
            "mustHave": [
              "Upload and index documents",
              "Answers that cite the passage",
              "Says when it does not know"
            ],
            "skills": "Embeddings, RAG, FastAPI",
            "stretchGoal": "Small test set to measure accuracy"
          },
          {
            "code": "MINI PROJECT 12",
            "title": "Lead Triage Automator",
            "summary": "Sort incoming enquiries and draft replies for review.",
            "mustHave": [
              "Webhook intake",
              "AI category and priority",
              "Human approval before sending"
            ],
            "skills": "LLM APIs, automation, safety",
            "stretchGoal": "Dashboard of volumes and response time"
          }
        ]
      }
    ],
    "finalProject": {
      "note": "Choose one. You may propose your own if it has a database, an API, authentication, tests and a live deployment.",
      "options": [
        {
          "option": "OPTION A",
          "title": "Business Operations Platform",
          "summary": "A multi-user system to manage clients, projects and invoices for a small business.",
          "deliverables": [
            "Accounts and role-based access",
            "Clients, projects, tasks and invoices",
            "PDF invoices and summary dashboard"
          ],
          "stack": "FastAPI · PostgreSQL · SQLAlchemy · Docker"
        },
        {
          "option": "OPTION B",
          "title": "AI Knowledge Assistant",
          "summary": "A support assistant that answers from an organisation’s documents.",
          "deliverables": [
            "Document ingestion and search",
            "Sourced, streaming answers",
            "Feedback, evaluation and usage limits"
          ],
          "stack": "FastAPI · pgvector · LLM API · Docker"
        },
        {
          "option": "OPTION C",
          "title": "Data Analytics Pipeline",
          "summary": "An automated pipeline from raw sources to decision-ready dashboards.",
          "deliverables": [
            "Scheduled extract, clean and load",
            "Validation and error alerts",
            "Interactive dashboard and exports"
          ],
          "stack": "pandas · PostgreSQL · Streamlit"
        },
        {
          "option": "OPTION D",
          "title": "Workflow Automation Engine",
          "summary": "A service that runs multi-step business workflows from events.",
          "deliverables": [
            "Triggers, actions and schedules",
            "Retries, logs and run history",
            "Optional AI step with human approval"
          ],
          "stack": "FastAPI · task queue · Redis · Docker"
        }
      ]
    },
    "milestones": {
      "milestones": [
        {
          "timing": "Week 24",
          "phase": "Problem, users, feature list, data model and architecture sketch.",
          "detail": "Core build"
        },
        {
          "timing": "Week 25, days 1–3",
          "phase": "Database, main API and the most important user journey.",
          "detail": "Complete features"
        },
        {
          "timing": "Week 25, days 4–7",
          "phase": "Remaining features, authentication and error handling.",
          "detail": "Harden and deploy"
        },
        {
          "timing": "Week 26, days 1–4",
          "phase": "Tests, Docker, documentation and live deployment.",
          "detail": "Demo day"
        },
        {
          "timing": "Week 26, days 5–7",
          "phase": "10-minute demonstration, code walkthrough and questions.",
          "detail": ""
        }
      ],
      "rubric": [
        {
          "label": "Working features",
          "weight": 25
        },
        {
          "label": "Code quality and structure",
          "weight": 20
        },
        {
          "label": "Database and API design",
          "weight": 15
        },
        {
          "label": "Testing and error handling",
          "weight": 15
        },
        {
          "label": "Deployment and documentation",
          "weight": 15
        },
        {
          "label": "Presentation",
          "weight": 10
        }
      ]
    },
    "internship": {
      "tracks": [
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
      "practise": [
        {
          "skill": "Teamwork",
          "detail": "Git branches, pull requests and code review"
        },
        {
          "skill": "Planning",
          "detail": "Breaking a feature into small tasks and estimating them"
        },
        {
          "skill": "Communication",
          "detail": "Weekly demos and short written updates"
        },
        {
          "skill": "Delivery",
          "detail": "Testing, documentation and deployment"
        }
      ],
      "howToJoin": [
        "Finish course",
        "Apply",
        "Review",
        "Selection",
        "Onboarding"
      ],
      "note": "For internship duration, mode, start dates, eligibility and terms, contact Gravit at gravit.agency."
    },
    "workPlan": {
      "stages": [
        {
          "step": "01",
          "title": "Team tools, Git workflow, coding standards and project brief.",
          "detail": "Guided tasks",
          "output": "Setup complete"
        },
        {
          "step": "02",
          "title": "Small features and bug fixes, each reviewed by a mentor.",
          "detail": "Team project",
          "output": "Merged pull requests"
        },
        {
          "step": "03",
          "title": "Plan and build a product in a small team with weekly demos.",
          "detail": "Delivery and review",
          "output": "Working release"
        },
        {
          "step": "04",
          "title": "Documentation, handover, final demo and mentor feedback.",
          "detail": "",
          "output": "Final report"
        }
      ],
      "evaluation": [
        {
          "label": "Task delivery",
          "weight": 30
        },
        {
          "label": "Code quality",
          "weight": 25
        },
        {
          "label": "Teamwork and communication",
          "weight": 20
        },
        {
          "label": "Documentation",
          "weight": 15
        },
        {
          "label": "Final presentation",
          "weight": 10
        }
      ]
    },
    "certification": {
      "courseRequirements": [
        {
          "label": "Attendance",
          "detail": "Meet the attendance requirement of the batch"
        },
        {
          "label": "Mini projects",
          "detail": "Submit the required mini projects for review"
        },
        {
          "label": "Final project",
          "detail": "Pass the assessment based on the final project rubric"
        },
        {
          "label": "Demo",
          "detail": "Final project presented and explained"
        }
      ],
      "internshipRequirements": [
        {
          "label": "Participation",
          "detail": "Meet the attendance requirement of the internship"
        },
        {
          "label": "Tasks",
          "detail": "Complete the assigned tasks and team project"
        },
        {
          "label": "Evaluation",
          "detail": "Pass the internship evaluation"
        },
        {
          "label": "Handover",
          "detail": "Final report and demonstration submitted"
        }
      ],
      "issuanceFlow": [
        "Check requirements",
        "Mentor sign-off",
        "Assign ID",
        "Issue",
        "Verify"
      ],
      "note": "Each certificate carries the learner’s name, program, dates, a unique ID for verification and an authorised signature."
    },
    "career": {
      "cards": [
        {
          "eyebrow": "PORTFOLIO",
          "title": "GitHub profile",
          "detail": "Pin your best projects, each with a clear README, screenshots and a live link. PROFILE Professional presence"
        },
        {
          "eyebrow": "RÉSUMÉ",
          "title": "One page, evidence first",
          "detail": "List skills you can demonstrate and the projects that prove them. INTERVIEW Mock practice"
        },
        {
          "eyebrow": "PROFILE",
          "title": "Professional presence",
          "detail": ""
        },
        {
          "eyebrow": "INTERVIEW",
          "title": "Mock practice",
          "detail": ""
        }
      ],
      "interviewTopics": [
        {
          "area": "Language",
          "items": "Data types, mutability, scope, iterators, decorators"
        },
        {
          "area": "Design",
          "items": "OOP, composition, exceptions, testing"
        },
        {
          "area": "Data",
          "items": "SQL joins, indexes, pandas basics"
        },
        {
          "area": "Web",
          "items": "HTTP, REST, authentication, deployment"
        },
        {
          "area": "Problem solving",
          "items": "Strings, lists, dictionaries, searching and sorting"
        }
      ]
    },
    "gettingReady": {
      "checklist": [
        "A laptop with Windows, macOS or Linux (8 GB RAM recommended)",
        "A stable internet connection",
        "Python and VS Code installed",
        "Git installed and a GitHub account created",
        "A fixed weekly study slot"
      ],
      "habits": [
        "Type the code yourself instead of copying it",
        "Read the full error message before searching",
        "Commit small changes often",
        "Explain your solution to someone else",
        "Use AI tools to learn, and be able to explain every line you submit"
      ]
    },
    "icon": "/assets/certificates/python-development.png",
    "duration": "6 Months",
    "weeksCount": 26,
    "modulesCount": 6,
    "miniProjectsCount": 12,
    "finalProjectsCount": 1
  },
  {
    "slug": "java-development",
    "code": "GRV-TRK-02",
    "category": "Engineering",
    "title": "Java Full Course",
    "subtitle": "From first line of code to deployed, AI-powered applications.",
    "stats": [
      {
        "value": "6",
        "label": "months"
      },
      {
        "value": "26",
        "label": "weeks"
      },
      {
        "value": "6",
        "label": "modules"
      },
      {
        "value": "12",
        "label": "mini projects"
      },
      {
        "value": "1",
        "label": "final project"
      }
    ],
    "brochure": {
      "pages": 24,
      "darkUrl": "/brochures/dark/java-development.pdf",
      "printUrl": "/brochures/print/java-development-print.pdf",
      "darkSizeMb": 1.7,
      "printSizeMb": 1.7,
      "darkCover": "/assets/brochures/java-development-dark.webp",
      "printCover": "/assets/brochures/java-development-print.webp"
    },
    "plan": {
      "heading": "The course plan",
      "lead": "A 6-month path for beginners. No earlier programming experience is assumed. Each module builds on the one before and ends in two working projects. Java Foundations",
      "items": [
        {
          "title": "Java Foundations",
          "summary": "Write, run and debug console programs with confidence.",
          "weeks": "Weeks 1–4"
        },
        {
          "title": "Object-Oriented Java",
          "summary": "Design a clear object model that handles errors properly.",
          "weeks": "Weeks 5–8"
        },
        {
          "title": "Core APIs and Code Quality",
          "summary": "Build a tested Maven project using collections, generics and streams.",
          "weeks": "Weeks 9–12"
        },
        {
          "title": "Databases and Concurrency",
          "summary": "Build data-driven programs that use SQL and run tasks concurrently.",
          "weeks": "Weeks 13–16"
        },
        {
          "title": "Web Development with Spring Boot",
          "summary": "Design, test and deploy a Spring Boot service backed by a database.",
          "weeks": "Weeks 17–20"
        },
        {
          "title": "Microservices and AI",
          "summary": "Build event-driven services and reliable AI features.",
          "weeks": "Weeks 21–24"
        },
        {
          "title": "Final Project",
          "summary": "Plan, build, test, deploy and present one complete product.",
          "weeks": "Weeks 25–26"
        }
      ],
      "learnerPath": [
        "Course",
        "Final project",
        "Course certificate",
        "Internship",
        "Internship certificate"
      ]
    },
    "delivery": {
      "note": "Suggested pace: 9–10 hours a week. Adjust it to your batch timetable.",
      "weeklyRhythm": [
        {
          "hours": "3 HOURS",
          "phase": "Learn",
          "detail": "Two concept sessions with live coding"
        },
        {
          "hours": "2 HOURS",
          "phase": "Practise",
          "detail": "Guided lab on the week’s topics"
        },
        {
          "hours": "3 HOURS",
          "phase": "Build",
          "detail": "Mini project work"
        },
        {
          "hours": "1–2 HOURS",
          "phase": "Review",
          "detail": "Quiz, code review and doubt clearing"
        }
      ],
      "toolkit": [
        {
          "category": "Language",
          "tools": "Java 25 (long-term support release)"
        },
        {
          "category": "Editor",
          "tools": "IntelliJ IDEA and its debugger"
        },
        {
          "category": "Build",
          "tools": "Maven"
        },
        {
          "category": "Version control",
          "tools": "Git and GitHub"
        },
        {
          "category": "Quality",
          "tools": "JUnit, Mockito, SLF4J logging"
        },
        {
          "category": "Data",
          "tools": "PostgreSQL, JDBC, JPA with Hibernate, Flyway"
        },
        {
          "category": "Web",
          "tools": "Spring Boot 4, Spring Security, OpenAPI"
        },
        {
          "category": "Messaging",
          "tools": "Kafka or RabbitMQ, Redis"
        },
        {
          "category": "Delivery",
          "tools": "Docker, Testcontainers, GitHub Actions"
        },
        {
          "category": "AI",
          "tools": "Spring AI, an LLM API, pgvector"
        }
      ],
      "buildLoop": [
        "Brief",
        "Design",
        "Build",
        "Test",
        "Review",
        "Publish"
      ]
    },
    "modules": [
      {
        "number": 1,
        "weeksRange": "Weeks 1–4",
        "title": "Java Foundations",
        "tagline": "Set up the JDK and write clean first programs.",
        "outcome": "Write, run and debug console programs with confidence.",
        "weeks": [
          {
            "code": "W01",
            "title": "Setup and first programs",
            "topics": [
              {
                "code": "1.1",
                "title": "JDK, JRE, JVM and bytecode"
              },
              {
                "code": "1.2",
                "title": "Installing the JDK and IntelliJ IDEA"
              },
              {
                "code": "1.3",
                "title": "Class structure and the main method"
              },
              {
                "code": "1.4",
                "title": "Console input, output and comments"
              }
            ],
            "lab": "Personal profile card from user input"
          },
          {
            "code": "W02",
            "title": "Data types and operators",
            "topics": [
              {
                "code": "2.1",
                "title": "Primitive and reference types"
              },
              {
                "code": "2.2",
                "title": "Variables, constants and var"
              },
              {
                "code": "2.3",
                "title": "Operators, precedence and casting"
              },
              {
                "code": "2.4",
                "title": "String and StringBuilder basics"
              }
            ],
            "lab": "Unit and temperature converter"
          },
          {
            "code": "W03",
            "title": "Control flow",
            "topics": [
              {
                "code": "3.1",
                "title": "if, else and switch expressions"
              },
              {
                "code": "3.2",
                "title": "for, while and do-while"
              },
              {
                "code": "3.3",
                "title": "break, continue and nested loops"
              },
              {
                "code": "3.4",
                "title": "Input validation"
              }
            ],
            "lab": "Multiplication tables and patterns"
          },
          {
            "code": "W04",
            "title": "Arrays and methods",
            "topics": [
              {
                "code": "4.1",
                "title": "One and two dimensional arrays"
              },
              {
                "code": "4.2",
                "title": "Methods, parameters and overloading"
              },
              {
                "code": "4.3",
                "title": "Recursion basics"
              },
              {
                "code": "4.4",
                "title": "Debugger, stack traces and Git basics"
              }
            ],
            "lab": "Array statistics toolkit"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 01",
            "title": "Smart Calculator",
            "summary": "A console calculator that runs until the user quits.",
            "mustHave": [
              "Basic and advanced operations",
              "Bad input and divide-by-zero handling",
              "History of the session’s results"
            ],
            "skills": "Loops, switch, methods",
            "stretchGoal": "Expression mode such as 12*4+3"
          },
          {
            "code": "MINI PROJECT 02",
            "title": "Grade Book",
            "summary": "Record marks and report class performance.",
            "mustHave": [
              "Store marks in arrays",
              "Average, highest, lowest and grades",
              "Menu-driven search"
            ],
            "skills": "Arrays, methods, validation",
            "stretchGoal": "Sort and rank without library helpers"
          }
        ]
      },
      {
        "number": 2,
        "weeksRange": "Weeks 5–8",
        "title": "Object-Oriented Java",
        "tagline": "Model real problems with classes and interfaces.",
        "outcome": "Design a clear object model that handles errors properly.",
        "weeks": [
          {
            "code": "W05",
            "title": "Classes and objects",
            "topics": [
              {
                "code": "5.1",
                "title": "Fields, methods and constructors"
              },
              {
                "code": "5.2",
                "title": "The this keyword and object references"
              },
              {
                "code": "5.3",
                "title": "Access modifiers and encapsulation"
              },
              {
                "code": "5.4",
                "title": "static members and final"
              }
            ],
            "lab": "Bank account model"
          },
          {
            "code": "W06",
            "title": "Inheritance and polymorphism",
            "topics": [
              {
                "code": "6.1",
                "title": "extends and super"
              },
              {
                "code": "6.2",
                "title": "Method overriding"
              },
              {
                "code": "6.3",
                "title": "Dynamic dispatch"
              },
              {
                "code": "6.4",
                "title": "equals, hashCode and toString"
              }
            ],
            "lab": "Employee hierarchy"
          },
          {
            "code": "W07",
            "title": "Abstraction and modern types",
            "topics": [
              {
                "code": "7.1",
                "title": "Abstract classes and interfaces"
              },
              {
                "code": "7.2",
                "title": "Composition over inheritance"
              },
              {
                "code": "7.3",
                "title": "Records, enums and sealed types"
              },
              {
                "code": "7.4",
                "title": "Pattern matching for instanceof and switch"
              }
            ],
            "lab": "Shape calculator with interfaces"
          },
          {
            "code": "W08",
            "title": "Packages and exceptions",
            "topics": [
              {
                "code": "8.1",
                "title": "Packages and imports"
              },
              {
                "code": "8.2",
                "title": "Checked and unchecked exceptions"
              },
              {
                "code": "8.3",
                "title": "try-with-resources"
              },
              {
                "code": "8.4",
                "title": "Custom exceptions"
              }
            ],
            "lab": "Add error handling to earlier labs"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 03",
            "title": "Bank Account System",
            "summary": "Accounts, transactions and rules in clean objects.",
            "mustHave": [
              "Savings and current accounts",
              "Deposit, withdraw and transfer",
              "Custom exceptions for invalid actions"
            ],
            "skills": "OOP, interfaces, exceptions",
            "stretchGoal": "Interest calculation by account type"
          },
          {
            "code": "MINI PROJECT 04",
            "title": "Library Management System",
            "summary": "A system for books, members and loans.",
            "mustHave": [
              "Issue, return and search",
              "Due dates and fines",
              "Admin and member actions"
            ],
            "skills": "Inheritance, composition, enums",
            "stretchGoal": "Reservation queue for popular books"
          }
        ]
      },
      {
        "number": 3,
        "weeksRange": "Weeks 9–12",
        "title": "Core APIs and Code Quality",
        "tagline": "Use the standard library and work like a professional.",
        "outcome": "Build a tested Maven project using collections, generics and streams.",
        "weeks": [
          {
            "code": "W09",
            "title": "Collections",
            "topics": [
              {
                "code": "9.1",
                "title": "List, Set and Map"
              },
              {
                "code": "9.2",
                "title": "ArrayList, LinkedList and HashMap"
              },
              {
                "code": "9.3",
                "title": "Iterators and sorting"
              },
              {
                "code": "9.4",
                "title": "Comparable and Comparator"
              }
            ],
            "lab": "Word frequency counter"
          },
          {
            "code": "W10",
            "title": "Generics and data structures",
            "topics": [
              {
                "code": "10.1",
                "title": "Generic classes and methods"
              },
              {
                "code": "10.2",
                "title": "Bounded types and wildcards"
              },
              {
                "code": "10.3",
                "title": "Stacks, queues and trees"
              },
              {
                "code": "10.4",
                "title": "Searching, sorting and Big O"
              }
            ],
            "lab": "Build a generic stack and queue"
          },
          {
            "code": "W11",
            "title": "Lambdas, streams and files",
            "topics": [
              {
                "code": "11.1",
                "title": "Functional interfaces and lambdas"
              },
              {
                "code": "11.2",
                "title": "Streams and collectors"
              },
              {
                "code": "11.3",
                "title": "Optional and the date-time API"
              },
              {
                "code": "11.4",
                "title": "File I/O with NIO"
              }
            ],
            "lab": "Analyse a CSV file with streams"
          },
          {
            "code": "W12",
            "title": "Build, test and collaborate",
            "topics": [
              {
                "code": "12.1",
                "title": "Maven projects and dependencies"
              },
              {
                "code": "12.2",
                "title": "Unit testing with JUnit and Mockito"
              },
              {
                "code": "12.3",
                "title": "Logging with SLF4J"
              },
              {
                "code": "12.4",
                "title": "Git branches, pull requests, README"
              }
            ],
            "lab": "Add tests to an existing project"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 05",
            "title": "Contact Book",
            "summary": "A persistent contact manager for the terminal.",
            "mustHave": [
              "Add, search, edit and delete",
              "Saved to a file",
              "Duplicate and format checks"
            ],
            "skills": "Collections, NIO, exceptions",
            "stretchGoal": "Import and export CSV"
          },
          {
            "code": "MINI PROJECT 06",
            "title": "Expense Analyzer",
            "summary": "Turn spending records into clear summaries.",
            "mustHave": [
              "Categories and dates",
              "Monthly totals using streams",
              "JUnit tests and Maven build"
            ],
            "skills": "Streams, date-time, testing",
            "stretchGoal": "Budget limits with warnings"
          }
        ]
      },
      {
        "number": 4,
        "weeksRange": "Weeks 13–16",
        "title": "Databases and Concurrency",
        "tagline": "Persist data safely and do many things at once.",
        "outcome": "Build data-driven programs that use SQL and run tasks concurrently.",
        "weeks": [
          {
            "code": "W13",
            "title": "SQL and databases",
            "topics": [
              {
                "code": "13.1",
                "title": "Tables, keys and relationships"
              },
              {
                "code": "13.2",
                "title": "SELECT, JOIN and GROUP BY"
              },
              {
                "code": "13.3",
                "title": "Indexes and transactions"
              },
              {
                "code": "13.4",
                "title": "PostgreSQL setup"
              }
            ],
            "lab": "Design and query a store database"
          },
          {
            "code": "W14",
            "title": "JDBC and ORM",
            "topics": [
              {
                "code": "14.1",
                "title": "Connections and prepared statements"
              },
              {
                "code": "14.2",
                "title": "DAO and repository patterns"
              },
              {
                "code": "14.3",
                "title": "JPA and Hibernate entities"
              },
              {
                "code": "14.4",
                "title": "Relationships and lazy loading"
              }
            ],
            "lab": "Database-backed contact book"
          },
          {
            "code": "W15",
            "title": "Concurrency",
            "topics": [
              {
                "code": "15.1",
                "title": "Threads and Runnable"
              },
              {
                "code": "15.2",
                "title": "Race conditions and synchronisation"
              },
              {
                "code": "15.3",
                "title": "Locks and concurrent collections"
              },
              {
                "code": "15.4",
                "title": "ExecutorService"
              }
            ],
            "lab": "Thread-safe counter"
          },
          {
            "code": "W16",
            "title": "Modern concurrency and the JVM",
            "topics": [
              {
                "code": "16.1",
                "title": "CompletableFuture"
              },
              {
                "code": "16.2",
                "title": "Virtual threads"
              },
              {
                "code": "16.3",
                "title": "Memory, garbage collection and profiling"
              },
              {
                "code": "16.4",
                "title": "HttpClient and JSON"
              }
            ],
            "lab": "Call several APIs in parallel"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 07",
            "title": "Inventory Manager",
            "summary": "Stock control backed by a real database.",
            "mustHave": [
              "Products, suppliers and stock movements",
              "Safe transactions",
              "Low-stock report"
            ],
            "skills": "JDBC, SQL, DAO pattern",
            "stretchGoal": "Rebuild the data layer with JPA"
          },
          {
            "code": "MINI PROJECT 08",
            "title": "Parallel Download Manager",
            "summary": "Download several files at the same time.",
            "mustHave": [
              "Thread pool with a set limit",
              "Progress and retry",
              "Summary of successes and failures"
            ],
            "skills": "Concurrency, HttpClient, NIO",
            "stretchGoal": "Pause and resume"
          }
        ]
      },
      {
        "number": 5,
        "weeksRange": "Weeks 17–20",
        "title": "Web Development with Spring Boot",
        "tagline": "Ship secure, documented REST APIs.",
        "outcome": "Design, test and deploy a Spring Boot service backed by a database.",
        "weeks": [
          {
            "code": "W17",
            "title": "Spring fundamentals",
            "topics": [
              {
                "code": "17.1",
                "title": "Dependency injection and beans"
              },
              {
                "code": "17.2",
                "title": "Spring Boot starters and configuration"
              },
              {
                "code": "17.3",
                "title": "REST controllers and routing"
              },
              {
                "code": "17.4",
                "title": "DTOs and validation"
              }
            ],
            "lab": "In-memory notes API"
          },
          {
            "code": "W18",
            "title": "Persistence",
            "topics": [
              {
                "code": "18.1",
                "title": "Spring Data JPA repositories"
              },
              {
                "code": "18.2",
                "title": "Services and transactions"
              },
              {
                "code": "18.3",
                "title": "Migrations with Flyway"
              },
              {
                "code": "18.4",
                "title": "Pagination and filtering"
              }
            ],
            "lab": "Move the notes API to PostgreSQL"
          },
          {
            "code": "W19",
            "title": "Security",
            "topics": [
              {
                "code": "19.1",
                "title": "Spring Security basics"
              },
              {
                "code": "19.2",
                "title": "Password hashing"
              },
              {
                "code": "19.3",
                "title": "JWT and OAuth2 concepts"
              },
              {
                "code": "19.4",
                "title": "Roles, CORS and error responses"
              }
            ],
            "lab": "Add login and roles"
          },
          {
            "code": "W20",
            "title": "Testing and deployment",
            "topics": [
              {
                "code": "20.1",
                "title": "MockMvc and integration tests"
              },
              {
                "code": "20.2",
                "title": "Testcontainers"
              },
              {
                "code": "20.3",
                "title": "OpenAPI documentation"
              },
              {
                "code": "20.4",
                "title": "Docker, CI and cloud deployment"
              }
            ],
            "lab": "Containerise and deploy"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 09",
            "title": "URL Shortener",
            "summary": "A small, fast web service with click tracking.",
            "mustHave": [
              "Create and redirect short links",
              "Click statistics",
              "Validation and tests"
            ],
            "skills": "Spring Boot, JPA, testing",
            "stretchGoal": "Custom aliases and expiry dates"
          },
          {
            "code": "MINI PROJECT 10",
            "title": "Blog API",
            "summary": "A multi-user content back end.",
            "mustHave": [
              "Sign-up, login and roles",
              "Posts, comments and tags",
              "Deployed with live documentation"
            ],
            "skills": "Security, relationships, Docker",
            "stretchGoal": "Simple front end that uses the API"
          }
        ]
      },
      {
        "number": 6,
        "weeksRange": "Weeks 21–24",
        "title": "Microservices and AI",
        "tagline": "Connect services and add language models safely.",
        "outcome": "Build event-driven services and reliable AI features.",
        "weeks": [
          {
            "code": "W21",
            "title": "Services and messaging",
            "topics": [
              {
                "code": "21.1",
                "title": "Monolith and microservices"
              },
              {
                "code": "21.2",
                "title": "Messaging with Kafka or RabbitMQ"
              },
              {
                "code": "21.3",
                "title": "Caching with Redis"
              },
              {
                "code": "21.4",
                "title": "Health checks and monitoring"
              }
            ],
            "lab": "Send events between two services"
          },
          {
            "code": "W22",
            "title": "Working with LLM APIs",
            "topics": [
              {
                "code": "22.1",
                "title": "How language models behave"
              },
              {
                "code": "22.2",
                "title": "Spring AI and prompt design"
              },
              {
                "code": "22.3",
                "title": "Structured output"
              },
              {
                "code": "22.4",
                "title": "Errors, streaming, tokens and cost"
              }
            ],
            "lab": "Email classifier"
          },
          {
            "code": "W23",
            "title": "Retrieval (RAG)",
            "topics": [
              {
                "code": "23.1",
                "title": "Embeddings and similarity"
              },
              {
                "code": "23.2",
                "title": "Chunking documents"
              },
              {
                "code": "23.3",
                "title": "Vector search with pgvector"
              },
              {
                "code": "23.4",
                "title": "Grounded answers with sources"
              }
            ],
            "lab": "Question answering over course notes"
          },
          {
            "code": "W24",
            "title": "Agents and responsible AI",
            "topics": [
              {
                "code": "24.1",
                "title": "Tool calling"
              },
              {
                "code": "24.2",
                "title": "Guardrails and human approval"
              },
              {
                "code": "24.3",
                "title": "Prompt injection and data privacy"
              },
              {
                "code": "24.4",
                "title": "Evaluation and final project proposal"
              }
            ],
            "lab": "Assistant that uses two Java tools"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 11",
            "title": "Order Notification Service",
            "summary": "Two services that communicate through events.",
            "mustHave": [
              "Publish order events",
              "Consume and notify",
              "Retries without duplicate messages"
            ],
            "skills": "Messaging, Spring Boot, Docker",
            "stretchGoal": "Dashboard of processed events"
          },
          {
            "code": "MINI PROJECT 12",
            "title": "Document Q&A Bot",
            "summary": "Ask questions about your own files.",
            "mustHave": [
              "Upload and index documents",
              "Answers that cite the passage",
              "Says when it does not know"
            ],
            "skills": "Spring AI, RAG, pgvector",
            "stretchGoal": "Small test set to measure accuracy"
          }
        ]
      }
    ],
    "finalProject": {
      "note": "Choose one. You may propose your own if it has a database, an API, authentication, tests and a live deployment.",
      "options": [
        {
          "option": "OPTION A",
          "title": "Business Operations Platform",
          "summary": "A multi-user system to manage clients, projects and invoices.",
          "deliverables": [
            "Accounts and role-based access",
            "Clients, projects, tasks and invoices",
            "PDF invoices and summary dashboard"
          ],
          "stack": "Spring Boot · PostgreSQL · JPA · Docker"
        },
        {
          "option": "OPTION B",
          "title": "E-commerce Order System",
          "summary": "Catalogue, cart and orders with reliable processing.",
          "deliverables": [
            "Products, cart and checkout flow",
            "Stock control and order events",
            "Caching and test payments"
          ],
          "stack": "Spring Boot · Kafka · Redis · Docker"
        },
        {
          "option": "OPTION C",
          "title": "Banking Transaction Service",
          "summary": "A secure service for accounts and money movement.",
          "deliverables": [
            "Transfers with safe transactions",
            "Statements and audit log",
            "Concurrency and security tests"
          ],
          "stack": "Spring Security · JPA · JUnit"
        },
        {
          "option": "OPTION D",
          "title": "AI Knowledge Assistant",
          "summary": "A support assistant that answers from documents.",
          "deliverables": [
            "Document ingestion and search",
            "Sourced, streaming answers",
            "Feedback and usage limits"
          ],
          "stack": "Spring AI · pgvector · LLM API"
        }
      ]
    },
    "milestones": {
      "milestones": [
        {
          "timing": "Week 24",
          "phase": "Problem, users, feature list, data model and architecture sketch.",
          "detail": "Core build"
        },
        {
          "timing": "Week 25, days 1–3",
          "phase": "Database, main API and the most important user journey.",
          "detail": "Complete features"
        },
        {
          "timing": "Week 25, days 4–7",
          "phase": "Remaining features, authentication and error handling.",
          "detail": "Harden and deploy"
        },
        {
          "timing": "Week 26, days 1–4",
          "phase": "Tests, Docker, documentation and live deployment.",
          "detail": "Demo day"
        },
        {
          "timing": "Week 26, days 5–7",
          "phase": "10-minute demonstration, code walkthrough and questions.",
          "detail": ""
        }
      ],
      "rubric": [
        {
          "label": "Working features",
          "weight": 25
        },
        {
          "label": "Code quality and structure",
          "weight": 20
        },
        {
          "label": "Database and API design",
          "weight": 15
        },
        {
          "label": "Testing and error handling",
          "weight": 15
        },
        {
          "label": "Deployment and documentation",
          "weight": 15
        },
        {
          "label": "Presentation",
          "weight": 10
        }
      ]
    },
    "internship": {
      "tracks": [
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
      "practise": [
        {
          "skill": "Teamwork",
          "detail": "Git branches, pull requests and code review"
        },
        {
          "skill": "Planning",
          "detail": "Breaking a feature into small tasks and estimating them"
        },
        {
          "skill": "Communication",
          "detail": "Weekly demos and short written updates"
        },
        {
          "skill": "Delivery",
          "detail": "Testing, documentation and deployment"
        }
      ],
      "howToJoin": [
        "Finish course",
        "Apply",
        "Review",
        "Selection",
        "Onboarding"
      ],
      "note": "For internship duration, mode, start dates, eligibility and terms, contact Gravit at gravit.agency."
    },
    "workPlan": {
      "stages": [
        {
          "step": "01",
          "title": "Team tools, Git workflow, coding standards and project brief.",
          "detail": "Guided tasks",
          "output": "Setup complete"
        },
        {
          "step": "02",
          "title": "Small features and bug fixes, each reviewed by a mentor.",
          "detail": "Team project",
          "output": "Merged pull requests"
        },
        {
          "step": "03",
          "title": "Plan and build a product in a small team with weekly demos.",
          "detail": "Delivery and review",
          "output": "Working release"
        },
        {
          "step": "04",
          "title": "Documentation, handover, final demo and mentor feedback.",
          "detail": "",
          "output": "Final report"
        }
      ],
      "evaluation": [
        {
          "label": "Task delivery",
          "weight": 30
        },
        {
          "label": "Code quality",
          "weight": 25
        },
        {
          "label": "Teamwork and communication",
          "weight": 20
        },
        {
          "label": "Documentation",
          "weight": 15
        },
        {
          "label": "Final presentation",
          "weight": 10
        }
      ]
    },
    "certification": {
      "courseRequirements": [
        {
          "label": "Attendance",
          "detail": "Meet the attendance requirement of the batch"
        },
        {
          "label": "Mini projects",
          "detail": "Submit the required mini projects for review"
        },
        {
          "label": "Final project",
          "detail": "Pass the assessment based on the final project rubric"
        },
        {
          "label": "Demo",
          "detail": "Final project presented and explained"
        }
      ],
      "internshipRequirements": [
        {
          "label": "Participation",
          "detail": "Meet the attendance requirement of the internship"
        },
        {
          "label": "Tasks",
          "detail": "Complete the assigned tasks and team project"
        },
        {
          "label": "Evaluation",
          "detail": "Pass the internship evaluation"
        },
        {
          "label": "Handover",
          "detail": "Final report and demonstration submitted"
        }
      ],
      "issuanceFlow": [
        "Check requirements",
        "Mentor sign-off",
        "Assign ID",
        "Issue",
        "Verify"
      ],
      "note": "Each certificate carries the learner’s name, program, dates, a unique ID for verification and an authorised signature."
    },
    "career": {
      "cards": [
        {
          "eyebrow": "PORTFOLIO",
          "title": "GitHub profile",
          "detail": "Pin your best projects, each with a clear README, screenshots and a live link. PROFILE Professional presence"
        },
        {
          "eyebrow": "RÉSUMÉ",
          "title": "One page, evidence first",
          "detail": "List skills you can demonstrate and the projects that prove them. INTERVIEW Mock practice"
        },
        {
          "eyebrow": "PROFILE",
          "title": "Professional presence",
          "detail": ""
        },
        {
          "eyebrow": "INTERVIEW",
          "title": "Mock practice",
          "detail": ""
        }
      ],
      "interviewTopics": [
        {
          "area": "Language",
          "items": "OOP, collections, generics, exceptions"
        },
        {
          "area": "Modern Java",
          "items": "Lambdas, streams, records, virtual threads"
        },
        {
          "area": "Data",
          "items": "SQL joins, indexes, transactions, JPA"
        },
        {
          "area": "Web",
          "items": "Spring Boot, REST, security, deployment"
        },
        {
          "area": "Problem solving",
          "items": "Arrays, strings, maps, searching and sorting"
        }
      ]
    },
    "gettingReady": {
      "checklist": [
        "A laptop with Windows, macOS or Linux (8 GB RAM recommended)",
        "A stable internet connection",
        "JDK 25 and IntelliJ IDEA installed",
        "Git installed and a GitHub account created",
        "A fixed weekly study slot"
      ],
      "habits": [
        "Type the code yourself instead of copying it",
        "Read the full error message before searching",
        "Commit small changes often",
        "Explain your solution to someone else",
        "Use AI tools to learn, and be able to explain every line you submit"
      ]
    },
    "icon": "/assets/certificates/java-development.png",
    "duration": "6 Months",
    "weeksCount": 26,
    "modulesCount": 6,
    "miniProjectsCount": 12,
    "finalProjectsCount": 1
  },
  {
    "slug": "full-stack-development",
    "code": "GRV-TRK-03",
    "category": "Engineering",
    "title": "Full Stack Development",
    "subtitle": "From first line of code to deployed, AI-powered applications.",
    "stats": [
      {
        "value": "6",
        "label": "months"
      },
      {
        "value": "26",
        "label": "weeks"
      },
      {
        "value": "6",
        "label": "modules"
      },
      {
        "value": "12",
        "label": "mini projects"
      },
      {
        "value": "1",
        "label": "final project"
      }
    ],
    "brochure": {
      "pages": 24,
      "darkUrl": "/brochures/dark/full-stack-development.pdf",
      "printUrl": "/brochures/print/full-stack-development-print.pdf",
      "darkSizeMb": 1.7,
      "printSizeMb": 1.7,
      "darkCover": "/assets/brochures/full-stack-development-dark.webp",
      "printCover": "/assets/brochures/full-stack-development-print.webp"
    },
    "plan": {
      "heading": "The course plan",
      "lead": "A 6-month path for beginners. No earlier programming experience is assumed. Each module builds on the one before and ends in two working projects. Web Foundations",
      "items": [
        {
          "title": "Web Foundations",
          "summary": "Publish accessible, responsive websites with a clean Git history.",
          "weeks": "Weeks 1–4"
        },
        {
          "title": "JavaScript and TypeScript",
          "summary": "Build typed browser applications that load and display live data.",
          "weeks": "Weeks 5–8"
        },
        {
          "title": "Frontend with React",
          "summary": "Ship a tested, multi-page React application.",
          "weeks": "Weeks 9–12"
        },
        {
          "title": "Backend with Node.js",
          "summary": "Design and test a REST API with authentication.",
          "weeks": "Weeks 13–16"
        },
        {
          "title": "Databases and Full Stack",
          "summary": "Deliver a complete application with a database and login.",
          "weeks": "Weeks 17–20"
        },
        {
          "title": "Deployment and AI",
          "summary": "Deploy and monitor an application with a reliable AI feature.",
          "weeks": "Weeks 21–24"
        },
        {
          "title": "Final Project",
          "summary": "Plan, build, test, deploy and present one complete product.",
          "weeks": "Weeks 25–26"
        }
      ],
      "learnerPath": [
        "Course",
        "Final project",
        "Course certificate",
        "Internship",
        "Internship certificate"
      ]
    },
    "delivery": {
      "note": "Suggested pace: 9–10 hours a week. Adjust it to your batch timetable.",
      "weeklyRhythm": [
        {
          "hours": "3 HOURS",
          "phase": "Learn",
          "detail": "Two concept sessions with live coding"
        },
        {
          "hours": "2 HOURS",
          "phase": "Practise",
          "detail": "Guided lab on the week’s topics"
        },
        {
          "hours": "3 HOURS",
          "phase": "Build",
          "detail": "Mini project work"
        },
        {
          "hours": "1–2 HOURS",
          "phase": "Review",
          "detail": "Quiz, code review and doubt clearing"
        }
      ],
      "toolkit": [
        {
          "category": "Languages",
          "tools": "HTML, CSS, JavaScript, TypeScript, SQL"
        },
        {
          "category": "Editor",
          "tools": "VS Code and browser developer tools"
        },
        {
          "category": "Frontend",
          "tools": "React, Vite, Next.js, Tailwind CSS"
        },
        {
          "category": "Backend",
          "tools": "Node.js (current LTS), Express"
        },
        {
          "category": "Data",
          "tools": "PostgreSQL, Prisma"
        },
        {
          "category": "Testing",
          "tools": "Vitest, Testing Library, Supertest, Playwright"
        },
        {
          "category": "Version control",
          "tools": "Git and GitHub"
        },
        {
          "category": "Delivery",
          "tools": "Docker, GitHub Actions, a cloud host"
        },
        {
          "category": "AI",
          "tools": "An LLM API, embeddings, pgvector"
        }
      ],
      "buildLoop": [
        "Brief",
        "Design",
        "Build",
        "Test",
        "Review",
        "Publish"
      ]
    },
    "modules": [
      {
        "number": 1,
        "weeksRange": "Weeks 1–4",
        "title": "Web Foundations",
        "tagline": "Build well-structured, responsive pages from scratch.",
        "outcome": "Publish accessible, responsive websites with a clean Git history.",
        "weeks": [
          {
            "code": "W01",
            "title": "How the web works and HTML",
            "topics": [
              {
                "code": "1.1",
                "title": "Browsers, servers, HTTP and DNS"
              },
              {
                "code": "1.2",
                "title": "Semantic HTML structure"
              },
              {
                "code": "1.3",
                "title": "Links, images, tables and forms"
              },
              {
                "code": "1.4",
                "title": "Accessibility basics"
              }
            ],
            "lab": "Résumé page in semantic HTML"
          },
          {
            "code": "W02",
            "title": "CSS fundamentals",
            "topics": [
              {
                "code": "2.1",
                "title": "Selectors, cascade and specificity"
              },
              {
                "code": "2.2",
                "title": "Box model, units and colour"
              },
              {
                "code": "2.3",
                "title": "Typography and custom properties"
              },
              {
                "code": "2.4",
                "title": "Positioning"
              }
            ],
            "lab": "Style the résumé page"
          },
          {
            "code": "W03",
            "title": "Responsive layouts",
            "topics": [
              {
                "code": "3.1",
                "title": "Flexbox"
              },
              {
                "code": "3.2",
                "title": "CSS Grid"
              },
              {
                "code": "3.3",
                "title": "Media queries and mobile-first design"
              },
              {
                "code": "3.4",
                "title": "Transitions and simple animation"
              }
            ],
            "lab": "Rebuild a layout for phone and desktop"
          },
          {
            "code": "W04",
            "title": "Git and developer tools",
            "topics": [
              {
                "code": "4.1",
                "title": "Commits, branches and merging"
              },
              {
                "code": "4.2",
                "title": "GitHub and pull requests"
              },
              {
                "code": "4.3",
                "title": "Browser developer tools"
              },
              {
                "code": "4.4",
                "title": "Publishing a static site"
              }
            ],
            "lab": "Put your site online"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 01",
            "title": "Personal Portfolio",
            "summary": "A multi-section site that presents you and your work.",
            "mustHave": [
              "Home, projects and contact sections",
              "Works on phone and desktop",
              "Deployed with a live link"
            ],
            "skills": "HTML, CSS, Git",
            "stretchGoal": "Light and dark themes"
          },
          {
            "code": "MINI PROJECT 02",
            "title": "Product Landing Page",
            "summary": "A polished page for a product of your choice.",
            "mustHave": [
              "Hero, features and pricing sections",
              "Accessible contact form",
              "Responsive grid layout"
            ],
            "skills": "Grid, Flexbox, accessibility",
            "stretchGoal": "Animated sections on scroll"
          }
        ]
      },
      {
        "number": 2,
        "weeksRange": "Weeks 5–8",
        "title": "JavaScript and TypeScript",
        "tagline": "Make pages interactive and write safer code.",
        "outcome": "Build typed browser applications that load and display live data.",
        "weeks": [
          {
            "code": "W05",
            "title": "JavaScript basics",
            "topics": [
              {
                "code": "5.1",
                "title": "Variables, types and operators"
              },
              {
                "code": "5.2",
                "title": "Conditions and loops"
              },
              {
                "code": "5.3",
                "title": "Functions and scope"
              },
              {
                "code": "5.4",
                "title": "Arrays and objects"
              }
            ],
            "lab": "Grade calculator"
          },
          {
            "code": "W06",
            "title": "Modern JavaScript",
            "topics": [
              {
                "code": "6.1",
                "title": "map, filter and reduce"
              },
              {
                "code": "6.2",
                "title": "Destructuring and spread"
              },
              {
                "code": "6.3",
                "title": "Modules"
              },
              {
                "code": "6.4",
                "title": "Errors and debugging"
              }
            ],
            "lab": "Transform a product list"
          },
          {
            "code": "W07",
            "title": "The DOM and async code",
            "topics": [
              {
                "code": "7.1",
                "title": "Selecting and updating elements"
              },
              {
                "code": "7.2",
                "title": "Events and forms"
              },
              {
                "code": "7.3",
                "title": "Promises, async and await"
              },
              {
                "code": "7.4",
                "title": "Fetch, JSON and local storage"
              }
            ],
            "lab": "Live search from an API"
          },
          {
            "code": "W08",
            "title": "TypeScript",
            "topics": [
              {
                "code": "8.1",
                "title": "Types and interfaces"
              },
              {
                "code": "8.2",
                "title": "Unions and narrowing"
              },
              {
                "code": "8.3",
                "title": "Generics basics"
              },
              {
                "code": "8.4",
                "title": "Compiler setup"
              }
            ],
            "lab": "Convert a JavaScript lab to TypeScript"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 03",
            "title": "Task Board",
            "summary": "An interactive to-do app that remembers your tasks.",
            "mustHave": [
              "Add, edit, move and delete",
              "Filters and search",
              "Saved in the browser"
            ],
            "skills": "DOM, events, local storage",
            "stretchGoal": "Drag and drop between columns"
          },
          {
            "code": "MINI PROJECT 04",
            "title": "Weather Explorer",
            "summary": "A typed app that shows forecasts for any city.",
            "mustHave": [
              "Search by city",
              "Loading and error states",
              "Recent searches"
            ],
            "skills": "TypeScript, fetch, async",
            "stretchGoal": "Charts for the coming days"
          }
        ]
      },
      {
        "number": 3,
        "weeksRange": "Weeks 9–12",
        "title": "Frontend with React",
        "tagline": "Build component-based interfaces that scale.",
        "outcome": "Ship a tested, multi-page React application.",
        "weeks": [
          {
            "code": "W09",
            "title": "Components and state",
            "topics": [
              {
                "code": "9.1",
                "title": "JSX and components"
              },
              {
                "code": "9.2",
                "title": "Props and state"
              },
              {
                "code": "9.3",
                "title": "Lists, keys and conditionals"
              },
              {
                "code": "9.4",
                "title": "Project setup with Vite"
              }
            ],
            "lab": "Profile card gallery"
          },
          {
            "code": "W10",
            "title": "Hooks and forms",
            "topics": [
              {
                "code": "10.1",
                "title": "useState and useEffect"
              },
              {
                "code": "10.2",
                "title": "Controlled forms and validation"
              },
              {
                "code": "10.3",
                "title": "Custom hooks"
              },
              {
                "code": "10.4",
                "title": "Context"
              }
            ],
            "lab": "Multi-step sign-up form"
          },
          {
            "code": "W11",
            "title": "Routing and data",
            "topics": [
              {
                "code": "11.1",
                "title": "React Router"
              },
              {
                "code": "11.2",
                "title": "Data fetching and caching"
              },
              {
                "code": "11.3",
                "title": "Loading and error handling"
              },
              {
                "code": "11.4",
                "title": "State management choices"
              }
            ],
            "lab": "Multi-page movie browser"
          },
          {
            "code": "W12",
            "title": "Styling and quality",
            "topics": [
              {
                "code": "12.1",
                "title": "Tailwind CSS"
              },
              {
                "code": "12.2",
                "title": "Reusable component design"
              },
              {
                "code": "12.3",
                "title": "Vitest and React Testing Library"
              },
              {
                "code": "12.4",
                "title": "Accessibility and performance"
              }
            ],
            "lab": "Add tests to earlier work"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 05",
            "title": "Online Store Front",
            "summary": "A product catalogue with a working cart.",
            "mustHave": [
              "Listing, search and filters",
              "Product detail pages",
              "Persistent cart"
            ],
            "skills": "React, Router, state",
            "stretchGoal": "Wishlist and product comparison"
          },
          {
            "code": "MINI PROJECT 06",
            "title": "Expense Dashboard",
            "summary": "Track spending with clear charts.",
            "mustHave": [
              "Add and categorise entries",
              "Monthly summaries and charts",
              "Component tests"
            ],
            "skills": "Hooks, forms, testing",
            "stretchGoal": "Export to CSV"
          }
        ]
      },
      {
        "number": 4,
        "weeksRange": "Weeks 13–16",
        "title": "Backend with Node.js",
        "tagline": "Create secure APIs that power applications.",
        "outcome": "Design and test a REST API with authentication.",
        "weeks": [
          {
            "code": "W13",
            "title": "Node.js fundamentals",
            "topics": [
              {
                "code": "13.1",
                "title": "Runtime and event loop"
              },
              {
                "code": "13.2",
                "title": "npm and project structure"
              },
              {
                "code": "13.3",
                "title": "Files and environment variables"
              },
              {
                "code": "13.4",
                "title": "Creating an HTTP server"
              }
            ],
            "lab": "Command-line note tool"
          },
          {
            "code": "W14",
            "title": "REST APIs with Express",
            "topics": [
              {
                "code": "14.1",
                "title": "Routes and controllers"
              },
              {
                "code": "14.2",
                "title": "Middleware"
              },
              {
                "code": "14.3",
                "title": "Request validation"
              },
              {
                "code": "14.4",
                "title": "Central error handling"
              }
            ],
            "lab": "In-memory notes API"
          },
          {
            "code": "W15",
            "title": "Authentication and security",
            "topics": [
              {
                "code": "15.1",
                "title": "Password hashing"
              },
              {
                "code": "15.2",
                "title": "Sessions and JWT"
              },
              {
                "code": "15.3",
                "title": "Roles and permissions"
              },
              {
                "code": "15.4",
                "title": "CORS, rate limits and common attacks"
              }
            ],
            "lab": "Add login to the notes API"
          },
          {
            "code": "W16",
            "title": "API quality",
            "topics": [
              {
                "code": "16.1",
                "title": "API testing with Supertest"
              },
              {
                "code": "16.2",
                "title": "Logging"
              },
              {
                "code": "16.3",
                "title": "OpenAPI documentation"
              },
              {
                "code": "16.4",
                "title": "Pagination and versioning"
              }
            ],
            "lab": "Test and document the API"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 07",
            "title": "Notes API",
            "summary": "A documented REST service for notes and tags.",
            "mustHave": [
              "Create, read, update and delete",
              "Validation and error responses",
              "Automated tests"
            ],
            "skills": "Express, testing, OpenAPI",
            "stretchGoal": "Full-text search"
          },
          {
            "code": "MINI PROJECT 08",
            "title": "Authentication Service",
            "summary": "Reusable sign-up and login for other apps.",
            "mustHave": [
              "Register, log in and log out",
              "Password reset flow",
              "Role-protected routes"
            ],
            "skills": "Security, JWT, middleware",
            "stretchGoal": "Sign in with an OAuth provider"
          }
        ]
      },
      {
        "number": 5,
        "weeksRange": "Weeks 17–20",
        "title": "Databases and Full Stack",
        "tagline": "Connect interface, server and data into one product.",
        "outcome": "Deliver a complete application with a database and login.",
        "weeks": [
          {
            "code": "W17",
            "title": "SQL and PostgreSQL",
            "topics": [
              {
                "code": "17.1",
                "title": "Tables, keys and relationships"
              },
              {
                "code": "17.2",
                "title": "Queries and joins"
              },
              {
                "code": "17.3",
                "title": "Indexes and transactions"
              },
              {
                "code": "17.4",
                "title": "Data modelling"
              }
            ],
            "lab": "Design a booking database"
          },
          {
            "code": "W18",
            "title": "ORM and data layer",
            "topics": [
              {
                "code": "18.1",
                "title": "Prisma schema and migrations"
              },
              {
                "code": "18.2",
                "title": "CRUD and relations"
              },
              {
                "code": "18.3",
                "title": "Seeding data"
              },
              {
                "code": "18.4",
                "title": "Query performance"
              }
            ],
            "lab": "Move the API to PostgreSQL"
          },
          {
            "code": "W19",
            "title": "Connecting the stack",
            "topics": [
              {
                "code": "19.1",
                "title": "Calling your API from React"
              },
              {
                "code": "19.2",
                "title": "Authentication across front and back"
              },
              {
                "code": "19.3",
                "title": "File uploads"
              },
              {
                "code": "19.4",
                "title": "Real-time updates with WebSockets"
              }
            ],
            "lab": "Full stack task manager"
          },
          {
            "code": "W20",
            "title": "Next.js",
            "topics": [
              {
                "code": "20.1",
                "title": "File-based routing"
              },
              {
                "code": "20.2",
                "title": "Server and client components"
              },
              {
                "code": "20.3",
                "title": "Server-side data and actions"
              },
              {
                "code": "20.4",
                "title": "Metadata and SEO basics"
              }
            ],
            "lab": "Rebuild a project in Next.js"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 09",
            "title": "Blogging Platform",
            "summary": "Writers publish, readers comment.",
            "mustHave": [
              "Accounts and roles",
              "Posts, comments and tags",
              "PostgreSQL storage"
            ],
            "skills": "React, Express, Prisma",
            "stretchGoal": "Search engine friendly pages in Next.js"
          },
          {
            "code": "MINI PROJECT 10",
            "title": "Booking System",
            "summary": "Reserve time slots without clashes.",
            "mustHave": [
              "Availability calendar",
              "Safe booking transactions",
              "Admin dashboard"
            ],
            "skills": "Transactions, auth, full stack",
            "stretchGoal": "Live availability updates"
          }
        ]
      },
      {
        "number": 6,
        "weeksRange": "Weeks 21–24",
        "title": "Deployment and AI",
        "tagline": "Ship to production and add useful AI features.",
        "outcome": "Deploy and monitor an application with a reliable AI feature.",
        "weeks": [
          {
            "code": "W21",
            "title": "Testing and delivery",
            "topics": [
              {
                "code": "21.1",
                "title": "End-to-end tests with Playwright"
              },
              {
                "code": "21.2",
                "title": "Docker and Compose"
              },
              {
                "code": "21.3",
                "title": "CI/CD with GitHub Actions"
              },
              {
                "code": "21.4",
                "title": "Environments and secrets"
              }
            ],
            "lab": "Pipeline for an earlier project"
          },
          {
            "code": "W22",
            "title": "Production operations",
            "topics": [
              {
                "code": "22.1",
                "title": "Cloud deployment"
              },
              {
                "code": "22.2",
                "title": "Caching and performance"
              },
              {
                "code": "22.3",
                "title": "Logging and monitoring"
              },
              {
                "code": "22.4",
                "title": "Backups and recovery"
              }
            ],
            "lab": "Deploy with monitoring"
          },
          {
            "code": "W23",
            "title": "AI features",
            "topics": [
              {
                "code": "23.1",
                "title": "LLM APIs and prompt design"
              },
              {
                "code": "23.2",
                "title": "Streaming responses"
              },
              {
                "code": "23.3",
                "title": "Structured output"
              },
              {
                "code": "23.4",
                "title": "Cost, errors and limits"
              }
            ],
            "lab": "Add an assistant to an app"
          },
          {
            "code": "W24",
            "title": "RAG and responsible AI",
            "topics": [
              {
                "code": "24.1",
                "title": "Embeddings and vector search"
              },
              {
                "code": "24.2",
                "title": "Answers with sources"
              },
              {
                "code": "24.3",
                "title": "Prompt injection and data privacy"
              },
              {
                "code": "24.4",
                "title": "Evaluation and final project proposal"
              }
            ],
            "lab": "Search your own documents"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 11",
            "title": "Team Chat",
            "summary": "A real-time chat app running in production.",
            "mustHave": [
              "Rooms and online status",
              "Message history",
              "Docker deployment with CI"
            ],
            "skills": "WebSockets, Docker, CI/CD",
            "stretchGoal": "File sharing and notifications"
          },
          {
            "code": "MINI PROJECT 12",
            "title": "AI Support Assistant",
            "summary": "Answer questions from a help library.",
            "mustHave": [
              "Upload and index articles",
              "Answers that cite sources",
              "Hand over to a person when unsure"
            ],
            "skills": "LLM APIs, RAG, React",
            "stretchGoal": "Feedback and accuracy tests"
          }
        ]
      }
    ],
    "finalProject": {
      "note": "Choose one. You may propose your own if it has a database, an API, authentication, tests and a live deployment.",
      "options": [
        {
          "option": "OPTION A",
          "title": "Business Operations Platform",
          "summary": "Manage clients, projects and invoices in one place.",
          "deliverables": [
            "Accounts and role-based access",
            "Projects, tasks and invoices",
            "Summary dashboard"
          ],
          "stack": "Next.js · PostgreSQL · Prisma"
        },
        {
          "option": "OPTION B",
          "title": "E-commerce Store",
          "summary": "A complete shop from catalogue to order.",
          "deliverables": [
            "Catalogue, cart and checkout",
            "Test payments and order tracking",
            "Admin product management"
          ],
          "stack": "React · Express · PostgreSQL"
        },
        {
          "option": "OPTION C",
          "title": "Learning Management System",
          "summary": "Courses, lessons and progress for learners.",
          "deliverables": [
            "Student and instructor roles",
            "Lessons, quizzes and progress",
            "Completion records"
          ],
          "stack": "Next.js · Prisma · Docker"
        },
        {
          "option": "OPTION D",
          "title": "AI Knowledge Workspace",
          "summary": "A team space that answers from its documents.",
          "deliverables": [
            "Document upload and search",
            "Streaming answers with sources",
            "Sharing and usage limits"
          ],
          "stack": "React · Node.js · pgvector · LLM API"
        }
      ]
    },
    "milestones": {
      "milestones": [
        {
          "timing": "Week 24",
          "phase": "Problem, users, feature list, data model and architecture sketch.",
          "detail": "Core build"
        },
        {
          "timing": "Week 25, days 1–3",
          "phase": "Database, main API and the most important user journey.",
          "detail": "Complete features"
        },
        {
          "timing": "Week 25, days 4–7",
          "phase": "Remaining features, authentication and error handling.",
          "detail": "Harden and deploy"
        },
        {
          "timing": "Week 26, days 1–4",
          "phase": "Tests, Docker, documentation and live deployment.",
          "detail": "Demo day"
        },
        {
          "timing": "Week 26, days 5–7",
          "phase": "10-minute demonstration, code walkthrough and questions.",
          "detail": ""
        }
      ],
      "rubric": [
        {
          "label": "Working features",
          "weight": 25
        },
        {
          "label": "Code quality and structure",
          "weight": 20
        },
        {
          "label": "Database and API design",
          "weight": 15
        },
        {
          "label": "Testing and error handling",
          "weight": 15
        },
        {
          "label": "Deployment and documentation",
          "weight": 15
        },
        {
          "label": "Presentation",
          "weight": 10
        }
      ]
    },
    "internship": {
      "tracks": [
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
      "practise": [
        {
          "skill": "Teamwork",
          "detail": "Git branches, pull requests and code review"
        },
        {
          "skill": "Planning",
          "detail": "Breaking a feature into small tasks and estimating them"
        },
        {
          "skill": "Communication",
          "detail": "Weekly demos and short written updates"
        },
        {
          "skill": "Delivery",
          "detail": "Testing, documentation and deployment"
        }
      ],
      "howToJoin": [
        "Finish course",
        "Apply",
        "Review",
        "Selection",
        "Onboarding"
      ],
      "note": "For internship duration, mode, start dates, eligibility and terms, contact Gravit at gravit.agency."
    },
    "workPlan": {
      "stages": [
        {
          "step": "01",
          "title": "Team tools, Git workflow, coding standards and project brief.",
          "detail": "Guided tasks",
          "output": "Setup complete"
        },
        {
          "step": "02",
          "title": "Small features and bug fixes, each reviewed by a mentor.",
          "detail": "Team project",
          "output": "Merged pull requests"
        },
        {
          "step": "03",
          "title": "Plan and build a product in a small team with weekly demos.",
          "detail": "Delivery and review",
          "output": "Working release"
        },
        {
          "step": "04",
          "title": "Documentation, handover, final demo and mentor feedback.",
          "detail": "",
          "output": "Final report"
        }
      ],
      "evaluation": [
        {
          "label": "Task delivery",
          "weight": 30
        },
        {
          "label": "Code quality",
          "weight": 25
        },
        {
          "label": "Teamwork and communication",
          "weight": 20
        },
        {
          "label": "Documentation",
          "weight": 15
        },
        {
          "label": "Final presentation",
          "weight": 10
        }
      ]
    },
    "certification": {
      "courseRequirements": [
        {
          "label": "Attendance",
          "detail": "Meet the attendance requirement of the batch"
        },
        {
          "label": "Mini projects",
          "detail": "Submit the required mini projects for review"
        },
        {
          "label": "Final project",
          "detail": "Pass the assessment based on the final project rubric"
        },
        {
          "label": "Demo",
          "detail": "Final project presented and explained"
        }
      ],
      "internshipRequirements": [
        {
          "label": "Participation",
          "detail": "Meet the attendance requirement of the internship"
        },
        {
          "label": "Tasks",
          "detail": "Complete the assigned tasks and team project"
        },
        {
          "label": "Evaluation",
          "detail": "Pass the internship evaluation"
        },
        {
          "label": "Handover",
          "detail": "Final report and demonstration submitted"
        }
      ],
      "issuanceFlow": [
        "Check requirements",
        "Mentor sign-off",
        "Assign ID",
        "Issue",
        "Verify"
      ],
      "note": "Each certificate carries the learner’s name, program, dates, a unique ID for verification and an authorised signature."
    },
    "career": {
      "cards": [
        {
          "eyebrow": "PORTFOLIO",
          "title": "GitHub profile",
          "detail": "Pin your best projects, each with a clear README, screenshots and a live link. PROFILE Professional presence"
        },
        {
          "eyebrow": "RÉSUMÉ",
          "title": "One page, evidence first",
          "detail": "List skills you can demonstrate and the projects that prove them. INTERVIEW Mock practice"
        },
        {
          "eyebrow": "PROFILE",
          "title": "Professional presence",
          "detail": ""
        },
        {
          "eyebrow": "INTERVIEW",
          "title": "Mock practice",
          "detail": ""
        }
      ],
      "interviewTopics": [
        {
          "area": "Web",
          "items": "Semantic HTML, CSS layout, HTTP, accessibility"
        },
        {
          "area": "Language",
          "items": "Closures, async code, TypeScript types"
        },
        {
          "area": "Frontend",
          "items": "React rendering, hooks, state management"
        },
        {
          "area": "Backend",
          "items": "REST design, authentication, security"
        },
        {
          "area": "Data",
          "items": "SQL joins, indexes, transactions"
        }
      ]
    },
    "gettingReady": {
      "checklist": [
        "A laptop with Windows, macOS or Linux (8 GB RAM recommended)",
        "A stable internet connection",
        "Node.js (LTS) and VS Code installed",
        "Git installed and a GitHub account created",
        "A fixed weekly study slot"
      ],
      "habits": [
        "Type the code yourself instead of copying it",
        "Read the full error message before searching",
        "Commit small changes often",
        "Explain your solution to someone else",
        "Use AI tools to learn, and be able to explain every line you submit"
      ]
    },
    "icon": "/assets/certificates/full-stack-development.png",
    "duration": "6 Months",
    "weeksCount": 26,
    "modulesCount": 6,
    "miniProjectsCount": 12,
    "finalProjectsCount": 1
  },
  {
    "slug": "frontend-development",
    "code": "GRV-TRK-04",
    "category": "Engineering",
    "title": "Frontend Development",
    "subtitle": "From first line of code to deployed, AI-powered applications.",
    "stats": [
      {
        "value": "6",
        "label": "months"
      },
      {
        "value": "26",
        "label": "weeks"
      },
      {
        "value": "6",
        "label": "modules"
      },
      {
        "value": "12",
        "label": "mini projects"
      },
      {
        "value": "1",
        "label": "final project"
      }
    ],
    "brochure": {
      "pages": 24,
      "darkUrl": "/brochures/dark/frontend-development.pdf",
      "printUrl": "/brochures/print/frontend-development-print.pdf",
      "darkSizeMb": 1.4,
      "printSizeMb": 1.4,
      "darkCover": "/assets/brochures/frontend-development-dark.webp",
      "printCover": "/assets/brochures/frontend-development-print.webp"
    },
    "plan": {
      "heading": "The course plan",
      "lead": "A 6-month path for beginners. No earlier programming experience is assumed. Each module builds on the one before and ends in two working projects. HTML and Web Foundations",
      "items": [
        {
          "title": "HTML and Web Foundations",
          "summary": "Publish accessible, well-structured websites with a Git history.",
          "weeks": "Weeks 1–4"
        },
        {
          "title": "CSS and Responsive Design",
          "summary": "Recreate a design faithfully on phones, tablets and desktops.",
          "weeks": "Weeks 5–8"
        },
        {
          "title": "JavaScript",
          "summary": "Build interactive applications that load and save live data.",
          "weeks": "Weeks 9–12"
        },
        {
          "title": "TypeScript and React",
          "summary": "Ship a multi-page React app with forms and live data.",
          "weeks": "Weeks 13–16"
        },
        {
          "title": "Advanced React and Next.js",
          "summary": "Deliver a tested Next.js application with strong performance.",
          "weeks": "Weeks 17–20"
        },
        {
          "title": "Production and AI Interfaces",
          "summary": "Deploy and monitor an app with a responsible AI interface.",
          "weeks": "Weeks 21–24"
        },
        {
          "title": "Final Project",
          "summary": "Plan, build, test, deploy and present one complete product.",
          "weeks": "Weeks 25–26"
        }
      ],
      "learnerPath": [
        "Course",
        "Final project",
        "Course certificate",
        "Internship",
        "Internship certificate"
      ]
    },
    "delivery": {
      "note": "Suggested pace: 9–10 hours a week. Adjust it to your batch timetable.",
      "weeklyRhythm": [
        {
          "hours": "3 HOURS",
          "phase": "Learn",
          "detail": "Two concept sessions with live coding"
        },
        {
          "hours": "2 HOURS",
          "phase": "Practise",
          "detail": "Guided lab on the week’s topics"
        },
        {
          "hours": "3 HOURS",
          "phase": "Build",
          "detail": "Mini project work"
        },
        {
          "hours": "1–2 HOURS",
          "phase": "Review",
          "detail": "Quiz, code review and doubt clearing"
        }
      ],
      "toolkit": [
        {
          "category": "Languages",
          "tools": "HTML, CSS, JavaScript, TypeScript"
        },
        {
          "category": "Editor",
          "tools": "VS Code and browser developer tools"
        },
        {
          "category": "Design",
          "tools": "Figma for reading designs"
        },
        {
          "category": "Styling",
          "tools": "Tailwind CSS"
        },
        {
          "category": "Framework",
          "tools": "React, Vite, Next.js"
        },
        {
          "category": "Testing",
          "tools": "Vitest, React Testing Library, Playwright"
        },
        {
          "category": "Version control",
          "tools": "Git and GitHub"
        },
        {
          "category": "Delivery",
          "tools": "GitHub Actions, a static or cloud host"
        },
        {
          "category": "AI",
          "tools": "An LLM API called through a server"
        }
      ],
      "buildLoop": [
        "Brief",
        "Design",
        "Build",
        "Test",
        "Review",
        "Publish"
      ]
    },
    "modules": [
      {
        "number": 1,
        "weeksRange": "Weeks 1–4",
        "title": "HTML and Web Foundations",
        "tagline": "Structure content the right way from day one.",
        "outcome": "Publish accessible, well-structured websites with a Git history.",
        "weeks": [
          {
            "code": "W01",
            "title": "How the web works",
            "topics": [
              {
                "code": "1.1",
                "title": "Browsers, servers, HTTP and DNS"
              },
              {
                "code": "1.2",
                "title": "VS Code and developer tools"
              },
              {
                "code": "1.3",
                "title": "First HTML document"
              },
              {
                "code": "1.4",
                "title": "Text, links and images"
              }
            ],
            "lab": "Personal introduction page"
          },
          {
            "code": "W02",
            "title": "Semantic HTML",
            "topics": [
              {
                "code": "2.1",
                "title": "Page landmarks and headings"
              },
              {
                "code": "2.2",
                "title": "Lists and tables"
              },
              {
                "code": "2.3",
                "title": "Audio, video and responsive images"
              },
              {
                "code": "2.4",
                "title": "Document metadata"
              }
            ],
            "lab": "Article page with rich media"
          },
          {
            "code": "W03",
            "title": "Forms and accessibility",
            "topics": [
              {
                "code": "3.1",
                "title": "Inputs, labels and validation"
              },
              {
                "code": "3.2",
                "title": "Keyboard navigation"
              },
              {
                "code": "3.3",
                "title": "Alt text and ARIA basics"
              },
              {
                "code": "3.4",
                "title": "Screen reader checks"
              }
            ],
            "lab": "Accessible registration form"
          },
          {
            "code": "W04",
            "title": "Git and publishing",
            "topics": [
              {
                "code": "4.1",
                "title": "Commits and branches"
              },
              {
                "code": "4.2",
                "title": "GitHub and pull requests"
              },
              {
                "code": "4.3",
                "title": "README writing"
              },
              {
                "code": "4.4",
                "title": "Static site hosting"
              }
            ],
            "lab": "Put your pages online"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 01",
            "title": "Résumé Website",
            "summary": "A clean, accessible online résumé.",
            "mustHave": [
              "Semantic structure",
              "Keyboard friendly",
              "Deployed with a live link"
            ],
            "skills": "HTML, accessibility, Git",
            "stretchGoal": "Printable layout"
          },
          {
            "code": "MINI PROJECT 02",
            "title": "Recipe Collection",
            "summary": "A small multi-page site of linked recipes.",
            "mustHave": [
              "Index and detail pages",
              "Images, lists and tables",
              "Feedback form with validation"
            ],
            "skills": "Semantic HTML, forms",
            "stretchGoal": "Embedded video guides"
          }
        ]
      },
      {
        "number": 2,
        "weeksRange": "Weeks 5–8",
        "title": "CSS and Responsive Design",
        "tagline": "Turn structure into polished layouts.",
        "outcome": "Recreate a design faithfully on phones, tablets and desktops.",
        "weeks": [
          {
            "code": "W05",
            "title": "CSS fundamentals",
            "topics": [
              {
                "code": "5.1",
                "title": "Selectors and specificity"
              },
              {
                "code": "5.2",
                "title": "Box model and units"
              },
              {
                "code": "5.3",
                "title": "Colour and typography"
              },
              {
                "code": "5.4",
                "title": "Custom properties"
              }
            ],
            "lab": "Style the résumé website"
          },
          {
            "code": "W06",
            "title": "Layout",
            "topics": [
              {
                "code": "6.1",
                "title": "Flexbox"
              },
              {
                "code": "6.2",
                "title": "CSS Grid"
              },
              {
                "code": "6.3",
                "title": "Positioning and stacking"
              },
              {
                "code": "6.4",
                "title": "Container queries"
              }
            ],
            "lab": "Magazine-style layout"
          },
          {
            "code": "W07",
            "title": "Responsive design and motion",
            "topics": [
              {
                "code": "7.1",
                "title": "Mobile-first approach"
              },
              {
                "code": "7.2",
                "title": "Media queries and fluid type"
              },
              {
                "code": "7.3",
                "title": "Transitions and keyframes"
              },
              {
                "code": "7.4",
                "title": "Reduced-motion preferences"
              }
            ],
            "lab": "Animated product card"
          },
          {
            "code": "W08",
            "title": "Design handoff and Tailwind",
            "topics": [
              {
                "code": "8.1",
                "title": "Reading a Figma design"
              },
              {
                "code": "8.2",
                "title": "Spacing and type scales"
              },
              {
                "code": "8.3",
                "title": "Tailwind CSS utilities"
              },
              {
                "code": "8.4",
                "title": "Dark mode"
              }
            ],
            "lab": "Build a screen from a design file"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 03",
            "title": "Product Landing Page",
            "summary": "A marketing page that looks right on any screen.",
            "mustHave": [
              "Hero, features and pricing",
              "Responsive grid",
              "Subtle animation"
            ],
            "skills": "Grid, Flexbox, motion",
            "stretchGoal": "Light and dark themes"
          },
          {
            "code": "MINI PROJECT 04",
            "title": "Portfolio Website",
            "summary": "A personal site to show your work.",
            "mustHave": [
              "Project gallery",
              "Built with Tailwind CSS",
              "Contact section"
            ],
            "skills": "Tailwind, design handoff",
            "stretchGoal": "Scroll-based reveals"
          }
        ]
      },
      {
        "number": 3,
        "weeksRange": "Weeks 9–12",
        "title": "JavaScript",
        "tagline": "Make interfaces respond to people and data.",
        "outcome": "Build interactive applications that load and save live data.",
        "weeks": [
          {
            "code": "W09",
            "title": "Language basics",
            "topics": [
              {
                "code": "9.1",
                "title": "Variables, types and operators"
              },
              {
                "code": "9.2",
                "title": "Conditions and loops"
              },
              {
                "code": "9.3",
                "title": "Functions and scope"
              },
              {
                "code": "9.4",
                "title": "Debugging"
              }
            ],
            "lab": "Tip and bill calculator"
          },
          {
            "code": "W10",
            "title": "Data and modern syntax",
            "topics": [
              {
                "code": "10.1",
                "title": "Arrays and objects"
              },
              {
                "code": "10.2",
                "title": "map, filter and reduce"
              },
              {
                "code": "10.3",
                "title": "Destructuring and spread"
              },
              {
                "code": "10.4",
                "title": "Modules"
              }
            ],
            "lab": "Filter a product list"
          },
          {
            "code": "W11",
            "title": "The DOM and events",
            "topics": [
              {
                "code": "11.1",
                "title": "Selecting and updating elements"
              },
              {
                "code": "11.2",
                "title": "Event handling and delegation"
              },
              {
                "code": "11.3",
                "title": "Form handling"
              },
              {
                "code": "11.4",
                "title": "Local storage"
              }
            ],
            "lab": "Tabs, modal and carousel"
          },
          {
            "code": "W12",
            "title": "Async JavaScript",
            "topics": [
              {
                "code": "12.1",
                "title": "Promises, async and await"
              },
              {
                "code": "12.2",
                "title": "Fetch and JSON"
              },
              {
                "code": "12.3",
                "title": "Loading and error states"
              },
              {
                "code": "12.4",
                "title": "npm and Vite"
              }
            ],
            "lab": "Live search from an API"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 05",
            "title": "Task Board",
            "summary": "A to-do app that remembers your tasks.",
            "mustHave": [
              "Add, edit and delete",
              "Filters and search",
              "Saved in the browser"
            ],
            "skills": "DOM, events, storage",
            "stretchGoal": "Drag and drop"
          },
          {
            "code": "MINI PROJECT 06",
            "title": "Movie Finder",
            "summary": "Search and browse films from a public API.",
            "mustHave": [
              "Search with results grid",
              "Detail view",
              "Favourites list"
            ],
            "skills": "Fetch, async, modules",
            "stretchGoal": "Infinite scrolling"
          }
        ]
      },
      {
        "number": 4,
        "weeksRange": "Weeks 13–16",
        "title": "TypeScript and React",
        "tagline": "Build typed, component-based applications.",
        "outcome": "Ship a multi-page React app with forms and live data.",
        "weeks": [
          {
            "code": "W13",
            "title": "TypeScript",
            "topics": [
              {
                "code": "13.1",
                "title": "Types and interfaces"
              },
              {
                "code": "13.2",
                "title": "Unions and narrowing"
              },
              {
                "code": "13.3",
                "title": "Generics basics"
              },
              {
                "code": "13.4",
                "title": "Compiler configuration"
              }
            ],
            "lab": "Add types to an earlier project"
          },
          {
            "code": "W14",
            "title": "React components",
            "topics": [
              {
                "code": "14.1",
                "title": "JSX and props"
              },
              {
                "code": "14.2",
                "title": "State and events"
              },
              {
                "code": "14.3",
                "title": "Lists, keys and conditionals"
              },
              {
                "code": "14.4",
                "title": "Composition"
              }
            ],
            "lab": "Component gallery"
          },
          {
            "code": "W15",
            "title": "Hooks and forms",
            "topics": [
              {
                "code": "15.1",
                "title": "useState and useEffect"
              },
              {
                "code": "15.2",
                "title": "Controlled forms and validation"
              },
              {
                "code": "15.3",
                "title": "Context"
              },
              {
                "code": "15.4",
                "title": "Custom hooks"
              }
            ],
            "lab": "Multi-step form"
          },
          {
            "code": "W16",
            "title": "Routing and data",
            "topics": [
              {
                "code": "16.1",
                "title": "React Router"
              },
              {
                "code": "16.2",
                "title": "Data fetching and caching"
              },
              {
                "code": "16.3",
                "title": "Protected routes"
              },
              {
                "code": "16.4",
                "title": "Error boundaries"
              }
            ],
            "lab": "Multi-page recipe app"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 07",
            "title": "Online Store Front",
            "summary": "A product catalogue with a working cart.",
            "mustHave": [
              "Search and filters",
              "Product pages",
              "Persistent cart"
            ],
            "skills": "React, TypeScript, Router",
            "stretchGoal": "Wishlist and comparison"
          },
          {
            "code": "MINI PROJECT 08",
            "title": "Expense Tracker",
            "summary": "Record spending and see it clearly.",
            "mustHave": [
              "Add and categorise entries",
              "Charts and monthly totals",
              "Form validation"
            ],
            "skills": "Hooks, context, forms",
            "stretchGoal": "Export to CSV"
          }
        ]
      },
      {
        "number": 5,
        "weeksRange": "Weeks 17–20",
        "title": "Advanced React and Next.js",
        "tagline": "Make applications fast, tested and maintainable.",
        "outcome": "Deliver a tested Next.js application with strong performance.",
        "weeks": [
          {
            "code": "W17",
            "title": "State and architecture",
            "topics": [
              {
                "code": "17.1",
                "title": "Global state options"
              },
              {
                "code": "17.2",
                "title": "Server state and caching"
              },
              {
                "code": "17.3",
                "title": "Folder structure"
              },
              {
                "code": "17.4",
                "title": "Reusable component APIs"
              }
            ],
            "lab": "Refactor the store front"
          },
          {
            "code": "W18",
            "title": "Next.js",
            "topics": [
              {
                "code": "18.1",
                "title": "File-based routing and layouts"
              },
              {
                "code": "18.2",
                "title": "Server and client components"
              },
              {
                "code": "18.3",
                "title": "Rendering strategies"
              },
              {
                "code": "18.4",
                "title": "Server actions"
              }
            ],
            "lab": "Blog with Next.js"
          },
          {
            "code": "W19",
            "title": "Testing",
            "topics": [
              {
                "code": "19.1",
                "title": "Vitest unit tests"
              },
              {
                "code": "19.2",
                "title": "React Testing Library"
              },
              {
                "code": "19.3",
                "title": "Mocking API calls"
              },
              {
                "code": "19.4",
                "title": "End-to-end tests with Playwright"
              }
            ],
            "lab": "Test a checkout flow"
          },
          {
            "code": "W20",
            "title": "Performance",
            "topics": [
              {
                "code": "20.1",
                "title": "Core Web Vitals"
              },
              {
                "code": "20.2",
                "title": "Code splitting and lazy loading"
              },
              {
                "code": "20.3",
                "title": "Image and font optimisation"
              },
              {
                "code": "20.4",
                "title": "Profiling"
              }
            ],
            "lab": "Audit and improve a site"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 09",
            "title": "Component Library",
            "summary": "Reusable, documented interface parts.",
            "mustHave": [
              "Buttons, inputs, dialogs and tables",
              "Accessible by keyboard",
              "Tests and documentation"
            ],
            "skills": "React, TypeScript, testing",
            "stretchGoal": "Publish as a package"
          },
          {
            "code": "MINI PROJECT 10",
            "title": "Content Blog",
            "summary": "A fast, searchable blog in Next.js.",
            "mustHave": [
              "Posts from files or an API",
              "Search engine metadata",
              "Optimised images"
            ],
            "skills": "Next.js, performance",
            "stretchGoal": "Full-text search"
          }
        ]
      },
      {
        "number": 6,
        "weeksRange": "Weeks 21–24",
        "title": "Production and AI Interfaces",
        "tagline": "Ship reliable products with AI features.",
        "outcome": "Deploy and monitor an app with a responsible AI interface.",
        "weeks": [
          {
            "code": "W21",
            "title": "Quality for production",
            "topics": [
              {
                "code": "21.1",
                "title": "Accessibility audits"
              },
              {
                "code": "21.2",
                "title": "SEO basics"
              },
              {
                "code": "21.3",
                "title": "Error tracking and analytics"
              },
              {
                "code": "21.4",
                "title": "Browser security basics"
              }
            ],
            "lab": "Fix audit findings"
          },
          {
            "code": "W22",
            "title": "Delivery",
            "topics": [
              {
                "code": "22.1",
                "title": "GitHub Actions"
              },
              {
                "code": "22.2",
                "title": "Preview deployments"
              },
              {
                "code": "22.3",
                "title": "Environment variables and secrets"
              },
              {
                "code": "22.4",
                "title": "Progressive web app basics"
              }
            ],
            "lab": "Automated deploy pipeline"
          },
          {
            "code": "W23",
            "title": "AI interfaces",
            "topics": [
              {
                "code": "23.1",
                "title": "Calling LLM APIs through a server"
              },
              {
                "code": "23.2",
                "title": "Streaming responses"
              },
              {
                "code": "23.3",
                "title": "Chat interface patterns"
              },
              {
                "code": "23.4",
                "title": "Errors, limits and cost"
              }
            ],
            "lab": "Streaming chat screen"
          },
          {
            "code": "W24",
            "title": "Responsible AI and proposal",
            "topics": [
              {
                "code": "24.1",
                "title": "Showing sources and uncertainty"
              },
              {
                "code": "24.2",
                "title": "Human review and feedback"
              },
              {
                "code": "24.3",
                "title": "Prompt injection and data privacy"
              },
              {
                "code": "24.4",
                "title": "Final project proposal"
              }
            ],
            "lab": "Add feedback controls"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 11",
            "title": "Installable Web App",
            "summary": "A habit tracker that works offline.",
            "mustHave": [
              "Offline support",
              "Installable on a phone",
              "Automated deployment"
            ],
            "skills": "PWA, CI/CD",
            "stretchGoal": "Reminder notifications"
          },
          {
            "code": "MINI PROJECT 12",
            "title": "AI Chat Interface",
            "summary": "A polished assistant screen with streaming replies.",
            "mustHave": [
              "Streaming messages",
              "Conversation history",
              "Feedback and error states"
            ],
            "skills": "LLM APIs, React, accessibility",
            "stretchGoal": "Voice input"
          }
        ]
      }
    ],
    "finalProject": {
      "note": "Choose one. You may propose your own if it uses an API and has sign-in, tests and a live deployment.",
      "options": [
        {
          "option": "OPTION A",
          "title": "E-commerce Storefront",
          "summary": "A complete shopping experience on a real API.",
          "deliverables": [
            "Catalogue, cart and checkout",
            "Sign-in and order history",
            "Accessible and responsive"
          ],
          "stack": "Next.js · TypeScript · Tailwind"
        },
        {
          "option": "OPTION B",
          "title": "Analytics Dashboard",
          "summary": "A data-rich admin interface for a business.",
          "deliverables": [
            "Charts, tables and filters",
            "Roles and protected pages",
            "Fast with large lists"
          ],
          "stack": "React · TypeScript · charts"
        },
        {
          "option": "OPTION C",
          "title": "Learning Platform",
          "summary": "Courses, lessons and progress for learners.",
          "deliverables": [
            "Lesson player and quizzes",
            "Progress tracking",
            "Offline-friendly pages"
          ],
          "stack": "Next.js · PWA · Playwright"
        },
        {
          "option": "OPTION D",
          "title": "AI Workspace",
          "summary": "A chat-based workspace with documents.",
          "deliverables": [
            "Streaming answers with sources",
            "Upload and history views",
            "Feedback and usage limits"
          ],
          "stack": "React · LLM API · Vitest"
        }
      ]
    },
    "milestones": {
      "milestones": [
        {
          "timing": "Week 24",
          "phase": "Problem, users, feature list, wireframes and component plan.",
          "detail": "Core build"
        },
        {
          "timing": "Week 25, days 1–3",
          "phase": "Layout, core components and the most important user journey.",
          "detail": "Complete features"
        },
        {
          "timing": "Week 25, days 4–7",
          "phase": "Remaining features, authentication and error handling.",
          "detail": "Harden and deploy"
        },
        {
          "timing": "Week 26, days 1–4",
          "phase": "Tests, documentation and live deployment.",
          "detail": "Demo day"
        },
        {
          "timing": "Week 26, days 5–7",
          "phase": "10-minute demonstration, code walkthrough and questions.",
          "detail": ""
        }
      ],
      "rubric": [
        {
          "label": "Working features",
          "weight": 25
        },
        {
          "label": "Code quality and structure",
          "weight": 20
        },
        {
          "label": "Accessibility and responsiveness",
          "weight": 15
        },
        {
          "label": "Testing and error handling",
          "weight": 15
        },
        {
          "label": "Deployment and documentation",
          "weight": 15
        },
        {
          "label": "Presentation",
          "weight": 10
        }
      ]
    },
    "internship": {
      "tracks": [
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
      "practise": [
        {
          "skill": "Teamwork",
          "detail": "Git branches, pull requests and code review"
        },
        {
          "skill": "Planning",
          "detail": "Breaking a feature into small tasks and estimating them"
        },
        {
          "skill": "Communication",
          "detail": "Weekly demos and short written updates"
        },
        {
          "skill": "Delivery",
          "detail": "Testing, documentation and deployment"
        }
      ],
      "howToJoin": [
        "Finish course",
        "Apply",
        "Review",
        "Selection",
        "Onboarding"
      ],
      "note": "For internship duration, mode, start dates, eligibility and terms, contact Gravit at gravit.agency."
    },
    "workPlan": {
      "stages": [
        {
          "step": "01",
          "title": "Team tools, Git workflow, coding standards and project brief.",
          "detail": "Guided tasks",
          "output": "Setup complete"
        },
        {
          "step": "02",
          "title": "Small features and bug fixes, each reviewed by a mentor.",
          "detail": "Team project",
          "output": "Merged pull requests"
        },
        {
          "step": "03",
          "title": "Plan and build a product in a small team with weekly demos.",
          "detail": "Delivery and review",
          "output": "Working release"
        },
        {
          "step": "04",
          "title": "Documentation, handover, final demo and mentor feedback.",
          "detail": "",
          "output": "Final report"
        }
      ],
      "evaluation": [
        {
          "label": "Task delivery",
          "weight": 30
        },
        {
          "label": "Code quality",
          "weight": 25
        },
        {
          "label": "Teamwork and communication",
          "weight": 20
        },
        {
          "label": "Documentation",
          "weight": 15
        },
        {
          "label": "Final presentation",
          "weight": 10
        }
      ]
    },
    "certification": {
      "courseRequirements": [
        {
          "label": "Attendance",
          "detail": "Meet the attendance requirement of the batch"
        },
        {
          "label": "Mini projects",
          "detail": "Submit the required mini projects for review"
        },
        {
          "label": "Final project",
          "detail": "Pass the assessment based on the final project rubric"
        },
        {
          "label": "Demo",
          "detail": "Final project presented and explained"
        }
      ],
      "internshipRequirements": [
        {
          "label": "Participation",
          "detail": "Meet the attendance requirement of the internship"
        },
        {
          "label": "Tasks",
          "detail": "Complete the assigned tasks and team project"
        },
        {
          "label": "Evaluation",
          "detail": "Pass the internship evaluation"
        },
        {
          "label": "Handover",
          "detail": "Final report and demonstration submitted"
        }
      ],
      "issuanceFlow": [
        "Check requirements",
        "Mentor sign-off",
        "Assign ID",
        "Issue",
        "Verify"
      ],
      "note": "Each certificate carries the learner’s name, program, dates, a unique ID for verification and an authorised signature."
    },
    "career": {
      "cards": [
        {
          "eyebrow": "PORTFOLIO",
          "title": "GitHub profile",
          "detail": "Pin your best projects, each with a clear README, screenshots and a live link. PROFILE Professional presence"
        },
        {
          "eyebrow": "RÉSUMÉ",
          "title": "One page, evidence first",
          "detail": "List skills you can demonstrate and the projects that prove them. INTERVIEW Mock practice"
        },
        {
          "eyebrow": "PROFILE",
          "title": "Professional presence",
          "detail": ""
        },
        {
          "eyebrow": "INTERVIEW",
          "title": "Mock practice",
          "detail": ""
        }
      ],
      "interviewTopics": [
        {
          "area": "HTML and CSS",
          "items": "Semantics, box model, Flexbox, Grid"
        },
        {
          "area": "JavaScript",
          "items": "Closures, event loop, promises"
        },
        {
          "area": "React",
          "items": "Rendering, hooks, state management"
        },
        {
          "area": "Quality",
          "items": "Accessibility, performance, testing"
        },
        {
          "area": "Problem solving",
          "items": "Arrays, objects, strings and interface tasks"
        }
      ]
    },
    "gettingReady": {
      "checklist": [
        "A laptop with Windows, macOS or Linux (8 GB RAM recommended)",
        "A stable internet connection",
        "Node.js (LTS) and VS Code installed",
        "Git installed and a GitHub account created",
        "A fixed weekly study slot"
      ],
      "habits": [
        "Type the code yourself instead of copying it",
        "Read the full error message before searching",
        "Commit small changes often",
        "Explain your solution to someone else",
        "Use AI tools to learn, and be able to explain every line you submit"
      ]
    },
    "icon": "/assets/certificates/frontend-development.png",
    "duration": "6 Months",
    "weeksCount": 26,
    "modulesCount": 6,
    "miniProjectsCount": 12,
    "finalProjectsCount": 1
  },
  {
    "slug": "backend-development",
    "code": "GRV-TRK-05",
    "category": "Engineering",
    "title": "Backend Development",
    "subtitle": "From first line of code to deployed, AI-powered applications.",
    "stats": [
      {
        "value": "6",
        "label": "months"
      },
      {
        "value": "26",
        "label": "weeks"
      },
      {
        "value": "6",
        "label": "modules"
      },
      {
        "value": "12",
        "label": "mini projects"
      },
      {
        "value": "1",
        "label": "final project"
      }
    ],
    "brochure": {
      "pages": 24,
      "darkUrl": "/brochures/dark/backend-development.pdf",
      "printUrl": "/brochures/print/backend-development-print.pdf",
      "darkSizeMb": 1.6,
      "printSizeMb": 1.6,
      "darkCover": "/assets/brochures/backend-development-dark.webp",
      "printCover": "/assets/brochures/backend-development-print.webp"
    },
    "plan": {
      "heading": "The course plan",
      "lead": "A 6-month path for beginners. No earlier programming experience is assumed. Each module builds on the one before and ends in two working projects. Programming and Server Foundations",
      "items": [
        {
          "title": "Programming and Server Foundations",
          "summary": "Write typed command-line programs and manage them with Git.",
          "weeks": "Weeks 1–4"
        },
        {
          "title": "Node.js and APIs",
          "summary": "Build a validated, documented REST API.",
          "weeks": "Weeks 5–8"
        },
        {
          "title": "Databases",
          "summary": "Model, query and optimise the data behind an application.",
          "weeks": "Weeks 9–12"
        },
        {
          "title": "Security, Testing and Architecture",
          "summary": "Deliver a secure, tested service with a clear structure.",
          "weeks": "Weeks 13–16"
        },
        {
          "title": "Scalable Systems",
          "summary": "Design event-driven services that stay reliable under load.",
          "weeks": "Weeks 17–20"
        },
        {
          "title": "DevOps and AI Services",
          "summary": "Deploy, monitor and extend a service with a reliable AI feature.",
          "weeks": "Weeks 21–24"
        },
        {
          "title": "Final Project",
          "summary": "Plan, build, test, deploy and present one complete product.",
          "weeks": "Weeks 25–26"
        }
      ],
      "learnerPath": [
        "Course",
        "Final project",
        "Course certificate",
        "Internship",
        "Internship certificate"
      ]
    },
    "delivery": {
      "note": "Suggested pace: 9–10 hours a week. Adjust it to your batch timetable.",
      "weeklyRhythm": [
        {
          "hours": "3 HOURS",
          "phase": "Learn",
          "detail": "Two concept sessions with live coding"
        },
        {
          "hours": "2 HOURS",
          "phase": "Practise",
          "detail": "Guided lab on the week’s topics"
        },
        {
          "hours": "3 HOURS",
          "phase": "Build",
          "detail": "Mini project work"
        },
        {
          "hours": "1–2 HOURS",
          "phase": "Review",
          "detail": "Quiz, code review and doubt clearing"
        }
      ],
      "toolkit": [
        {
          "category": "Languages",
          "tools": "JavaScript, TypeScript, SQL"
        },
        {
          "category": "Editor",
          "tools": "VS Code, Linux terminal"
        },
        {
          "category": "Runtime",
          "tools": "Node.js (current LTS)"
        },
        {
          "category": "Frameworks",
          "tools": "Express, NestJS"
        },
        {
          "category": "Data",
          "tools": "PostgreSQL, Prisma, MongoDB, Redis"
        },
        {
          "category": "Testing",
          "tools": "Vitest, Supertest"
        },
        {
          "category": "Messaging",
          "tools": "BullMQ, RabbitMQ or Kafka"
        },
        {
          "category": "Delivery",
          "tools": "Git, Docker, GitHub Actions, a cloud host"
        },
        {
          "category": "AI",
          "tools": "An LLM API, embeddings, pgvector"
        }
      ],
      "buildLoop": [
        "Brief",
        "Design",
        "Build",
        "Test",
        "Review",
        "Publish"
      ]
    },
    "modules": [
      {
        "number": 1,
        "weeksRange": "Weeks 1–4",
        "title": "Programming and Server Foundations",
        "tagline": "Learn how servers work and write solid typed code.",
        "outcome": "Write typed command-line programs and manage them with Git.",
        "weeks": [
          {
            "code": "W01",
            "title": "How the backend works",
            "topics": [
              {
                "code": "1.1",
                "title": "Clients, servers, DNS and HTTP"
              },
              {
                "code": "1.2",
                "title": "Terminal and Linux basics"
              },
              {
                "code": "1.3",
                "title": "Processes, ports and files"
              },
              {
                "code": "1.4",
                "title": "Developer setup"
              }
            ],
            "lab": "Inspect real requests and responses"
          },
          {
            "code": "W02",
            "title": "JavaScript for servers",
            "topics": [
              {
                "code": "2.1",
                "title": "Variables, types and control flow"
              },
              {
                "code": "2.2",
                "title": "Functions and scope"
              },
              {
                "code": "2.3",
                "title": "Arrays and objects"
              },
              {
                "code": "2.4",
                "title": "Modules and errors"
              }
            ],
            "lab": "Command-line calculator"
          },
          {
            "code": "W03",
            "title": "TypeScript",
            "topics": [
              {
                "code": "3.1",
                "title": "Types and interfaces"
              },
              {
                "code": "3.2",
                "title": "Unions and narrowing"
              },
              {
                "code": "3.3",
                "title": "Generics"
              },
              {
                "code": "3.4",
                "title": "Compiler configuration"
              }
            ],
            "lab": "Type an earlier program"
          },
          {
            "code": "W04",
            "title": "Data structures and Git",
            "topics": [
              {
                "code": "4.1",
                "title": "Lists, maps, sets and queues"
              },
              {
                "code": "4.2",
                "title": "Searching, sorting and Big O"
              },
              {
                "code": "4.3",
                "title": "Commits, branches and pull requests"
              },
              {
                "code": "4.4",
                "title": "Debugging"
              }
            ],
            "lab": "Log analyser"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 01",
            "title": "Command-line Task Manager",
            "summary": "Manage tasks from the terminal with saved data.",
            "mustHave": [
              "Add, list, complete and delete",
              "Saved to a JSON file",
              "Helpful error messages"
            ],
            "skills": "TypeScript, files, errors",
            "stretchGoal": "Priorities and due dates"
          },
          {
            "code": "MINI PROJECT 02",
            "title": "Log Analyser",
            "summary": "Turn server logs into a useful summary.",
            "mustHave": [
              "Read large files",
              "Count status codes and routes",
              "Export a report"
            ],
            "skills": "Data structures, streams",
            "stretchGoal": "Highlight unusual activity"
          }
        ]
      },
      {
        "number": 2,
        "weeksRange": "Weeks 5–8",
        "title": "Node.js and APIs",
        "tagline": "Design clear APIs that others enjoy using.",
        "outcome": "Build a validated, documented REST API.",
        "weeks": [
          {
            "code": "W05",
            "title": "Node.js runtime",
            "topics": [
              {
                "code": "5.1",
                "title": "Event loop"
              },
              {
                "code": "5.2",
                "title": "Async patterns and promises"
              },
              {
                "code": "5.3",
                "title": "Streams and buffers"
              },
              {
                "code": "5.4",
                "title": "npm and environment variables"
              }
            ],
            "lab": "File processing tool"
          },
          {
            "code": "W06",
            "title": "HTTP and REST",
            "topics": [
              {
                "code": "6.1",
                "title": "Resources, methods and status codes"
              },
              {
                "code": "6.2",
                "title": "Headers and content types"
              },
              {
                "code": "6.3",
                "title": "Express routes and controllers"
              },
              {
                "code": "6.4",
                "title": "Middleware"
              }
            ],
            "lab": "In-memory books API"
          },
          {
            "code": "W07",
            "title": "Validation and errors",
            "topics": [
              {
                "code": "7.1",
                "title": "Schema validation"
              },
              {
                "code": "7.2",
                "title": "Central error handling"
              },
              {
                "code": "7.3",
                "title": "Pagination, filtering and sorting"
              },
              {
                "code": "7.4",
                "title": "File uploads"
              }
            ],
            "lab": "Harden the books API"
          },
          {
            "code": "W08",
            "title": "Documentation and integration",
            "topics": [
              {
                "code": "8.1",
                "title": "OpenAPI specification"
              },
              {
                "code": "8.2",
                "title": "Calling third-party APIs"
              },
              {
                "code": "8.3",
                "title": "Webhooks"
              },
              {
                "code": "8.4",
                "title": "API versioning"
              }
            ],
            "lab": "Document and extend the API"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 03",
            "title": "Notes API",
            "summary": "A REST service for notes and tags.",
            "mustHave": [
              "Create, read, update and delete",
              "Validation and error responses",
              "OpenAPI documentation"
            ],
            "skills": "Express, REST, validation",
            "stretchGoal": "Search and pagination"
          },
          {
            "code": "MINI PROJECT 04",
            "title": "Currency Service",
            "summary": "Serve exchange rates from an external source.",
            "mustHave": [
              "Fetch and cache rates",
              "Conversion endpoint",
              "Handle provider failures"
            ],
            "skills": "Integration, async, caching",
            "stretchGoal": "Scheduled rate history"
          }
        ]
      },
      {
        "number": 3,
        "weeksRange": "Weeks 9–12",
        "title": "Databases",
        "tagline": "Store data correctly and query it quickly.",
        "outcome": "Model, query and optimise the data behind an application.",
        "weeks": [
          {
            "code": "W09",
            "title": "SQL and modelling",
            "topics": [
              {
                "code": "9.1",
                "title": "Tables, keys and relationships"
              },
              {
                "code": "9.2",
                "title": "Joins and aggregation"
              },
              {
                "code": "9.3",
                "title": "Normalisation"
              },
              {
                "code": "9.4",
                "title": "Constraints"
              }
            ],
            "lab": "Design a store database"
          },
          {
            "code": "W10",
            "title": "PostgreSQL in depth",
            "topics": [
              {
                "code": "10.1",
                "title": "Indexes and query plans"
              },
              {
                "code": "10.2",
                "title": "Transactions and isolation"
              },
              {
                "code": "10.3",
                "title": "Views and functions"
              },
              {
                "code": "10.4",
                "title": "Backups"
              }
            ],
            "lab": "Speed up slow queries"
          },
          {
            "code": "W11",
            "title": "Data access",
            "topics": [
              {
                "code": "11.1",
                "title": "Prisma schema and migrations"
              },
              {
                "code": "11.2",
                "title": "CRUD and relations"
              },
              {
                "code": "11.3",
                "title": "Repository pattern"
              },
              {
                "code": "11.4",
                "title": "Seeding and test data"
              }
            ],
            "lab": "Connect the notes API"
          },
          {
            "code": "W12",
            "title": "NoSQL and caching",
            "topics": [
              {
                "code": "12.1",
                "title": "Document databases with MongoDB"
              },
              {
                "code": "12.2",
                "title": "Redis data types"
              },
              {
                "code": "12.3",
                "title": "Cache strategies"
              },
              {
                "code": "12.4",
                "title": "Choosing a database"
              }
            ],
            "lab": "Add a cache layer"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 05",
            "title": "Inventory Service",
            "summary": "Track products and stock safely.",
            "mustHave": [
              "Relational data model",
              "Transactional stock changes",
              "Low-stock report"
            ],
            "skills": "PostgreSQL, Prisma, transactions",
            "stretchGoal": "Audit history"
          },
          {
            "code": "MINI PROJECT 06",
            "title": "URL Shortener",
            "summary": "Short links with fast redirects.",
            "mustHave": [
              "Create and redirect",
              "Cached lookups",
              "Click statistics"
            ],
            "skills": "Redis, indexing",
            "stretchGoal": "Expiry and custom aliases"
          }
        ]
      },
      {
        "number": 4,
        "weeksRange": "Weeks 13–16",
        "title": "Security, Testing and Architecture",
        "tagline": "Make services trustworthy and maintainable.",
        "outcome": "Deliver a secure, tested service with a clear structure.",
        "weeks": [
          {
            "code": "W13",
            "title": "Authentication and authorisation",
            "topics": [
              {
                "code": "13.1",
                "title": "Password hashing"
              },
              {
                "code": "13.2",
                "title": "Sessions and JWT"
              },
              {
                "code": "13.3",
                "title": "OAuth2 and OpenID Connect"
              },
              {
                "code": "13.4",
                "title": "Role-based access"
              }
            ],
            "lab": "Login and roles"
          },
          {
            "code": "W14",
            "title": "Application security",
            "topics": [
              {
                "code": "14.1",
                "title": "OWASP API risks"
              },
              {
                "code": "14.2",
                "title": "Injection and input safety"
              },
              {
                "code": "14.3",
                "title": "CORS, rate limits and headers"
              },
              {
                "code": "14.4",
                "title": "Secrets management"
              }
            ],
            "lab": "Security review of an API"
          },
          {
            "code": "W15",
            "title": "Testing",
            "topics": [
              {
                "code": "15.1",
                "title": "Unit tests with Vitest"
              },
              {
                "code": "15.2",
                "title": "Integration tests with Supertest"
              },
              {
                "code": "15.3",
                "title": "Test databases and mocks"
              },
              {
                "code": "15.4",
                "title": "Coverage and load testing basics"
              }
            ],
            "lab": "Test the inventory service"
          },
          {
            "code": "W16",
            "title": "Architecture with NestJS",
            "topics": [
              {
                "code": "16.1",
                "title": "Modules, controllers and providers"
              },
              {
                "code": "16.2",
                "title": "Dependency injection"
              },
              {
                "code": "16.3",
                "title": "Layered and clean design"
              },
              {
                "code": "16.4",
                "title": "Configuration and logging"
              }
            ],
            "lab": "Restructure an API in NestJS"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 07",
            "title": "Authentication Service",
            "summary": "Sign-up and login for other applications.",
            "mustHave": [
              "Register, log in and log out",
              "Password reset",
              "Role-protected routes"
            ],
            "skills": "Security, JWT, testing",
            "stretchGoal": "Sign in with an OAuth provider"
          },
          {
            "code": "MINI PROJECT 08",
            "title": "Booking API",
            "summary": "Reserve time slots without clashes.",
            "mustHave": [
              "Availability and bookings",
              "Safe concurrent requests",
              "Automated tests"
            ],
            "skills": "NestJS, transactions",
            "stretchGoal": "Email confirmations"
          }
        ]
      },
      {
        "number": 5,
        "weeksRange": "Weeks 17–20",
        "title": "Scalable Systems",
        "tagline": "Handle more users, events and failures.",
        "outcome": "Design event-driven services that stay reliable under load.",
        "weeks": [
          {
            "code": "W17",
            "title": "Background work",
            "topics": [
              {
                "code": "17.1",
                "title": "Job queues"
              },
              {
                "code": "17.2",
                "title": "Scheduled tasks"
              },
              {
                "code": "17.3",
                "title": "Retries and idempotency"
              },
              {
                "code": "17.4",
                "title": "Dead-letter handling"
              }
            ],
            "lab": "Email job queue"
          },
          {
            "code": "W18",
            "title": "Real-time and GraphQL",
            "topics": [
              {
                "code": "18.1",
                "title": "WebSockets"
              },
              {
                "code": "18.2",
                "title": "Server-sent events"
              },
              {
                "code": "18.3",
                "title": "GraphQL schema and resolvers"
              },
              {
                "code": "18.4",
                "title": "When to use each"
              }
            ],
            "lab": "Live notification feed"
          },
          {
            "code": "W19",
            "title": "Microservices",
            "topics": [
              {
                "code": "19.1",
                "title": "Service boundaries"
              },
              {
                "code": "19.2",
                "title": "Messaging with RabbitMQ or Kafka"
              },
              {
                "code": "19.3",
                "title": "API gateway"
              },
              {
                "code": "19.4",
                "title": "Distributed failures"
              }
            ],
            "lab": "Split off a service"
          },
          {
            "code": "W20",
            "title": "System design",
            "topics": [
              {
                "code": "20.1",
                "title": "Load balancing"
              },
              {
                "code": "20.2",
                "title": "Scaling and statelessness"
              },
              {
                "code": "20.3",
                "title": "Caching and replication"
              },
              {
                "code": "20.4",
                "title": "Design trade-offs"
              }
            ],
            "lab": "Design a chat system on paper"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 09",
            "title": "Notification Service",
            "summary": "Send messages reliably in the background.",
            "mustHave": [
              "Queue-based delivery",
              "Retries without duplicates",
              "Delivery status"
            ],
            "skills": "Queues, Redis, idempotency",
            "stretchGoal": "Dashboard of job health"
          },
          {
            "code": "MINI PROJECT 10",
            "title": "Real-time Chat Server",
            "summary": "Rooms and messages delivered instantly.",
            "mustHave": [
              "Authenticated connections",
              "Message history",
              "Online presence"
            ],
            "skills": "WebSockets, PostgreSQL",
            "stretchGoal": "Run on several instances"
          }
        ]
      },
      {
        "number": 6,
        "weeksRange": "Weeks 21–24",
        "title": "DevOps and AI Services",
        "tagline": "Ship to production and add useful AI features.",
        "outcome": "Deploy, monitor and extend a service with a reliable AI feature.",
        "weeks": [
          {
            "code": "W21",
            "title": "Containers and delivery",
            "topics": [
              {
                "code": "21.1",
                "title": "Docker and Compose"
              },
              {
                "code": "21.2",
                "title": "CI/CD with GitHub Actions"
              },
              {
                "code": "21.3",
                "title": "Cloud deployment"
              },
              {
                "code": "21.4",
                "title": "Environments and secrets"
              }
            ],
            "lab": "Pipeline for an earlier project"
          },
          {
            "code": "W22",
            "title": "Observability",
            "topics": [
              {
                "code": "22.1",
                "title": "Structured logging"
              },
              {
                "code": "22.2",
                "title": "Metrics and tracing"
              },
              {
                "code": "22.3",
                "title": "Health checks and alerts"
              },
              {
                "code": "22.4",
                "title": "Incident basics"
              }
            ],
            "lab": "Monitoring dashboard"
          },
          {
            "code": "W23",
            "title": "LLM integration",
            "topics": [
              {
                "code": "23.1",
                "title": "LLM APIs and prompt design"
              },
              {
                "code": "23.2",
                "title": "Structured output and streaming"
              },
              {
                "code": "23.3",
                "title": "Tool calling"
              },
              {
                "code": "23.4",
                "title": "Cost, errors and limits"
              }
            ],
            "lab": "Ticket classifier service"
          },
          {
            "code": "W24",
            "title": "RAG and responsible AI",
            "topics": [
              {
                "code": "24.1",
                "title": "Embeddings and pgvector"
              },
              {
                "code": "24.2",
                "title": "Answers with sources"
              },
              {
                "code": "24.3",
                "title": "Prompt injection and data privacy"
              },
              {
                "code": "24.4",
                "title": "Evaluation and final project proposal"
              }
            ],
            "lab": "Search your own documents"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 11",
            "title": "Deployment Pipeline",
            "summary": "Take a service from commit to production.",
            "mustHave": [
              "Containerised app",
              "Automated tests and deploy",
              "Health checks and rollback"
            ],
            "skills": "Docker, CI/CD, monitoring",
            "stretchGoal": "Preview environments"
          },
          {
            "code": "MINI PROJECT 12",
            "title": "Document Answer API",
            "summary": "Answer questions from uploaded files.",
            "mustHave": [
              "Ingest and index documents",
              "Answers that cite sources",
              "Says when it does not know"
            ],
            "skills": "RAG, pgvector, LLM APIs",
            "stretchGoal": "Accuracy test set"
          }
        ]
      }
    ],
    "finalProject": {
      "note": "Choose one. You may propose your own if it has a database, an API, authentication, tests and a live deployment.",
      "options": [
        {
          "option": "OPTION A",
          "title": "Business Operations API",
          "summary": "A multi-user back end for clients, projects and invoices.",
          "deliverables": [
            "Accounts and role-based access",
            "Invoices and PDF export",
            "Audit log and reports"
          ],
          "stack": "NestJS · PostgreSQL · Prisma"
        },
        {
          "option": "OPTION B",
          "title": "E-commerce Back End",
          "summary": "Catalogue, orders and stock with reliable processing.",
          "deliverables": [
            "Cart and order workflow",
            "Test payments and webhooks",
            "Queued emails and caching"
          ],
          "stack": "Node.js · PostgreSQL · Redis"
        },
        {
          "option": "OPTION C",
          "title": "Real-time Messaging Platform",
          "summary": "Chat and notifications that scale out.",
          "deliverables": [
            "Rooms and direct messages",
            "Presence and history",
            "Multiple server instances"
          ],
          "stack": "WebSockets · Redis · Docker"
        },
        {
          "option": "OPTION D",
          "title": "AI Document Service",
          "summary": "An API that answers from company documents.",
          "deliverables": [
            "Secure upload and indexing",
            "Streaming answers with sources",
            "Usage limits and evaluation"
          ],
          "stack": "NestJS · pgvector · LLM API"
        }
      ]
    },
    "milestones": {
      "milestones": [
        {
          "timing": "Week 24",
          "phase": "Problem, users, feature list, data model and architecture sketch.",
          "detail": "Core build"
        },
        {
          "timing": "Week 25, days 1–3",
          "phase": "Database, main API and the most important user journey.",
          "detail": "Complete features"
        },
        {
          "timing": "Week 25, days 4–7",
          "phase": "Remaining features, authentication and error handling.",
          "detail": "Harden and deploy"
        },
        {
          "timing": "Week 26, days 1–4",
          "phase": "Tests, Docker, documentation and live deployment.",
          "detail": "Demo day"
        },
        {
          "timing": "Week 26, days 5–7",
          "phase": "10-minute demonstration, code walkthrough and questions.",
          "detail": ""
        }
      ],
      "rubric": [
        {
          "label": "Working features",
          "weight": 25
        },
        {
          "label": "Code quality and structure",
          "weight": 20
        },
        {
          "label": "Database and API design",
          "weight": 15
        },
        {
          "label": "Testing and error handling",
          "weight": 15
        },
        {
          "label": "Deployment and documentation",
          "weight": 15
        },
        {
          "label": "Presentation",
          "weight": 10
        }
      ]
    },
    "internship": {
      "tracks": [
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
      "practise": [
        {
          "skill": "Teamwork",
          "detail": "Git branches, pull requests and code review"
        },
        {
          "skill": "Planning",
          "detail": "Breaking a feature into small tasks and estimating them"
        },
        {
          "skill": "Communication",
          "detail": "Weekly demos and short written updates"
        },
        {
          "skill": "Delivery",
          "detail": "Testing, documentation and deployment"
        }
      ],
      "howToJoin": [
        "Finish course",
        "Apply",
        "Review",
        "Selection",
        "Onboarding"
      ],
      "note": "For internship duration, mode, start dates, eligibility and terms, contact Gravit at gravit.agency."
    },
    "workPlan": {
      "stages": [
        {
          "step": "01",
          "title": "Team tools, Git workflow, coding standards and project brief.",
          "detail": "Guided tasks",
          "output": "Setup complete"
        },
        {
          "step": "02",
          "title": "Small features and bug fixes, each reviewed by a mentor.",
          "detail": "Team project",
          "output": "Merged pull requests"
        },
        {
          "step": "03",
          "title": "Plan and build a product in a small team with weekly demos.",
          "detail": "Delivery and review",
          "output": "Working release"
        },
        {
          "step": "04",
          "title": "Documentation, handover, final demo and mentor feedback.",
          "detail": "",
          "output": "Final report"
        }
      ],
      "evaluation": [
        {
          "label": "Task delivery",
          "weight": 30
        },
        {
          "label": "Code quality",
          "weight": 25
        },
        {
          "label": "Teamwork and communication",
          "weight": 20
        },
        {
          "label": "Documentation",
          "weight": 15
        },
        {
          "label": "Final presentation",
          "weight": 10
        }
      ]
    },
    "certification": {
      "courseRequirements": [
        {
          "label": "Attendance",
          "detail": "Meet the attendance requirement of the batch"
        },
        {
          "label": "Mini projects",
          "detail": "Submit the required mini projects for review"
        },
        {
          "label": "Final project",
          "detail": "Pass the assessment based on the final project rubric"
        },
        {
          "label": "Demo",
          "detail": "Final project presented and explained"
        }
      ],
      "internshipRequirements": [
        {
          "label": "Participation",
          "detail": "Meet the attendance requirement of the internship"
        },
        {
          "label": "Tasks",
          "detail": "Complete the assigned tasks and team project"
        },
        {
          "label": "Evaluation",
          "detail": "Pass the internship evaluation"
        },
        {
          "label": "Handover",
          "detail": "Final report and demonstration submitted"
        }
      ],
      "issuanceFlow": [
        "Check requirements",
        "Mentor sign-off",
        "Assign ID",
        "Issue",
        "Verify"
      ],
      "note": "Each certificate carries the learner’s name, program, dates, a unique ID for verification and an authorised signature."
    },
    "career": {
      "cards": [
        {
          "eyebrow": "PORTFOLIO",
          "title": "GitHub profile",
          "detail": "Pin your best projects, each with a clear README, screenshots and a live link. PROFILE Professional presence"
        },
        {
          "eyebrow": "RÉSUMÉ",
          "title": "One page, evidence first",
          "detail": "List skills you can demonstrate and the projects that prove them. INTERVIEW Mock practice"
        },
        {
          "eyebrow": "PROFILE",
          "title": "Professional presence",
          "detail": ""
        },
        {
          "eyebrow": "INTERVIEW",
          "title": "Mock practice",
          "detail": ""
        }
      ],
      "interviewTopics": [
        {
          "area": "Language",
          "items": "Async code, event loop, TypeScript types"
        },
        {
          "area": "APIs",
          "items": "REST design, status codes, versioning"
        },
        {
          "area": "Data",
          "items": "Joins, indexes, transactions, caching"
        },
        {
          "area": "Security",
          "items": "Authentication, common API risks"
        },
        {
          "area": "Systems",
          "items": "Queues, scaling and design trade-offs"
        }
      ]
    },
    "gettingReady": {
      "checklist": [
        "A laptop with Windows, macOS or Linux (8 GB RAM recommended)",
        "A stable internet connection",
        "Node.js (LTS) and VS Code installed",
        "Git installed and a GitHub account created",
        "A fixed weekly study slot"
      ],
      "habits": [
        "Type the code yourself instead of copying it",
        "Read the full error message before searching",
        "Commit small changes often",
        "Explain your solution to someone else",
        "Use AI tools to learn, and be able to explain every line you submit"
      ]
    },
    "icon": "/assets/certificates/backend-development.png",
    "duration": "6 Months",
    "weeksCount": 26,
    "modulesCount": 6,
    "miniProjectsCount": 12,
    "finalProjectsCount": 1
  },
  {
    "slug": "ai-machine-learning",
    "code": "GRV-TRK-06",
    "category": "AI & Data",
    "title": "AI & Machine Learning",
    "subtitle": "From first line of code to deployed, AI-powered applications.",
    "stats": [
      {
        "value": "6",
        "label": "months"
      },
      {
        "value": "26",
        "label": "weeks"
      },
      {
        "value": "6",
        "label": "modules"
      },
      {
        "value": "12",
        "label": "mini projects"
      },
      {
        "value": "1",
        "label": "final project"
      }
    ],
    "brochure": {
      "pages": 24,
      "darkUrl": "/brochures/dark/ai-machine-learning.pdf",
      "printUrl": "/brochures/print/ai-machine-learning-print.pdf",
      "darkSizeMb": 1.5,
      "printSizeMb": 1.5,
      "darkCover": "/assets/brochures/ai-machine-learning-dark.webp",
      "printCover": "/assets/brochures/ai-machine-learning-print.webp"
    },
    "plan": {
      "heading": "The course plan",
      "lead": "A 6-month path for beginners. No earlier programming experience is assumed. Each module builds on the one before and ends in two working projects. Python and Math Foundations",
      "items": [
        {
          "title": "Python and Math Foundations",
          "summary": "Write Python programs and apply core maths using NumPy.",
          "weeks": "Weeks 1–4"
        },
        {
          "title": "Data Preparation and Analysis",
          "summary": "Clean, explore and prepare real datasets for modelling.",
          "weeks": "Weeks 5–8"
        },
        {
          "title": "Machine Learning",
          "summary": "Build and fairly evaluate supervised and unsupervised models.",
          "weeks": "Weeks 9–12"
        },
        {
          "title": "Deep Learning",
          "summary": "Train, debug and improve neural networks.",
          "weeks": "Weeks 13–16"
        },
        {
          "title": "Language, Vision and Generative AI",
          "summary": "Build applications on pretrained models and retrieval.",
          "weeks": "Weeks 17–20"
        },
        {
          "title": "MLOps and Responsible AI",
          "summary": "Deploy, monitor and document a model responsibly.",
          "weeks": "Weeks 21–24"
        },
        {
          "title": "Final Project",
          "summary": "Plan, build, test, deploy and present one complete product.",
          "weeks": "Weeks 25–26"
        }
      ],
      "learnerPath": [
        "Course",
        "Final project",
        "Course certificate",
        "Internship",
        "Internship certificate"
      ]
    },
    "delivery": {
      "note": "Suggested pace: 9–10 hours a week. Adjust it to your batch timetable.",
      "weeklyRhythm": [
        {
          "hours": "3 HOURS",
          "phase": "Learn",
          "detail": "Two concept sessions with live coding"
        },
        {
          "hours": "2 HOURS",
          "phase": "Practise",
          "detail": "Guided lab on the week’s topics"
        },
        {
          "hours": "3 HOURS",
          "phase": "Build",
          "detail": "Mini project work"
        },
        {
          "hours": "1–2 HOURS",
          "phase": "Review",
          "detail": "Quiz, code review and doubt clearing"
        }
      ],
      "toolkit": [
        {
          "category": "Language",
          "tools": "Python 3, current stable release"
        },
        {
          "category": "Notebooks",
          "tools": "Jupyter; a cloud notebook for GPU work"
        },
        {
          "category": "Data",
          "tools": "NumPy, pandas, Matplotlib, Seaborn, SQL"
        },
        {
          "category": "Machine learning",
          "tools": "scikit-learn"
        },
        {
          "category": "Deep learning",
          "tools": "PyTorch, Hugging Face, OpenCV"
        },
        {
          "category": "Generative AI",
          "tools": "An LLM API, embeddings, pgvector"
        },
        {
          "category": "MLOps",
          "tools": "MLflow, FastAPI, Docker, GitHub Actions"
        },
        {
          "category": "Version control",
          "tools": "Git and GitHub"
        }
      ],
      "buildLoop": [
        "Brief",
        "Design",
        "Build",
        "Test",
        "Review",
        "Publish"
      ]
    },
    "modules": [
      {
        "number": 1,
        "weeksRange": "Weeks 1–4",
        "title": "Python and Math Foundations",
        "tagline": "The programming and maths that every model rests on.",
        "outcome": "Write Python programs and apply core maths using NumPy.",
        "weeks": [
          {
            "code": "W01",
            "title": "Python essentials",
            "topics": [
              {
                "code": "1.1",
                "title": "Variables, types and control flow"
              },
              {
                "code": "1.2",
                "title": "Functions and modules"
              },
              {
                "code": "1.3",
                "title": "Lists, dictionaries and files"
              },
              {
                "code": "1.4",
                "title": "Jupyter, Git and virtual environments"
              }
            ],
            "lab": "Data clean-up script"
          },
          {
            "code": "W02",
            "title": "NumPy and computation",
            "topics": [
              {
                "code": "2.1",
                "title": "Arrays and indexing"
              },
              {
                "code": "2.2",
                "title": "Broadcasting"
              },
              {
                "code": "2.3",
                "title": "Vectorised operations"
              },
              {
                "code": "2.4",
                "title": "Simple plotting"
              }
            ],
            "lab": "Image as an array"
          },
          {
            "code": "W03",
            "title": "Linear algebra",
            "topics": [
              {
                "code": "3.1",
                "title": "Vectors and matrices"
              },
              {
                "code": "3.2",
                "title": "Dot products and multiplication"
              },
              {
                "code": "3.3",
                "title": "Eigenvalues in brief"
              },
              {
                "code": "3.4",
                "title": "Distance and similarity"
              }
            ],
            "lab": "Cosine similarity search"
          },
          {
            "code": "W04",
            "title": "Calculus and probability",
            "topics": [
              {
                "code": "4.1",
                "title": "Derivatives and gradients"
              },
              {
                "code": "4.2",
                "title": "Gradient descent"
              },
              {
                "code": "4.3",
                "title": "Probability and distributions"
              },
              {
                "code": "4.4",
                "title": "Bayes’ theorem"
              }
            ],
            "lab": "Gradient descent from scratch"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 01",
            "title": "Matrix Toolkit",
            "summary": "A small library of operations built from first principles.",
            "mustHave": [
              "Multiplication and transpose",
              "Similarity measures",
              "Checks against NumPy"
            ],
            "skills": "Python, linear algebra",
            "stretchGoal": "Speed comparison report"
          },
          {
            "code": "MINI PROJECT 02",
            "title": "Line Fitting from Scratch",
            "summary": "Fit a line to data using your own gradient descent.",
            "mustHave": [
              "Loss function and updates",
              "Loss curve plot",
              "Comparison with a library"
            ],
            "skills": "NumPy, calculus, plotting",
            "stretchGoal": "Multiple input features"
          }
        ]
      },
      {
        "number": 2,
        "weeksRange": "Weeks 5–8",
        "title": "Data Preparation and Analysis",
        "tagline": "Good models start with well-understood data.",
        "outcome": "Clean, explore and prepare real datasets for modelling.",
        "weeks": [
          {
            "code": "W05",
            "title": "pandas",
            "topics": [
              {
                "code": "5.1",
                "title": "Series and DataFrames"
              },
              {
                "code": "5.2",
                "title": "Selecting and filtering"
              },
              {
                "code": "5.3",
                "title": "Grouping and merging"
              },
              {
                "code": "5.4",
                "title": "Reading CSV, Excel and JSON"
              }
            ],
            "lab": "Explore a sales dataset"
          },
          {
            "code": "W06",
            "title": "Exploration and visualisation",
            "topics": [
              {
                "code": "6.1",
                "title": "Summary statistics"
              },
              {
                "code": "6.2",
                "title": "Matplotlib and Seaborn"
              },
              {
                "code": "6.3",
                "title": "Outliers and correlation"
              },
              {
                "code": "6.4",
                "title": "Telling a clear story"
              }
            ],
            "lab": "Visual data report"
          },
          {
            "code": "W07",
            "title": "Statistics for ML",
            "topics": [
              {
                "code": "7.1",
                "title": "Sampling and bias"
              },
              {
                "code": "7.2",
                "title": "Confidence intervals"
              },
              {
                "code": "7.3",
                "title": "Hypothesis tests"
              },
              {
                "code": "7.4",
                "title": "A/B testing basics"
              }
            ],
            "lab": "Analyse an experiment"
          },
          {
            "code": "W08",
            "title": "Data preparation",
            "topics": [
              {
                "code": "8.1",
                "title": "Missing values"
              },
              {
                "code": "8.2",
                "title": "Encoding and scaling"
              },
              {
                "code": "8.3",
                "title": "Feature engineering"
              },
              {
                "code": "8.4",
                "title": "SQL and data leakage"
              }
            ],
            "lab": "Prepare a model-ready table"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 03",
            "title": "Exploratory Analysis Report",
            "summary": "Turn a raw public dataset into findings.",
            "mustHave": [
              "Cleaning steps documented",
              "Charts with explanations",
              "Three clear conclusions"
            ],
            "skills": "pandas, Seaborn, statistics",
            "stretchGoal": "Interactive dashboard"
          },
          {
            "code": "MINI PROJECT 04",
            "title": "Data Cleaning Pipeline",
            "summary": "Reusable steps from raw files to clean data.",
            "mustHave": [
              "Validation checks",
              "Repeatable transformations",
              "Saved output and log"
            ],
            "skills": "pandas, SQL, testing",
            "stretchGoal": "Schedule it to run daily"
          }
        ]
      },
      {
        "number": 3,
        "weeksRange": "Weeks 9–12",
        "title": "Machine Learning",
        "tagline": "Train, compare and judge classical models.",
        "outcome": "Build and fairly evaluate supervised and unsupervised models.",
        "weeks": [
          {
            "code": "W09",
            "title": "Regression",
            "topics": [
              {
                "code": "9.1",
                "title": "The machine learning workflow"
              },
              {
                "code": "9.2",
                "title": "Linear and regularised regression"
              },
              {
                "code": "9.3",
                "title": "Train, validation and test splits"
              },
              {
                "code": "9.4",
                "title": "Regression metrics"
              }
            ],
            "lab": "Predict house prices"
          },
          {
            "code": "W10",
            "title": "Classification",
            "topics": [
              {
                "code": "10.1",
                "title": "Logistic regression"
              },
              {
                "code": "10.2",
                "title": "k-nearest neighbours and Naive Bayes"
              },
              {
                "code": "10.3",
                "title": "Decision trees"
              },
              {
                "code": "10.4",
                "title": "Precision, recall, F1 and ROC"
              }
            ],
            "lab": "Spam classifier"
          },
          {
            "code": "W11",
            "title": "Better models",
            "topics": [
              {
                "code": "11.1",
                "title": "Cross-validation"
              },
              {
                "code": "11.2",
                "title": "Hyperparameter tuning"
              },
              {
                "code": "11.3",
                "title": "Random forests and gradient boosting"
              },
              {
                "code": "11.4",
                "title": "scikit-learn pipelines"
              }
            ],
            "lab": "Tune a churn model"
          },
          {
            "code": "W12",
            "title": "Unsupervised learning",
            "topics": [
              {
                "code": "12.1",
                "title": "k-means and hierarchical clustering"
              },
              {
                "code": "12.2",
                "title": "PCA"
              },
              {
                "code": "12.3",
                "title": "Anomaly detection"
              },
              {
                "code": "12.4",
                "title": "Explaining model decisions"
              }
            ],
            "lab": "Customer segments"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 05",
            "title": "Price Prediction Model",
            "summary": "Estimate prices from property or product features.",
            "mustHave": [
              "Feature engineering",
              "Compare several models",
              "Error analysis"
            ],
            "skills": "scikit-learn, regression",
            "stretchGoal": "Simple web demo"
          },
          {
            "code": "MINI PROJECT 06",
            "title": "Loan Risk Classifier",
            "summary": "Flag risky applications in a public dataset.",
            "mustHave": [
              "Handle class imbalance",
              "Choose a sensible threshold",
              "Explain predictions"
            ],
            "skills": "Classification, evaluation",
            "stretchGoal": "Fairness check across groups"
          }
        ]
      },
      {
        "number": 4,
        "weeksRange": "Weeks 13–16",
        "title": "Deep Learning",
        "tagline": "Build neural networks with PyTorch.",
        "outcome": "Train, debug and improve neural networks.",
        "weeks": [
          {
            "code": "W13",
            "title": "Neural network basics",
            "topics": [
              {
                "code": "13.1",
                "title": "Neurons and activations"
              },
              {
                "code": "13.2",
                "title": "Loss functions"
              },
              {
                "code": "13.3",
                "title": "Backpropagation"
              },
              {
                "code": "13.4",
                "title": "Building a network in NumPy"
              }
            ],
            "lab": "Classify handwritten digits"
          },
          {
            "code": "W14",
            "title": "PyTorch",
            "topics": [
              {
                "code": "14.1",
                "title": "Tensors and autograd"
              },
              {
                "code": "14.2",
                "title": "Datasets and data loaders"
              },
              {
                "code": "14.3",
                "title": "Training and validation loops"
              },
              {
                "code": "14.4",
                "title": "Using a GPU"
              }
            ],
            "lab": "Rebuild the digit model"
          },
          {
            "code": "W15",
            "title": "Training well",
            "topics": [
              {
                "code": "15.1",
                "title": "Optimisers and learning rates"
              },
              {
                "code": "15.2",
                "title": "Overfitting and regularisation"
              },
              {
                "code": "15.3",
                "title": "Batch normalisation"
              },
              {
                "code": "15.4",
                "title": "Experiment tracking with MLflow"
              }
            ],
            "lab": "Compare training runs"
          },
          {
            "code": "W16",
            "title": "Convolutional networks",
            "topics": [
              {
                "code": "16.1",
                "title": "Convolution and pooling"
              },
              {
                "code": "16.2",
                "title": "Image augmentation"
              },
              {
                "code": "16.3",
                "title": "Transfer learning"
              },
              {
                "code": "16.4",
                "title": "Error analysis"
              }
            ],
            "lab": "Fine-tune an image model"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 07",
            "title": "Image Classifier",
            "summary": "Recognise categories in photographs.",
            "mustHave": [
              "Data augmentation",
              "Transfer learning",
              "Confusion matrix review"
            ],
            "skills": "PyTorch, CNNs",
            "stretchGoal": "Run it in a web app"
          },
          {
            "code": "MINI PROJECT 08",
            "title": "Sequence Forecaster",
            "summary": "Predict the next values in a time series.",
            "mustHave": [
              "Sensible data splits",
              "Baseline comparison",
              "Forecast charts"
            ],
            "skills": "PyTorch, time series",
            "stretchGoal": "Try a Transformer model"
          }
        ]
      },
      {
        "number": 5,
        "weeksRange": "Weeks 17–20",
        "title": "Language, Vision and Generative AI",
        "tagline": "Work with text, images and large language models.",
        "outcome": "Build applications on pretrained models and retrieval.",
        "weeks": [
          {
            "code": "W17",
            "title": "Natural language processing",
            "topics": [
              {
                "code": "17.1",
                "title": "Text cleaning and tokens"
              },
              {
                "code": "17.2",
                "title": "Embeddings"
              },
              {
                "code": "17.3",
                "title": "Sentiment and classification"
              },
              {
                "code": "17.4",
                "title": "Sequence models in brief"
              }
            ],
            "lab": "Review sentiment model"
          },
          {
            "code": "W18",
            "title": "Transformers",
            "topics": [
              {
                "code": "18.1",
                "title": "Attention"
              },
              {
                "code": "18.2",
                "title": "Encoder and decoder models"
              },
              {
                "code": "18.3",
                "title": "Hugging Face pipelines"
              },
              {
                "code": "18.4",
                "title": "Fine-tuning a small model"
              }
            ],
            "lab": "Fine-tune a text classifier"
          },
          {
            "code": "W19",
            "title": "Computer vision in practice",
            "topics": [
              {
                "code": "19.1",
                "title": "Object detection"
              },
              {
                "code": "19.2",
                "title": "Segmentation"
              },
              {
                "code": "19.3",
                "title": "OpenCV basics"
              },
              {
                "code": "19.4",
                "title": "Privacy in image data"
              }
            ],
            "lab": "Detect objects in photos"
          },
          {
            "code": "W20",
            "title": "Large language models",
            "topics": [
              {
                "code": "20.1",
                "title": "Prompt design"
              },
              {
                "code": "20.2",
                "title": "LLM APIs and structured output"
              },
              {
                "code": "20.3",
                "title": "Retrieval (RAG)"
              },
              {
                "code": "20.4",
                "title": "Evaluating answers"
              }
            ],
            "lab": "Question answering over notes"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 09",
            "title": "Support Ticket Classifier",
            "summary": "Route messages by topic and urgency.",
            "mustHave": [
              "Fine-tuned text model",
              "Confidence scores",
              "Human review of unsure cases"
            ],
            "skills": "Transformers, NLP",
            "stretchGoal": "Draft reply suggestions"
          },
          {
            "code": "MINI PROJECT 10",
            "title": "Document Q&A Assistant",
            "summary": "Answer questions from your own documents.",
            "mustHave": [
              "Indexing and retrieval",
              "Answers that cite sources",
              "Says when it does not know"
            ],
            "skills": "Embeddings, RAG, LLM APIs",
            "stretchGoal": "Accuracy test set"
          }
        ]
      },
      {
        "number": 6,
        "weeksRange": "Weeks 21–24",
        "title": "MLOps and Responsible AI",
        "tagline": "Take models from notebook to production.",
        "outcome": "Deploy, monitor and document a model responsibly.",
        "weeks": [
          {
            "code": "W21",
            "title": "Serving models",
            "topics": [
              {
                "code": "21.1",
                "title": "Saving and versioning models"
              },
              {
                "code": "21.2",
                "title": "FastAPI prediction service"
              },
              {
                "code": "21.3",
                "title": "Input validation"
              },
              {
                "code": "21.4",
                "title": "Batch and real-time inference"
              }
            ],
            "lab": "Serve a trained model"
          },
          {
            "code": "W22",
            "title": "Delivery pipelines",
            "topics": [
              {
                "code": "22.1",
                "title": "Project structure and tests"
              },
              {
                "code": "22.2",
                "title": "Docker"
              },
              {
                "code": "22.3",
                "title": "CI/CD with GitHub Actions"
              },
              {
                "code": "22.4",
                "title": "Cloud deployment"
              }
            ],
            "lab": "Automate a deployment"
          },
          {
            "code": "W23",
            "title": "Monitoring",
            "topics": [
              {
                "code": "23.1",
                "title": "Data and model drift"
              },
              {
                "code": "23.2",
                "title": "Logging and alerts"
              },
              {
                "code": "23.3",
                "title": "Retraining strategy"
              },
              {
                "code": "23.4",
                "title": "Cost and latency"
              }
            ],
            "lab": "Drift report"
          },
          {
            "code": "W24",
            "title": "Responsible AI and proposal",
            "topics": [
              {
                "code": "24.1",
                "title": "Bias and fairness"
              },
              {
                "code": "24.2",
                "title": "Explainability"
              },
              {
                "code": "24.3",
                "title": "Privacy and security"
              },
              {
                "code": "24.4",
                "title": "Model cards and final project proposal"
              }
            ],
            "lab": "Write a model card"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 11",
            "title": "Model Serving API",
            "summary": "Make a trained model usable by other software.",
            "mustHave": [
              "Documented prediction endpoint",
              "Input checks and tests",
              "Docker deployment"
            ],
            "skills": "FastAPI, Docker, testing",
            "stretchGoal": "Automated retraining"
          },
          {
            "code": "MINI PROJECT 12",
            "title": "Model Health Monitor",
            "summary": "Watch a deployed model and report problems.",
            "mustHave": [
              "Track inputs and predictions",
              "Detect drift",
              "Alert with a clear report"
            ],
            "skills": "MLOps, statistics",
            "stretchGoal": "Dashboard over time"
          }
        ]
      }
    ],
    "finalProject": {
      "note": "Choose one. You may propose your own if it has a real dataset, a measured baseline, an API, tests and a live deployment.",
      "options": [
        {
          "option": "OPTION A",
          "title": "Customer Churn System",
          "summary": "Predict who may leave and help teams act.",
          "deliverables": [
            "Data pipeline and model",
            "Explanations for each score",
            "Dashboard and API"
          ],
          "stack": "scikit-learn · FastAPI · Docker"
        },
        {
          "option": "OPTION B",
          "title": "Recommendation Engine",
          "summary": "Suggest products or content to each user.",
          "deliverables": [
            "Baseline and improved models",
            "Offline evaluation",
            "Recommendation API"
          ],
          "stack": "Python · PostgreSQL · FastAPI"
        },
        {
          "option": "OPTION C",
          "title": "Visual Quality Inspector",
          "summary": "Spot defects in product images.",
          "deliverables": [
            "Trained image model",
            "Upload and review screen",
            "Error analysis report"
          ],
          "stack": "PyTorch · OpenCV · FastAPI"
        },
        {
          "option": "OPTION D",
          "title": "Domain Assistant",
          "summary": "Answer questions for one field from trusted sources.",
          "deliverables": [
            "Retrieval with citations",
            "Safety and privacy checks",
            "Measured answer quality"
          ],
          "stack": "LLM API · pgvector · Docker"
        }
      ]
    },
    "milestones": {
      "milestones": [
        {
          "timing": "Week 24",
          "phase": "Problem, users, data source, success measure and baseline plan.",
          "detail": "Core build"
        },
        {
          "timing": "Week 25, days 1–3",
          "phase": "Data pipeline, baseline model and first evaluation.",
          "detail": "Complete features"
        },
        {
          "timing": "Week 25, days 4–7",
          "phase": "Improved model, API and a simple interface.",
          "detail": "Harden and deploy"
        },
        {
          "timing": "Week 26, days 1–4",
          "phase": "Tests, Docker, model card, monitoring and live deployment.",
          "detail": "Demo day"
        },
        {
          "timing": "Week 26, days 5–7",
          "phase": "10-minute demonstration, code walkthrough and questions.",
          "detail": ""
        }
      ],
      "rubric": [
        {
          "label": "Working features",
          "weight": 25
        },
        {
          "label": "Code quality and structure",
          "weight": 20
        },
        {
          "label": "Data preparation and model design",
          "weight": 15
        },
        {
          "label": "Evaluation and testing",
          "weight": 15
        },
        {
          "label": "Deployment and documentation",
          "weight": 15
        },
        {
          "label": "Presentation",
          "weight": 10
        }
      ]
    },
    "internship": {
      "tracks": [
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
      "practise": [
        {
          "skill": "Teamwork",
          "detail": "Git branches, pull requests and code review"
        },
        {
          "skill": "Planning",
          "detail": "Breaking a feature into small tasks and estimating them"
        },
        {
          "skill": "Communication",
          "detail": "Weekly demos and short written updates"
        },
        {
          "skill": "Delivery",
          "detail": "Testing, documentation and deployment"
        }
      ],
      "howToJoin": [
        "Finish course",
        "Apply",
        "Review",
        "Selection",
        "Onboarding"
      ],
      "note": "For internship duration, mode, start dates, eligibility and terms, contact Gravit at gravit.agency."
    },
    "workPlan": {
      "stages": [
        {
          "step": "01",
          "title": "Team tools, Git workflow, coding standards and project brief.",
          "detail": "Guided tasks",
          "output": "Setup complete"
        },
        {
          "step": "02",
          "title": "Small features and bug fixes, each reviewed by a mentor.",
          "detail": "Team project",
          "output": "Merged pull requests"
        },
        {
          "step": "03",
          "title": "Plan and build a product in a small team with weekly demos.",
          "detail": "Delivery and review",
          "output": "Working release"
        },
        {
          "step": "04",
          "title": "Documentation, handover, final demo and mentor feedback.",
          "detail": "",
          "output": "Final report"
        }
      ],
      "evaluation": [
        {
          "label": "Task delivery",
          "weight": 30
        },
        {
          "label": "Code quality",
          "weight": 25
        },
        {
          "label": "Teamwork and communication",
          "weight": 20
        },
        {
          "label": "Documentation",
          "weight": 15
        },
        {
          "label": "Final presentation",
          "weight": 10
        }
      ]
    },
    "certification": {
      "courseRequirements": [
        {
          "label": "Attendance",
          "detail": "Meet the attendance requirement of the batch"
        },
        {
          "label": "Mini projects",
          "detail": "Submit the required mini projects for review"
        },
        {
          "label": "Final project",
          "detail": "Pass the assessment based on the final project rubric"
        },
        {
          "label": "Demo",
          "detail": "Final project presented and explained"
        }
      ],
      "internshipRequirements": [
        {
          "label": "Participation",
          "detail": "Meet the attendance requirement of the internship"
        },
        {
          "label": "Tasks",
          "detail": "Complete the assigned tasks and team project"
        },
        {
          "label": "Evaluation",
          "detail": "Pass the internship evaluation"
        },
        {
          "label": "Handover",
          "detail": "Final report and demonstration submitted"
        }
      ],
      "issuanceFlow": [
        "Check requirements",
        "Mentor sign-off",
        "Assign ID",
        "Issue",
        "Verify"
      ],
      "note": "Each certificate carries the learner’s name, program, dates, a unique ID for verification and an authorised signature."
    },
    "career": {
      "cards": [
        {
          "eyebrow": "PORTFOLIO",
          "title": "GitHub profile",
          "detail": "Pin your best projects, each with a clear README, screenshots and a live link. PROFILE Professional presence"
        },
        {
          "eyebrow": "RÉSUMÉ",
          "title": "One page, evidence first",
          "detail": "List skills you can demonstrate and the projects that prove them. INTERVIEW Mock practice"
        },
        {
          "eyebrow": "PROFILE",
          "title": "Professional presence",
          "detail": ""
        },
        {
          "eyebrow": "INTERVIEW",
          "title": "Mock practice",
          "detail": ""
        }
      ],
      "interviewTopics": [
        {
          "area": "Maths",
          "items": "Probability, statistics, linear algebra"
        },
        {
          "area": "Data",
          "items": "Cleaning, leakage, SQL joins"
        },
        {
          "area": "Machine learning",
          "items": "Bias and variance, metrics, validation"
        },
        {
          "area": "Deep learning",
          "items": "Backpropagation, CNNs, Transformers"
        },
        {
          "area": "Production",
          "items": "Deployment, drift, responsible AI"
        }
      ]
    },
    "gettingReady": {
      "checklist": [
        "A laptop with Windows, macOS or Linux (8 GB RAM recommended)",
        "A stable internet connection",
        "Python and VS Code installed",
        "Git installed and a GitHub account created",
        "A fixed weekly study slot"
      ],
      "habits": [
        "Type the code yourself instead of copying it",
        "Read the full error message before searching",
        "Commit small changes often",
        "Explain your solution to someone else",
        "Use AI tools to learn, and be able to explain every line you submit"
      ]
    },
    "icon": "/assets/certificates/ai-machine-learning.png",
    "duration": "6 Months",
    "weeksCount": 26,
    "modulesCount": 6,
    "miniProjectsCount": 12,
    "finalProjectsCount": 1
  },
  {
    "slug": "gen-ai-agents",
    "code": "GRV-TRK-07",
    "category": "AI & Data",
    "title": "Gen AI & AI Agents",
    "subtitle": "From first line of code to deployed, AI-powered applications.",
    "stats": [
      {
        "value": "6",
        "label": "months"
      },
      {
        "value": "26",
        "label": "weeks"
      },
      {
        "value": "6",
        "label": "modules"
      },
      {
        "value": "12",
        "label": "mini projects"
      },
      {
        "value": "1",
        "label": "final project"
      }
    ],
    "brochure": {
      "pages": 24,
      "darkUrl": "/brochures/dark/gen-ai-agents.pdf",
      "printUrl": "/brochures/print/gen-ai-agents-print.pdf",
      "darkSizeMb": 1.7,
      "printSizeMb": 1.7,
      "darkCover": "/assets/brochures/gen-ai-agents-dark.webp",
      "printCover": "/assets/brochures/gen-ai-agents-print.webp"
    },
    "plan": {
      "heading": "The course plan",
      "lead": "A 6-month path for beginners. No earlier programming experience is assumed. Each module builds on the one before and ends in two working projects. Python and AI Foundations",
      "items": [
        {
          "title": "Python and AI Foundations",
          "summary": "Write Python services that call APIs and handle data reliably.",
          "weeks": "Weeks 1–4"
        },
        {
          "title": "LLMs and Prompt Engineering",
          "summary": "Design, test and version prompts for real tasks.",
          "weeks": "Weeks 5–8"
        },
        {
          "title": "Retrieval-Augmented Generation",
          "summary": "Build and evaluate a retrieval system that cites evidence.",
          "weeks": "Weeks 9–12"
        },
        {
          "title": "AI Agents",
          "summary": "Build an agent with tools, memory and clear limits.",
          "weeks": "Weeks 13–16"
        },
        {
          "title": "Multi-agent Systems and Automation",
          "summary": "Design workflows that are reliable and reviewable.",
          "weeks": "Weeks 17–20"
        },
        {
          "title": "Production, Safety and LLMOps",
          "summary": "Deploy, evaluate and protect an AI application.",
          "weeks": "Weeks 21–24"
        },
        {
          "title": "Final Project",
          "summary": "Plan, build, test, deploy and present one complete product.",
          "weeks": "Weeks 25–26"
        }
      ],
      "learnerPath": [
        "Course",
        "Final project",
        "Course certificate",
        "Internship",
        "Internship certificate"
      ]
    },
    "delivery": {
      "note": "Suggested pace: 9–10 hours a week. Adjust it to your batch timetable.",
      "weeklyRhythm": [
        {
          "hours": "3 HOURS",
          "phase": "Learn",
          "detail": "Two concept sessions with live coding"
        },
        {
          "hours": "2 HOURS",
          "phase": "Practise",
          "detail": "Guided lab on the week’s topics"
        },
        {
          "hours": "3 HOURS",
          "phase": "Build",
          "detail": "Mini project work"
        },
        {
          "hours": "1–2 HOURS",
          "phase": "Review",
          "detail": "Quiz, code review and doubt clearing"
        }
      ],
      "toolkit": [
        {
          "category": "Language",
          "tools": "Python 3, current stable release"
        },
        {
          "category": "Editor",
          "tools": "VS Code, Jupyter"
        },
        {
          "category": "Models",
          "tools": "LLM APIs and open models"
        },
        {
          "category": "Retrieval",
          "tools": "Embeddings, pgvector, Chroma"
        },
        {
          "category": "Agent tools",
          "tools": "LangGraph, LlamaIndex, MCP"
        },
        {
          "category": "Back end",
          "tools": "FastAPI, Pydantic, httpx"
        },
        {
          "category": "Quality",
          "tools": "pytest, evaluation sets, tracing"
        },
        {
          "category": "Delivery",
          "tools": "Git, Docker, GitHub Actions, a cloud host"
        }
      ],
      "buildLoop": [
        "Brief",
        "Design",
        "Build",
        "Test",
        "Review",
        "Publish"
      ]
    },
    "modules": [
      {
        "number": 1,
        "weeksRange": "Weeks 1–4",
        "title": "Python and AI Foundations",
        "tagline": "The programming and concepts behind modern AI apps.",
        "outcome": "Write Python services that call APIs and handle data reliably.",
        "weeks": [
          {
            "code": "W01",
            "title": "Python essentials",
            "topics": [
              {
                "code": "1.1",
                "title": "Variables, types and control flow"
              },
              {
                "code": "1.2",
                "title": "Functions and modules"
              },
              {
                "code": "1.3",
                "title": "Lists, dictionaries and files"
              },
              {
                "code": "1.4",
                "title": "Git and virtual environments"
              }
            ],
            "lab": "Command-line note organiser"
          },
          {
            "code": "W02",
            "title": "APIs and async Python",
            "topics": [
              {
                "code": "2.1",
                "title": "HTTP and JSON"
              },
              {
                "code": "2.2",
                "title": "Calling APIs with httpx"
              },
              {
                "code": "2.3",
                "title": "async and await"
              },
              {
                "code": "2.4",
                "title": "Secrets and error handling"
              }
            ],
            "lab": "Fetch data from several APIs"
          },
          {
            "code": "W03",
            "title": "Data and validation",
            "topics": [
              {
                "code": "3.1",
                "title": "Type hints"
              },
              {
                "code": "3.2",
                "title": "Pydantic models"
              },
              {
                "code": "3.3",
                "title": "SQL basics"
              },
              {
                "code": "3.4",
                "title": "Logging and testing with pytest"
              }
            ],
            "lab": "Validated data loader"
          },
          {
            "code": "W04",
            "title": "How AI models work",
            "topics": [
              {
                "code": "4.1",
                "title": "Machine learning in brief"
              },
              {
                "code": "4.2",
                "title": "Neural networks and Transformers"
              },
              {
                "code": "4.3",
                "title": "Tokens and embeddings"
              },
              {
                "code": "4.4",
                "title": "Strengths and limits"
              }
            ],
            "lab": "Explore a tokenizer"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 01",
            "title": "Smart Data Collector",
            "summary": "Gather information from APIs into a clean store.",
            "mustHave": [
              "Concurrent requests",
              "Validation and retries",
              "Saved to a database"
            ],
            "skills": "Python, async, Pydantic",
            "stretchGoal": "Scheduled daily run"
          },
          {
            "code": "MINI PROJECT 02",
            "title": "Command-line Chatbot",
            "summary": "A terminal assistant built on an LLM API.",
            "mustHave": [
              "Conversation history",
              "Clear error handling",
              "Token usage shown"
            ],
            "skills": "APIs, Python, secrets",
            "stretchGoal": "Switchable personalities"
          }
        ]
      },
      {
        "number": 2,
        "weeksRange": "Weeks 5–8",
        "title": "LLMs and Prompt Engineering",
        "tagline": "Get dependable results from language models.",
        "outcome": "Design, test and version prompts for real tasks.",
        "weeks": [
          {
            "code": "W05",
            "title": "Working with LLM APIs",
            "topics": [
              {
                "code": "5.1",
                "title": "Messages and roles"
              },
              {
                "code": "5.2",
                "title": "Context windows"
              },
              {
                "code": "5.3",
                "title": "Sampling settings"
              },
              {
                "code": "5.4",
                "title": "Streaming and cost"
              }
            ],
            "lab": "Streaming chat client"
          },
          {
            "code": "W06",
            "title": "Prompt design",
            "topics": [
              {
                "code": "6.1",
                "title": "Clear instructions"
              },
              {
                "code": "6.2",
                "title": "Examples and format control"
              },
              {
                "code": "6.3",
                "title": "Breaking tasks into steps"
              },
              {
                "code": "6.4",
                "title": "Common failure patterns"
              }
            ],
            "lab": "Improve a weak prompt"
          },
          {
            "code": "W07",
            "title": "Structured output",
            "topics": [
              {
                "code": "7.1",
                "title": "JSON schemas"
              },
              {
                "code": "7.2",
                "title": "Validation and repair"
              },
              {
                "code": "7.3",
                "title": "Classification and extraction"
              },
              {
                "code": "7.4",
                "title": "Prompt versioning"
              }
            ],
            "lab": "Extract fields from invoices"
          },
          {
            "code": "W08",
            "title": "Multimodal and testing",
            "topics": [
              {
                "code": "8.1",
                "title": "Images and documents as input"
              },
              {
                "code": "8.2",
                "title": "Building test sets"
              },
              {
                "code": "8.3",
                "title": "Comparing models"
              },
              {
                "code": "8.4",
                "title": "Measuring accuracy"
              }
            ],
            "lab": "Prompt evaluation sheet"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 03",
            "title": "Content Assistant",
            "summary": "Draft and rewrite text to a chosen style.",
            "mustHave": [
              "Templates for tasks",
              "Tone and length controls",
              "Human review before use"
            ],
            "skills": "Prompting, streaming",
            "stretchGoal": "Compare two models"
          },
          {
            "code": "MINI PROJECT 04",
            "title": "Document Extractor",
            "summary": "Turn documents into structured records.",
            "mustHave": [
              "Schema-based output",
              "Validation and flags",
              "Export to CSV"
            ],
            "skills": "Structured output, Pydantic",
            "stretchGoal": "Handle scanned images"
          }
        ]
      },
      {
        "number": 3,
        "weeksRange": "Weeks 9–12",
        "title": "Retrieval-Augmented Generation",
        "tagline": "Give models your knowledge with sources.",
        "outcome": "Build and evaluate a retrieval system that cites evidence.",
        "weeks": [
          {
            "code": "W09",
            "title": "Embeddings and vector search",
            "topics": [
              {
                "code": "9.1",
                "title": "Similarity search"
              },
              {
                "code": "9.2",
                "title": "Embedding models"
              },
              {
                "code": "9.3",
                "title": "pgvector and Chroma"
              },
              {
                "code": "9.4",
                "title": "Metadata filtering"
              }
            ],
            "lab": "Semantic search over notes"
          },
          {
            "code": "W10",
            "title": "Preparing documents",
            "topics": [
              {
                "code": "10.1",
                "title": "Loading PDFs and web pages"
              },
              {
                "code": "10.2",
                "title": "Cleaning text"
              },
              {
                "code": "10.3",
                "title": "Chunking strategies"
              },
              {
                "code": "10.4",
                "title": "Updating an index"
              }
            ],
            "lab": "Document ingestion pipeline"
          },
          {
            "code": "W11",
            "title": "Better retrieval",
            "topics": [
              {
                "code": "11.1",
                "title": "Keyword and hybrid search"
              },
              {
                "code": "11.2",
                "title": "Reranking"
              },
              {
                "code": "11.3",
                "title": "Query rewriting"
              },
              {
                "code": "11.4",
                "title": "Citations"
              }
            ],
            "lab": "Improve search results"
          },
          {
            "code": "W12",
            "title": "Evaluating RAG",
            "topics": [
              {
                "code": "12.1",
                "title": "Retrieval metrics"
              },
              {
                "code": "12.2",
                "title": "Faithfulness of answers"
              },
              {
                "code": "12.3",
                "title": "Test questions"
              },
              {
                "code": "12.4",
                "title": "Failure analysis"
              }
            ],
            "lab": "Score your pipeline"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 05",
            "title": "Knowledge Base Chatbot",
            "summary": "Answer questions from a set of documents.",
            "mustHave": [
              "Upload and index files",
              "Answers with citations",
              "Says when it does not know"
            ],
            "skills": "RAG, pgvector, FastAPI",
            "stretchGoal": "Per-user document access"
          },
          {
            "code": "MINI PROJECT 06",
            "title": "Semantic Search Engine",
            "summary": "Find content by meaning, not only words.",
            "mustHave": [
              "Hybrid search",
              "Filters and ranking",
              "Simple web interface"
            ],
            "skills": "Embeddings, reranking",
            "stretchGoal": "Feedback to improve ranking"
          }
        ]
      },
      {
        "number": 4,
        "weeksRange": "Weeks 13–16",
        "title": "AI Agents",
        "tagline": "Let models use tools and complete tasks.",
        "outcome": "Build an agent with tools, memory and clear limits.",
        "weeks": [
          {
            "code": "W13",
            "title": "Tool calling",
            "topics": [
              {
                "code": "13.1",
                "title": "Defining tools"
              },
              {
                "code": "13.2",
                "title": "Validating arguments"
              },
              {
                "code": "13.3",
                "title": "Handling tool errors"
              },
              {
                "code": "13.4",
                "title": "Permissions"
              }
            ],
            "lab": "Calculator and weather tools"
          },
          {
            "code": "W14",
            "title": "Agent loops and planning",
            "topics": [
              {
                "code": "14.1",
                "title": "Reason and act cycle"
              },
              {
                "code": "14.2",
                "title": "Task planning"
              },
              {
                "code": "14.3",
                "title": "Stopping conditions"
              },
              {
                "code": "14.4",
                "title": "Build a loop from scratch"
              }
            ],
            "lab": "Minimal agent"
          },
          {
            "code": "W15",
            "title": "Memory and state",
            "topics": [
              {
                "code": "15.1",
                "title": "Short-term and long-term memory"
              },
              {
                "code": "15.2",
                "title": "Summarising context"
              },
              {
                "code": "15.3",
                "title": "Saving progress"
              },
              {
                "code": "15.4",
                "title": "Resuming tasks"
              }
            ],
            "lab": "Assistant that remembers"
          },
          {
            "code": "W16",
            "title": "Frameworks and protocols",
            "topics": [
              {
                "code": "16.1",
                "title": "LangGraph workflows"
              },
              {
                "code": "16.2",
                "title": "LlamaIndex"
              },
              {
                "code": "16.3",
                "title": "Model Context Protocol (MCP)"
              },
              {
                "code": "16.4",
                "title": "When not to use an agent"
              }
            ],
            "lab": "Build an MCP tool server"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 07",
            "title": "Personal Task Agent",
            "summary": "Plan and carry out everyday tasks with tools.",
            "mustHave": [
              "At least three tools",
              "Asks before acting",
              "Visible step log"
            ],
            "skills": "Tool calling, agent loop",
            "stretchGoal": "Connect a calendar"
          },
          {
            "code": "MINI PROJECT 08",
            "title": "Data Analyst Agent",
            "summary": "Answer questions about a dataset.",
            "mustHave": [
              "Query data safely",
              "Charts and explanations",
              "Read-only access"
            ],
            "skills": "Agents, SQL, guardrails",
            "stretchGoal": "Suggest follow-up questions"
          }
        ]
      },
      {
        "number": 5,
        "weeksRange": "Weeks 17–20",
        "title": "Multi-agent Systems and Automation",
        "tagline": "Coordinate steps, agents and people.",
        "outcome": "Design workflows that are reliable and reviewable.",
        "weeks": [
          {
            "code": "W17",
            "title": "Orchestration patterns",
            "topics": [
              {
                "code": "17.1",
                "title": "Chaining and routing"
              },
              {
                "code": "17.2",
                "title": "Parallel work"
              },
              {
                "code": "17.3",
                "title": "Orchestrator and workers"
              },
              {
                "code": "17.4",
                "title": "Reviewer loops"
              }
            ],
            "lab": "Writer and reviewer pair"
          },
          {
            "code": "W18",
            "title": "Workflow automation",
            "topics": [
              {
                "code": "18.1",
                "title": "Webhooks and triggers"
              },
              {
                "code": "18.2",
                "title": "Queues and schedules"
              },
              {
                "code": "18.3",
                "title": "Retries and idempotency"
              },
              {
                "code": "18.4",
                "title": "Connecting business tools"
              }
            ],
            "lab": "Email triage workflow"
          },
          {
            "code": "W19",
            "title": "Human in the loop",
            "topics": [
              {
                "code": "19.1",
                "title": "Approval steps"
              },
              {
                "code": "19.2",
                "title": "Confidence and escalation"
              },
              {
                "code": "19.3",
                "title": "Audit trails"
              },
              {
                "code": "19.4",
                "title": "User experience"
              }
            ],
            "lab": "Add approvals to a workflow"
          },
          {
            "code": "W20",
            "title": "Open and fine-tuned models",
            "topics": [
              {
                "code": "20.1",
                "title": "Running open models locally"
              },
              {
                "code": "20.2",
                "title": "When to fine-tune"
              },
              {
                "code": "20.3",
                "title": "Preparing training data"
              },
              {
                "code": "20.4",
                "title": "Comparing quality and cost"
              }
            ],
            "lab": "Fine-tuning experiment"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 09",
            "title": "Research Team Agents",
            "summary": "Several agents that produce a sourced brief.",
            "mustHave": [
              "Planner, researcher and reviewer",
              "Sources for every claim",
              "Run limits"
            ],
            "skills": "Orchestration, LangGraph",
            "stretchGoal": "Compare with a single agent"
          },
          {
            "code": "MINI PROJECT 10",
            "title": "Lead Handling Automator",
            "summary": "Sort enquiries and draft replies.",
            "mustHave": [
              "Webhook intake",
              "Priority and category",
              "Human approval before sending"
            ],
            "skills": "Automation, LLM APIs",
            "stretchGoal": "Response time dashboard"
          }
        ]
      },
      {
        "number": 6,
        "weeksRange": "Weeks 21–24",
        "title": "Production, Safety and LLMOps",
        "tagline": "Ship AI systems people can rely on.",
        "outcome": "Deploy, evaluate and protect an AI application.",
        "weeks": [
          {
            "code": "W21",
            "title": "Serving AI apps",
            "topics": [
              {
                "code": "21.1",
                "title": "FastAPI back end"
              },
              {
                "code": "21.2",
                "title": "Simple web interface"
              },
              {
                "code": "21.3",
                "title": "Docker and cloud deployment"
              },
              {
                "code": "21.4",
                "title": "Caching and rate limits"
              }
            ],
            "lab": "Deploy an earlier project"
          },
          {
            "code": "W22",
            "title": "Evaluation and observability",
            "topics": [
              {
                "code": "22.1",
                "title": "Automated test suites"
              },
              {
                "code": "22.2",
                "title": "Tracing agent steps"
              },
              {
                "code": "22.3",
                "title": "User feedback"
              },
              {
                "code": "22.4",
                "title": "Regression checks"
              }
            ],
            "lab": "Tracing and test dashboard"
          },
          {
            "code": "W23",
            "title": "Safety and security",
            "topics": [
              {
                "code": "23.1",
                "title": "Prompt injection"
              },
              {
                "code": "23.2",
                "title": "Data privacy"
              },
              {
                "code": "23.3",
                "title": "Guardrails and sandboxing"
              },
              {
                "code": "23.4",
                "title": "Least-privilege tools"
              }
            ],
            "lab": "Attack and harden your agent"
          },
          {
            "code": "W24",
            "title": "Cost and proposal",
            "topics": [
              {
                "code": "24.1",
                "title": "Latency and token budgets"
              },
              {
                "code": "24.2",
                "title": "Model choice and routing"
              },
              {
                "code": "24.3",
                "title": "Monitoring and incidents"
              },
              {
                "code": "24.4",
                "title": "Final project proposal"
              }
            ],
            "lab": "Cost report"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 11",
            "title": "Agent Evaluation Kit",
            "summary": "Test an agent and report its weaknesses.",
            "mustHave": [
              "Task test set",
              "Pass rate, cost and latency",
              "Comparison between versions"
            ],
            "skills": "Evaluation, tracing",
            "stretchGoal": "Run in CI"
          },
          {
            "code": "MINI PROJECT 12",
            "title": "Guarded Assistant",
            "summary": "A deployed assistant with safety controls.",
            "mustHave": [
              "Input and output checks",
              "Approval for risky actions",
              "Audit log"
            ],
            "skills": "Safety, Docker, FastAPI",
            "stretchGoal": "Automated attack tests"
          }
        ]
      }
    ],
    "finalProject": {
      "note": "Choose one. You may propose your own if it uses retrieval or tools, has a measured evaluation, safety checks and a live deployment.",
      "options": [
        {
          "option": "OPTION A",
          "title": "Customer Support Agent",
          "summary": "Resolve common questions and hand over hard ones.",
          "deliverables": [
            "Answers with sources",
            "Order or ticket tools",
            "Escalation to a person"
          ],
          "stack": "LangGraph · pgvector · FastAPI"
        },
        {
          "option": "OPTION B",
          "title": "Research Assistant",
          "summary": "Turn a question into a sourced report.",
          "deliverables": [
            "Planning and search steps",
            "Citations and review",
            "Saved research history"
          ],
          "stack": "Agents · RAG · Docker"
        },
        {
          "option": "OPTION C",
          "title": "Business Workflow Agent",
          "summary": "Run a multi-step process from start to finish.",
          "deliverables": [
            "Triggers and integrations",
            "Approvals and audit trail",
            "Retries and run history"
          ],
          "stack": "FastAPI · queues · MCP"
        },
        {
          "option": "OPTION D",
          "title": "Code Review Assistant",
          "summary": "Comment on pull requests with useful findings.",
          "deliverables": [
            "Reads changes and context",
            "Explains each finding",
            "Measured false alarms"
          ],
          "stack": "LLM API · GitHub · Docker"
        }
      ]
    },
    "milestones": {
      "milestones": [
        {
          "timing": "Week 24",
          "phase": "Problem, users, tools and data needed, success measure and risks.",
          "detail": "Core build"
        },
        {
          "timing": "Week 25, days 1–3",
          "phase": "Retrieval or tools, the main agent flow and a first test set.",
          "detail": "Complete features"
        },
        {
          "timing": "Week 25, days 4–7",
          "phase": "Remaining features, approvals and error handling.",
          "detail": "Harden and deploy"
        },
        {
          "timing": "Week 26, days 1–4",
          "phase": "Evaluation, safety checks, documentation and live deployment.",
          "detail": "Demo day"
        },
        {
          "timing": "Week 26, days 5–7",
          "phase": "10-minute demonstration, code walkthrough and questions.",
          "detail": ""
        }
      ],
      "rubric": [
        {
          "label": "Working features",
          "weight": 25
        },
        {
          "label": "Code quality and structure",
          "weight": 20
        },
        {
          "label": "Agent and retrieval design",
          "weight": 15
        },
        {
          "label": "Evaluation and safety",
          "weight": 15
        },
        {
          "label": "Deployment and documentation",
          "weight": 15
        },
        {
          "label": "Presentation",
          "weight": 10
        }
      ]
    },
    "internship": {
      "tracks": [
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
      "practise": [
        {
          "skill": "Teamwork",
          "detail": "Git branches, pull requests and code review"
        },
        {
          "skill": "Planning",
          "detail": "Breaking a feature into small tasks and estimating them"
        },
        {
          "skill": "Communication",
          "detail": "Weekly demos and short written updates"
        },
        {
          "skill": "Delivery",
          "detail": "Testing, documentation and deployment"
        }
      ],
      "howToJoin": [
        "Finish course",
        "Apply",
        "Review",
        "Selection",
        "Onboarding"
      ],
      "note": "For internship duration, mode, start dates, eligibility and terms, contact Gravit at gravit.agency."
    },
    "workPlan": {
      "stages": [
        {
          "step": "01",
          "title": "Team tools, Git workflow, coding standards and project brief.",
          "detail": "Guided tasks",
          "output": "Setup complete"
        },
        {
          "step": "02",
          "title": "Small features and bug fixes, each reviewed by a mentor.",
          "detail": "Team project",
          "output": "Merged pull requests"
        },
        {
          "step": "03",
          "title": "Plan and build a product in a small team with weekly demos.",
          "detail": "Delivery and review",
          "output": "Working release"
        },
        {
          "step": "04",
          "title": "Documentation, handover, final demo and mentor feedback.",
          "detail": "",
          "output": "Final report"
        }
      ],
      "evaluation": [
        {
          "label": "Task delivery",
          "weight": 30
        },
        {
          "label": "Code quality",
          "weight": 25
        },
        {
          "label": "Teamwork and communication",
          "weight": 20
        },
        {
          "label": "Documentation",
          "weight": 15
        },
        {
          "label": "Final presentation",
          "weight": 10
        }
      ]
    },
    "certification": {
      "courseRequirements": [
        {
          "label": "Attendance",
          "detail": "Meet the attendance requirement of the batch"
        },
        {
          "label": "Mini projects",
          "detail": "Submit the required mini projects for review"
        },
        {
          "label": "Final project",
          "detail": "Pass the assessment based on the final project rubric"
        },
        {
          "label": "Demo",
          "detail": "Final project presented and explained"
        }
      ],
      "internshipRequirements": [
        {
          "label": "Participation",
          "detail": "Meet the attendance requirement of the internship"
        },
        {
          "label": "Tasks",
          "detail": "Complete the assigned tasks and team project"
        },
        {
          "label": "Evaluation",
          "detail": "Pass the internship evaluation"
        },
        {
          "label": "Handover",
          "detail": "Final report and demonstration submitted"
        }
      ],
      "issuanceFlow": [
        "Check requirements",
        "Mentor sign-off",
        "Assign ID",
        "Issue",
        "Verify"
      ],
      "note": "Each certificate carries the learner’s name, program, dates, a unique ID for verification and an authorised signature."
    },
    "career": {
      "cards": [
        {
          "eyebrow": "PORTFOLIO",
          "title": "GitHub profile",
          "detail": "Pin your best projects, each with a clear README, screenshots and a live link. PROFILE Professional presence"
        },
        {
          "eyebrow": "RÉSUMÉ",
          "title": "One page, evidence first",
          "detail": "List skills you can demonstrate and the projects that prove them. INTERVIEW Mock practice"
        },
        {
          "eyebrow": "PROFILE",
          "title": "Professional presence",
          "detail": ""
        },
        {
          "eyebrow": "INTERVIEW",
          "title": "Mock practice",
          "detail": ""
        }
      ],
      "interviewTopics": [
        {
          "area": "Language",
          "items": "Python, async, data validation"
        },
        {
          "area": "LLMs",
          "items": "Tokens, context, prompting, limits"
        },
        {
          "area": "Retrieval",
          "items": "Embeddings, chunking, reranking"
        },
        {
          "area": "Agents",
          "items": "Tool calling, memory, orchestration"
        },
        {
          "area": "Production",
          "items": "Evaluation, safety, cost and latency"
        }
      ]
    },
    "gettingReady": {
      "checklist": [
        "A laptop with Windows, macOS or Linux (8 GB RAM recommended)",
        "A stable internet connection",
        "Python and VS Code installed",
        "Git installed and a GitHub account created",
        "A fixed weekly study slot"
      ],
      "habits": [
        "Type the code yourself instead of copying it",
        "Read the full error message before searching",
        "Commit small changes often",
        "Explain your solution to someone else",
        "Use AI tools to learn, and be able to explain every line you submit"
      ]
    },
    "icon": "/assets/certificates/gen-ai-agents.png",
    "duration": "6 Months",
    "weeksCount": 26,
    "modulesCount": 6,
    "miniProjectsCount": 12,
    "finalProjectsCount": 1
  },
  {
    "slug": "data-science-analytics",
    "code": "GRV-TRK-08",
    "category": "AI & Data",
    "title": "Data Science & Analytics",
    "subtitle": "From spreadsheets to dashboards, models and business decisions.",
    "stats": [
      {
        "value": "6",
        "label": "months"
      },
      {
        "value": "26",
        "label": "weeks"
      },
      {
        "value": "6",
        "label": "modules"
      },
      {
        "value": "12",
        "label": "mini projects"
      },
      {
        "value": "1",
        "label": "final project"
      }
    ],
    "brochure": {
      "pages": 24,
      "darkUrl": "/brochures/dark/data-science-analytics.pdf",
      "printUrl": "/brochures/print/data-science-analytics-print.pdf",
      "darkSizeMb": 1.7,
      "printSizeMb": 1.7,
      "darkCover": "/assets/brochures/data-science-analytics-dark.webp",
      "printCover": "/assets/brochures/data-science-analytics-print.webp"
    },
    "plan": {
      "heading": "The course plan",
      "lead": "A 6-month path for beginners. No earlier programming experience is assumed. Each module builds on the one before and ends in two working projects. Spreadsheets and Analytics Foundations",
      "items": [
        {
          "title": "Spreadsheets and Analytics Foundations",
          "summary": "Analyse a dataset in a spreadsheet and explain what it shows.",
          "weeks": "Weeks 1–4"
        },
        {
          "title": "SQL and Databases",
          "summary": "Write reliable SQL to answer business questions.",
          "weeks": "Weeks 5–8"
        },
        {
          "title": "Python for Data",
          "summary": "Clean and explore real datasets with Python.",
          "weeks": "Weeks 9–12"
        },
        {
          "title": "Visualisation and Business Intelligence",
          "summary": "Build interactive dashboards that tell a clear story.",
          "weeks": "Weeks 13–16"
        },
        {
          "title": "Statistics and Machine Learning",
          "summary": "Run fair experiments and build evaluated models.",
          "weeks": "Weeks 17–20"
        },
        {
          "title": "Pipelines and Applied Analytics",
          "summary": "Automate a data pipeline and publish a live data product.",
          "weeks": "Weeks 21–24"
        },
        {
          "title": "Final Project",
          "summary": "Plan, build, test, deploy and present one complete product.",
          "weeks": "Weeks 25–26"
        }
      ],
      "learnerPath": [
        "Course",
        "Final project",
        "Course certificate",
        "Internship",
        "Internship certificate"
      ]
    },
    "delivery": {
      "note": "Suggested pace: 9–10 hours a week. Adjust it to your batch timetable.",
      "weeklyRhythm": [
        {
          "hours": "3 HOURS",
          "phase": "Learn",
          "detail": "Two concept sessions with live coding"
        },
        {
          "hours": "2 HOURS",
          "phase": "Practise",
          "detail": "Guided lab on the week’s topics"
        },
        {
          "hours": "3 HOURS",
          "phase": "Build",
          "detail": "Mini project work"
        },
        {
          "hours": "1–2 HOURS",
          "phase": "Review",
          "detail": "Quiz, code review and doubt clearing"
        }
      ],
      "toolkit": [
        {
          "category": "Spreadsheets",
          "tools": "Excel or Google Sheets"
        },
        {
          "category": "Databases",
          "tools": "PostgreSQL and SQL"
        },
        {
          "category": "Language",
          "tools": "Python 3, Jupyter"
        },
        {
          "category": "Analysis",
          "tools": "NumPy, pandas, statsmodels"
        },
        {
          "category": "Visualisation",
          "tools": "Matplotlib, Seaborn, Plotly"
        },
        {
          "category": "BI",
          "tools": "Power BI"
        },
        {
          "category": "Machine learning",
          "tools": "scikit-learn"
        },
        {
          "category": "Data apps",
          "tools": "Streamlit"
        },
        {
          "category": "Version control",
          "tools": "Git and GitHub"
        }
      ],
      "buildLoop": [
        "Brief",
        "Design",
        "Build",
        "Test",
        "Review",
        "Publish"
      ]
    },
    "modules": [
      {
        "number": 1,
        "weeksRange": "Weeks 1–4",
        "title": "Spreadsheets and Analytics",
        "tagline": "Ask good questions and answer them with data.",
        "outcome": "Analyse a dataset in a spreadsheet and explain what it shows.",
        "weeks": [
          {
            "code": "W01",
            "title": "Thinking with data",
            "topics": [
              {
                "code": "1.1",
                "title": "The analytics process"
              },
              {
                "code": "1.2",
                "title": "Data types and sources"
              },
              {
                "code": "1.3",
                "title": "Business questions and metrics"
              },
              {
                "code": "1.4",
                "title": "Data quality"
              }
            ],
            "lab": "Define metrics for a shop"
          },
          {
            "code": "W02",
            "title": "Spreadsheet essentials",
            "topics": [
              {
                "code": "2.1",
                "title": "Excel or Google Sheets basics"
              },
              {
                "code": "2.2",
                "title": "Formulas and references"
              },
              {
                "code": "2.3",
                "title": "Sorting and filtering"
              },
              {
                "code": "2.4",
                "title": "Data validation"
              }
            ],
            "lab": "Sales register"
          },
          {
            "code": "W03",
            "title": "Analysis in spreadsheets",
            "topics": [
              {
                "code": "3.1",
                "title": "Lookup functions"
              },
              {
                "code": "3.2",
                "title": "Pivot tables"
              },
              {
                "code": "3.3",
                "title": "Conditional formatting"
              },
              {
                "code": "3.4",
                "title": "Charts"
              }
            ],
            "lab": "Monthly sales summary"
          },
          {
            "code": "W04",
            "title": "Descriptive statistics",
            "topics": [
              {
                "code": "4.1",
                "title": "Mean, median and mode"
              },
              {
                "code": "4.2",
                "title": "Variance and standard deviation"
              },
              {
                "code": "4.3",
                "title": "Percentiles and outliers"
              },
              {
                "code": "4.4",
                "title": "Correlation"
              }
            ],
            "lab": "Profile a dataset"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 01",
            "title": "Sales Performance Workbook",
            "summary": "Turn raw sales rows into a clear summary.",
            "mustHave": [
              "Clean input sheet",
              "Pivot tables and charts",
              "Written findings"
            ],
            "skills": "Formulas, pivots, charts",
            "stretchGoal": "Interactive filters"
          },
          {
            "code": "MINI PROJECT 02",
            "title": "Household Budget Analyser",
            "summary": "Track spending and find patterns.",
            "mustHave": [
              "Categories and validation",
              "Monthly comparison",
              "Summary dashboard"
            ],
            "skills": "Lookups, conditional formatting",
            "stretchGoal": "Forecast next month"
          }
        ]
      },
      {
        "number": 2,
        "weeksRange": "Weeks 5–8",
        "title": "SQL and Databases",
        "tagline": "Pull exactly the data you need.",
        "outcome": "Write reliable SQL to answer business questions.",
        "weeks": [
          {
            "code": "W05",
            "title": "SQL basics",
            "topics": [
              {
                "code": "5.1",
                "title": "Tables and keys"
              },
              {
                "code": "5.2",
                "title": "SELECT and WHERE"
              },
              {
                "code": "5.3",
                "title": "ORDER BY and LIMIT"
              },
              {
                "code": "5.4",
                "title": "Handling NULLs"
              }
            ],
            "lab": "Query a store database"
          },
          {
            "code": "W06",
            "title": "Aggregation and joins",
            "topics": [
              {
                "code": "6.1",
                "title": "GROUP BY and HAVING"
              },
              {
                "code": "6.2",
                "title": "Inner and outer joins"
              },
              {
                "code": "6.3",
                "title": "CASE expressions"
              },
              {
                "code": "6.4",
                "title": "Date functions"
              }
            ],
            "lab": "Revenue by category"
          },
          {
            "code": "W07",
            "title": "Advanced SQL",
            "topics": [
              {
                "code": "7.1",
                "title": "Subqueries"
              },
              {
                "code": "7.2",
                "title": "Common table expressions"
              },
              {
                "code": "7.3",
                "title": "Window functions"
              },
              {
                "code": "7.4",
                "title": "Ranking and running totals"
              }
            ],
            "lab": "Top customers report"
          },
          {
            "code": "W08",
            "title": "Database design",
            "topics": [
              {
                "code": "8.1",
                "title": "Data modelling"
              },
              {
                "code": "8.2",
                "title": "Normalisation"
              },
              {
                "code": "8.3",
                "title": "Views and indexes"
              },
              {
                "code": "8.4",
                "title": "Star schema basics"
              }
            ],
            "lab": "Design a sales model"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 03",
            "title": "Store Analytics Queries",
            "summary": "Answer a manager’s questions with SQL.",
            "mustHave": [
              "Joins and aggregations",
              "Window functions",
              "Commented query file"
            ],
            "skills": "PostgreSQL, CTEs",
            "stretchGoal": "Reusable views"
          },
          {
            "code": "MINI PROJECT 04",
            "title": "Customer Retention Study",
            "summary": "See who returns and when.",
            "mustHave": [
              "Cohort table",
              "Retention rates",
              "Short recommendation"
            ],
            "skills": "SQL, dates, window functions",
            "stretchGoal": "Segment by first purchase"
          }
        ]
      },
      {
        "number": 3,
        "weeksRange": "Weeks 9–12",
        "title": "Python for Data",
        "tagline": "Automate analysis and handle larger data.",
        "outcome": "Clean and explore real datasets with Python.",
        "weeks": [
          {
            "code": "W09",
            "title": "Python basics",
            "topics": [
              {
                "code": "9.1",
                "title": "Variables, types and control flow"
              },
              {
                "code": "9.2",
                "title": "Functions"
              },
              {
                "code": "9.3",
                "title": "Lists and dictionaries"
              },
              {
                "code": "9.4",
                "title": "Jupyter and Git"
              }
            ],
            "lab": "Small data calculations"
          },
          {
            "code": "W10",
            "title": "NumPy and pandas",
            "topics": [
              {
                "code": "10.1",
                "title": "Arrays"
              },
              {
                "code": "10.2",
                "title": "Series and DataFrames"
              },
              {
                "code": "10.3",
                "title": "Selecting and filtering"
              },
              {
                "code": "10.4",
                "title": "Reading files and databases"
              }
            ],
            "lab": "Load and inspect data"
          },
          {
            "code": "W11",
            "title": "Cleaning data",
            "topics": [
              {
                "code": "11.1",
                "title": "Missing and duplicate values"
              },
              {
                "code": "11.2",
                "title": "Type conversion"
              },
              {
                "code": "11.3",
                "title": "Text and date cleaning"
              },
              {
                "code": "11.4",
                "title": "Merging and reshaping"
              }
            ],
            "lab": "Clean a messy file"
          },
          {
            "code": "W12",
            "title": "Collecting data",
            "topics": [
              {
                "code": "12.1",
                "title": "APIs and JSON"
              },
              {
                "code": "12.2",
                "title": "Web scraping within site rules"
              },
              {
                "code": "12.3",
                "title": "Automating reports"
              },
              {
                "code": "12.4",
                "title": "Basic testing"
              }
            ],
            "lab": "Fetch data from an API"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 05",
            "title": "Data Cleaning Pipeline",
            "summary": "Repeatable steps from messy files to clean data.",
            "mustHave": [
              "Validation checks",
              "Logged changes",
              "One command to run"
            ],
            "skills": "pandas, functions, testing",
            "stretchGoal": "Run on a schedule"
          },
          {
            "code": "MINI PROJECT 06",
            "title": "Public Data Explorer",
            "summary": "Investigate an open dataset.",
            "mustHave": [
              "Data from a file or API",
              "Clear analysis notebook",
              "Three findings"
            ],
            "skills": "Python, pandas, APIs",
            "stretchGoal": "Compare two sources"
          }
        ]
      },
      {
        "number": 4,
        "weeksRange": "Weeks 13–16",
        "title": "Visualisation and Business Intelligence",
        "tagline": "Show results so people can act on them.",
        "outcome": "Build interactive dashboards that tell a clear story.",
        "weeks": [
          {
            "code": "W13",
            "title": "Visualisation principles",
            "topics": [
              {
                "code": "13.1",
                "title": "Choosing a chart"
              },
              {
                "code": "13.2",
                "title": "Colour and labelling"
              },
              {
                "code": "13.3",
                "title": "Avoiding misleading charts"
              },
              {
                "code": "13.4",
                "title": "Matplotlib and Seaborn"
              }
            ],
            "lab": "Redesign a poor chart"
          },
          {
            "code": "W14",
            "title": "Power BI basics",
            "topics": [
              {
                "code": "14.1",
                "title": "Importing data"
              },
              {
                "code": "14.2",
                "title": "Power Query"
              },
              {
                "code": "14.3",
                "title": "Relationships and data model"
              },
              {
                "code": "14.4",
                "title": "Visuals and filters"
              }
            ],
            "lab": "First report"
          },
          {
            "code": "W15",
            "title": "DAX and dashboards",
            "topics": [
              {
                "code": "15.1",
                "title": "Measures and columns"
              },
              {
                "code": "15.2",
                "title": "Time intelligence"
              },
              {
                "code": "15.3",
                "title": "Drill-through"
              },
              {
                "code": "15.4",
                "title": "Layout and sharing"
              }
            ],
            "lab": "KPI dashboard"
          },
          {
            "code": "W16",
            "title": "Data storytelling",
            "topics": [
              {
                "code": "16.1",
                "title": "Audience and message"
              },
              {
                "code": "16.2",
                "title": "Executive summaries"
              },
              {
                "code": "16.3",
                "title": "Presenting uncertainty"
              },
              {
                "code": "16.4",
                "title": "Interactive charts with Plotly"
              }
            ],
            "lab": "Five-minute data story"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 07",
            "title": "Executive KPI Dashboard",
            "summary": "A one-screen view of business health.",
            "mustHave": [
              "Key measures and trends",
              "Filters and drill-down",
              "Short user guide"
            ],
            "skills": "Power BI, DAX, design",
            "stretchGoal": "Row-level access rules"
          },
          {
            "code": "MINI PROJECT 08",
            "title": "Data Story Presentation",
            "summary": "Persuade with evidence.",
            "mustHave": [
              "One clear question",
              "Honest charts",
              "Recommendation and limits"
            ],
            "skills": "Visualisation, communication",
            "stretchGoal": "Interactive version"
          }
        ]
      },
      {
        "number": 5,
        "weeksRange": "Weeks 17–20",
        "title": "Statistics and Machine Learning",
        "tagline": "Test ideas and predict outcomes.",
        "outcome": "Run fair experiments and build evaluated models.",
        "weeks": [
          {
            "code": "W17",
            "title": "Probability and inference",
            "topics": [
              {
                "code": "17.1",
                "title": "Distributions"
              },
              {
                "code": "17.2",
                "title": "Sampling and bias"
              },
              {
                "code": "17.3",
                "title": "Confidence intervals"
              },
              {
                "code": "17.4",
                "title": "Hypothesis testing"
              }
            ],
            "lab": "Test a claim"
          },
          {
            "code": "W18",
            "title": "Experiments and regression",
            "topics": [
              {
                "code": "18.1",
                "title": "A/B testing"
              },
              {
                "code": "18.2",
                "title": "Linear regression"
              },
              {
                "code": "18.3",
                "title": "Interpreting coefficients"
              },
              {
                "code": "18.4",
                "title": "Correlation is not causation"
              }
            ],
            "lab": "Analyse an A/B test"
          },
          {
            "code": "W19",
            "title": "Classification",
            "topics": [
              {
                "code": "19.1",
                "title": "Logistic regression"
              },
              {
                "code": "19.2",
                "title": "Decision trees and random forests"
              },
              {
                "code": "19.3",
                "title": "Train and test splits"
              },
              {
                "code": "19.4",
                "title": "Precision, recall and ROC"
              }
            ],
            "lab": "Predict churn"
          },
          {
            "code": "W20",
            "title": "Segmentation",
            "topics": [
              {
                "code": "20.1",
                "title": "Feature engineering"
              },
              {
                "code": "20.2",
                "title": "k-means clustering"
              },
              {
                "code": "20.3",
                "title": "Recommendation basics"
              },
              {
                "code": "20.4",
                "title": "Explaining models"
              }
            ],
            "lab": "Customer segments"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 09",
            "title": "A/B Test Report",
            "summary": "Decide whether a change worked.",
            "mustHave": [
              "Hypothesis and sample check",
              "Statistical test",
              "Plain-language decision"
            ],
            "skills": "Statistics, pandas",
            "stretchGoal": "Sample size calculator"
          },
          {
            "code": "MINI PROJECT 10",
            "title": "Churn Prediction Model",
            "summary": "Find customers likely to leave.",
            "mustHave": [
              "Feature preparation",
              "Model comparison",
              "Explanation of drivers"
            ],
            "skills": "scikit-learn, evaluation",
            "stretchGoal": "Ranked action list"
          }
        ]
      },
      {
        "number": 6,
        "weeksRange": "Weeks 21–24",
        "title": "Pipelines and Applied Analytics",
        "tagline": "Deliver analysis that stays up to date.",
        "outcome": "Automate a data pipeline and publish a live data product.",
        "weeks": [
          {
            "code": "W21",
            "title": "Data pipelines",
            "topics": [
              {
                "code": "21.1",
                "title": "ETL and ELT"
              },
              {
                "code": "21.2",
                "title": "Scheduling"
              },
              {
                "code": "21.3",
                "title": "Data warehouse concepts"
              },
              {
                "code": "21.4",
                "title": "Validation and monitoring"
              }
            ],
            "lab": "Daily load to a database"
          },
          {
            "code": "W22",
            "title": "Forecasting",
            "topics": [
              {
                "code": "22.1",
                "title": "Time series components"
              },
              {
                "code": "22.2",
                "title": "Moving averages"
              },
              {
                "code": "22.3",
                "title": "Forecasting models"
              },
              {
                "code": "22.4",
                "title": "Measuring forecast error"
              }
            ],
            "lab": "Forecast weekly demand"
          },
          {
            "code": "W23",
            "title": "Data apps",
            "topics": [
              {
                "code": "23.1",
                "title": "Streamlit"
              },
              {
                "code": "23.2",
                "title": "Connecting live data"
              },
              {
                "code": "23.3",
                "title": "Deployment"
              },
              {
                "code": "23.4",
                "title": "Access and caching"
              }
            ],
            "lab": "Publish an interactive app"
          },
          {
            "code": "W24",
            "title": "Responsible analytics and proposal",
            "topics": [
              {
                "code": "24.1",
                "title": "Privacy and consent"
              },
              {
                "code": "24.2",
                "title": "Bias in data"
              },
              {
                "code": "24.3",
                "title": "AI-assisted analysis and checking it"
              },
              {
                "code": "24.4",
                "title": "Final project proposal"
              }
            ],
            "lab": "Data ethics review"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 11",
            "title": "Automated Reporting Pipeline",
            "summary": "Fresh reports without manual work.",
            "mustHave": [
              "Scheduled extract and load",
              "Validation and alerts",
              "Auto-generated report"
            ],
            "skills": "SQL, Python, scheduling",
            "stretchGoal": "Email delivery"
          },
          {
            "code": "MINI PROJECT 12",
            "title": "Forecasting App",
            "summary": "Show expected demand in the browser.",
            "mustHave": [
              "Upload or connect data",
              "Forecast with error range",
              "Deployed app"
            ],
            "skills": "Forecasting, Streamlit",
            "stretchGoal": "Compare models"
          }
        ]
      }
    ],
    "finalProject": {
      "note": "Choose one. You may propose your own if it has a real dataset, a clear business question, a dashboard or model and documented findings.",
      "options": [
        {
          "option": "OPTION A",
          "title": "Sales Analytics Platform",
          "summary": "From raw transactions to management decisions.",
          "deliverables": [
            "Data model and pipeline",
            "Revenue and product dashboards",
            "Recommendations"
          ],
          "stack": "PostgreSQL · Python · Power BI"
        },
        {
          "option": "OPTION B",
          "title": "Customer Insight and Churn",
          "summary": "Understand customers and reduce losses.",
          "deliverables": [
            "Segmentation",
            "Churn model with explanations",
            "Action plan"
          ],
          "stack": "pandas · scikit-learn · Streamlit"
        },
        {
          "option": "OPTION C",
          "title": "Demand Forecasting System",
          "summary": "Plan stock using past sales.",
          "deliverables": [
            "Cleaned history",
            "Compared forecast models",
            "Deployed planning view"
          ],
          "stack": "Python · statsmodels · Streamlit"
        },
        {
          "option": "OPTION D",
          "title": "Operations Dashboard",
          "summary": "Track service quality and bottlenecks.",
          "deliverables": [
            "Automated data refresh",
            "KPIs and alerts",
            "Documented definitions"
          ],
          "stack": "SQL · Python · Power BI"
        }
      ]
    },
    "milestones": {
      "milestones": [
        {
          "timing": "Week 24",
          "phase": "Business question, data source, success measure and plan.",
          "detail": "Core build"
        },
        {
          "timing": "Week 25, days 1–3",
          "phase": "Data collection, cleaning and first analysis.",
          "detail": "Complete features"
        },
        {
          "timing": "Week 25, days 4–7",
          "phase": "Models or measures, dashboard and accuracy checks.",
          "detail": "Harden and deploy"
        },
        {
          "timing": "Week 26, days 1–4",
          "phase": "Validation, documentation and a published result.",
          "detail": "Demo day"
        },
        {
          "timing": "Week 26, days 5–7",
          "phase": "10-minute demonstration, code walkthrough and questions.",
          "detail": ""
        }
      ],
      "rubric": [
        {
          "label": "Working features",
          "weight": 25
        },
        {
          "label": "Code quality and structure",
          "weight": 20
        },
        {
          "label": "Data preparation and analysis",
          "weight": 15
        },
        {
          "label": "Accuracy and validation",
          "weight": 15
        },
        {
          "label": "Deployment and documentation",
          "weight": 15
        },
        {
          "label": "Presentation",
          "weight": 10
        }
      ]
    },
    "internship": {
      "tracks": [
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
      "practise": [
        {
          "skill": "Teamwork",
          "detail": "Git branches, pull requests and code review"
        },
        {
          "skill": "Planning",
          "detail": "Breaking a feature into small tasks and estimating them"
        },
        {
          "skill": "Communication",
          "detail": "Weekly demos and short written updates"
        },
        {
          "skill": "Delivery",
          "detail": "Testing, documentation and deployment"
        }
      ],
      "howToJoin": [
        "Finish course",
        "Apply",
        "Review",
        "Selection",
        "Onboarding"
      ],
      "note": "For internship duration, mode, start dates, eligibility and terms, contact Gravit at gravit.agency."
    },
    "workPlan": {
      "stages": [
        {
          "step": "01",
          "title": "Team tools, Git workflow, coding standards and project brief.",
          "detail": "Guided tasks",
          "output": "Setup complete"
        },
        {
          "step": "02",
          "title": "Small features and bug fixes, each reviewed by a mentor.",
          "detail": "Team project",
          "output": "Merged pull requests"
        },
        {
          "step": "03",
          "title": "Plan and build a product in a small team with weekly demos.",
          "detail": "Delivery and review",
          "output": "Working release"
        },
        {
          "step": "04",
          "title": "Documentation, handover, final demo and mentor feedback.",
          "detail": "",
          "output": "Final report"
        }
      ],
      "evaluation": [
        {
          "label": "Task delivery",
          "weight": 30
        },
        {
          "label": "Code quality",
          "weight": 25
        },
        {
          "label": "Teamwork and communication",
          "weight": 20
        },
        {
          "label": "Documentation",
          "weight": 15
        },
        {
          "label": "Final presentation",
          "weight": 10
        }
      ]
    },
    "certification": {
      "courseRequirements": [
        {
          "label": "Attendance",
          "detail": "Meet the attendance requirement of the batch"
        },
        {
          "label": "Mini projects",
          "detail": "Submit the required mini projects for review"
        },
        {
          "label": "Final project",
          "detail": "Pass the assessment based on the final project rubric"
        },
        {
          "label": "Demo",
          "detail": "Final project presented and explained"
        }
      ],
      "internshipRequirements": [
        {
          "label": "Participation",
          "detail": "Meet the attendance requirement of the internship"
        },
        {
          "label": "Tasks",
          "detail": "Complete the assigned tasks and team project"
        },
        {
          "label": "Evaluation",
          "detail": "Pass the internship evaluation"
        },
        {
          "label": "Handover",
          "detail": "Final report and demonstration submitted"
        }
      ],
      "issuanceFlow": [
        "Check requirements",
        "Mentor sign-off",
        "Assign ID",
        "Issue",
        "Verify"
      ],
      "note": "Each certificate carries the learner’s name, program, dates, a unique ID for verification and an authorised signature."
    },
    "career": {
      "cards": [
        {
          "eyebrow": "PORTFOLIO",
          "title": "GitHub profile",
          "detail": "Pin your best projects, each with a clear README, screenshots and a live link. PROFILE Professional presence"
        },
        {
          "eyebrow": "RÉSUMÉ",
          "title": "One page, evidence first",
          "detail": "List skills you can demonstrate and the projects that prove them. INTERVIEW Mock practice"
        },
        {
          "eyebrow": "PROFILE",
          "title": "Professional presence",
          "detail": ""
        },
        {
          "eyebrow": "INTERVIEW",
          "title": "Mock practice",
          "detail": ""
        }
      ],
      "interviewTopics": [
        {
          "area": "SQL",
          "items": "Joins, grouping, window functions"
        },
        {
          "area": "Statistics",
          "items": "Sampling, testing, correlation"
        },
        {
          "area": "Python",
          "items": "pandas cleaning and reshaping"
        },
        {
          "area": "BI",
          "items": "Data modelling, DAX, chart choice"
        },
        {
          "area": "Case questions",
          "items": "Metrics, root causes, recommendations"
        }
      ]
    },
    "gettingReady": {
      "checklist": [
        "A Windows laptop or virtual machine for Power BI (8 GB RAM recommended)",
        "A stable internet connection",
        "Python, Jupyter and Power BI Desktop installed",
        "Git installed and a GitHub account created",
        "A fixed weekly study slot"
      ],
      "habits": [
        "Type the code yourself instead of copying it",
        "Read the full error message before searching",
        "Commit small changes often",
        "Explain your solution to someone else",
        "Use AI tools to learn, and be able to explain every line you submit"
      ]
    },
    "icon": "/assets/certificates/data-science-analytics.png",
    "duration": "6 Months",
    "weeksCount": 26,
    "modulesCount": 6,
    "miniProjectsCount": 12,
    "finalProjectsCount": 1
  },
  {
    "slug": "ui-ux-design",
    "code": "GRV-TRK-09",
    "category": "Design & Growth",
    "title": "UI/UX Design",
    "subtitle": "From user research to tested, developer-ready designs.",
    "stats": [
      {
        "value": "6",
        "label": "months"
      },
      {
        "value": "26",
        "label": "weeks"
      },
      {
        "value": "6",
        "label": "modules"
      },
      {
        "value": "12",
        "label": "mini projects"
      },
      {
        "value": "1",
        "label": "final project"
      }
    ],
    "brochure": {
      "pages": 24,
      "darkUrl": "/brochures/dark/ui-ux-design.pdf",
      "printUrl": "/brochures/print/ui-ux-design-print.pdf",
      "darkSizeMb": 1.4,
      "printSizeMb": 1.4,
      "darkCover": "/assets/brochures/ui-ux-design-dark.webp",
      "printCover": "/assets/brochures/ui-ux-design-print.webp"
    },
    "plan": {
      "heading": "The course plan",
      "lead": "A 6-month path for beginners. No earlier design experience is assumed. Each module builds on the one before and ends in two working projects. Design Foundations",
      "items": [
        {
          "title": "Design Foundations",
          "summary": "Explain design choices and apply core visual principles.",
          "weeks": "Weeks 1–4"
        },
        {
          "title": "User Research",
          "summary": "Run ethical research and turn it into a clear problem.",
          "weeks": "Weeks 5–8"
        },
        {
          "title": "Information Architecture and Wireframing",
          "summary": "Design clear flows and low-fidelity screens.",
          "weeks": "Weeks 9–12"
        },
        {
          "title": "Figma and UI Design",
          "summary": "Produce consistent, responsive high-fidelity designs.",
          "weeks": "Weeks 13–16"
        },
        {
          "title": "Design Systems and Interaction",
          "summary": "Build a small design system and an accessible prototype.",
          "weeks": "Weeks 17–20"
        },
        {
          "title": "Testing, Handoff and Portfolio",
          "summary": "Test with users, hand off cleanly and publish case studies.",
          "weeks": "Weeks 21–24"
        },
        {
          "title": "Final Project",
          "summary": "Research, design, test and present one complete product.",
          "weeks": "Weeks 25–26"
        }
      ],
      "learnerPath": [
        "Course",
        "Final project",
        "Course certificate",
        "Internship",
        "Internship certificate"
      ]
    },
    "delivery": {
      "note": "Suggested pace: 9–10 hours a week. Adjust it to your batch timetable.",
      "weeklyRhythm": [
        {
          "hours": "3 HOURS",
          "phase": "Learn",
          "detail": "Two concept sessions with live design demos"
        },
        {
          "hours": "2 HOURS",
          "phase": "Practise",
          "detail": "Guided lab on the week’s topics"
        },
        {
          "hours": "3 HOURS",
          "phase": "Build",
          "detail": "Mini project work"
        },
        {
          "hours": "1–2 HOURS",
          "phase": "Review",
          "detail": "Quiz, design critique and doubt clearing"
        }
      ],
      "toolkit": [
        {
          "category": "Design",
          "tools": "Figma"
        },
        {
          "category": "Whiteboarding",
          "tools": "FigJam or a similar board"
        },
        {
          "category": "Research",
          "tools": "Online forms and video calls"
        },
        {
          "category": "Testing",
          "tools": "Moderated and remote usability sessions"
        },
        {
          "category": "Accessibility",
          "tools": "Contrast checker, screen reader"
        },
        {
          "category": "Handoff",
          "tools": "Figma inspect, HTML and CSS basics"
        },
        {
          "category": "Portfolio",
          "tools": "A portfolio website or case study platform"
        },
        {
          "category": "AI",
          "tools": "An AI assistant, with output checked"
        }
      ],
      "buildLoop": [
        "Research",
        "Define",
        "Design",
        "Prototype",
        "Test",
        "Handoff"
      ]
    },
    "modules": [
      {
        "number": 1,
        "weeksRange": "Weeks 1–4",
        "title": "Design Foundations",
        "tagline": "The principles behind clear, usable interfaces.",
        "outcome": "Explain design choices and apply core visual principles.",
        "weeks": [
          {
            "code": "W01",
            "title": "UX and UI basics",
            "topics": [
              {
                "code": "1.1",
                "title": "What UX and UI mean"
              },
              {
                "code": "1.2",
                "title": "The design thinking process"
              },
              {
                "code": "1.3",
                "title": "Usability principles"
              },
              {
                "code": "1.4",
                "title": "Analysing everyday products"
              }
            ],
            "lab": "Critique a familiar app"
          },
          {
            "code": "W02",
            "title": "Visual principles",
            "topics": [
              {
                "code": "2.1",
                "title": "Hierarchy and contrast"
              },
              {
                "code": "2.2",
                "title": "Alignment and proximity"
              },
              {
                "code": "2.3",
                "title": "Spacing and grids"
              },
              {
                "code": "2.4",
                "title": "Gestalt principles"
              }
            ],
            "lab": "Redesign a cluttered poster"
          },
          {
            "code": "W03",
            "title": "Typography",
            "topics": [
              {
                "code": "3.1",
                "title": "Type anatomy and families"
              },
              {
                "code": "3.2",
                "title": "Pairing typefaces"
              },
              {
                "code": "3.3",
                "title": "Type scales"
              },
              {
                "code": "3.4",
                "title": "Readability"
              }
            ],
            "lab": "Build a type scale"
          },
          {
            "code": "W04",
            "title": "Colour and imagery",
            "topics": [
              {
                "code": "4.1",
                "title": "Colour theory"
              },
              {
                "code": "4.2",
                "title": "Building a palette"
              },
              {
                "code": "4.3",
                "title": "Contrast for accessibility"
              },
              {
                "code": "4.4",
                "title": "Icons and images"
              }
            ],
            "lab": "Create a brand palette"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 01",
            "title": "App Critique Report",
            "summary": "Study one app and propose improvements.",
            "mustHave": [
              "Heuristic review",
              "Annotated screenshots",
              "Prioritised fixes"
            ],
            "skills": "Usability principles, critique",
            "stretchGoal": "Redesign one screen"
          },
          {
            "code": "MINI PROJECT 02",
            "title": "Visual Style Board",
            "summary": "Define a visual direction for a brand.",
            "mustHave": [
              "Mood board",
              "Palette and type pairing",
              "Usage examples"
            ],
            "skills": "Colour, typography",
            "stretchGoal": "Dark mode variation"
          }
        ]
      },
      {
        "number": 2,
        "weeksRange": "Weeks 5–8",
        "title": "User Research",
        "tagline": "Design for real needs, not assumptions.",
        "outcome": "Run ethical research and turn it into a clear problem.",
        "weeks": [
          {
            "code": "W05",
            "title": "Planning research",
            "topics": [
              {
                "code": "5.1",
                "title": "Research goals and questions"
              },
              {
                "code": "5.2",
                "title": "Choosing a method"
              },
              {
                "code": "5.3",
                "title": "Recruiting participants"
              },
              {
                "code": "5.4",
                "title": "Consent and ethics"
              }
            ],
            "lab": "Write a research plan"
          },
          {
            "code": "W06",
            "title": "Interviews and surveys",
            "topics": [
              {
                "code": "6.1",
                "title": "Writing unbiased questions"
              },
              {
                "code": "6.2",
                "title": "Running interviews"
              },
              {
                "code": "6.3",
                "title": "Survey design"
              },
              {
                "code": "6.4",
                "title": "Note taking"
              }
            ],
            "lab": "Interview practice"
          },
          {
            "code": "W07",
            "title": "Synthesis",
            "topics": [
              {
                "code": "7.1",
                "title": "Affinity mapping"
              },
              {
                "code": "7.2",
                "title": "Personas"
              },
              {
                "code": "7.3",
                "title": "Empathy maps"
              },
              {
                "code": "7.4",
                "title": "User journey maps"
              }
            ],
            "lab": "Map a user journey"
          },
          {
            "code": "W08",
            "title": "Defining the problem",
            "topics": [
              {
                "code": "8.1",
                "title": "Problem statements"
              },
              {
                "code": "8.2",
                "title": "How might we questions"
              },
              {
                "code": "8.3",
                "title": "Competitor analysis"
              },
              {
                "code": "8.4",
                "title": "Prioritising features"
              }
            ],
            "lab": "Frame a design brief"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 03",
            "title": "Research Study",
            "summary": "Understand how people handle an everyday task.",
            "mustHave": [
              "Plan and consent script",
              "At least five participants",
              "Findings with evidence"
            ],
            "skills": "Interviews, synthesis",
            "stretchGoal": "Survey to check findings"
          },
          {
            "code": "MINI PROJECT 04",
            "title": "Journey and Persona Pack",
            "summary": "Turn findings into shared tools.",
            "mustHave": [
              "Evidence-based personas",
              "Journey map with pain points",
              "Opportunity list"
            ],
            "skills": "Mapping, problem framing",
            "stretchGoal": "Service blueprint"
          }
        ]
      },
      {
        "number": 3,
        "weeksRange": "Weeks 9–12",
        "title": "Information Architecture and",
        "tagline": "Plan the structure before the polish.",
        "outcome": "Design clear flows and low-fidelity screens.",
        "weeks": [
          {
            "code": "W09",
            "title": "Information architecture",
            "topics": [
              {
                "code": "9.1",
                "title": "Content inventory"
              },
              {
                "code": "9.2",
                "title": "Card sorting"
              },
              {
                "code": "9.3",
                "title": "Sitemaps"
              },
              {
                "code": "9.4",
                "title": "Navigation patterns"
              }
            ],
            "lab": "Card sort a menu"
          },
          {
            "code": "W10",
            "title": "User flows",
            "topics": [
              {
                "code": "10.1",
                "title": "Tasks and goals"
              },
              {
                "code": "10.2",
                "title": "Flow diagrams"
              },
              {
                "code": "10.3",
                "title": "Edge cases and errors"
              },
              {
                "code": "10.4",
                "title": "Reducing steps"
              }
            ],
            "lab": "Map a checkout flow"
          },
          {
            "code": "W11",
            "title": "Sketching",
            "topics": [
              {
                "code": "11.1",
                "title": "Rapid sketching"
              },
              {
                "code": "11.2",
                "title": "Crazy eights"
              },
              {
                "code": "11.3",
                "title": "Exploring alternatives"
              },
              {
                "code": "11.4",
                "title": "Design critique"
              }
            ],
            "lab": "Sketch eight ideas"
          },
          {
            "code": "W12",
            "title": "Wireframes",
            "topics": [
              {
                "code": "12.1",
                "title": "Low-fidelity layouts"
              },
              {
                "code": "12.2",
                "title": "Content first design"
              },
              {
                "code": "12.3",
                "title": "Common interface patterns"
              },
              {
                "code": "12.4",
                "title": "Paper prototyping"
              }
            ],
            "lab": "Wireframe an app"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 05",
            "title": "Website Restructure",
            "summary": "Reorganise a confusing website.",
            "mustHave": [
              "New sitemap",
              "Card sort evidence",
              "Key page wireframes"
            ],
            "skills": "Information architecture",
            "stretchGoal": "Tree testing"
          },
          {
            "code": "MINI PROJECT 06",
            "title": "Booking App Wireframes",
            "summary": "Plan an appointment booking experience.",
            "mustHave": [
              "User flow with errors",
              "Low-fidelity screens",
              "Paper prototype test"
            ],
            "skills": "Flows, wireframing",
            "stretchGoal": "Admin side screens"
          }
        ]
      },
      {
        "number": 4,
        "weeksRange": "Weeks 13–16",
        "title": "Figma and UI Design",
        "tagline": "Turn wireframes into polished screens.",
        "outcome": "Produce consistent, responsive high-fidelity designs.",
        "weeks": [
          {
            "code": "W13",
            "title": "Figma basics",
            "topics": [
              {
                "code": "13.1",
                "title": "Frames, shapes and text"
              },
              {
                "code": "13.2",
                "title": "Styles and variables"
              },
              {
                "code": "13.3",
                "title": "Constraints"
              },
              {
                "code": "13.4",
                "title": "Organising files"
              }
            ],
            "lab": "Recreate an app screen"
          },
          {
            "code": "W14",
            "title": "Auto layout",
            "topics": [
              {
                "code": "14.1",
                "title": "Direction, spacing and padding"
              },
              {
                "code": "14.2",
                "title": "Resizing behaviour"
              },
              {
                "code": "14.3",
                "title": "Nested layouts"
              },
              {
                "code": "14.4",
                "title": "Lists and cards"
              }
            ],
            "lab": "Responsive card set"
          },
          {
            "code": "W15",
            "title": "Components",
            "topics": [
              {
                "code": "15.1",
                "title": "Components and instances"
              },
              {
                "code": "15.2",
                "title": "Variants and properties"
              },
              {
                "code": "15.3",
                "title": "Forms and states"
              },
              {
                "code": "15.4",
                "title": "Team libraries"
              }
            ],
            "lab": "Button and input kit"
          },
          {
            "code": "W16",
            "title": "Responsive and mobile",
            "topics": [
              {
                "code": "16.1",
                "title": "Mobile patterns"
              },
              {
                "code": "16.2",
                "title": "Breakpoints"
              },
              {
                "code": "16.3",
                "title": "Platform guidelines"
              },
              {
                "code": "16.4",
                "title": "Empty and loading states"
              }
            ],
            "lab": "Adapt a screen to desktop"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 07",
            "title": "Mobile App Design",
            "summary": "A complete high-fidelity mobile experience.",
            "mustHave": [
              "Core screens and states",
              "Components and styles",
              "Clickable flow"
            ],
            "skills": "Figma, auto layout, components",
            "stretchGoal": "Onboarding sequence"
          },
          {
            "code": "MINI PROJECT 08",
            "title": "Landing Page Design",
            "summary": "A responsive marketing page.",
            "mustHave": [
              "Desktop and mobile layouts",
              "Clear call to action",
              "Consistent visual system"
            ],
            "skills": "UI design, responsive layout",
            "stretchGoal": "Two layout options to test"
          }
        ]
      },
      {
        "number": 5,
        "weeksRange": "Weeks 17–20",
        "title": "Design Systems and Interaction",
        "tagline": "Make design consistent, lively and inclusive.",
        "outcome": "Build a small design system and an accessible prototype.",
        "weeks": [
          {
            "code": "W17",
            "title": "Design systems",
            "topics": [
              {
                "code": "17.1",
                "title": "Design tokens"
              },
              {
                "code": "17.2",
                "title": "Component guidelines"
              },
              {
                "code": "17.3",
                "title": "Naming and structure"
              },
              {
                "code": "17.4",
                "title": "Documentation"
              }
            ],
            "lab": "Define tokens"
          },
          {
            "code": "W18",
            "title": "Prototyping",
            "topics": [
              {
                "code": "18.1",
                "title": "Interactions and transitions"
              },
              {
                "code": "18.2",
                "title": "Overlays and scrolling"
              },
              {
                "code": "18.3",
                "title": "Variables in prototypes"
              },
              {
                "code": "18.4",
                "title": "Realistic content"
              }
            ],
            "lab": "Interactive sign-up"
          },
          {
            "code": "W19",
            "title": "Motion and microinteractions",
            "topics": [
              {
                "code": "19.1",
                "title": "Purpose of motion"
              },
              {
                "code": "19.2",
                "title": "Timing and easing"
              },
              {
                "code": "19.3",
                "title": "Feedback states"
              },
              {
                "code": "19.4",
                "title": "Reduced motion"
              }
            ],
            "lab": "Animate a button and loader"
          },
          {
            "code": "W20",
            "title": "Accessibility",
            "topics": [
              {
                "code": "20.1",
                "title": "WCAG principles"
              },
              {
                "code": "20.2",
                "title": "Contrast and text size"
              },
              {
                "code": "20.3",
                "title": "Keyboard and focus order"
              },
              {
                "code": "20.4",
                "title": "Screen reader labels"
              }
            ],
            "lab": "Accessibility audit"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 09",
            "title": "Mini Design System",
            "summary": "A documented set of reusable parts.",
            "mustHave": [
              "Tokens and core components",
              "States and usage rules",
              "Sample screens"
            ],
            "skills": "Systems, documentation",
            "stretchGoal": "Light and dark modes"
          },
          {
            "code": "MINI PROJECT 10",
            "title": "Interactive Prototype",
            "summary": "A realistic prototype ready for testing.",
            "mustHave": [
              "Complete key task",
              "Meaningful transitions",
              "Accessible contrast and labels"
            ],
            "skills": "Prototyping, motion",
            "stretchGoal": "Voice or gesture idea"
          }
        ]
      },
      {
        "number": 6,
        "weeksRange": "Weeks 21–24",
        "title": "Testing, Handoff and Portfolio",
        "tagline": "Prove the design works and present it well.",
        "outcome": "Test with users, hand off cleanly and publish case studies.",
        "weeks": [
          {
            "code": "W21",
            "title": "Usability testing",
            "topics": [
              {
                "code": "21.1",
                "title": "Test plans and tasks"
              },
              {
                "code": "21.2",
                "title": "Moderated and remote tests"
              },
              {
                "code": "21.3",
                "title": "Success measures"
              },
              {
                "code": "21.4",
                "title": "Prioritising issues"
              }
            ],
            "lab": "Test your prototype"
          },
          {
            "code": "W22",
            "title": "Iteration and handoff",
            "topics": [
              {
                "code": "22.1",
                "title": "Acting on findings"
              },
              {
                "code": "22.2",
                "title": "Specs and assets"
              },
              {
                "code": "22.3",
                "title": "HTML and CSS basics"
              },
              {
                "code": "22.4",
                "title": "Working with developers"
              }
            ],
            "lab": "Prepare a handoff file"
          },
          {
            "code": "W23",
            "title": "AI in design",
            "topics": [
              {
                "code": "23.1",
                "title": "AI-assisted research notes"
              },
              {
                "code": "23.2",
                "title": "Generating ideas and copy"
              },
              {
                "code": "23.3",
                "title": "Checking AI output"
              },
              {
                "code": "23.4",
                "title": "Privacy and originality"
              }
            ],
            "lab": "Compare AI ideas with yours"
          },
          {
            "code": "W24",
            "title": "Portfolio and proposal",
            "topics": [
              {
                "code": "24.1",
                "title": "Case study structure"
              },
              {
                "code": "24.2",
                "title": "Telling the design story"
              },
              {
                "code": "24.3",
                "title": "Presenting and critique"
              },
              {
                "code": "24.4",
                "title": "Final project proposal"
              }
            ],
            "lab": "Draft a case study"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 11",
            "title": "Usability Test and Redesign",
            "summary": "Test a design and improve it.",
            "mustHave": [
              "Five test sessions",
              "Ranked issue list",
              "Before and after screens"
            ],
            "skills": "Testing, iteration",
            "stretchGoal": "Measure task time again"
          },
          {
            "code": "MINI PROJECT 12",
            "title": "Portfolio Case Studies",
            "summary": "Present your work to employers.",
            "mustHave": [
              "Two or more case studies",
              "Process and decisions shown",
              "Public portfolio link"
            ],
            "skills": "Storytelling, presentation",
            "stretchGoal": "Short video walkthrough"
          }
        ]
      }
    ],
    "finalProject": {
      "note": "Choose one. You may propose your own if it includes user research, a tested prototype and a case study.",
      "options": [
        {
          "option": "OPTION A",
          "title": "Healthcare Booking Experience",
          "summary": "Help patients find and book care with ease.",
          "deliverables": [
            "Research and journeys",
            "Mobile and desktop flows",
            "Accessibility checks"
          ],
          "stack": "Research · Figma · Testing"
        },
        {
          "option": "OPTION B",
          "title": "E-commerce Redesign",
          "summary": "Improve how people find and buy products.",
          "deliverables": [
            "Audit and research",
            "New checkout flow",
            "Before and after test"
          ],
          "stack": "Audit · Prototype · Test"
        },
        {
          "option": "OPTION C",
          "title": "Learning App",
          "summary": "Keep learners motivated and on track.",
          "deliverables": [
            "Onboarding and progress",
            "Design system",
            "Interactive prototype"
          ],
          "stack": "Figma · Systems · Motion"
        },
        {
          "option": "OPTION D",
          "title": "Business Dashboard",
          "summary": "Make complex data easy to act on.",
          "deliverables": [
            "User roles and tasks",
            "Data-heavy components",
            "Developer handoff"
          ],
          "stack": "IA · UI · Handoff"
        }
      ]
    },
    "milestones": {
      "milestones": [
        {
          "timing": "Week 24",
          "phase": "Problem, users, research plan and success measures.",
          "detail": "Core design"
        },
        {
          "timing": "Week 25, days 1–3",
          "phase": "Research findings, user flows and key wireframes.",
          "detail": "Complete features"
        },
        {
          "timing": "Week 25, days 4–7",
          "phase": "High-fidelity screens, states and a clickable prototype.",
          "detail": "Test and hand off"
        },
        {
          "timing": "Week 26, days 1–4",
          "phase": "Usability tests, fixes, handoff notes and case study.",
          "detail": "Demo day"
        },
        {
          "timing": "Week 26, days 5–7",
          "phase": "10-minute presentation, prototype walkthrough and questions.",
          "detail": ""
        }
      ],
      "rubric": [
        {
          "label": "Research and problem definition",
          "weight": 25
        },
        {
          "label": "Visual and interaction design",
          "weight": 20
        },
        {
          "label": "Usability and accessibility",
          "weight": 15
        },
        {
          "label": "Prototype and testing",
          "weight": 15
        },
        {
          "label": "Handoff and documentation",
          "weight": 15
        },
        {
          "label": "Presentation",
          "weight": 10
        }
      ]
    },
    "internship": {
      "tracks": [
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
      "practise": [
        {
          "skill": "Teamwork",
          "detail": "Design reviews, shared files and feedback"
        },
        {
          "skill": "Planning",
          "detail": "Breaking a feature into design tasks and estimating them"
        },
        {
          "skill": "Communication",
          "detail": "Weekly demos and short written updates"
        },
        {
          "skill": "Delivery",
          "detail": "Usability testing, documentation and handoff"
        }
      ],
      "howToJoin": [
        "Finish course",
        "Apply",
        "Review",
        "Selection",
        "Onboarding"
      ],
      "note": "For internship duration, mode, start dates, eligibility and terms, contact Gravit at gravit.agency."
    },
    "workPlan": {
      "stages": [
        {
          "step": "01",
          "title": "Team tools, file structure, design standards and project brief.",
          "detail": "Guided tasks",
          "output": "Setup complete"
        },
        {
          "step": "02",
          "title": "Small screens and fixes, each reviewed by a mentor.",
          "detail": "Team project",
          "output": "Approved designs"
        },
        {
          "step": "03",
          "title": "Research and design a product in a small team with weekly reviews.",
          "detail": "Delivery and review",
          "output": "Tested prototype"
        },
        {
          "step": "04",
          "title": "Documentation, handover, final demo and mentor feedback.",
          "detail": "",
          "output": "Final report"
        }
      ],
      "evaluation": [
        {
          "label": "Task delivery",
          "weight": 30
        },
        {
          "label": "Design quality",
          "weight": 25
        },
        {
          "label": "Teamwork and communication",
          "weight": 20
        },
        {
          "label": "Documentation",
          "weight": 15
        },
        {
          "label": "Final presentation",
          "weight": 10
        }
      ]
    },
    "certification": {
      "courseRequirements": [
        {
          "label": "Attendance",
          "detail": "Meet the attendance requirement of the batch"
        },
        {
          "label": "Mini projects",
          "detail": "Submit the required mini projects for review"
        },
        {
          "label": "Final project",
          "detail": "Pass the assessment based on the final project rubric"
        },
        {
          "label": "Demo",
          "detail": "Final project presented and explained"
        }
      ],
      "internshipRequirements": [
        {
          "label": "Participation",
          "detail": "Meet the attendance requirement of the internship"
        },
        {
          "label": "Tasks",
          "detail": "Complete the assigned tasks and team project"
        },
        {
          "label": "Evaluation",
          "detail": "Pass the internship evaluation"
        },
        {
          "label": "Handover",
          "detail": "Final report and demonstration submitted"
        }
      ],
      "issuanceFlow": [
        "Check requirements",
        "Mentor sign-off",
        "Assign ID",
        "Issue",
        "Verify"
      ],
      "note": "Each certificate carries the learner’s name, program, dates, a unique ID for verification and an authorised signature."
    },
    "career": {
      "cards": [
        {
          "eyebrow": "PORTFOLIO",
          "title": "Case study site",
          "detail": "Show your best work with the problem, process, screens and results. PROFILE Professional presence"
        },
        {
          "eyebrow": "RÉSUMÉ",
          "title": "One page, evidence first",
          "detail": "List skills you can demonstrate and the projects that prove them. INTERVIEW Mock practice"
        },
        {
          "eyebrow": "PROFILE",
          "title": "Professional presence",
          "detail": ""
        },
        {
          "eyebrow": "INTERVIEW",
          "title": "Mock practice",
          "detail": ""
        }
      ],
      "interviewTopics": [
        {
          "area": "Process",
          "items": "Research, define, design, test"
        },
        {
          "area": "Research",
          "items": "Methods, bias, synthesis"
        },
        {
          "area": "Visual",
          "items": "Hierarchy, type, colour, spacing"
        },
        {
          "area": "Interaction",
          "items": "Flows, states, accessibility"
        },
        {
          "area": "Case studies",
          "items": "Decisions, trade-offs, results"
        }
      ]
    },
    "gettingReady": {
      "checklist": [
        "A laptop with a modern web browser (8 GB RAM recommended)",
        "A stable internet connection",
        "A Figma account created",
        "A notebook and pen for sketching",
        "A fixed weekly study slot"
      ],
      "habits": [
        "Sketch several ideas before polishing one",
        "Ask what the user is trying to do",
        "Save versions and note why things changed",
        "Explain your decisions to someone else",
        "Use AI tools to explore, and keep your work original"
      ]
    },
    "icon": "/assets/certificates/ui-ux-design.png",
    "duration": "6 Months",
    "weeksCount": 26,
    "modulesCount": 6,
    "miniProjectsCount": 12,
    "finalProjectsCount": 1
  },
  {
    "slug": "cybersecurity",
    "code": "GRV-TRK-10",
    "category": "Cloud & Security",
    "title": "Cybersecurity Course",
    "subtitle": "From networking basics to defence, testing and reporting.",
    "stats": [
      {
        "value": "6",
        "label": "months"
      },
      {
        "value": "26",
        "label": "weeks"
      },
      {
        "value": "6",
        "label": "modules"
      },
      {
        "value": "12",
        "label": "mini projects"
      },
      {
        "value": "1",
        "label": "final project"
      }
    ],
    "brochure": {
      "pages": 24,
      "darkUrl": "/brochures/dark/cybersecurity.pdf",
      "printUrl": "/brochures/print/cybersecurity-print.pdf",
      "darkSizeMb": 1.7,
      "printSizeMb": 1.7,
      "darkCover": "/assets/brochures/cybersecurity-dark.webp",
      "printCover": "/assets/brochures/cybersecurity-print.webp"
    },
    "plan": {
      "heading": "The course plan",
      "lead": "A 6-month path for beginners. No earlier security experience is assumed. Each module builds on the one before and ends in two working projects. Computing and Networking Foundations",
      "items": [
        {
          "title": "Computing and Networking Foundations",
          "summary": "Set up a safe lab and explain how data moves across a network.",
          "weeks": "Weeks 1–4"
        },
        {
          "title": "Security Fundamentals and Scripting",
          "summary": "Apply core security ideas and write small defensive tools.",
          "weeks": "Weeks 5–8"
        },
        {
          "title": "Network and System Defence",
          "summary": "Harden systems and filter traffic with evidence.",
          "weeks": "Weeks 9–12"
        },
        {
          "title": "Web and Application Security",
          "summary": "Test a practice app with permission and recommend fixes.",
          "weeks": "Weeks 13–16"
        },
        {
          "title": "Security Operations and Incident Response",
          "summary": "Investigate alerts and write a clear incident report.",
          "weeks": "Weeks 17–20"
        },
        {
          "title": "Ethical Testing, Cloud and Governance",
          "summary": "Plan authorised testing and relate findings to business risk.",
          "weeks": "Weeks 21–24"
        },
        {
          "title": "Final Project",
          "summary": "Scope, assess, fix and report on one complete security project.",
          "weeks": "Weeks 25–26"
        }
      ],
      "learnerPath": [
        "Course",
        "Final project",
        "Course certificate",
        "Internship",
        "Internship certificate"
      ]
    },
    "delivery": {
      "note": "Suggested pace: 9–10 hours a week. Adjust it to your batch timetable.",
      "weeklyRhythm": [
        {
          "hours": "3 HOURS",
          "phase": "Learn",
          "detail": "Two concept sessions with live demos"
        },
        {
          "hours": "2 HOURS",
          "phase": "Practise",
          "detail": "Guided lab on the week’s topics"
        },
        {
          "hours": "3 HOURS",
          "phase": "Build",
          "detail": "Mini project work"
        },
        {
          "hours": "1–2 HOURS",
          "phase": "Review",
          "detail": "Quiz, lab review and doubt clearing"
        }
      ],
      "toolkit": [
        {
          "category": "Systems",
          "tools": "Linux and Windows"
        },
        {
          "category": "Lab",
          "tools": "VirtualBox or a similar tool"
        },
        {
          "category": "Networking",
          "tools": "Wireshark, Nmap"
        },
        {
          "category": "Web testing",
          "tools": "OWASP ZAP, Burp Suite Community"
        },
        {
          "category": "Monitoring",
          "tools": "Wazuh or Splunk"
        },
        {
          "category": "Scripting",
          "tools": "Python, Bash, Git"
        },
        {
          "category": "Practice targets",
          "tools": "Own lab, OWASP Juice Shop, DVWA"
        },
        {
          "category": "Frameworks",
          "tools": "OWASP, MITRE ATT&CK, ISO 27001"
        }
      ],
      "buildLoop": [
        "Scope",
        "Set up",
        "Assess",
        "Fix",
        "Verify",
        "Report"
      ]
    },
    "modules": [
      {
        "number": 1,
        "weeksRange": "Weeks 1–4",
        "title": "Computing and Networking",
        "tagline": "Know how systems work before protecting them.",
        "outcome": "Set up a safe lab and explain how data moves across a network.",
        "weeks": [
          {
            "code": "W01",
            "title": "Computers and operating systems",
            "topics": [
              {
                "code": "1.1",
                "title": "Hardware, processes and files"
              },
              {
                "code": "1.2",
                "title": "Virtual machines"
              },
              {
                "code": "1.3",
                "title": "Windows and Linux basics"
              },
              {
                "code": "1.4",
                "title": "Users and permissions"
              }
            ],
            "lab": "Build a virtual lab"
          },
          {
            "code": "W02",
            "title": "Linux command line",
            "topics": [
              {
                "code": "2.1",
                "title": "Navigation and files"
              },
              {
                "code": "2.2",
                "title": "Services and processes"
              },
              {
                "code": "2.3",
                "title": "Package management"
              },
              {
                "code": "2.4",
                "title": "Logs"
              }
            ],
            "lab": "Server administration tasks"
          },
          {
            "code": "W03",
            "title": "Networking basics",
            "topics": [
              {
                "code": "3.1",
                "title": "OSI and TCP/IP models"
              },
              {
                "code": "3.2",
                "title": "IP addressing and subnets"
              },
              {
                "code": "3.3",
                "title": "Ports and protocols"
              },
              {
                "code": "3.4",
                "title": "DNS and DHCP"
              }
            ],
            "lab": "Map your lab network"
          },
          {
            "code": "W04",
            "title": "Traffic and protocols",
            "topics": [
              {
                "code": "4.1",
                "title": "HTTP and TLS"
              },
              {
                "code": "4.2",
                "title": "Email protocols"
              },
              {
                "code": "4.3",
                "title": "Packet capture with Wireshark"
              },
              {
                "code": "4.4",
                "title": "Reading conversations"
              }
            ],
            "lab": "Analyse captured traffic"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 01",
            "title": "Home Security Lab",
            "summary": "An isolated lab for safe practice.",
            "mustHave": [
              "Two or more virtual machines",
              "Isolated network",
              "Setup guide and diagram"
            ],
            "skills": "Virtualisation, networking",
            "stretchGoal": "Snapshot and reset scripts"
          },
          {
            "code": "MINI PROJECT 02",
            "title": "Network Traffic Report",
            "summary": "Explain what happens on your lab network.",
            "mustHave": [
              "Capture your own traffic",
              "Identify protocols",
              "Note unencrypted data"
            ],
            "skills": "Wireshark, protocols",
            "stretchGoal": "Filter cheat sheet"
          }
        ]
      },
      {
        "number": 2,
        "weeksRange": "Weeks 5–8",
        "title": "Security Fundamentals and Scripting",
        "tagline": "Understand threats and automate routine work.",
        "outcome": "Apply core security ideas and write small defensive tools.",
        "weeks": [
          {
            "code": "W05",
            "title": "Core principles",
            "topics": [
              {
                "code": "5.1",
                "title": "Confidentiality, integrity, availability"
              },
              {
                "code": "5.2",
                "title": "Threats, vulnerabilities and risk"
              },
              {
                "code": "5.3",
                "title": "Defence in depth"
              },
              {
                "code": "5.4",
                "title": "Social engineering awareness"
              }
            ],
            "lab": "Risk list for a small office"
          },
          {
            "code": "W06",
            "title": "Cryptography",
            "topics": [
              {
                "code": "6.1",
                "title": "Hashing and salting"
              },
              {
                "code": "6.2",
                "title": "Symmetric and public key encryption"
              },
              {
                "code": "6.3",
                "title": "Certificates and TLS"
              },
              {
                "code": "6.4",
                "title": "Common mistakes"
              }
            ],
            "lab": "Verify file integrity"
          },
          {
            "code": "W07",
            "title": "Identity and access",
            "topics": [
              {
                "code": "7.1",
                "title": "Authentication factors"
              },
              {
                "code": "7.2",
                "title": "Password managers and MFA"
              },
              {
                "code": "7.3",
                "title": "Least privilege"
              },
              {
                "code": "7.4",
                "title": "Single sign-on"
              }
            ],
            "lab": "Access policy design"
          },
          {
            "code": "W08",
            "title": "Scripting",
            "topics": [
              {
                "code": "8.1",
                "title": "Python basics"
              },
              {
                "code": "8.2",
                "title": "Bash scripts"
              },
              {
                "code": "8.3",
                "title": "Parsing files and logs"
              },
              {
                "code": "8.4",
                "title": "Git basics"
              }
            ],
            "lab": "Failed login counter"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 03",
            "title": "File Integrity Monitor",
            "summary": "Notice when important files change.",
            "mustHave": [
              "Store file hashes",
              "Report changes",
              "Scheduled check"
            ],
            "skills": "Python, hashing",
            "stretchGoal": "Alert by email"
          },
          {
            "code": "MINI PROJECT 04",
            "title": "Password Policy Checker",
            "summary": "Help users choose stronger passwords.",
            "mustHave": [
              "Length and common word checks",
              "Clear advice",
              "Stores no passwords"
            ],
            "skills": "Scripting, identity",
            "stretchGoal": "Policy report"
          }
        ]
      },
      {
        "number": 3,
        "weeksRange": "Weeks 9–12",
        "title": "Network and System Defence",
        "tagline": "Reduce the ways in.",
        "outcome": "Harden systems and filter traffic with evidence.",
        "weeks": [
          {
            "code": "W09",
            "title": "Network security",
            "topics": [
              {
                "code": "9.1",
                "title": "Firewalls and rules"
              },
              {
                "code": "9.2",
                "title": "Segmentation"
              },
              {
                "code": "9.3",
                "title": "VPNs"
              },
              {
                "code": "9.4",
                "title": "Intrusion detection"
              }
            ],
            "lab": "Write firewall rules"
          },
          {
            "code": "W10",
            "title": "Linux hardening",
            "topics": [
              {
                "code": "10.1",
                "title": "Patching"
              },
              {
                "code": "10.2",
                "title": "Secure remote access"
              },
              {
                "code": "10.3",
                "title": "Service reduction"
              },
              {
                "code": "10.4",
                "title": "Auditing"
              }
            ],
            "lab": "Harden a server"
          },
          {
            "code": "W11",
            "title": "Windows security",
            "topics": [
              {
                "code": "11.1",
                "title": "Accounts and policies"
              },
              {
                "code": "11.2",
                "title": "Active Directory basics"
              },
              {
                "code": "11.3",
                "title": "Defender and updates"
              },
              {
                "code": "11.4",
                "title": "Event logs"
              }
            ],
            "lab": "Secure a workstation"
          },
          {
            "code": "W12",
            "title": "Vulnerability management",
            "topics": [
              {
                "code": "12.1",
                "title": "Asset inventory"
              },
              {
                "code": "12.2",
                "title": "Authorised scanning with Nmap"
              },
              {
                "code": "12.3",
                "title": "Severity and priority"
              },
              {
                "code": "12.4",
                "title": "Verifying fixes"
              }
            ],
            "lab": "Scan and fix your lab"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 05",
            "title": "Hardened Server",
            "summary": "Take a default server and secure it.",
            "mustHave": [
              "Baseline and checklist",
              "Firewall and access rules",
              "Before and after evidence"
            ],
            "skills": "Linux, hardening",
            "stretchGoal": "Automate with a script"
          },
          {
            "code": "MINI PROJECT 06",
            "title": "Segmented Lab Network",
            "summary": "Separate systems to limit damage.",
            "mustHave": [
              "Network zones",
              "Rules between zones",
              "Tests that prove blocking"
            ],
            "skills": "Firewalls, design",
            "stretchGoal": "Intrusion detection alerts"
          }
        ]
      },
      {
        "number": 4,
        "weeksRange": "Weeks 13–16",
        "title": "Web and Application Security",
        "tagline": "Find and fix weaknesses in applications.",
        "outcome": "Test a practice app with permission and recommend fixes.",
        "weeks": [
          {
            "code": "W13",
            "title": "Web foundations",
            "topics": [
              {
                "code": "13.1",
                "title": "Requests, cookies and sessions"
              },
              {
                "code": "13.2",
                "title": "Front end and back end"
              },
              {
                "code": "13.3",
                "title": "Databases"
              },
              {
                "code": "13.4",
                "title": "Browser security rules"
              }
            ],
            "lab": "Inspect a practice app"
          },
          {
            "code": "W14",
            "title": "OWASP Top 10",
            "topics": [
              {
                "code": "14.1",
                "title": "Broken access control"
              },
              {
                "code": "14.2",
                "title": "Injection"
              },
              {
                "code": "14.3",
                "title": "Authentication failures"
              },
              {
                "code": "14.4",
                "title": "Security misconfiguration"
              }
            ],
            "lab": "Study flaws in a training app"
          },
          {
            "code": "W15",
            "title": "Testing with tools",
            "topics": [
              {
                "code": "15.1",
                "title": "OWASP ZAP"
              },
              {
                "code": "15.2",
                "title": "Burp Suite Community"
              },
              {
                "code": "15.3",
                "title": "Manual verification"
              },
              {
                "code": "15.4",
                "title": "Recording evidence"
              }
            ],
            "lab": "Assess a training app"
          },
          {
            "code": "W16",
            "title": "Secure development",
            "topics": [
              {
                "code": "16.1",
                "title": "Input validation"
              },
              {
                "code": "16.2",
                "title": "Safe session handling"
              },
              {
                "code": "16.3",
                "title": "Dependency and secret checks"
              },
              {
                "code": "16.4",
                "title": "API security"
              }
            ],
            "lab": "Fix vulnerable code"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 07",
            "title": "Web Assessment Report",
            "summary": "Assess an intentionally vulnerable practice app.",
            "mustHave": [
              "Stated scope",
              "Findings with severity",
              "Clear fixes"
            ],
            "skills": "OWASP, ZAP, reporting",
            "stretchGoal": "Retest after fixing"
          },
          {
            "code": "MINI PROJECT 08",
            "title": "Secure Login System",
            "summary": "Build sign-in the safe way.",
            "mustHave": [
              "Hashed passwords",
              "Rate limiting and MFA",
              "Safe error messages"
            ],
            "skills": "Secure coding, identity",
            "stretchGoal": "Security test cases"
          }
        ]
      },
      {
        "number": 5,
        "weeksRange": "Weeks 17–20",
        "title": "Security Operations and Incident",
        "tagline": "Detect, investigate and respond.",
        "outcome": "Investigate alerts and write a clear incident report.",
        "weeks": [
          {
            "code": "W17",
            "title": "Logging and SIEM",
            "topics": [
              {
                "code": "17.1",
                "title": "Log sources"
              },
              {
                "code": "17.2",
                "title": "Collecting and searching logs"
              },
              {
                "code": "17.3",
                "title": "Wazuh or Splunk basics"
              },
              {
                "code": "17.4",
                "title": "Dashboards"
              }
            ],
            "lab": "Send lab logs to a SIEM"
          },
          {
            "code": "W18",
            "title": "Threat detection",
            "topics": [
              {
                "code": "18.1",
                "title": "Indicators of compromise"
              },
              {
                "code": "18.2",
                "title": "MITRE ATT&CK"
              },
              {
                "code": "18.3",
                "title": "Detection rules"
              },
              {
                "code": "18.4",
                "title": "False positives"
              }
            ],
            "lab": "Write detection rules"
          },
          {
            "code": "W19",
            "title": "Incident response",
            "topics": [
              {
                "code": "19.1",
                "title": "Response lifecycle"
              },
              {
                "code": "19.2",
                "title": "Triage and containment"
              },
              {
                "code": "19.3",
                "title": "Recovery"
              },
              {
                "code": "19.4",
                "title": "Communication"
              }
            ],
            "lab": "Tabletop exercise"
          },
          {
            "code": "W20",
            "title": "Digital forensics basics",
            "topics": [
              {
                "code": "20.1",
                "title": "Preserving evidence"
              },
              {
                "code": "20.2",
                "title": "Chain of custody"
              },
              {
                "code": "20.3",
                "title": "Disk and file analysis"
              },
              {
                "code": "20.4",
                "title": "Timelines"
              }
            ],
            "lab": "Analyse a practice image"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 09",
            "title": "Detection Dashboard",
            "summary": "Spot suspicious activity in your lab.",
            "mustHave": [
              "Central logs",
              "At least five rules",
              "Alert review notes"
            ],
            "skills": "SIEM, detection",
            "stretchGoal": "Map rules to MITRE ATT&CK"
          },
          {
            "code": "MINI PROJECT 10",
            "title": "Incident Report",
            "summary": "Investigate a simulated incident.",
            "mustHave": [
              "Timeline with evidence",
              "Cause and impact",
              "Actions to prevent repeats"
            ],
            "skills": "Forensics, response",
            "stretchGoal": "Response playbook"
          }
        ]
      },
      {
        "number": 6,
        "weeksRange": "Weeks 21–24",
        "title": "Ethical Testing, Cloud and Governance",
        "tagline": "Work lawfully, secure the cloud and report well.",
        "outcome": "Plan authorised testing and relate findings to business risk.",
        "weeks": [
          {
            "code": "W21",
            "title": "Ethical testing method",
            "topics": [
              {
                "code": "21.1",
                "title": "Law and authorisation"
              },
              {
                "code": "21.2",
                "title": "Scope and rules of engagement"
              },
              {
                "code": "21.3",
                "title": "Assessment phases"
              },
              {
                "code": "21.4",
                "title": "Responsible disclosure"
              }
            ],
            "lab": "Write a scope document"
          },
          {
            "code": "W22",
            "title": "Cloud security",
            "topics": [
              {
                "code": "22.1",
                "title": "Shared responsibility"
              },
              {
                "code": "22.2",
                "title": "Identity and permissions"
              },
              {
                "code": "22.3",
                "title": "Storage and network settings"
              },
              {
                "code": "22.4",
                "title": "Cloud logging"
              }
            ],
            "lab": "Review a cloud setup"
          },
          {
            "code": "W23",
            "title": "Risk and compliance",
            "topics": [
              {
                "code": "23.1",
                "title": "Security policies"
              },
              {
                "code": "23.2",
                "title": "ISO 27001 overview"
              },
              {
                "code": "23.3",
                "title": "GDPR and India’s DPDP Act"
              },
              {
                "code": "23.4",
                "title": "Business continuity"
              }
            ],
            "lab": "Draft a short policy"
          },
          {
            "code": "W24",
            "title": "Reporting and proposal",
            "topics": [
              {
                "code": "24.1",
                "title": "Writing for technical readers"
              },
              {
                "code": "24.2",
                "title": "Writing for managers"
              },
              {
                "code": "24.3",
                "title": "Prioritising fixes"
              },
              {
                "code": "24.4",
                "title": "Final project proposal"
              }
            ],
            "lab": "Executive summary"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 11",
            "title": "Cloud Security Review",
            "summary": "Check a test cloud account for risky settings.",
            "mustHave": [
              "Access and storage review",
              "Findings and fixes",
              "Cost-safe setup"
            ],
            "skills": "Cloud, identity",
            "stretchGoal": "Automated checks"
          },
          {
            "code": "MINI PROJECT 12",
            "title": "Risk Assessment Pack",
            "summary": "Assess a sample business.",
            "mustHave": [
              "Asset and risk register",
              "Recommended controls",
              "One-page summary"
            ],
            "skills": "Risk, communication",
            "stretchGoal": "Staff awareness guide"
          }
        ]
      }
    ],
    "finalProject": {
      "note": "Choose one. You may propose your own if it uses your own lab or an authorised target, has a written scope and ends in a report.",
      "options": [
        {
          "option": "OPTION A",
          "title": "Security Monitoring Centre",
          "summary": "Collect, detect and respond in your own lab.",
          "deliverables": [
            "Central logging",
            "Detection rules and alerts",
            "Response playbooks"
          ],
          "stack": "Wazuh · Linux · Python"
        },
        {
          "option": "OPTION B",
          "title": "Web Application Assessment",
          "summary": "Assess and fix an intentionally vulnerable app.",
          "deliverables": [
            "Written scope",
            "Evidence-based findings",
            "Fixes and retest"
          ],
          "stack": "OWASP ZAP · Burp Suite"
        },
        {
          "option": "OPTION C",
          "title": "Secure Small-Office Network",
          "summary": "Design and defend a segmented network.",
          "deliverables": [
            "Zones and firewall rules",
            "Hardened systems",
            "Proof of testing"
          ],
          "stack": "Networking · Firewalls · Linux"
        },
        {
          "option": "OPTION D",
          "title": "Cloud Hardening Project",
          "summary": "Secure a small cloud deployment.",
          "deliverables": [
            "Least-privilege access",
            "Logging and alerts",
            "Risk report"
          ],
          "stack": "Cloud · IAM · Scripting"
        }
      ]
    },
    "milestones": {
      "milestones": [
        {
          "timing": "Week 24",
          "phase": "Scope, permissions, lab design and success measures.",
          "detail": "Set up and assess"
        },
        {
          "timing": "Week 25, days 1–3",
          "phase": "Lab or environment built and first assessment done.",
          "detail": "Complete features"
        },
        {
          "timing": "Week 25, days 4–7",
          "phase": "Detection, testing or hardening completed with evidence.",
          "detail": "Verify and report"
        },
        {
          "timing": "Week 26, days 1–4",
          "phase": "Retest the fixes and write the final report.",
          "detail": "Demo day"
        },
        {
          "timing": "Week 26, days 5–7",
          "phase": "10-minute presentation, walkthrough and questions.",
          "detail": ""
        }
      ],
      "rubric": [
        {
          "label": "Technical execution",
          "weight": 25
        },
        {
          "label": "Method and evidence",
          "weight": 20
        },
        {
          "label": "Analysis and risk rating",
          "weight": 15
        },
        {
          "label": "Fixes and verification",
          "weight": 15
        },
        {
          "label": "Report and documentation",
          "weight": 15
        },
        {
          "label": "Presentation",
          "weight": 10
        }
      ]
    },
    "internship": {
      "tracks": [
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
      "practise": [
        {
          "skill": "Teamwork",
          "detail": "Shared notes, peer review and clear handover"
        },
        {
          "skill": "Planning",
          "detail": "Agreeing scope and rules before starting work"
        },
        {
          "skill": "Communication",
          "detail": "Weekly demos and short written updates"
        },
        {
          "skill": "Delivery",
          "detail": "Reporting, retesting and documentation"
        }
      ],
      "howToJoin": [
        "Finish course",
        "Apply",
        "Review",
        "Selection",
        "Onboarding"
      ],
      "note": "For internship duration, mode, start dates, eligibility and terms, contact Gravit at gravit.agency."
    },
    "workPlan": {
      "stages": [
        {
          "step": "01",
          "title": "Team tools, rules of engagement, confidentiality and project brief.",
          "detail": "Guided tasks",
          "output": "Setup complete"
        },
        {
          "step": "02",
          "title": "Supervised monitoring and hardening tasks, reviewed by a mentor.",
          "detail": "Team project",
          "output": "Reviewed tasks"
        },
        {
          "step": "03",
          "title": "Assess and defend a lab environment in a small team.",
          "detail": "Delivery and review",
          "output": "Findings report"
        },
        {
          "step": "04",
          "title": "Documentation, handover, final demo and mentor feedback.",
          "detail": "",
          "output": "Final report"
        }
      ],
      "evaluation": [
        {
          "label": "Task delivery",
          "weight": 30
        },
        {
          "label": "Technical quality",
          "weight": 25
        },
        {
          "label": "Teamwork and communication",
          "weight": 20
        },
        {
          "label": "Documentation",
          "weight": 15
        },
        {
          "label": "Final presentation",
          "weight": 10
        }
      ]
    },
    "certification": {
      "courseRequirements": [
        {
          "label": "Attendance",
          "detail": "Meet the attendance requirement of the batch"
        },
        {
          "label": "Mini projects",
          "detail": "Submit the required mini projects for review"
        },
        {
          "label": "Final project",
          "detail": "Pass the assessment based on the final project rubric"
        },
        {
          "label": "Demo",
          "detail": "Final project presented and explained"
        }
      ],
      "internshipRequirements": [
        {
          "label": "Participation",
          "detail": "Meet the attendance requirement of the internship"
        },
        {
          "label": "Tasks",
          "detail": "Complete the assigned tasks and team project"
        },
        {
          "label": "Evaluation",
          "detail": "Pass the internship evaluation"
        },
        {
          "label": "Handover",
          "detail": "Final report and demonstration submitted"
        }
      ],
      "issuanceFlow": [
        "Check requirements",
        "Mentor sign-off",
        "Assign ID",
        "Issue",
        "Verify"
      ],
      "note": "Each certificate carries the learner’s name, program, dates, a unique ID for verification and an authorised signature."
    },
    "career": {
      "cards": [
        {
          "eyebrow": "PORTFOLIO",
          "title": "GitHub profile",
          "detail": "Show lab write-ups and scripts, with all sensitive details removed. PROFILE Professional presence"
        },
        {
          "eyebrow": "RÉSUMÉ",
          "title": "One page, evidence first",
          "detail": "List skills you can demonstrate and the projects that prove them. INTERVIEW Mock practice"
        },
        {
          "eyebrow": "PROFILE",
          "title": "Professional presence",
          "detail": ""
        },
        {
          "eyebrow": "INTERVIEW",
          "title": "Mock practice",
          "detail": ""
        }
      ],
      "interviewTopics": [
        {
          "area": "Networking",
          "items": "TCP/IP, DNS, TLS, firewalls"
        },
        {
          "area": "Systems",
          "items": "Linux and Windows hardening"
        },
        {
          "area": "Web",
          "items": "OWASP Top 10 and fixes"
        },
        {
          "area": "Operations",
          "items": "Alert triage, logs, incident steps"
        },
        {
          "area": "Ethics",
          "items": "Authorisation, scope, disclosure"
        }
      ]
    },
    "gettingReady": {
      "checklist": [
        "A laptop that can run virtual machines (16 GB RAM recommended)",
        "A stable internet connection",
        "Virtualisation software and a Linux virtual machine",
        "Git installed and a GitHub account created",
        "A fixed weekly study slot",
        "Agreement to practise only where you have permission"
      ],
      "habits": [
        "Test only systems you own or may test in writing",
        "Take notes and evidence as you work",
        "Snapshot your lab before big changes",
        "Explain each finding in plain language",
        "Use AI tools to learn, and check every answer"
      ]
    },
    "icon": "/assets/certificates/cybersecurity.png",
    "duration": "6 Months",
    "weeksCount": 26,
    "modulesCount": 6,
    "miniProjectsCount": 12,
    "finalProjectsCount": 1
  },
  {
    "slug": "cloud-devops",
    "code": "GRV-TRK-11",
    "category": "Cloud & Security",
    "title": "Cloud & DevOps",
    "subtitle": "From the Linux command line to automated, monitored deployments.",
    "stats": [
      {
        "value": "6",
        "label": "months"
      },
      {
        "value": "26",
        "label": "weeks"
      },
      {
        "value": "6",
        "label": "modules"
      },
      {
        "value": "12",
        "label": "mini projects"
      },
      {
        "value": "1",
        "label": "final project"
      }
    ],
    "brochure": {
      "pages": 24,
      "darkUrl": "/brochures/dark/cloud-devops.pdf",
      "printUrl": "/brochures/print/cloud-devops-print.pdf",
      "darkSizeMb": 1.5,
      "printSizeMb": 1.5,
      "darkCover": "/assets/brochures/cloud-devops-dark.webp",
      "printCover": "/assets/brochures/cloud-devops-print.webp"
    },
    "plan": {
      "heading": "The course plan",
      "lead": "A 6-month path for beginners. No earlier programming experience is assumed. Each module builds on the one before and ends in two working projects. Linux, Networking and Git",
      "items": [
        {
          "title": "Linux, Networking and Git",
          "summary": "Run a Linux server, explain its network and manage work with Git.",
          "weeks": "Weeks 1–4"
        },
        {
          "title": "Scripting and Cloud Foundations",
          "summary": "Automate routine work and deploy a secure, small cloud setup.",
          "weeks": "Weeks 5–8"
        },
        {
          "title": "Containers and CI/CD",
          "summary": "Containerise an app and deliver it through a pipeline.",
          "weeks": "Weeks 9–12"
        },
        {
          "title": "Infrastructure as Code",
          "summary": "Create and configure environments repeatably.",
          "weeks": "Weeks 13–16"
        },
        {
          "title": "Kubernetes",
          "summary": "Deploy, expose, scale and update apps on Kubernetes.",
          "weeks": "Weeks 17–20"
        },
        {
          "title": "Reliability, Security and Cost",
          "summary": "Monitor a service, respond to failure and control cost.",
          "weeks": "Weeks 21–24"
        },
        {
          "title": "Final Project",
          "summary": "Design, automate, deploy and present one complete platform.",
          "weeks": "Weeks 25–26"
        }
      ],
      "learnerPath": [
        "Course",
        "Final project",
        "Course certificate",
        "Internship",
        "Internship certificate"
      ]
    },
    "delivery": {
      "note": "Suggested pace: 9–10 hours a week. Adjust it to your batch timetable.",
      "weeklyRhythm": [
        {
          "hours": "3 HOURS",
          "phase": "Learn",
          "detail": "Two concept sessions with live demos"
        },
        {
          "hours": "2 HOURS",
          "phase": "Practise",
          "detail": "Guided lab on the week’s topics"
        },
        {
          "hours": "3 HOURS",
          "phase": "Build",
          "detail": "Mini project work"
        },
        {
          "hours": "1–2 HOURS",
          "phase": "Review",
          "detail": "Quiz, code review and doubt clearing"
        }
      ],
      "toolkit": [
        {
          "category": "Systems",
          "tools": "Linux, Nginx"
        },
        {
          "category": "Scripting",
          "tools": "Bash, Python"
        },
        {
          "category": "Cloud",
          "tools": "AWS as the main platform"
        },
        {
          "category": "Containers",
          "tools": "Docker, Docker Compose, Kubernetes, Helm"
        },
        {
          "category": "Infrastructure",
          "tools": "Terraform, Ansible"
        },
        {
          "category": "Pipelines",
          "tools": "Git, GitHub Actions, Argo CD"
        },
        {
          "category": "Monitoring",
          "tools": "Prometheus, Grafana"
        },
        {
          "category": "Security",
          "tools": "Image, dependency and secret scanners"
        }
      ],
      "buildLoop": [
        "Plan",
        "Build",
        "Automate",
        "Deploy",
        "Monitor",
        "Improve"
      ]
    },
    "modules": [
      {
        "number": 1,
        "weeksRange": "Weeks 1–4",
        "title": "Linux, Networking and Git",
        "tagline": "The ground every cloud system stands on.",
        "outcome": "Run a Linux server, explain its network and manage work with Git.",
        "weeks": [
          {
            "code": "W01",
            "title": "Linux basics",
            "topics": [
              {
                "code": "1.1",
                "title": "Files, users and permissions"
              },
              {
                "code": "1.2",
                "title": "Processes and services"
              },
              {
                "code": "1.3",
                "title": "Package management"
              },
              {
                "code": "1.4",
                "title": "SSH access"
              }
            ],
            "lab": "Set up a server"
          },
          {
            "code": "W02",
            "title": "Networking",
            "topics": [
              {
                "code": "2.1",
                "title": "IP addresses and subnets"
              },
              {
                "code": "2.2",
                "title": "Ports, TCP and HTTP"
              },
              {
                "code": "2.3",
                "title": "DNS and TLS"
              },
              {
                "code": "2.4",
                "title": "Firewalls"
              }
            ],
            "lab": "Host a web page"
          },
          {
            "code": "W03",
            "title": "Git and collaboration",
            "topics": [
              {
                "code": "3.1",
                "title": "Commits and branches"
              },
              {
                "code": "3.2",
                "title": "Merging and conflicts"
              },
              {
                "code": "3.3",
                "title": "Pull requests"
              },
              {
                "code": "3.4",
                "title": "Branching strategies"
              }
            ],
            "lab": "Team Git workflow"
          },
          {
            "code": "W04",
            "title": "Web servers",
            "topics": [
              {
                "code": "4.1",
                "title": "Nginx"
              },
              {
                "code": "4.2",
                "title": "Reverse proxy"
              },
              {
                "code": "4.3",
                "title": "Logs"
              },
              {
                "code": "4.4",
                "title": "Troubleshooting"
              }
            ],
            "lab": "Proxy a small app"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 01",
            "title": "Self-managed Web Server",
            "summary": "Serve a site securely from Linux.",
            "mustHave": [
              "Hardened SSH",
              "Nginx with HTTPS",
              "Setup guide"
            ],
            "skills": "Linux, networking, TLS",
            "stretchGoal": "Automatic certificate renewal"
          },
          {
            "code": "MINI PROJECT 02",
            "title": "Server Health Script",
            "summary": "Report how a machine is doing.",
            "mustHave": [
              "CPU, memory and disk checks",
              "Service status",
              "Readable report"
            ],
            "skills": "Linux, shell",
            "stretchGoal": "Email alerts"
          }
        ]
      },
      {
        "number": 2,
        "weeksRange": "Weeks 5–8",
        "title": "Scripting and Cloud Foundations",
        "tagline": "Automate tasks and use core cloud services.",
        "outcome": "Automate routine work and deploy a secure, small cloud setup.",
        "weeks": [
          {
            "code": "W05",
            "title": "Shell scripting",
            "topics": [
              {
                "code": "5.1",
                "title": "Variables and conditions"
              },
              {
                "code": "5.2",
                "title": "Loops and functions"
              },
              {
                "code": "5.3",
                "title": "Exit codes and errors"
              },
              {
                "code": "5.4",
                "title": "Scheduled jobs"
              }
            ],
            "lab": "Backup script"
          },
          {
            "code": "W06",
            "title": "Python for operations",
            "topics": [
              {
                "code": "6.1",
                "title": "Files and JSON"
              },
              {
                "code": "6.2",
                "title": "Calling APIs"
              },
              {
                "code": "6.3",
                "title": "Cloud SDK basics"
              },
              {
                "code": "6.4",
                "title": "Simple tests"
              }
            ],
            "lab": "Resource inventory tool"
          },
          {
            "code": "W07",
            "title": "Cloud compute and identity",
            "topics": [
              {
                "code": "7.1",
                "title": "Regions and availability zones"
              },
              {
                "code": "7.2",
                "title": "Virtual machines"
              },
              {
                "code": "7.3",
                "title": "Users, roles and policies"
              },
              {
                "code": "7.4",
                "title": "Billing alerts"
              }
            ],
            "lab": "Launch a server safely"
          },
          {
            "code": "W08",
            "title": "Cloud storage and networks",
            "topics": [
              {
                "code": "8.1",
                "title": "Object storage"
              },
              {
                "code": "8.2",
                "title": "Managed databases"
              },
              {
                "code": "8.3",
                "title": "Virtual networks"
              },
              {
                "code": "8.4",
                "title": "Load balancers"
              }
            ],
            "lab": "Two-tier web app"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 03",
            "title": "Backup Automation",
            "summary": "Copy data to cloud storage on schedule.",
            "mustHave": [
              "Compression and upload",
              "Retention rules",
              "Restore test"
            ],
            "skills": "Shell, storage",
            "stretchGoal": "Failure notifications"
          },
          {
            "code": "MINI PROJECT 04",
            "title": "Cloud Web Application",
            "summary": "Run a small app with a managed database.",
            "mustHave": [
              "Private database",
              "Least-privilege roles",
              "Architecture diagram"
            ],
            "skills": "Compute, networking, IAM",
            "stretchGoal": "Auto scaling"
          }
        ]
      },
      {
        "number": 3,
        "weeksRange": "Weeks 9–12",
        "title": "Containers and CI/CD",
        "tagline": "Package once and ship automatically.",
        "outcome": "Containerise an app and deliver it through a pipeline.",
        "weeks": [
          {
            "code": "W09",
            "title": "Docker",
            "topics": [
              {
                "code": "9.1",
                "title": "Images and containers"
              },
              {
                "code": "9.2",
                "title": "Dockerfiles"
              },
              {
                "code": "9.3",
                "title": "Volumes and networks"
              },
              {
                "code": "9.4",
                "title": "Image size and safety"
              }
            ],
            "lab": "Containerise an app"
          },
          {
            "code": "W10",
            "title": "Docker Compose and registries",
            "topics": [
              {
                "code": "10.1",
                "title": "Multi-service apps"
              },
              {
                "code": "10.2",
                "title": "Environment settings"
              },
              {
                "code": "10.3",
                "title": "Tagging"
              },
              {
                "code": "10.4",
                "title": "Image scanning"
              }
            ],
            "lab": "App with database and cache"
          },
          {
            "code": "W11",
            "title": "Continuous integration",
            "topics": [
              {
                "code": "11.1",
                "title": "GitHub Actions"
              },
              {
                "code": "11.2",
                "title": "Build and test jobs"
              },
              {
                "code": "11.3",
                "title": "Caching"
              },
              {
                "code": "11.4",
                "title": "Secrets"
              }
            ],
            "lab": "Test on every pull request"
          },
          {
            "code": "W12",
            "title": "Continuous delivery",
            "topics": [
              {
                "code": "12.1",
                "title": "Environments and approvals"
              },
              {
                "code": "12.2",
                "title": "Deployment strategies"
              },
              {
                "code": "12.3",
                "title": "Rollback"
              },
              {
                "code": "12.4",
                "title": "Jenkins overview"
              }
            ],
            "lab": "Automated deployment"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 05",
            "title": "Containerised Application",
            "summary": "A multi-service app that starts with one command.",
            "mustHave": [
              "Small, safe images",
              "Compose setup",
              "Persistent data"
            ],
            "skills": "Docker, Compose",
            "stretchGoal": "Health checks"
          },
          {
            "code": "MINI PROJECT 06",
            "title": "Delivery Pipeline",
            "summary": "From commit to running service.",
            "mustHave": [
              "Tests and image build",
              "Staging and production",
              "Rollback step"
            ],
            "skills": "GitHub Actions, Docker",
            "stretchGoal": "Security scan gate"
          }
        ]
      },
      {
        "number": 4,
        "weeksRange": "Weeks 13–16",
        "title": "Infrastructure as Code",
        "tagline": "Describe infrastructure in files you can review.",
        "outcome": "Create and configure environments repeatably.",
        "weeks": [
          {
            "code": "W13",
            "title": "Terraform basics",
            "topics": [
              {
                "code": "13.1",
                "title": "Providers and resources"
              },
              {
                "code": "13.2",
                "title": "Variables and outputs"
              },
              {
                "code": "13.3",
                "title": "Plan and apply"
              },
              {
                "code": "13.4",
                "title": "State"
              }
            ],
            "lab": "Create a server with code"
          },
          {
            "code": "W14",
            "title": "Terraform in practice",
            "topics": [
              {
                "code": "14.1",
                "title": "Modules"
              },
              {
                "code": "14.2",
                "title": "Remote state and locking"
              },
              {
                "code": "14.3",
                "title": "Multiple environments"
              },
              {
                "code": "14.4",
                "title": "Reviewing changes"
              }
            ],
            "lab": "Reusable network module"
          },
          {
            "code": "W15",
            "title": "Configuration with Ansible",
            "topics": [
              {
                "code": "15.1",
                "title": "Inventory"
              },
              {
                "code": "15.2",
                "title": "Playbooks"
              },
              {
                "code": "15.3",
                "title": "Roles"
              },
              {
                "code": "15.4",
                "title": "Idempotence"
              }
            ],
            "lab": "Configure web servers"
          },
          {
            "code": "W16",
            "title": "Architecture and secrets",
            "topics": [
              {
                "code": "16.1",
                "title": "High availability"
              },
              {
                "code": "16.2",
                "title": "Secrets managers"
              },
              {
                "code": "16.3",
                "title": "Policy checks"
              },
              {
                "code": "16.4",
                "title": "Cost estimates"
              }
            ],
            "lab": "Design review"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 07",
            "title": "Environment from Code",
            "summary": "Build a full environment with Terraform.",
            "mustHave": [
              "Network, compute and database",
              "Separate dev and production",
              "Clean teardown"
            ],
            "skills": "Terraform, cloud",
            "stretchGoal": "Pipeline for plan and apply"
          },
          {
            "code": "MINI PROJECT 08",
            "title": "Server Configuration Kit",
            "summary": "Set up many servers the same way.",
            "mustHave": [
              "Playbooks and roles",
              "Safe secrets",
              "Repeatable runs"
            ],
            "skills": "Ansible, Linux",
            "stretchGoal": "Automated role tests"
          }
        ]
      },
      {
        "number": 5,
        "weeksRange": "Weeks 17–20",
        "title": "Kubernetes",
        "tagline": "Run containers at scale.",
        "outcome": "Deploy, expose, scale and update apps on Kubernetes.",
        "weeks": [
          {
            "code": "W17",
            "title": "Core objects",
            "topics": [
              {
                "code": "17.1",
                "title": "Cluster architecture"
              },
              {
                "code": "17.2",
                "title": "Pods and deployments"
              },
              {
                "code": "17.3",
                "title": "Services"
              },
              {
                "code": "17.4",
                "title": "kubectl"
              }
            ],
            "lab": "Deploy on a local cluster"
          },
          {
            "code": "W18",
            "title": "Configuration and storage",
            "topics": [
              {
                "code": "18.1",
                "title": "ConfigMaps and Secrets"
              },
              {
                "code": "18.2",
                "title": "Volumes"
              },
              {
                "code": "18.3",
                "title": "Resource limits"
              },
              {
                "code": "18.4",
                "title": "Health probes"
              }
            ],
            "lab": "Stateful application"
          },
          {
            "code": "W19",
            "title": "Networking and scaling",
            "topics": [
              {
                "code": "19.1",
                "title": "Ingress"
              },
              {
                "code": "19.2",
                "title": "Autoscaling"
              },
              {
                "code": "19.3",
                "title": "Rolling updates"
              },
              {
                "code": "19.4",
                "title": "Access control"
              }
            ],
            "lab": "Scale under load"
          },
          {
            "code": "W20",
            "title": "Helm and GitOps",
            "topics": [
              {
                "code": "20.1",
                "title": "Helm charts"
              },
              {
                "code": "20.2",
                "title": "Managed Kubernetes"
              },
              {
                "code": "20.3",
                "title": "Argo CD"
              },
              {
                "code": "20.4",
                "title": "Troubleshooting"
              }
            ],
            "lab": "Deploy from Git"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 09",
            "title": "Microservices on Kubernetes",
            "summary": "Run several services together.",
            "mustHave": [
              "Deployments and services",
              "Ingress and configuration",
              "Zero-downtime update"
            ],
            "skills": "Kubernetes, kubectl",
            "stretchGoal": "Autoscaling"
          },
          {
            "code": "MINI PROJECT 10",
            "title": "GitOps Deployment",
            "summary": "Let the repository drive the cluster.",
            "mustHave": [
              "Helm chart",
              "Automatic sync",
              "Rollback through Git"
            ],
            "skills": "Helm, Argo CD",
            "stretchGoal": "Preview environments"
          }
        ]
      },
      {
        "number": 6,
        "weeksRange": "Weeks 21–24",
        "title": "Reliability, Security and Cost",
        "tagline": "Keep systems healthy, safe and affordable.",
        "outcome": "Monitor a service, respond to failure and control cost.",
        "weeks": [
          {
            "code": "W21",
            "title": "Observability",
            "topics": [
              {
                "code": "21.1",
                "title": "Metrics with Prometheus"
              },
              {
                "code": "21.2",
                "title": "Grafana dashboards"
              },
              {
                "code": "21.3",
                "title": "Central logs"
              },
              {
                "code": "21.4",
                "title": "Tracing basics"
              }
            ],
            "lab": "Monitor a cluster"
          },
          {
            "code": "W22",
            "title": "Reliability",
            "topics": [
              {
                "code": "22.1",
                "title": "Service level objectives"
              },
              {
                "code": "22.2",
                "title": "Alerting"
              },
              {
                "code": "22.3",
                "title": "Incident response"
              },
              {
                "code": "22.4",
                "title": "Blameless reviews"
              }
            ],
            "lab": "Failure drill"
          },
          {
            "code": "W23",
            "title": "DevSecOps",
            "topics": [
              {
                "code": "23.1",
                "title": "Scanning code and images"
              },
              {
                "code": "23.2",
                "title": "Secrets detection"
              },
              {
                "code": "23.3",
                "title": "Least privilege"
              },
              {
                "code": "23.4",
                "title": "Supply chain basics"
              }
            ],
            "lab": "Secure the pipeline"
          },
          {
            "code": "W24",
            "title": "Cost and proposal",
            "topics": [
              {
                "code": "24.1",
                "title": "Tagging and budgets"
              },
              {
                "code": "24.2",
                "title": "Right-sizing"
              },
              {
                "code": "24.3",
                "title": "AI-assisted operations"
              },
              {
                "code": "24.4",
                "title": "Final project proposal"
              }
            ],
            "lab": "Cost review"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 11",
            "title": "Monitoring Stack",
            "summary": "See problems before users do.",
            "mustHave": [
              "Dashboards",
              "Useful alerts",
              "Runbook for each alert"
            ],
            "skills": "Prometheus, Grafana",
            "stretchGoal": "Service level report"
          },
          {
            "code": "MINI PROJECT 12",
            "title": "Secure Delivery Pipeline",
            "summary": "Block risky changes before release.",
            "mustHave": [
              "Dependency and image scans",
              "Secret checks",
              "Documented exceptions"
            ],
            "skills": "DevSecOps, CI/CD",
            "stretchGoal": "Signed images"
          }
        ]
      }
    ],
    "finalProject": {
      "note": "Choose one. You may propose your own if it is built from code, deploys through a pipeline, is monitored and can be removed safely.",
      "options": [
        {
          "option": "OPTION A",
          "title": "Production Web Platform",
          "summary": "A highly available app, built and run end to end.",
          "deliverables": [
            "Infrastructure as code",
            "Automated deployment",
            "Monitoring and backups"
          ],
          "stack": "AWS · Terraform · Docker"
        },
        {
          "option": "OPTION B",
          "title": "GitOps on Kubernetes",
          "summary": "Deliver microservices from a Git repository.",
          "deliverables": [
            "Cluster and Helm charts",
            "Automated sync and rollback",
            "Dashboards and alerts"
          ],
          "stack": "Kubernetes · Argo CD · Helm"
        },
        {
          "option": "OPTION C",
          "title": "Multi-environment Foundation",
          "summary": "A safe starting point for a small company.",
          "deliverables": [
            "Networks and access roles",
            "Dev, staging and production",
            "Budgets and policy checks"
          ],
          "stack": "Terraform · IAM · CI/CD"
        },
        {
          "option": "OPTION D",
          "title": "Reliability Platform",
          "summary": "Detect, respond to and learn from failures.",
          "deliverables": [
            "Metrics, logs and alerts",
            "Failure drills and runbooks",
            "Incident reports"
          ],
          "stack": "Prometheus · Grafana · Python"
        }
      ]
    },
    "milestones": {
      "milestones": [
        {
          "timing": "Week 24",
          "phase": "Requirements, architecture diagram, cost estimate and success measures.",
          "detail": "Core build"
        },
        {
          "timing": "Week 25, days 1–3",
          "phase": "Core infrastructure and a first automated deployment.",
          "detail": "Complete features"
        },
        {
          "timing": "Week 25, days 4–7",
          "phase": "Full pipeline, monitoring and security controls.",
          "detail": "Harden and deploy"
        },
        {
          "timing": "Week 26, days 1–4",
          "phase": "Failure tests, rollback, runbook and cost review.",
          "detail": "Demo day"
        },
        {
          "timing": "Week 26, days 5–7",
          "phase": "10-minute demonstration, walkthrough and questions.",
          "detail": ""
        }
      ],
      "rubric": [
        {
          "label": "Working deployment",
          "weight": 25
        },
        {
          "label": "Automation and code quality",
          "weight": 20
        },
        {
          "label": "Architecture and security",
          "weight": 15
        },
        {
          "label": "Reliability and testing",
          "weight": 15
        },
        {
          "label": "Documentation and runbooks",
          "weight": 15
        },
        {
          "label": "Presentation",
          "weight": 10
        }
      ]
    },
    "internship": {
      "tracks": [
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
      "practise": [
        {
          "skill": "Teamwork",
          "detail": "Git branches, pull requests and code review"
        },
        {
          "skill": "Planning",
          "detail": "Breaking a feature into small tasks and estimating them"
        },
        {
          "skill": "Communication",
          "detail": "Weekly demos and short written updates"
        },
        {
          "skill": "Delivery",
          "detail": "Testing, documentation and deployment"
        }
      ],
      "howToJoin": [
        "Finish course",
        "Apply",
        "Review",
        "Selection",
        "Onboarding"
      ],
      "note": "For internship duration, mode, start dates, eligibility and terms, contact Gravit at gravit.agency."
    },
    "workPlan": {
      "stages": [
        {
          "step": "01",
          "title": "Team tools, Git workflow, coding standards and project brief.",
          "detail": "Guided tasks",
          "output": "Setup complete"
        },
        {
          "step": "02",
          "title": "Small automation and pipeline tasks, each reviewed by a mentor.",
          "detail": "Team project",
          "output": "Merged pull requests"
        },
        {
          "step": "03",
          "title": "Build and run a service in a small team with weekly demos.",
          "detail": "Delivery and review",
          "output": "Working release"
        },
        {
          "step": "04",
          "title": "Documentation, handover, final demo and mentor feedback.",
          "detail": "",
          "output": "Final report"
        }
      ],
      "evaluation": [
        {
          "label": "Task delivery",
          "weight": 30
        },
        {
          "label": "Code quality",
          "weight": 25
        },
        {
          "label": "Teamwork and communication",
          "weight": 20
        },
        {
          "label": "Documentation",
          "weight": 15
        },
        {
          "label": "Final presentation",
          "weight": 10
        }
      ]
    },
    "certification": {
      "courseRequirements": [
        {
          "label": "Attendance",
          "detail": "Meet the attendance requirement of the batch"
        },
        {
          "label": "Mini projects",
          "detail": "Submit the required mini projects for review"
        },
        {
          "label": "Final project",
          "detail": "Pass the assessment based on the final project rubric"
        },
        {
          "label": "Demo",
          "detail": "Final project presented and explained"
        }
      ],
      "internshipRequirements": [
        {
          "label": "Participation",
          "detail": "Meet the attendance requirement of the internship"
        },
        {
          "label": "Tasks",
          "detail": "Complete the assigned tasks and team project"
        },
        {
          "label": "Evaluation",
          "detail": "Pass the internship evaluation"
        },
        {
          "label": "Handover",
          "detail": "Final report and demonstration submitted"
        }
      ],
      "issuanceFlow": [
        "Check requirements",
        "Mentor sign-off",
        "Assign ID",
        "Issue",
        "Verify"
      ],
      "note": "Each certificate carries the learner’s name, program, dates, a unique ID for verification and an authorised signature."
    },
    "career": {
      "cards": [
        {
          "eyebrow": "PORTFOLIO",
          "title": "GitHub profile",
          "detail": "Pin your best projects, each with a clear README, screenshots and a live link. PROFILE Professional presence"
        },
        {
          "eyebrow": "RÉSUMÉ",
          "title": "One page, evidence first",
          "detail": "List skills you can demonstrate and the projects that prove them. INTERVIEW Mock practice"
        },
        {
          "eyebrow": "PROFILE",
          "title": "Professional presence",
          "detail": ""
        },
        {
          "eyebrow": "INTERVIEW",
          "title": "Mock practice",
          "detail": ""
        }
      ],
      "interviewTopics": [
        {
          "area": "Linux and networks",
          "items": "Permissions, processes, DNS, TLS"
        },
        {
          "area": "Cloud",
          "items": "Compute, storage, identity, networking"
        },
        {
          "area": "Delivery",
          "items": "Pipelines, deployment strategies, rollback"
        },
        {
          "area": "Containers",
          "items": "Docker images, Kubernetes objects"
        },
        {
          "area": "Operations",
          "items": "Monitoring, incidents, troubleshooting"
        }
      ]
    },
    "gettingReady": {
      "checklist": [
        "A laptop with Windows, macOS or Linux (8 GB RAM recommended)",
        "A stable internet connection",
        "VS Code installed and a cloud account with billing alerts (charges may apply)",
        "Git installed and a GitHub account created",
        "A fixed weekly study slot"
      ],
      "habits": [
        "Type the code yourself instead of copying it",
        "Read the full error message before searching",
        "Delete cloud resources you are not using",
        "Explain your solution to someone else",
        "Use AI tools to learn, and be able to explain every line you submit"
      ]
    },
    "icon": "/assets/certificates/cloud-devops.png",
    "duration": "6 Months",
    "weeksCount": 26,
    "modulesCount": 6,
    "miniProjectsCount": 12,
    "finalProjectsCount": 1
  },
  {
    "slug": "digital-marketing",
    "code": "GRV-TRK-12",
    "category": "Design & Growth",
    "title": "Digital Marketing",
    "subtitle": "From audience research to campaigns you can measure.",
    "stats": [
      {
        "value": "6",
        "label": "months"
      },
      {
        "value": "26",
        "label": "weeks"
      },
      {
        "value": "6",
        "label": "modules"
      },
      {
        "value": "12",
        "label": "mini projects"
      },
      {
        "value": "1",
        "label": "final project"
      }
    ],
    "brochure": {
      "pages": 24,
      "darkUrl": "/brochures/dark/digital-marketing.pdf",
      "printUrl": "/brochures/print/digital-marketing-print.pdf",
      "darkSizeMb": 1.7,
      "printSizeMb": 1.7,
      "darkCover": "/assets/brochures/digital-marketing-dark.webp",
      "printCover": "/assets/brochures/digital-marketing-print.webp"
    },
    "plan": {
      "heading": "The course plan",
      "lead": "A 6-month path for beginners. No earlier marketing experience is assumed. Each module builds on the one before and ends in two practical projects. Marketing Foundations",
      "items": [
        {
          "title": "Marketing Foundations",
          "summary": "Define an audience, a message and measurable goals.",
          "weeks": "Weeks 1–4"
        },
        {
          "title": "Content and Social Media",
          "summary": "Plan and produce a month of consistent content.",
          "weeks": "Weeks 5–8"
        },
        {
          "title": "Websites and SEO",
          "summary": "Build a landing page and improve its search visibility.",
          "weeks": "Weeks 9–12"
        },
        {
          "title": "Paid Advertising",
          "summary": "Plan, set up and evaluate search and social campaigns.",
          "weeks": "Weeks 13–16"
        },
        {
          "title": "Email, Automation and CRM",
          "summary": "Build automated journeys with consent and clear measures.",
          "weeks": "Weeks 17–20"
        },
        {
          "title": "Analytics, AI and Strategy",
          "summary": "Report results and present a complete marketing strategy.",
          "weeks": "Weeks 21–24"
        },
        {
          "title": "Final Project",
          "summary": "Research, plan, run and present one complete campaign.",
          "weeks": "Weeks 25–26"
        }
      ],
      "learnerPath": [
        "Course",
        "Final project",
        "Course certificate",
        "Internship",
        "Internship certificate"
      ]
    },
    "delivery": {
      "note": "Suggested pace: 9–10 hours a week. Adjust it to your batch timetable.",
      "weeklyRhythm": [
        {
          "hours": "3 HOURS",
          "phase": "Learn",
          "detail": "Two concept sessions with live demos"
        },
        {
          "hours": "2 HOURS",
          "phase": "Practise",
          "detail": "Guided lab on the week’s topics"
        },
        {
          "hours": "3 HOURS",
          "phase": "Build",
          "detail": "Mini project work"
        },
        {
          "hours": "1–2 HOURS",
          "phase": "Review",
          "detail": "Quiz, work review and doubt clearing"
        }
      ],
      "toolkit": [
        {
          "category": "Design",
          "tools": "Canva, Figma"
        },
        {
          "category": "Website",
          "tools": "WordPress or a website builder"
        },
        {
          "category": "Search",
          "tools": "Search Console, keyword planning tools"
        },
        {
          "category": "Advertising",
          "tools": "Google Ads, Meta Ads Manager"
        },
        {
          "category": "Email and CRM",
          "tools": "An email platform and a CRM"
        },
        {
          "category": "Analytics",
          "tools": "Google Analytics 4, Tag Manager"
        },
        {
          "category": "Reporting",
          "tools": "Looker Studio, spreadsheets"
        },
        {
          "category": "AI",
          "tools": "An AI assistant, with facts checked"
        }
      ],
      "buildLoop": [
        "Research",
        "Plan",
        "Create",
        "Publish",
        "Measure",
        "Improve"
      ]
    },
    "modules": [
      {
        "number": 1,
        "weeksRange": "Weeks 1–4",
        "title": "Marketing Foundations",
        "tagline": "Understand people before promoting anything.",
        "outcome": "Define an audience, a message and measurable goals.",
        "weeks": [
          {
            "code": "W01",
            "title": "Marketing basics",
            "topics": [
              {
                "code": "1.1",
                "title": "What digital marketing covers"
              },
              {
                "code": "1.2",
                "title": "Owned, earned and paid media"
              },
              {
                "code": "1.3",
                "title": "The marketing funnel"
              },
              {
                "code": "1.4",
                "title": "Channel overview"
              }
            ],
            "lab": "Map a brand’s channels"
          },
          {
            "code": "W02",
            "title": "Audience research",
            "topics": [
              {
                "code": "2.1",
                "title": "Market and competitor research"
              },
              {
                "code": "2.2",
                "title": "Customer personas"
              },
              {
                "code": "2.3",
                "title": "Customer journey"
              },
              {
                "code": "2.4",
                "title": "Surveys and interviews"
              }
            ],
            "lab": "Build two personas"
          },
          {
            "code": "W03",
            "title": "Brand and message",
            "topics": [
              {
                "code": "3.1",
                "title": "Positioning"
              },
              {
                "code": "3.2",
                "title": "Value proposition"
              },
              {
                "code": "3.3",
                "title": "Tone of voice"
              },
              {
                "code": "3.4",
                "title": "Visual identity basics"
              }
            ],
            "lab": "Write a positioning statement"
          },
          {
            "code": "W04",
            "title": "Goals and measures",
            "topics": [
              {
                "code": "4.1",
                "title": "SMART goals"
              },
              {
                "code": "4.2",
                "title": "Key performance indicators"
              },
              {
                "code": "4.3",
                "title": "Budgets"
              },
              {
                "code": "4.4",
                "title": "Ethics and advertising standards"
              }
            ],
            "lab": "Set campaign goals"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 01",
            "title": "Brand Audit",
            "summary": "Review how a business presents itself online.",
            "mustHave": [
              "Channel review",
              "Competitor comparison",
              "Prioritised actions"
            ],
            "skills": "Research, analysis",
            "stretchGoal": "Customer interviews"
          },
          {
            "code": "MINI PROJECT 02",
            "title": "Audience Playbook",
            "summary": "Describe who to reach and how.",
            "mustHave": [
              "Two evidence-based personas",
              "Journey maps",
              "Message for each stage"
            ],
            "skills": "Personas, messaging",
            "stretchGoal": "Test messages with a survey"
          }
        ]
      },
      {
        "number": 2,
        "weeksRange": "Weeks 5–8",
        "title": "Content and Social Media",
        "tagline": "Create content people choose to engage with.",
        "outcome": "Plan and produce a month of consistent content.",
        "weeks": [
          {
            "code": "W05",
            "title": "Content strategy",
            "topics": [
              {
                "code": "5.1",
                "title": "Content pillars"
              },
              {
                "code": "5.2",
                "title": "Formats and channels"
              },
              {
                "code": "5.3",
                "title": "Editorial calendar"
              },
              {
                "code": "5.4",
                "title": "Repurposing"
              }
            ],
            "lab": "Monthly content calendar"
          },
          {
            "code": "W06",
            "title": "Copywriting",
            "topics": [
              {
                "code": "6.1",
                "title": "Headlines and hooks"
              },
              {
                "code": "6.2",
                "title": "Calls to action"
              },
              {
                "code": "6.3",
                "title": "Storytelling"
              },
              {
                "code": "6.4",
                "title": "Editing"
              }
            ],
            "lab": "Rewrite weak copy"
          },
          {
            "code": "W07",
            "title": "Visual and video content",
            "topics": [
              {
                "code": "7.1",
                "title": "Design with Canva or Figma"
              },
              {
                "code": "7.2",
                "title": "Short-form video"
              },
              {
                "code": "7.3",
                "title": "Captions and accessibility"
              },
              {
                "code": "7.4",
                "title": "Image and music rights"
              }
            ],
            "lab": "Create a post series"
          },
          {
            "code": "W08",
            "title": "Social media management",
            "topics": [
              {
                "code": "8.1",
                "title": "Platform differences"
              },
              {
                "code": "8.2",
                "title": "Community replies"
              },
              {
                "code": "8.3",
                "title": "Scheduling"
              },
              {
                "code": "8.4",
                "title": "Handling criticism"
              }
            ],
            "lab": "Plan a week of posts"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 03",
            "title": "Social Content Kit",
            "summary": "A month of ready-to-publish content.",
            "mustHave": [
              "Calendar with themes",
              "Designs and captions",
              "Posting guidelines"
            ],
            "skills": "Planning, copy, design",
            "stretchGoal": "Short video series"
          },
          {
            "code": "MINI PROJECT 04",
            "title": "Community Growth Plan",
            "summary": "Build an engaged following.",
            "mustHave": [
              "Channel choice with reasons",
              "Engagement routine",
              "Measures to track"
            ],
            "skills": "Social, community",
            "stretchGoal": "Creator partnership outline"
          }
        ]
      },
      {
        "number": 3,
        "weeksRange": "Weeks 9–12",
        "title": "Websites and SEO",
        "tagline": "Be found, and turn visits into action.",
        "outcome": "Build a landing page and improve its search visibility.",
        "weeks": [
          {
            "code": "W09",
            "title": "Websites and landing pages",
            "topics": [
              {
                "code": "9.1",
                "title": "Website builders and WordPress"
              },
              {
                "code": "9.2",
                "title": "Landing page structure"
              },
              {
                "code": "9.3",
                "title": "Forms and lead capture"
              },
              {
                "code": "9.4",
                "title": "Mobile and speed"
              }
            ],
            "lab": "Build a landing page"
          },
          {
            "code": "W10",
            "title": "Keyword research",
            "topics": [
              {
                "code": "10.1",
                "title": "Search intent"
              },
              {
                "code": "10.2",
                "title": "Finding keywords"
              },
              {
                "code": "10.3",
                "title": "Topic clusters"
              },
              {
                "code": "10.4",
                "title": "Competitor pages"
              }
            ],
            "lab": "Keyword plan"
          },
          {
            "code": "W11",
            "title": "On-page SEO",
            "topics": [
              {
                "code": "11.1",
                "title": "Titles and descriptions"
              },
              {
                "code": "11.2",
                "title": "Headings and content"
              },
              {
                "code": "11.3",
                "title": "Internal links"
              },
              {
                "code": "11.4",
                "title": "Image optimisation"
              }
            ],
            "lab": "Optimise a page"
          },
          {
            "code": "W12",
            "title": "Technical and off-page SEO",
            "topics": [
              {
                "code": "12.1",
                "title": "Crawling and indexing"
              },
              {
                "code": "12.2",
                "title": "Search Console"
              },
              {
                "code": "12.3",
                "title": "Backlinks done properly"
              },
              {
                "code": "12.4",
                "title": "Local SEO and business profiles"
              }
            ],
            "lab": "SEO audit"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 05",
            "title": "Lead Capture Page",
            "summary": "A page that turns visitors into enquiries.",
            "mustHave": [
              "Clear offer and form",
              "Mobile friendly",
              "Tracking set up"
            ],
            "skills": "Landing pages, copy",
            "stretchGoal": "Compare two versions"
          },
          {
            "code": "MINI PROJECT 06",
            "title": "SEO Audit and Plan",
            "summary": "Find what holds a website back.",
            "mustHave": [
              "Technical and content checks",
              "Keyword map",
              "Prioritised fixes"
            ],
            "skills": "SEO, research",
            "stretchGoal": "Local search plan"
          }
        ]
      },
      {
        "number": 4,
        "weeksRange": "Weeks 13–16",
        "title": "Paid Advertising",
        "tagline": "Spend carefully and learn from results.",
        "outcome": "Plan, set up and evaluate search and social campaigns.",
        "weeks": [
          {
            "code": "W13",
            "title": "Advertising fundamentals",
            "topics": [
              {
                "code": "13.1",
                "title": "Campaign objectives"
              },
              {
                "code": "13.2",
                "title": "Bidding and budgets"
              },
              {
                "code": "13.3",
                "title": "CPC, CPM, CTR and ROAS"
              },
              {
                "code": "13.4",
                "title": "Ad policies"
              }
            ],
            "lab": "Budget calculator"
          },
          {
            "code": "W14",
            "title": "Search ads",
            "topics": [
              {
                "code": "14.1",
                "title": "Google Ads structure"
              },
              {
                "code": "14.2",
                "title": "Match types and negatives"
              },
              {
                "code": "14.3",
                "title": "Writing ads"
              },
              {
                "code": "14.4",
                "title": "Landing page relevance"
              }
            ],
            "lab": "Draft a search campaign"
          },
          {
            "code": "W15",
            "title": "Social ads",
            "topics": [
              {
                "code": "15.1",
                "title": "Meta Ads Manager"
              },
              {
                "code": "15.2",
                "title": "Audiences"
              },
              {
                "code": "15.3",
                "title": "Creative formats"
              },
              {
                "code": "15.4",
                "title": "Retargeting and consent"
              }
            ],
            "lab": "Draft a social campaign"
          },
          {
            "code": "W16",
            "title": "Video and optimisation",
            "topics": [
              {
                "code": "16.1",
                "title": "YouTube and display ads"
              },
              {
                "code": "16.2",
                "title": "A/B testing"
              },
              {
                "code": "16.3",
                "title": "Reading reports"
              },
              {
                "code": "16.4",
                "title": "Improving campaigns"
              }
            ],
            "lab": "Analyse sample ad data"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 07",
            "title": "Search Campaign Plan",
            "summary": "A complete campaign ready to launch.",
            "mustHave": [
              "Keyword groups",
              "Ad copy variations",
              "Budget and forecast"
            ],
            "skills": "Google Ads, research",
            "stretchGoal": "Run a small test"
          },
          {
            "code": "MINI PROJECT 08",
            "title": "Social Ad Creative Test",
            "summary": "Find which message works best.",
            "mustHave": [
              "Two or more variations",
              "Audience and budget plan",
              "Decision rule"
            ],
            "skills": "Creative, testing",
            "stretchGoal": "Video version"
          }
        ]
      },
      {
        "number": 5,
        "weeksRange": "Weeks 17–20",
        "title": "Email, Automation and CRM",
        "tagline": "Keep the conversation going respectfully.",
        "outcome": "Build automated journeys with consent and clear measures.",
        "weeks": [
          {
            "code": "W17",
            "title": "Email marketing",
            "topics": [
              {
                "code": "17.1",
                "title": "Permission and list building"
              },
              {
                "code": "17.2",
                "title": "Writing emails"
              },
              {
                "code": "17.3",
                "title": "Design and deliverability"
              },
              {
                "code": "17.4",
                "title": "Open and click measures"
              }
            ],
            "lab": "Newsletter issue"
          },
          {
            "code": "W18",
            "title": "Customer relationships",
            "topics": [
              {
                "code": "18.1",
                "title": "CRM basics"
              },
              {
                "code": "18.2",
                "title": "Lead stages"
              },
              {
                "code": "18.3",
                "title": "Segmentation"
              },
              {
                "code": "18.4",
                "title": "Data privacy and India’s DPDP Act"
              }
            ],
            "lab": "Organise sample leads"
          },
          {
            "code": "W19",
            "title": "Marketing automation",
            "topics": [
              {
                "code": "19.1",
                "title": "Triggers and workflows"
              },
              {
                "code": "19.2",
                "title": "Welcome and follow-up series"
              },
              {
                "code": "19.3",
                "title": "Lead scoring"
              },
              {
                "code": "19.4",
                "title": "Testing journeys"
              }
            ],
            "lab": "Welcome sequence"
          },
          {
            "code": "W20",
            "title": "Partnerships and commerce",
            "topics": [
              {
                "code": "20.1",
                "title": "Influencer marketing"
              },
              {
                "code": "20.2",
                "title": "Affiliate marketing"
              },
              {
                "code": "20.3",
                "title": "Marketplace basics"
              },
              {
                "code": "20.4",
                "title": "Disclosure rules"
              }
            ],
            "lab": "Partner brief"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 09",
            "title": "Automated Nurture Journey",
            "summary": "Guide a new lead toward a decision.",
            "mustHave": [
              "Sign-up to follow-up flow",
              "Segmented messages",
              "Unsubscribe and consent"
            ],
            "skills": "Email, automation",
            "stretchGoal": "Lead scoring rules"
          },
          {
            "code": "MINI PROJECT 10",
            "title": "Retention Campaign",
            "summary": "Bring past customers back.",
            "mustHave": [
              "Customer segments",
              "Offer and message plan",
              "Success measure"
            ],
            "skills": "CRM, segmentation",
            "stretchGoal": "Referral idea"
          }
        ]
      },
      {
        "number": 6,
        "weeksRange": "Weeks 21–24",
        "title": "Analytics, AI and Strategy",
        "tagline": "Prove what worked and plan what comes next.",
        "outcome": "Report results and present a complete marketing strategy.",
        "weeks": [
          {
            "code": "W21",
            "title": "Web analytics",
            "topics": [
              {
                "code": "21.1",
                "title": "Google Analytics 4"
              },
              {
                "code": "21.2",
                "title": "Events and conversions"
              },
              {
                "code": "21.3",
                "title": "UTM tagging"
              },
              {
                "code": "21.4",
                "title": "Tag Manager basics"
              }
            ],
            "lab": "Set up tracking"
          },
          {
            "code": "W22",
            "title": "Reporting and attribution",
            "topics": [
              {
                "code": "22.1",
                "title": "Dashboards in Looker Studio"
              },
              {
                "code": "22.2",
                "title": "Attribution limits"
              },
              {
                "code": "22.3",
                "title": "Insights and actions"
              },
              {
                "code": "22.4",
                "title": "Presenting results"
              }
            ],
            "lab": "Monthly report"
          },
          {
            "code": "W23",
            "title": "AI in marketing",
            "topics": [
              {
                "code": "23.1",
                "title": "AI for research and drafts"
              },
              {
                "code": "23.2",
                "title": "Prompting for copy"
              },
              {
                "code": "23.3",
                "title": "Fact checking"
              },
              {
                "code": "23.4",
                "title": "Brand safety and disclosure"
              }
            ],
            "lab": "AI-assisted content review"
          },
          {
            "code": "W24",
            "title": "Strategy and proposal",
            "topics": [
              {
                "code": "24.1",
                "title": "Choosing channels"
              },
              {
                "code": "24.2",
                "title": "Campaign planning"
              },
              {
                "code": "24.3",
                "title": "Budget allocation"
              },
              {
                "code": "24.4",
                "title": "Final project proposal"
              }
            ],
            "lab": "One-page strategy"
          }
        ],
        "projects": [
          {
            "code": "MINI PROJECT 11",
            "title": "Marketing Dashboard",
            "summary": "One view of campaign performance.",
            "mustHave": [
              "Key measures",
              "Channel comparison",
              "Written recommendations"
            ],
            "skills": "Analytics, Looker Studio",
            "stretchGoal": "Automated email report"
          },
          {
            "code": "MINI PROJECT 12",
            "title": "Integrated Campaign Plan",
            "summary": "Join several channels around one goal.",
            "mustHave": [
              "Audience and message",
              "Calendar and budget",
              "Measurement plan"
            ],
            "skills": "Strategy, planning",
            "stretchGoal": "Launch a pilot"
          }
        ]
      }
    ],
    "finalProject": {
      "note": "Choose one. You may propose your own if it has a defined audience, measurable goals, a channel plan and a results report.",
      "options": [
        {
          "option": "OPTION A",
          "title": "Product Launch Campaign",
          "summary": "Take a new product from research to launch.",
          "deliverables": [
            "Audience and positioning",
            "Content, landing page and ads",
            "Results report"
          ],
          "stack": "Content · Ads · Analytics"
        },
        {
          "option": "OPTION B",
          "title": "Local Business Growth Plan",
          "summary": "Help a neighbourhood business win customers.",
          "deliverables": [
            "Business profile and local SEO",
            "Social content calendar",
            "Enquiry tracking"
          ],
          "stack": "SEO · Social · CRM"
        },
        {
          "option": "OPTION C",
          "title": "Online Store Campaign",
          "summary": "Increase sales for an online shop.",
          "deliverables": [
            "Funnel analysis",
            "Ad and email journeys",
            "Return on spend report"
          ],
          "stack": "Ads · Email · Analytics"
        },
        {
          "option": "OPTION D",
          "title": "Creator Brand Build",
          "summary": "Grow a focused personal or creator brand.",
          "deliverables": [
            "Positioning and pillars",
            "Published content series",
            "Growth review"
          ],
          "stack": "Video · Social · Storytelling"
        }
      ]
    },
    "milestones": {
      "milestones": [
        {
          "timing": "Week 24",
          "phase": "Business, audience, goals, channels, budget and success measures.",
          "detail": "Research and content"
        },
        {
          "timing": "Week 25, days 1–3",
          "phase": "Audience research, content plan and first assets.",
          "detail": "Complete features"
        },
        {
          "timing": "Week 25, days 4–7",
          "phase": "Landing page, campaign setup and tracking.",
          "detail": "Run and report"
        },
        {
          "timing": "Week 26, days 1–4",
          "phase": "Publish or simulate, measure, improve and write the report.",
          "detail": "Demo day"
        },
        {
          "timing": "Week 26, days 5–7",
          "phase": "10-minute presentation of the campaign and results, then questions.",
          "detail": ""
        }
      ],
      "rubric": [
        {
          "label": "Research and strategy",
          "weight": 25
        },
        {
          "label": "Content and creative",
          "weight": 20
        },
        {
          "label": "Channel execution",
          "weight": 15
        },
        {
          "label": "Measurement and analysis",
          "weight": 15
        },
        {
          "label": "Report and documentation",
          "weight": 15
        },
        {
          "label": "Presentation",
          "weight": 10
        }
      ]
    },
    "internship": {
      "tracks": [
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
      "practise": [
        {
          "skill": "Teamwork",
          "detail": "Content calendars, reviews and feedback"
        },
        {
          "skill": "Planning",
          "detail": "Breaking a campaign into tasks and deadlines"
        },
        {
          "skill": "Communication",
          "detail": "Weekly demos and short written updates"
        },
        {
          "skill": "Delivery",
          "detail": "Publishing, tracking and reporting"
        }
      ],
      "howToJoin": [
        "Finish course",
        "Apply",
        "Review",
        "Selection",
        "Onboarding"
      ],
      "note": "For internship duration, mode, start dates, eligibility and terms, contact Gravit at gravit.agency."
    },
    "workPlan": {
      "stages": [
        {
          "step": "01",
          "title": "Team tools, brand guidelines, approval steps and project brief.",
          "detail": "Guided tasks",
          "output": "Setup complete"
        },
        {
          "step": "02",
          "title": "Small content and campaign tasks, each reviewed by a mentor.",
          "detail": "Team project",
          "output": "Approved work"
        },
        {
          "step": "03",
          "title": "Plan and run a campaign in a small team with weekly reviews.",
          "detail": "Delivery and review",
          "output": "Campaign results"
        },
        {
          "step": "04",
          "title": "Documentation, handover, final demo and mentor feedback.",
          "detail": "",
          "output": "Final report"
        }
      ],
      "evaluation": [
        {
          "label": "Task delivery",
          "weight": 30
        },
        {
          "label": "Work quality",
          "weight": 25
        },
        {
          "label": "Teamwork and communication",
          "weight": 20
        },
        {
          "label": "Documentation",
          "weight": 15
        },
        {
          "label": "Final presentation",
          "weight": 10
        }
      ]
    },
    "certification": {
      "courseRequirements": [
        {
          "label": "Attendance",
          "detail": "Meet the attendance requirement of the batch"
        },
        {
          "label": "Mini projects",
          "detail": "Submit the required mini projects for review"
        },
        {
          "label": "Final project",
          "detail": "Pass the assessment based on the final project rubric"
        },
        {
          "label": "Demo",
          "detail": "Final project presented and explained"
        }
      ],
      "internshipRequirements": [
        {
          "label": "Participation",
          "detail": "Meet the attendance requirement of the internship"
        },
        {
          "label": "Tasks",
          "detail": "Complete the assigned tasks and team project"
        },
        {
          "label": "Evaluation",
          "detail": "Pass the internship evaluation"
        },
        {
          "label": "Handover",
          "detail": "Final report and demonstration submitted"
        }
      ],
      "issuanceFlow": [
        "Check requirements",
        "Mentor sign-off",
        "Assign ID",
        "Issue",
        "Verify"
      ],
      "note": "Each certificate carries the learner’s name, program, dates, a unique ID for verification and an authorised signature."
    },
    "career": {
      "cards": [
        {
          "eyebrow": "PORTFOLIO",
          "title": "Campaign portfolio",
          "detail": "Show your best work with the goal, your actions and the results. PROFILE Professional presence"
        },
        {
          "eyebrow": "RÉSUMÉ",
          "title": "One page, evidence first",
          "detail": "List skills you can demonstrate and the projects that prove them. INTERVIEW Mock practice"
        },
        {
          "eyebrow": "PROFILE",
          "title": "Professional presence",
          "detail": ""
        },
        {
          "eyebrow": "INTERVIEW",
          "title": "Mock practice",
          "detail": ""
        }
      ],
      "interviewTopics": [
        {
          "area": "Strategy",
          "items": "Audience, funnel, goals"
        },
        {
          "area": "Content",
          "items": "Copy, calendar, platform choice"
        },
        {
          "area": "SEO",
          "items": "Intent, on-page and technical basics"
        },
        {
          "area": "Paid media",
          "items": "Budgets, CTR, CPC, ROAS"
        },
        {
          "area": "Analytics",
          "items": "Conversions, UTM tags, reporting"
        }
      ]
    },
    "gettingReady": {
      "checklist": [
        "A laptop with a modern web browser (8 GB RAM recommended)",
        "A stable internet connection",
        "Accounts for the design, analytics and advertising tools",
        "An advertising budget is optional; live ads cost money",
        "A fixed weekly study slot"
      ],
      "habits": [
        "Start with the audience, not the channel",
        "Write the goal before creating anything",
        "Test one change at a time",
        "Keep claims honest and respect consent",
        "Use AI tools to draft, and check every fact"
      ]
    },
    "icon": "/assets/certificates/digital-marketing.png",
    "duration": "6 Months",
    "weeksCount": 26,
    "modulesCount": 6,
    "miniProjectsCount": 12,
    "finalProjectsCount": 1
  }
];

export function getCourseBySlug(slug?: string | null): CourseCatalogEntry | undefined {
  if (!slug) return undefined;
  return COURSE_CATALOG.find((c) => c.slug === slug);
}

export function getAdjacentCourses(slug: string): {
  prev: CourseCatalogEntry;
  next: CourseCatalogEntry;
} {
  const idx = COURSE_CATALOG.findIndex((c) => c.slug === slug);
  const safeIdx = idx >= 0 ? idx : 0;
  return {
    prev: COURSE_CATALOG[(safeIdx - 1 + COURSE_CATALOG.length) % COURSE_CATALOG.length],
    next: COURSE_CATALOG[(safeIdx + 1) % COURSE_CATALOG.length],
  };
}
