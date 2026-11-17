import SEO from './SEO';
import PageIntro from './ui/PageIntro';
import WorkShowcase from './home/WorkShowcase';
import IndustryStrip from './home/IndustryStrip';
import CtaPanel from './CtaPanel';

// Case-study data, read by CaseStudy.tsx via /work/:slug
export const projectsData: Record<string, any> = {
  "ssvemhs": {
    category: 'Institutional Portal',
    title: 'SSVEMHS',
    client: 'Sri Sringeri Sharada Vidyaniketana',
    role: 'Full-Stack Architecture & Digital Design',
    desc: 'An immersive, AI-powered interactive web portal featuring fluid physics-based scrolling, real-time notice infrastructure, and role-based faculty directories.',
    challenge: 'The institution operated on legacy static software that took over 4.5 seconds to render on mobile devices and suffered frequent downtime during exam and admission announcements. Parents and students struggled to find faculty notices, academic schedules, and verification portals.',
    solution: 'We rebuilt the institutional platform on React 19 and Supabase PostgreSQL with edge-cached routing. We engineered physics-based touch navigation, an AI assistant for admissions, and a sub-100ms real-time notice board with zero layout shift.',
    tags: ['React 19', 'Three.js', 'Gemini AI', 'Supabase'],
    year: '2026',
    link: 'https://ssvemhs.pages.dev/',
    color: '#0A0A0F',
    image: '/images/SSVEMHS.webp',
  },
  "little-stars": {
    category: 'Playgroup Academy',
    title: 'Little Stars',
    client: 'Little Stars Playgroup Academy',
    role: 'Brand Identity & Web Engineering',
    desc: 'A beautifully designed, high-performance web application tailored for a kindergarten. Features a play-first aesthetic, automated intake routing, and sub-second paint times.',
    challenge: 'The academy required an admissions portal that captured the warmth and vibrancy of early childhood education without sacrificing enterprise performance, security, or loading speeds on mobile networks.',
    solution: 'We designed a play-first sensory aesthetic with micro-interactions, automated intake routing via Supabase edge functions, and WebP asset compression that achieved a verified 100/100 Google Lighthouse audit score.',
    tags: ['React 19', 'Tailwind v4', 'Framer Motion', 'Supabase'],
    year: '2026',
    link: 'https://little-stars-academy.pages.dev/',
    color: '#0A0A0F',
    image: '/images/Little_Stars.webp',
  },
  "wonderkids": {
    category: 'Academy Workstation',
    title: 'WonderKids',
    client: 'Wonderkids Academy Group',
    role: 'Administrative Workstation Engineering',
    desc: 'A full-stack academy platform with an interactive user interface, cinematic scrolling, and a dedicated administrative dashboard for staff and parents.',
    challenge: 'Staff were burdened with fragmented paper forms and unlinked spreadsheets to manage student intake, attendance tracking, and parent communication, causing administrative delays and lost admission leads.',
    solution: 'We engineered an all-in-one administrative workstation with role-based authentication, real-time parent messaging telemetry, and interactive data visualization charts that streamlined day-to-day operations.',
    tags: ['React 19', 'UI/UX', 'Dashboard', 'PostgreSQL'],
    year: '2026',
    link: 'https://wonderkids-67h.pages.dev/',
    color: '#0A0A0F',
    image: '/images/WonderKids.webp',
  }
};

export default function Work() {
  return (
    <div className="w-full bg-background text-primary">
      <SEO 
 title="Selected Work & Case Studies | GRAVIT®" 
 description="Explore our portfolio of high-performance web applications, SaaS platforms, and digital products." 
 path="/work"
 />
      <PageIntro eyebrow="Work" title="Work that ships." subtitle="Sites and products we've designed, built and launched." />
      <WorkShowcase heading={false} />
      <IndustryStrip />
      <CtaPanel />
    </div>
  );
}
