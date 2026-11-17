import { Code, Component, Layout, Camera, ArrowUpRight, Cpu, Layers, GitBranch, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from './SEO';
import PageIntro from './ui/PageIntro';
import CtaPanel from './CtaPanel';

const PRINCIPLES = [
  { 
    title: 'Designed, not decorated.', 
    desc: 'We believe in extreme legibility. Every pixel must serve a purpose. We strip away unnecessary visual noise in favor of strict grids, high-contrast optical typography, and deliberate interactions.', 
    icon: Component 
  },
  { 
    title: 'Zero technical debt.', 
    desc: 'Design is useless if the system fails under load. We maintain a zero-tolerance policy for fragile code. Our architectures prioritize strict TypeScript type safety, relational integrity, and guaranteed sub-second delivery.', 
    icon: Code 
  },
  { 
    title: 'Platform thinking.', 
    desc: "We don't build disposable brochures. We build digital operating systems. From CRM synchronization pipelines to durable multi-agent workflows, we architect for the entire product lifecycle.", 
    icon: Layout 
  },
];

const DUAL_TRACKS = [
  {
    number: 'Track 01',
    title: 'Client Engineering',
    tagline: 'High-performance bespoke software built for ambitious teams.',
    desc: 'We partner with venture-backed startups and established institutions to build flagship web platforms, B2B SaaS workstations, and autonomous AI automation pipelines with guaranteed SLAs.',
    capabilities: [
      'High-Performance Web Platforms (<100ms TTFB)',
      'Enterprise B2B SaaS Workstations & Telemetry',
      'Modern Headless E-Commerce & Retail Systems',
      'Autonomous Multi-Agent AI & n8n Workflows',
      'Design System Token Architectures'
    ],
    ctaText: 'Explore Client Work',
    ctaLink: '/work'
  },
  {
    number: 'Track 02',
    title: 'Studio-Built Technology & Lab',
    tagline: 'Original software, concept applications, and creative experiments.',
    desc: 'We invest our own capital and engineering cycles into building standalone browser applications, developer tooling, and spatial prototypes across diverse industries.',
    capabilities: [
      '6 Live Standalone Industry Concept Platforms',
      'Original Software Prototypes & Demos',
      'Open-Source Developer Libraries',
      'Spatial UI & Physics Interaction Labs',
      'Creative Technology & Interactive Canvases'
    ],
    ctaText: 'Browse Standalone Concepts',
    ctaLink: '/work#selected-work'
  }
];

export default function About() {
  return (
    <div className="w-full bg-background text-primary selection:bg-ember selection:text-white">
      <SEO 
        title="The Studio | GRAVIT® Independent Product Engineering" 
        description="GRAVIT is an independent digital product engineering studio operating at the intersection of rigorous engineering, Apple clarity, and minimal design." 
        path="/about"
      />
      
      <PageIntro 
        eyebrow="The Studio" 
        title="A small studio with uncompromising standards." 
        subtitle="Too many beautiful interfaces collapse under production traffic, and too many robust systems are painful to use. GRAVIT was founded to permanently bridge that divide." 
      />

      {/* ── 01. The Dual Track Operating Model ── */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-10 lg:px-16 pb-16 sm:pb-20 md:pb-28">
        <div className="mb-8 sm:mb-12">
          <span className="font-sans text-xs tracking-[-0.005em] text-accent font-semibold block mb-2">
            Architecture
          </span>
          <h2 className="display-editorial text-2xl sm:text-4xl md:text-5xl lg:text-6xl text-primary">
            The Dual-Track <span className="font-editorial text-accent font-normal">Model.</span>
          </h2>
          <p className="mt-3 text-secondary text-sm sm:text-base md:text-lg max-w-2xl font-normal">
            We operate on two synchronized fronts: engineering bespoke production software for select clients, while building original technology and standalone concept platforms in our studio lab.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
          {DUAL_TRACKS.map((track) => (
            <div 
              key={track.number} 
              className="rounded-2xl p-5 sm:p-7 md:p-8 bg-surface/60 border border-border-subtle hover:border-border transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <span className="font-sans text-xs tracking-[-0.005em] text-accent font-semibold">
                  {track.number}
                </span>
                <h3 className="mt-1.5 sm:mt-2 text-xl sm:text-2xl md:text-3xl font-semibold tracking-[-0.03em] text-primary">
                  {track.title}
                </h3>
                <p className="mt-1.5 sm:mt-2 font-mono text-xs text-secondary/80">
                  {track.tagline}
                </p>
                <p className="mt-3 sm:mt-4 text-xs sm:text-sm md:text-base text-secondary leading-relaxed font-normal">
                  {track.desc}
                </p>

                <ul className="mt-5 sm:mt-6 pt-5 sm:pt-6 border-t border-border-subtle space-y-2 sm:space-y-2.5">
                  {track.capabilities.map((cap) => (
                    <li key={cap} className="flex items-center gap-2 sm:gap-2.5 text-xs sm:text-sm text-secondary">
                      <span className="w-1.5 h-1.5 rounded-full bg-ember shrink-0" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-border-subtle">
                <Link
                  to={track.ctaLink}
                  className="inline-flex items-center gap-2 text-xs font-sans tracking-[-0.005em] text-primary font-medium hover:text-accent transition-colors group py-1"
                >
                  <span>{track.ctaText}</span>
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── 02. Core Engineering Principles ── */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-10 lg:px-16 pb-16 sm:pb-20 md:pb-28">
        <div className="text-center mb-10 sm:mb-14 md:mb-20 px-2">
          <span className="font-sans text-xs tracking-[-0.005em] text-accent font-semibold block mb-2">
            Foundations
          </span>
          <h2 className="display-editorial text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-primary">
            What we <span className="font-editorial text-accent font-normal">believe.</span>
          </h2>
        </div>

        <div className="gsap-stagger grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5">
          {PRINCIPLES.map(({ title, desc, icon: Icon }, i) => (
            <div key={title} className="rounded-2xl bg-surface/50 border border-border-subtle p-5 sm:p-7 flex flex-col justify-between hover:border-border transition-all">
              <div>
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-lg bg-surface-hover border border-border-subtle flex items-center justify-center text-accent">
                    <Icon size={20} strokeWidth={1.75} />
                  </div>
                  <span className="font-mono text-xs tracking-widest text-muted">0{i + 1}</span>
                </div>
                <h3 className="mt-4 sm:mt-5 text-lg sm:text-xl font-semibold tracking-[-0.03em] text-primary">{title}</h3>
                <p className="mt-2 text-xs sm:text-sm text-secondary leading-relaxed font-normal">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── 03. Creative Production & Photography Partner (INEX STUDIO) ── */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-10 lg:px-16 pb-16 sm:pb-20 md:pb-28">
        <div className="surface-space rounded-[28px] p-5 sm:p-8 md:p-10 relative overflow-hidden text-white shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#FF2A2A]/10 blur-[120px] pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#FF2A2A]/30 bg-[#FF2A2A]/10 px-3.5 py-1 text-xs font-sans tracking-[-0.005em] text-[#FF4D4D] mb-4 sm:mb-5 font-semibold">
                <Camera size={13} />
                <span>Commercial Production Atelier</span>
              </div>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] text-white">
                INEX STUDIO × GRAVIT
              </h2>
              <p className="mt-3 sm:mt-4 text-sm sm:text-base md:text-lg text-white/70 leading-relaxed max-w-xl font-normal">
                High-converting digital platforms need imagery with emotional gravity. We partner with <strong className="text-white font-medium">INEX STUDIO</strong> to direct and shoot high-fidelity commercial photography, editorial lookbooks, and campaign cinematography for our clients.
              </p>
              
              <div className="mt-5 sm:mt-6 flex flex-wrap gap-2 text-xs font-mono text-white/60">
                <span className="rounded-lg border border-white/10 bg-white/5 px-2.5 sm:px-3 py-1 sm:py-1.5">Commercial Photography</span>
                <span className="rounded-lg border border-white/10 bg-white/5 px-2.5 sm:px-3 py-1 sm:py-1.5">Campaign Direction</span>
                <span className="rounded-lg border border-white/10 bg-white/5 px-2.5 sm:px-3 py-1 sm:py-1.5">Studio Stills</span>
                <span className="rounded-lg border border-white/10 bg-white/5 px-2.5 sm:px-3 py-1 sm:py-1.5">Lossless AVIF Assets</span>
              </div>

              <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
                <Link
                  to="/inex"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF2A2A] hover:bg-[#E01E1E] px-6 py-3.5 text-xs font-semibold text-white transition-all shadow-md active:scale-95 min-h-[44px]"
                >
                  <span>Launch Live INEX Studio Site</span>
                  <ArrowUpRight size={14} />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 text-xs font-sans tracking-[-0.005em] text-white/80 hover:text-white transition-colors py-2 font-semibold"
                >
                  <span>Commission Joint Engagement →</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 overflow-hidden shadow-2xl bg-black aspect-[16/10]">
                <img
                  src="/images/inex-studio.webp"
                  alt="INEX STUDIO Creative Production"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaPanel />
    </div>
  );
}
