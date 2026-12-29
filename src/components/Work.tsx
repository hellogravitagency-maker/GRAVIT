import SEO from './SEO';
import PageIntro from './ui/PageIntro';
import WorkShowcase from './home/WorkShowcase';
import IndustryStrip from './home/IndustryStrip';
import CtaPanel from './CtaPanel';
import { clients, type GalleryItem } from '../config/work';

export interface CaseStudyEntry {
  slug: string;
  category: string;
  title: string;
  client: string;
  role: string;
  desc: string;
  challenge: string;
  solution: string;
  tags: string[];
  year: string;
  link: string;
  color: string;
  image: string;
  video: string;
  poster: string;
  hasAudio: boolean;
  videoDuration: string;
  videoLabel: string;
  contactSheet?: string;
  gallery: GalleryItem[];
}

const bySlug = Object.fromEntries(clients.map((c) => [c.slug, c]));

// Case-study data, read by CaseStudy.tsx via /work/:slug
export const projectsData: Record<string, CaseStudyEntry> = {
  "ssvemhs": {
    slug: 'ssvemhs',
    category: 'Institutional Portal',
    title: 'SSVEMHS',
    client: 'Sree Swamy Vivekananda English Medium High School',
    role: 'Institutional Architecture & Digital Design',
    desc: 'A rebuilt institutional portal for Pulivendula’s AP State Board school featuring wing-based academics, a campus life gallery, structured admissions, and a dedicated login portal.',
    challenge: 'Parents and prospective students needed a clear, mobile-friendly way to inspect all four academic wings (Pre-Primary through High School), check campus schedules, browse announcements, and begin 2026–27 admissions without wrestling with slow, fragmented pages.',
    solution: 'We designed and engineered a calm, high-contrast editorial portal pairing structured wing navigation with an interactive daily campus journey, filterable gallery with lightbox inspection, notice board, WhatsApp admissions shortcut, and a clean portal login flow.',
    tags: bySlug['ssvemhs'].stack,
    year: '2026',
    link: bySlug['ssvemhs'].link,
    color: '#0A0A0F',
    image: bySlug['ssvemhs'].image,
    video: bySlug['ssvemhs'].video,
    poster: bySlug['ssvemhs'].poster,
    hasAudio: bySlug['ssvemhs'].hasAudio,
    videoDuration: bySlug['ssvemhs'].videoDuration,
    videoLabel: bySlug['ssvemhs'].videoLabel,
    contactSheet: bySlug['ssvemhs'].contactSheet,
    gallery: bySlug['ssvemhs'].gallery,
  },
  "little-stars": {
    slug: 'little-stars',
    category: 'Playgroup & Preschool',
    title: 'Little Stars',
    client: 'Little Stars Academy',
    role: 'Brand Identity & Web Engineering',
    desc: 'A warm, play-first preschool website engineered for ages 2–6 with interactive program stages, a tap-through daily schedule, teacher highlights, fee clarity, and direct tour booking.',
    challenge: 'The academy needed an admissions experience that captures the joy and trust of early childhood education while making daily routines, age-stage programs, fees, and visit booking effortless for parents browsing on mobile networks.',
    solution: 'We crafted a storybook-inspired interface with tactile rounded cards, an interactive daily timeline from welcome to home time, Playgroup-to-UKG program filtering, transparent admissions and fee views, and optimized responsive media.',
    tags: bySlug['little-stars'].stack,
    year: '2026',
    link: bySlug['little-stars'].link,
    color: '#0A0A0F',
    image: bySlug['little-stars'].image,
    video: bySlug['little-stars'].video,
    poster: bySlug['little-stars'].poster,
    hasAudio: bySlug['little-stars'].hasAudio,
    videoDuration: bySlug['little-stars'].videoDuration,
    videoLabel: bySlug['little-stars'].videoLabel,
    gallery: bySlug['little-stars'].gallery,
  },
  "wonderkids": {
    slug: 'wonderkids',
    category: 'School Platform',
    title: 'WonderKids',
    client: 'Wonderkids Academy',
    role: 'Interactive Web Design & Engineering',
    desc: 'An engaging Nursery to Grade 10 school platform blending playful interactive elements with structured program filtering, daily schedules, faculty directories, and guided admissions.',
    challenge: 'Families evaluating schools across Nursery through Grade 10 need both warmth for younger children and academic credibility for senior grades, without cluttering the interface or overwhelming mobile visitors.',
    solution: 'We built a responsive, joyful web experience featuring interactive stickers and hero mascot, stage-based program filters, an interactive daily timeline, dedicated admissions and faculty pages, and smooth mobile touch ergonomics.',
    tags: bySlug['wonderkids'].stack,
    year: '2026',
    link: bySlug['wonderkids'].link,
    color: '#0A0A0F',
    image: bySlug['wonderkids'].image,
    video: bySlug['wonderkids'].video,
    poster: bySlug['wonderkids'].poster,
    hasAudio: bySlug['wonderkids'].hasAudio,
    videoDuration: bySlug['wonderkids'].videoDuration,
    videoLabel: bySlug['wonderkids'].videoLabel,
    contactSheet: bySlug['wonderkids'].contactSheet,
    gallery: bySlug['wonderkids'].gallery,
  }
};

export default function Work() {
  return (
    <div className="w-full bg-background text-primary">
      <SEO
        title="Selected Work & Case Studies | GRAVIT®"
        description="Explore our portfolio of high-performance web applications, institutional portals, and digital products."
        path="/work"
      />
      <PageIntro eyebrow="Work" title="Work that ships." subtitle="Sites and products we've designed, built and launched." />
      <WorkShowcase heading={false} />
      <IndustryStrip />
      <CtaPanel />
    </div>
  );
}
