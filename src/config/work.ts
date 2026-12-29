// Portfolio data shared by SelectedWork (desktop), WorkShowcase, MobileSections, and CaseStudy.
// No unverified performance/growth figures here.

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

export interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
  viewport: 'desktop' | 'mobile';
}

export interface ClientProject {
  index: string;
  name: string;
  slug: string;
  result: string;
  link: string;
  tag: string;
  image: string;
  stack: string[];
  video: string;
  desktopVideo?: string;
  mobileVideo?: string;
  poster: string;
  hasAudio: boolean;
  videoDuration: string;
  videoLabel: string;
  contactSheet?: string;
  gallery: GalleryItem[];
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

export const clients: ClientProject[] = [
  {
    index: '01',
    name: 'Little Stars Academy',
    slug: 'little-stars',
    result: 'Play-first preschool platform with interactive daily timeline, program explorer, teacher directory, and visit booking.',
    link: 'https://little-stars-academy.pages.dev/',
    tag: 'Playgroup & Preschool',
    image: '/images/Little_Stars.webp',
    stack: ['React 19', 'Tailwind v4', 'Framer Motion', 'Supabase'],
    video: '/assets/work/videos/little-stars-showcase.mp4',
    desktopVideo: '/assets/work/videos/little-stars-showcase.mp4',
    poster: '/assets/work/little-stars/poster.webp',
    hasAudio: true,
    videoDuration: '0:38',
    videoLabel: 'Little Stars Academy interactive showcase reel',
    gallery: [
      { src: '/assets/work/little-stars/hero.webp', alt: 'Little Stars Academy desktop hero', caption: 'Interactive storybook hero with play-first messaging and floating doodles', viewport: 'desktop' },
      { src: '/assets/work/little-stars/why-us.webp', alt: 'Little Stars Why Us section', caption: 'Care philosophy and parent reassurance highlights', viewport: 'desktop' },
      { src: '/assets/work/little-stars/programs-nursery.webp', alt: 'Little Stars Nursery program card', caption: 'Filterable age-stage program cards for Playgroup, Nursery, LKG & UKG', viewport: 'desktop' },
      { src: '/assets/work/little-stars/day-timeline.webp', alt: 'Little Stars daily timeline', caption: 'Interactive tap-through daily schedule from welcome to home time', viewport: 'desktop' },
      { src: '/assets/work/little-stars/teachers.webp', alt: 'Little Stars educators showcase', caption: 'Educators and classroom mentorship overview', viewport: 'desktop' },
      { src: '/assets/work/little-stars/admissions-fees.webp', alt: 'Little Stars admissions and fees', caption: 'Clear admissions steps and program fee summary', viewport: 'desktop' },
      { src: '/assets/work/little-stars/book-visit.webp', alt: 'Little Stars book a visit form', caption: 'Direct campus visit booking and parent inquiry flow', viewport: 'desktop' },
      { src: '/assets/work/little-stars/mobile-hero.webp', alt: 'Little Stars mobile hero view', caption: 'Mobile hero tuned for quick parent calls and tour bookings', viewport: 'mobile' },
      { src: '/assets/work/little-stars/mobile-programs.webp', alt: 'Little Stars mobile programs view', caption: 'Responsive program picker and sticky action bar on phones', viewport: 'mobile' },
    ]
  },
  {
    index: '02',
    name: 'SSV School',
    slug: 'ssvemhs',
    result: 'Institutional portal for Pulivendula’s AP State Board school featuring wing-based academics, campus gallery, and admissions portal.',
    link: 'https://ssvemhs.pages.dev/',
    tag: 'Institutional Portal',
    image: '/images/SSVEMHS.webp',
    stack: ['React 19', 'Tailwind v4', 'Motion', 'Supabase'],
    video: '/assets/work/videos/ssvemhs-showcase.mp4',
    desktopVideo: '/assets/work/videos/ssvemhs-showcase.mp4',
    poster: '/assets/work/ssvemhs/poster.webp',
    hasAudio: false,
    videoDuration: '0:34',
    videoLabel: 'SSVEMHS director reel walkthrough',
    contactSheet: '/assets/work/ssvemhs/contact-sheet.webp',
    gallery: [
      { src: '/assets/work/ssvemhs/hero.webp', alt: 'SSVEMHS desktop hero', caption: 'Editorial institutional hero with 4-wing quick navigation', viewport: 'desktop' },
      { src: '/assets/work/ssvemhs/about-bento.webp', alt: 'SSVEMHS about bento grid', caption: 'Heritage overview since 2004 in a clean bento layout', viewport: 'desktop' },
      { src: '/assets/work/ssvemhs/academics.webp', alt: 'SSVEMHS academics curriculum matrix', caption: 'Wing-by-wing curriculum explorer from Pre-Primary to High School', viewport: 'desktop' },
      { src: '/assets/work/ssvemhs/campus-journey.webp', alt: 'SSVEMHS daily campus journey', caption: 'Structured daily routine from morning assembly to lab sessions', viewport: 'desktop' },
      { src: '/assets/work/ssvemhs/gallery.webp', alt: 'SSVEMHS campus photo gallery', caption: 'Filterable campus life gallery across events, sports, and academics', viewport: 'desktop' },
      { src: '/assets/work/ssvemhs/gallery-lightbox.webp', alt: 'SSVEMHS gallery lightbox view', caption: 'Full-screen lightbox inspection for campus photography', viewport: 'desktop' },
      { src: '/assets/work/ssvemhs/news-events.webp', alt: 'SSVEMHS news and announcements', caption: 'Notice board and school event updates', viewport: 'desktop' },
      { src: '/assets/work/ssvemhs/admissions.webp', alt: 'SSVEMHS admissions page', caption: 'Dedicated 2026–27 admissions inquiry page and step guide', viewport: 'desktop' },
      { src: '/assets/work/ssvemhs/portal-login.webp', alt: 'SSVEMHS portal login screen', caption: 'Clean authentication screen for the school portal', viewport: 'desktop' },
      { src: '/assets/work/ssvemhs/mobile-hero.webp', alt: 'SSVEMHS mobile hero view', caption: 'Mobile-first hero with direct wing shortcuts and WhatsApp access', viewport: 'mobile' },
    ]
  },
  {
    index: '03',
    name: 'Wonderkids Academy',
    slug: 'wonderkids',
    result: 'Interactive Nursery to Grade 10 school platform featuring filterable programs, daily timeline, faculty showcase, and guided admissions.',
    link: 'https://wonderkids-67h.pages.dev/',
    tag: 'School Platform',
    image: '/images/WonderKids.webp',
    stack: ['React 19', 'Tailwind v4', 'Interactive UI', 'Supabase'],
    video: '/assets/work/videos/wonderkids-showcase.mp4',
    desktopVideo: '/assets/work/videos/wonderkids-desktop-loop.mp4',
    mobileVideo: '/assets/work/videos/wonderkids-mobile-loop.mp4',
    poster: '/assets/work/wonderkids/poster.webp',
    hasAudio: true,
    videoDuration: '0:33',
    videoLabel: 'WonderKids Academy director cut walkthrough',
    contactSheet: '/assets/work/wonderkids/contact-sheet.webp',
    gallery: [
      { src: '/assets/work/wonderkids/hero.webp', alt: 'WonderKids desktop hero', caption: 'Playful hero featuring interactive stickers and draggable sun mascot', viewport: 'desktop' },
      { src: '/assets/work/wonderkids/programs.webp', alt: 'WonderKids programs explorer', caption: 'Filterable academic stages from Pre-Primary to Secondary', viewport: 'desktop' },
      { src: '/assets/work/wonderkids/day-timeline.webp', alt: 'WonderKids daily schedule timeline', caption: 'Interactive day timeline covering classroom, art, and sports blocks', viewport: 'desktop' },
      { src: '/assets/work/wonderkids/features.webp', alt: 'WonderKids campus features', caption: 'Safety, campus facilities, and family highlights', viewport: 'desktop' },
      { src: '/assets/work/wonderkids/admissions.webp', alt: 'WonderKids admissions page', caption: 'Three-step enrollment overview for prospective families', viewport: 'desktop' },
      { src: '/assets/work/wonderkids/teachers.webp', alt: 'WonderKids faculty page', caption: 'Educators directory and faculty profile overview', viewport: 'desktop' },
      { src: '/assets/work/wonderkids/mobile-hero.webp', alt: 'WonderKids mobile hero view', caption: 'Crisp mobile hero retaining full-bleed hierarchy and touch actions', viewport: 'mobile' },
      { src: '/assets/work/wonderkids/mobile-programs.webp', alt: 'WonderKids mobile programs view', caption: 'Touch-friendly program stage filter on narrow viewports', viewport: 'mobile' },
    ]
  }
];
