// Portfolio data shared by SelectedWork (desktop) and MobileSections (phones).
// No performance/growth figures here until they are verified with the client.

export interface ConceptProject {
  id: number;
  number: string;
  brandName: string;
  categoryTag: string;
  industry: string;
  headline: string;
  description: string;
  image: string;
  route: string;
  ctaText: string;
}

export const concepts: ConceptProject[] = [
  {
    id: 1,
    number: "01",
    brandName: "AURA Estates",
    categoryTag: "Real Estate",
    industry: "Architecture & Prime Living",
    headline: "Private Viewing & Architectural Archive",
    description: "Curated residential showcase featuring interactive multi-tier floorplans, daylight orientation studies, and private viewing appointment scheduling.",
    image: "/assets/work/aura_estates_preview.webp",
    route: "/concepts/real-estate",
    ctaText: "Launch Platform"
  },
  {
    id: 2,
    number: "02",
    brandName: "AETHEL Health",
    categoryTag: "Healthcare",
    industry: "Clinical & Telehealth Systems",
    headline: "Digital Triage & Attending Physician Directory",
    description: "Academic medical platform engineered with specialty department directories, physician availability routing, and instant digital patient triage.",
    image: "/assets/work/aethel_health_preview.webp",
    route: "/concepts/healthcare",
    ctaText: "Launch Platform"
  },
  {
    id: 3,
    number: "03",
    brandName: "VÉLORA Grand Resort",
    categoryTag: "Hospitality",
    industry: "Luxury Hospitality & Suites",
    headline: "Real-Time Suite Reservation Engine",
    description: "High-touch hospitality platform featuring live calendar availability, cellar sommelier scheduling, and sensory suite previews.",
    image: "/assets/work/velora_resort_preview.webp",
    route: "/concepts/hotel",
    ctaText: "Launch Platform"
  },
  {
    id: 4,
    number: "04",
    brandName: "ATELIER NORDIC",
    categoryTag: "Furniture",
    industry: "Modern Scandinavian Craft",
    headline: "Architectural Living & Tactile Commerce",
    description: "Minimalist Scandinavian interior platform featuring material texture exploration, interactive cart drawer, and craftsmanship provenance.",
    image: "/assets/work/atelier_nordic_preview.webp",
    route: "/concepts/furniture",
    ctaText: "Launch Platform"
  },
  {
    id: 5,
    number: "05",
    brandName: "UTSHA STUDIOS",
    categoryTag: "Fashion",
    industry: "Avant-Garde Couture",
    headline: "Limited Drop Architecture & Editorial Store",
    description: "High-fashion release portal featuring collection drop countdowns, real-time size matrix selection, and multi-currency checkout.",
    image: "/assets/work/utsha_studios_preview.webp",
    route: "/concepts/retail-ecommerce",
    ctaText: "Launch Platform"
  },
  {
    id: 6,
    number: "06",
    brandName: "STRATA Analytics",
    categoryTag: "SaaS Platform",
    industry: "Distributed Cloud Telemetry",
    headline: "High-Throughput Ingest & Observability Console",
    description: "Enterprise observability platform with interactive SVG throughput charts, live HTTP event streams, and synthetic load testing tools.",
    image: "/assets/work/strata_analytics_preview.webp",
    route: "/concepts/saas-dashboard",
    ctaText: "Launch Platform"
  }
];

export const categories = [
  "All Platforms",
  "Real Estate",
  "Healthcare",
  "Hospitality",
  "Furniture",
  "Fashion",
  "SaaS Platform"
];

export const clients = [
  {
    index: '01',
    name: 'Little Stars Academy',
    slug: 'little-stars',
    result: 'Playgroup academy platform with zero layout shift and automated intake notifications.',
    link: 'https://little-stars-academy.pages.dev/',
    tag: 'Playgroup Academy',
    image: "/images/Little_Stars.webp",
    stack: ['React 19', 'Tailwind v4', 'Framer Motion', 'Supabase']
  },
  {
    index: '02',
    name: 'SSV School',
    slug: 'ssvemhs',
    result: 'Full institutional rebuild with physics-based scrolling, faculty directory, and notice infrastructure.',
    link: 'https://ssvemhs.pages.dev/',
    tag: 'Institutional Portal',
    image: "/images/SSVEMHS.webp",
    stack: ['React 19', 'Three.js', 'Gemini AI', 'Supabase']
  },
  {
    index: '03',
    name: 'Wonderkids Academy',
    slug: 'wonderkids',
    result: 'High-density administrative workstation with interactive parent telemetry and role-based views.',
    link: 'https://wonderkids-67h.pages.dev/',
    tag: 'Academy Workstation',
    image: "/images/WonderKids.webp",
    stack: ['React', 'UI/UX', 'Dashboard', 'Admin']
  }
];
