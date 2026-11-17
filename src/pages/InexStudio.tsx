import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import {
  Check,
  ChevronDown,
  Mail,
  MessageSquare,
  Phone,
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Maximize2
} from 'lucide-react';

interface ServiceItem {
  index: string;
  title: string;
  desc: string;
  tag: string;
  deliverables: string[];
}

const SERVICES: ServiceItem[] = [
  {
    index: '01',
    title: 'Commercial Stills',
    desc: 'Product, luxury timepieces, hardware, and architectural interiors captured with tactile physical lighting and high-resolution texture fidelity.',
    tag: 'Medium Format Stills',
    deliverables: ['Master Still Plates', 'Color Calibration', 'Surface Retouching'],
  },
  {
    index: '02',
    title: 'Cinema & Motion',
    desc: 'Brand films, high-speed macro reveals, and commercial motion with custom sound design and spatial audio mixes.',
    tag: 'Cinema & Motion',
    deliverables: ['4K Commercial Masters', 'Social Cutdowns (9:16 & 1:1)', 'Master Audio Mix'],
  },
  {
    index: '03',
    title: 'Editorial Direction',
    desc: 'Narrative lookbooks, seasonal fashion campaigns, and visual identity systems directed on-location or in custom studio environments.',
    tag: 'Lookbooks & Campaigns',
    deliverables: ['Editorial Lookbooks', 'Creative Asset Suite', 'Billboard Keyframes'],
  },
  {
    index: '04',
    title: 'Asset Engineering (GRAVIT Joint)',
    desc: 'Production imagery compiled into lossless multi-resolution AVIF/WebP srcset structures for zero layout shift and sub-second web delivery.',
    tag: 'Digital Delivery',
    deliverables: ['Lossless AVIF/WebP Compression', 'Zero Layout Shift (CLS 0.00)', 'Sub-300ms LCP Delivery'],
  },
];

interface WorkItem {
  id: string;
  title: string;
  client: string;
  category: 'Commercial Stills' | 'Cinema & Motion' | 'Editorial' | 'Digital Assets';
  image: string;
  year: string;
  summary: string;
  deliverables: string[];
}

const WORK_ITEMS: WorkItem[] = [
  {
    id: 'w1',
    title: 'KOTO Scandinavian Architectural Living',
    client: 'Atelier Nordic',
    category: 'Commercial Stills',
    image: '/assets/work/atelier_nordic_preview.webp',
    year: '2026',
    summary: 'Tactile wood grains, honed travertine textures, and natural diffused northern light captured for an architectural furniture catalog.',
    deliverables: ['100MP Master Commercial Still Plates', 'AVIF Multi-Density Web Assets', 'Printed Architectural Lookbook'],
  },
  {
    id: 'w2',
    title: 'VÉLORA Haute Couture Lookbook',
    client: 'VÉLORA Luxury Group',
    category: 'Editorial',
    image: '/assets/work/luxury_fashion_web_1788030762128.webp',
    year: '2026',
    summary: 'High-fashion seasonal lookbook blending 35mm film character with high-resolution digital medium format for an international release.',
    deliverables: ['Haute Couture Campaign Suite', 'E-Commerce Product Imagery', 'Social Video Loops'],
  },
  {
    id: 'w3',
    title: 'Master Studio Lighting Study',
    client: 'INEX Studio Internal Atelier',
    category: 'Commercial Stills',
    image: '/images/inex-studio.webp',
    year: '2026',
    summary: 'Physical set design and multi-point strobe lighting engineered to capture tactile material reflections and complex studio textures.',
    deliverables: ['Studio Set Design', 'Microscopic Macro Retouching', 'Color Calibration Standards'],
  },
  {
    id: 'w4',
    title: 'Utsha Studios Architectural Cinema',
    client: 'Utsha Creative Spaces',
    category: 'Cinema & Motion',
    image: '/assets/work/utsha_studios_preview.webp',
    year: '2026',
    summary: 'Cinematic spatial exploration capturing minimalist architectural volumes, concrete surfaces, and natural daylight transitions.',
    deliverables: ['Cinema Brand Film', 'Social Cutdowns', 'Spatial Audio Mix'],
  },
  {
    id: 'w5',
    title: 'VÉLORA Sanctuary Hospitality',
    client: 'VÉLORA Private Sanctuaries',
    category: 'Cinema & Motion',
    image: '/assets/work/velora_resort_preview.webp',
    year: '2026',
    summary: 'Atmospheric brand narrative capturing golden-hour coastal architecture, marine reflections, and minimalist luxury interiors.',
    deliverables: ['4K Cinema Brand Film', 'Aerial Aerostat Sequences', 'Editorial Keyframes'],
  },
  {
    id: 'w6',
    title: 'Aethel Clinical Diagnostic Systems',
    client: 'Aethel Bio-Engineering',
    category: 'Digital Assets',
    image: '/assets/work/aethel_health_preview.webp',
    year: '2026',
    summary: 'Precision clinical device photography and interactive 360-degree digital asset sequences built for high-stakes healthcare technology.',
    deliverables: ['Cleanroom Device Photography', 'Interactive 3D Web Sprites', 'Sub-300ms AVIF Bundle'],
  },
];

interface StepItem {
  num: string;
  title: string;
  desc: string;
}

const STEPS: StepItem[] = [
  {
    num: '01',
    title: 'Treatment & Pre-visualization',
    desc: 'Moodboards, lighting plots, technical shot lists, and physical set designs established before shooting begins.',
  },
  {
    num: '02',
    title: 'Studio & Location Production',
    desc: 'In-studio or on-location shooting with medium format and cinema cameras, multi-point physical lighting, and live tethered monitoring.',
  },
  {
    num: '03',
    title: 'Editorial Retouching & Color Grading',
    desc: 'Master retouching, dynamic frequency separation, cinematic color timing, and sound engineering.',
  },
  {
    num: '04',
    title: 'Asset Optimization & Delivery',
    desc: 'Full-resolution master files delivered with lossless AVIF/WebP responsive srcsets calibrated for instant web delivery.',
  },
];

interface FaqItem {
  q: string;
  a: string;
}

const FAQS: FaqItem[] = [
  {
    q: 'How does the INEX STUDIO × GRAVIT collaboration work?',
    a: 'When you commission a digital product with GRAVIT that requires custom brand imagery, INEX STUDIO directs and shoots the visual production concurrently with frontend engineering. This ensures assets are tailored for the exact responsive layouts and sub-second web performance required.',
  },
  {
    q: 'Can we hire INEX STUDIO for standalone photography or film?',
    a: 'Yes. INEX STUDIO operates as an independent commercial production atelier. We regularly produce standalone commercial still campaigns, fashion lookbooks, and brand films for brands and design agencies globally.',
  },
  {
    q: 'Who owns the copyright and master camera RAW files?',
    a: 'You do. Upon project completion and final settlement, 100% of commercial usage rights and master camera RAW files are transferred directly to your organization with zero ongoing licensing fees.',
  },
  {
    q: 'Where are your physical studio and shooting locations?',
    a: 'Our primary atelier and physical stage is headquartered in Bengaluru, India. We frequently deploy production crews for on-location commercial shoots across India and international destinations.',
  },
];

export default function InexStudio(): React.JSX.Element {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string>('All');

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: 'Commercial Stills & Photography',
    message: '',
  });

  const toggleFaq = (idx: number) => {
    setActiveFaq(activeFaq === idx ? null : idx);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const filteredWork = categoryFilter === 'All' 
    ? WORK_ITEMS 
    : WORK_ITEMS.filter((item) => item.category === categoryFilter);

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-[#E5E7EB] font-sans selection:bg-[#FF6A39] selection:text-white antialiased">
      <SEO
        title="INEX STUDIO — Commercial Production Atelier | GRAVIT Partner"
        description="INEX STUDIO is a commercial production atelier collaborating with GRAVIT. Bespoke campaign visuals, editorial lookbooks, and brand cinema engineered for sub-second web delivery."
      />

      {/* ── Studio Linkage Top Bar ───────────────────────────────── */}
      <div className="bg-[#07070A] border-b border-white/[0.08] px-4 py-2 text-xs text-white/60">
        <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-[11px]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF6A39]" />
            <span className="text-white/90 font-medium">INEX STUDIO</span>
            <span className="text-white/30">·</span>
            <span className="text-white/60">Commercial Production Atelier</span>
            <span className="hidden md:inline text-white/30">|</span>
            <span className="hidden md:inline text-white/40">Bengaluru &amp; Global</span>
          </div>

          <div className="flex items-center gap-4 text-[11px] font-mono">
            <a
              href="https://wa.me/919390009700?text=Hello%20INEX%20Studio%2C%20I%20am%20interested%20in%20commissioning%20a%20production%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:text-emerald-300 transition-colors flex items-center gap-1 font-medium"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>WhatsApp: +91 93900 09700</span>
            </a>
            <span className="text-white/20">·</span>
            <Link
              to="/"
              className="text-white/70 hover:text-white transition-colors flex items-center gap-1 font-mono"
            >
              <span>← Back to GRAVIT</span>
            </Link>
          </div>
        </div>
      </div>

      {/* ── Sticky Atelier Navigation ────────────────────────────── */}
      <header className="sticky top-0 z-40 bg-[#0A0A0F]/90 backdrop-blur-xl border-b border-white/[0.08]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center justify-between gap-4 py-3.5" aria-label="Main Navigation">
            
            {/* Brand Logo & Descriptor */}
            <div className="flex items-center gap-3">
              <Link to="/inex" className="flex items-center gap-2">
                <img
                  src="/images/inex-logo.webp"
                  alt="INEX Studio"
                  className="h-8 sm:h-9 w-auto object-contain"
                  loading="eager"
                  decoding="async"
                />
              </Link>
              <span className="hidden sm:inline-block h-3.5 w-px bg-white/20" />
              <span className="hidden sm:inline-block text-[11px] font-mono tracking-wider uppercase text-white/50">
                Production Atelier
              </span>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center gap-8 text-xs font-mono tracking-wider uppercase text-white/70">
              <a href="#services" className="hover:text-white transition-colors">
                Services
              </a>
              <a href="#work" className="hover:text-white transition-colors">
                Portfolio
              </a>
              <a href="#advantage" className="hover:text-white transition-colors">
                The Partnership
              </a>
              <a href="#process" className="hover:text-white transition-colors">
                Process
              </a>
              <a href="#faq" className="hover:text-white transition-colors">
                FAQ
              </a>
            </div>

            {/* Right CTAs */}
            <div className="hidden sm:flex items-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#FF6A39] text-black hover:bg-[#ff7d52] transition-all active:scale-95"
              >
                <span>Commission Project</span>
                <ArrowUpRight size={13} className="ml-1" />
              </a>
            </div>

            {/* Mobile Hamburger Toggle */}
            <div className="flex md:hidden items-center gap-2">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-white/80 hover:text-white rounded-lg border border-white/10 bg-white/5"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </nav>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0A0A0F] border-b border-white/[0.08] px-5 py-5 space-y-3">
            <a
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm py-1.5 text-white/80 hover:text-[#FF6A39]"
            >
              Services
            </a>
            <a
              href="#work"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm py-1.5 text-white/80 hover:text-[#FF6A39]"
            >
              Portfolio
            </a>
            <a
              href="#process"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm py-1.5 text-white/80 hover:text-[#FF6A39]"
            >
              Process
            </a>
            <a
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm py-1.5 text-white/80 hover:text-[#FF6A39]"
            >
              FAQ
            </a>
            
            <div className="pt-3 border-t border-white/[0.08] flex flex-col gap-2">
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#FF6A39] text-black"
              >
                Commission Project
              </a>
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2 text-xs text-white/50 hover:text-white"
              >
                ← Return to GRAVIT Main Site
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* ── Hero Section ─────────────────────────────────────────── */}
      <section className="relative py-20 sm:py-28 md:py-36 border-b border-white/[0.08] overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1 text-xs font-mono tracking-wider text-white/70 mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF6A39]" />
              <span className="uppercase text-[11px] text-white/50">Commercial Production Atelier</span>
              <span className="text-white/20">·</span>
              <span className="text-white font-medium">INEX STUDIO × GRAVIT</span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.03em] leading-[1.08] text-white">
              Visual mastery for brands that{' '}
              <span className="font-serif italic font-normal text-[#FF6A39] block sm:inline">
                refuse to blend in.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mt-5 text-white/70 text-base sm:text-lg leading-relaxed max-w-2xl font-light">
              Bespoke commercial photography, brand cinema, and editorial lookbooks. Directed with tactile physical lighting and engineered for sub-second digital delivery.
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wider bg-[#FF6A39] text-black hover:bg-[#ff7d52] transition-all active:scale-95 min-h-[46px]"
              >
                <span>Commission Project</span>
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </a>
              <a
                href="#work"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-full text-xs sm:text-sm font-mono tracking-wider border border-white/20 bg-white/5 text-white hover:bg-white/10 transition-all min-h-[46px]"
              >
                <span>View Selected Work</span>
              </a>
            </div>

            {/* 3 Key Highlights */}
            <div className="mt-10 pt-6 border-t border-white/[0.08] flex flex-wrap items-center gap-6 text-xs font-mono text-white/50">
              <span className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#FF6A39]" />
                100% Commercial IP Ownership
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#FF6A39]" />
                Medium Format &amp; Cinema Standards
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#FF6A39]" />
                Lossless AVIF Delivery (&lt;0.3s)
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* ── 01. Services Section ─────────────────────────────────── */}
      <section id="services" className="py-16 sm:py-24 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#FF6A39] mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF6A39]" />
              <span>Core Services</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-semibold text-white tracking-tight">
              Production Capabilities
            </h2>
          </div>
          <p className="text-white/60 text-sm sm:text-base max-w-md font-light leading-relaxed">
            Every production engagement is custom-configured with dedicated directors, lighting technicians, set stylists, and digital asset engineers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {SERVICES.map((s) => (
            <div
              key={s.index}
              className="bg-[#0e0f15] border border-white/[0.08] rounded-2xl p-6 sm:p-8 hover:border-white/20 transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs font-bold text-[#FF6A39] tracking-widest uppercase">
                    0{s.index}
                  </span>
                  <span className="text-[11px] font-mono text-white/50 uppercase tracking-wider px-2.5 py-0.5 rounded bg-white/[0.04] border border-white/[0.06]">
                    {s.tag}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-semibold text-white mb-2">
                  {s.title}
                </h3>
                
                <p className="text-sm text-white/60 leading-relaxed font-light mb-6">
                  {s.desc}
                </p>

                <div className="hidden sm:block border-t border-white/[0.06] pt-4">
                  <span className="block text-[11px] font-mono text-white/40 uppercase tracking-wider mb-2">
                    Key Deliverables
                  </span>
                  <ul className="space-y-1.5 text-xs text-white/70 font-mono">
                    {s.deliverables.map((item, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-[#FF6A39] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-5 mt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-white/50">
                <span>INEX STUDIO</span>
                <a
                  href="#contact"
                  className="text-[#FF6A39] hover:underline flex items-center gap-1 font-medium"
                >
                  Commission <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── 02. Selected Portfolio ───────────────────────────────── */}
      <section id="work" className="py-16 sm:py-24 bg-[#07070A] border-y border-white/[0.08]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#FF6A39] mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF6A39]" />
                <span>Selected Portfolio</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-semibold text-white tracking-tight">
                Production Case Studies
              </h2>
            </div>

            {/* Filter Pills */}
            <div className="hidden sm:flex flex-wrap items-center gap-2">
              {['All', 'Commercial Stills', 'Cinema & Motion', 'Editorial', 'Digital Assets'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono tracking-wider transition-all ${
                    categoryFilter === cat
                      ? 'bg-[#FF6A39] text-black font-semibold'
                      : 'border border-white/10 bg-white/5 text-white/60 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Grid */}
          <div className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 lg:grid-cols-3">
            {filteredWork.map((w) => (
              <div
                key={w.id}
                onClick={() => setSelectedWork(w)}
                className="group relative w-[82%] shrink-0 snap-start sm:w-auto rounded-2xl border border-white/[0.08] bg-[#0E0F15] overflow-hidden cursor-pointer hover:border-white/25 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-black">
                  <img
                    src={w.image}
                    alt={w.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                  
                  <div className="absolute top-3 left-3">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-white bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
                      {w.category}
                    </span>
                  </div>

                  <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-center text-white/70 group-hover:bg-white group-hover:text-black transition-all">
                    <Maximize2 size={12} />
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-mono text-[#FF6A39] uppercase tracking-wider block">
                      {w.client}
                    </span>
                    <h3 className="text-base sm:text-lg font-semibold text-white tracking-tight mt-1 group-hover:text-[#FF6A39] transition-colors">
                      {w.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-[13px] text-white/60 line-clamp-2 leading-relaxed font-light">
                      {w.summary}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-white/50">
                    <span className="text-[11px] text-[#FF6A39]">View Details →</span>
                    <span className="text-[10px] text-white/40 uppercase">{w.year}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Lightbox Modal */}
          {selectedWork && (
            <div
              className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
              onClick={() => setSelectedWork(null)}
            >
              <div
                className="bg-[#0E0F15] border border-white/20 rounded-2xl max-w-2xl w-full p-6 sm:p-8 relative text-left shadow-2xl my-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => setSelectedWork(null)}
                  className="absolute top-4 right-4 text-white/60 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-black mb-5 border border-white/10">
                  <img
                    src={selectedWork.image}
                    alt={selectedWork.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex items-center justify-between gap-4 mb-2">
                  <span className="text-xs font-mono text-[#FF6A39] uppercase tracking-wider font-semibold">
                    Client: {selectedWork.client}
                  </span>
                  <span className="text-xs font-mono text-white/40">
                    {selectedWork.year}
                  </span>
                </div>

                <h3 className="text-2xl font-semibold text-white tracking-tight mb-3">
                  {selectedWork.title}
                </h3>
                
                <p className="text-sm text-white/70 leading-relaxed mb-5 font-light">
                  {selectedWork.summary}
                </p>

                <div className="mb-6">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-white/50 mb-2">
                    Scope of Deliverables
                  </h4>
                  <ul className="space-y-1.5 text-xs text-white/80 font-mono">
                    {selectedWork.deliverables.map((d, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-[#FF6A39] shrink-0" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-3 border-t border-white/10">
                  <a
                    href="#contact"
                    onClick={() => setSelectedWork(null)}
                    className="flex-1 py-3 text-center text-xs sm:text-sm font-semibold uppercase tracking-wider bg-[#FF6A39] hover:bg-[#ff7d52] text-black rounded-full transition-colors"
                  >
                    Commission Similar Project
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedWork(null)}
                    className="px-5 py-3 text-xs sm:text-sm font-mono border border-white/20 text-white/80 rounded-full hover:bg-white/10 transition-colors"
                  >
                    Close
                  </button>
                </div>

              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── 03. Dual-Track Partnership Advantage ─────────────────── */}
      <section id="advantage" className="hidden md:block py-16 sm:py-24 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#FF6A39] mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF6A39]" />
            <span>The Joint Advantage</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-semibold text-white tracking-tight">
            Visual Craft Meets Performance Code
          </h2>
          <p className="mt-3 text-white/60 text-sm sm:text-base leading-relaxed font-light">
            Why traditional production often struggles on the web, and how our collaborative workflow eliminates friction.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          
          <div className="rounded-2xl border border-white/10 bg-[#07070A] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <span className="font-mono text-xs text-white/40 uppercase tracking-widest block mb-2">
                Conventional Production
              </span>
              <h3 className="text-lg sm:text-xl font-semibold text-white mb-3">
                Siloed Agency Handoffs
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-white/60">
                <li className="flex items-start gap-2">
                  <span className="text-white/40 font-bold">✕</span>
                  <span>Uncompressed master files that drag down mobile load times.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-white/40 font-bold">✕</span>
                  <span>Assets exported without alignment to frontend responsive breakpoints.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-white/40 font-bold">✕</span>
                  <span>Layout shifts and performance bottlenecks during digital launch.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-[#FF6A39]/30 bg-[#0E0F15] p-6 sm:p-8 flex flex-col justify-between shadow-lg">
            <div>
              <span className="font-mono text-xs text-[#FF6A39] uppercase tracking-widest block mb-2 font-semibold">
                INEX STUDIO × GRAVIT
              </span>
              <h3 className="text-lg sm:text-xl font-semibold text-white mb-3">
                Co-Engineered Production Pipeline
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-white/80">
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#FF6A39] shrink-0 mt-0.5" />
                  <span>Images pre-compiled into multi-density AVIF/WebP responsive srcsets.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#FF6A39] shrink-0 mt-0.5" />
                  <span>Sub-300ms Largest Contentful Paint (LCP) delivery on mobile connections.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#FF6A39] shrink-0 mt-0.5" />
                  <span>Concurrent workflows: visual shooting and frontend build run in parallel.</span>
                </li>
              </ul>
            </div>
          </div>

        </div>
      </section>

      {/* ── 04. 4-Stage Process ──────────────────────────────────── */}
      <section id="process" className="py-16 sm:py-24 bg-[#07070A] border-y border-white/[0.08]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#FF6A39] mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF6A39]" />
              <span>Structured Workflow</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-semibold text-white tracking-tight">
              Four-Stage Production Process
            </h2>
            <p className="mt-3 text-white/60 text-sm sm:text-base leading-relaxed font-light">
              Clear stages, transparent progress updates, and live remote client review on shoot days.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STEPS.map((step) => (
              <div
                key={step.num}
                className="border-l-2 border-[#FF6A39] pl-4 sm:pl-5 py-2 flex flex-col justify-start"
              >
                <span className="text-[#FF6A39] text-xs font-bold font-mono tracking-wider mb-1 block">
                  Stage {step.num}
                </span>
                <h3 className="text-base sm:text-lg text-white font-semibold mb-2">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/60 leading-relaxed font-light">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 05. FAQ Accordion ────────────────────────────────────── */}
      <section id="faq" className="py-16 sm:py-24 max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#FF6A39] mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF6A39]" />
            <span>Questions &amp; Answers</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {FAQS.map((faq, idx) => (
            <div key={idx} className="py-4 sm:py-5">
              <button
                type="button"
                onClick={() => toggleFaq(idx)}
                className="w-full text-left flex items-center justify-between gap-4 font-semibold text-base text-white hover:text-[#FF6A39] transition-colors focus:outline-none"
                aria-expanded={activeFaq === idx}
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-white/50 transition-transform duration-200 flex-shrink-0 ${
                    activeFaq === idx ? 'rotate-180 text-[#FF6A39]' : ''
                  }`}
                />
              </button>
              {activeFaq === idx && (
                <p className="mt-3 text-sm text-white/60 leading-relaxed font-light">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ── 06. Contact Section ──────────────────────────────────── */}
      <section id="contact" className="py-16 sm:py-24 bg-[#07070A] border-t border-white/[0.08]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Left Narrative */}
            <div className="lg:col-span-5">
              <span className="text-[#FF6A39] text-xs font-mono font-bold uppercase tracking-wider block mb-3">
                Get In Touch
              </span>
              <h2 className="text-2xl sm:text-4xl font-semibold text-white tracking-tight mb-4">
                Commission a Production Sprint
              </h2>
              <p className="text-white/60 text-sm sm:text-base leading-relaxed mb-8 font-light">
                Tell us about your brand and production scope. Our team will review your brief and respond with estimated timelines and a clear quote.
              </p>

              <div className="space-y-3 mb-6">
                <a
                  href="https://wa.me/919390009700?text=Hello%20INEX%20Studio%2C%20I%20want%20to%20discuss%20a%20commercial%20production%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-xl border border-emerald-500/20 bg-emerald-500/10 hover:bg-emerald-500/15 transition-colors flex items-center justify-between text-emerald-400"
                >
                  <div className="flex items-center gap-3">
                    <MessageSquare size={16} />
                    <span className="text-xs font-mono">WhatsApp (+91 93900 09700)</span>
                  </div>
                  <ArrowUpRight size={14} />
                </a>

                <a
                  href="tel:+919390009700"
                  className="p-3.5 rounded-xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] transition-colors flex items-center justify-between text-white/80"
                >
                  <div className="flex items-center gap-3">
                    <Phone size={16} />
                    <span className="text-xs font-mono">+91 93900 09700</span>
                  </div>
                  <ArrowUpRight size={14} />
                </a>

                <a
                  href="mailto:hello@gravit.agency"
                  className="p-3.5 rounded-xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] transition-colors flex items-center justify-between text-white/80"
                >
                  <div className="flex items-center gap-3">
                    <Mail size={16} />
                    <span className="text-xs font-mono">hello@gravit.agency</span>
                  </div>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7 bg-[#0E0F15] border border-white/10 rounded-2xl p-6 sm:p-8">
              {formSubmitted ? (
                <div className="text-center py-10">
                  <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-3 border border-emerald-500/30">
                    <Check size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Enquiry Received</h3>
                  <p className="text-white/60 text-sm max-w-sm mx-auto mb-5">
                    Thank you. A producer will review your requirements and reach out within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setFormSubmitted(false)}
                    className="text-xs font-mono text-[#FF6A39] hover:underline"
                  >
                    Submit another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-white/60 mb-1.5 uppercase">
                        Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your name"
                        className="w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-base sm:text-sm text-white placeholder-white/30 focus:border-[#FF6A39] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-white/60 mb-1.5 uppercase">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@company.com"
                        className="w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-base sm:text-sm text-white placeholder-white/30 focus:border-[#FF6A39] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-white/60 mb-1.5 uppercase">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 ..."
                        className="w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-base sm:text-sm text-white placeholder-white/30 focus:border-[#FF6A39] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-white/60 mb-1.5 uppercase">
                        Service Scope
                      </label>
                      <select
                        value={formData.projectType}
                        onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                        className="w-full rounded-xl border border-white/10 bg-[#0E0F15] px-3.5 py-2.5 text-base sm:text-sm text-white focus:border-[#FF6A39] focus:outline-none"
                      >
                        <option>Commercial Stills &amp; Photography</option>
                        <option>Cinema &amp; Brand Film</option>
                        <option>Editorial &amp; Lookbook</option>
                        <option>Joint INEX × GRAVIT Web Project</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-white/60 mb-1.5 uppercase">
                      Project Notes
                    </label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Brief details about your product or production scope..."
                      className="w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-base sm:text-sm text-white placeholder-white/30 focus:border-[#FF6A39] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wider bg-[#FF6A39] text-black hover:bg-[#ff7d52] transition-all active:scale-[0.99] min-h-[44px]"
                  >
                    Send Project Enquiry →
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────────── */}
      <footer className="border-t border-white/[0.08] bg-[#07070A] py-8">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
            <div className="flex items-center gap-3">
              <img
                src="/images/inex-logo.webp"
                alt="INEX Studio"
                className="h-7 w-auto object-contain"
                loading="lazy"
              />
              <span>·</span>
              <span className="font-mono text-[11px]">Commercial Production Atelier</span>
            </div>

            <div className="flex items-center gap-4 font-mono text-[11px]">
              <span>© 2026 INEX STUDIO</span>
              <span>·</span>
              <Link to="/" className="text-white/70 hover:text-white transition-colors">
                GRAVIT Studio
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
