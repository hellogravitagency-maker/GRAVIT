import { Link } from 'react-router-dom';
import React, { useState } from 'react';
import { 
  Monitor, Sparkles, TrendingUp, Paintbrush, Code, Database, 
  ArrowRight, CheckCircle2, Shield, Zap, Layers, Server, 
  Cpu, Award, ExternalLink, SlidersHorizontal, Check, ShoppingBag
} from 'lucide-react';
import SEO from '@/components/SEO';
import PageIntro from '@/components/ui/PageIntro';
import CtaPanel from '@/components/CtaPanel';

interface ServicePillar {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  icon: typeof Monitor;
  deliverables: string[];
  techStack: string[];
}

// Pillars that have a full page of their own
const DETAIL_PAGES: Record<string, string> = {
  'saas-workstations': '/services/software-saas',
  'ai-automation': '/services/ai-automation',
};

const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'web-platforms',
    number: '01',
    title: 'High-Performance Web & Brand Flagships',
    tagline: 'Architectural aesthetics with extreme velocity.',
    description: 'We engineer bespoke digital experiences that captivate discerning audiences. From luxury architectural sanctuaries to global consumer brands, every pixel is deliberate, responsive, and blazing fast.',
    icon: Monitor,
    deliverables: [
      'Bespoke fluid motion & physical spring animations',
      'Optical typography with size-specific tracking',
      'Edge-cached pages with fast Time-to-First-Byte',
      'Core Web Vitals tracked on mobile and desktop',
      'Headless CMS & structured content schema'
    ],
    techStack: ['React 19', 'Tailwind v4', 'Framer Motion', 'Vite', 'Cloudflare Edge'],
  },
  {
    id: 'saas-workstations',
    number: '02',
    title: 'B2B SaaS Workstations & Telemetry',
    tagline: 'Enterprise-grade cloud workstations.',
    description: 'Mission-critical telemetry interfaces engineered for complex data visualization. We turn high-density telemetry streams into intuitive, actionable workstations with sub-second responsiveness.',
    icon: Database,
    deliverables: [
      'Interactive area throughput charts & live stream monitors',
      'Low-latency WebSocket connections for real-time telemetry',
      'Role-based access control (RBAC) & multi-tenant isolation',
      'Synthetic load testing & JSON payload inspection',
      'Zero-latency optimistic UI state updates'
    ],
    techStack: ['React 19', 'TypeScript', 'Supabase PostgreSQL', 'WebSockets', 'Tailwind v4'],
  },
  {
    id: 'ecommerce-retail',
    number: '03',
    title: 'Modern E-Commerce & Retail Systems',
    tagline: 'Fluid commerce engineered for conversion.',
    description: 'Scandinavian minimalist and avant-garde street couture storefronts designed to maximize average order value. Seamless cart drawers, instant search filtering, and global localized checkout.',
    icon: ShoppingBag,
    deliverables: [
      'Interactive sliding cart & bag drawers with zero reload',
      'Material & size filtering with instant URL sync',
      'Multi-currency automatic geo-localization',
      'Stripe & Shopify headless checkout integration',
      'Real-time inventory synchronization'
    ],
    techStack: ['React 19', 'Shopify / Stripe API', 'Zustand', 'Tailwind v4', 'Motion'],
  },
  {
    id: 'ai-automation',
    number: '04',
    title: 'Autonomous AI Multi-Agent & Workflows',
    tagline: 'Durable intelligence deployed into core ops.',
    description: 'We build production multi-agent systems and deterministic workflow pipelines that eliminate manual toil. From automated CRM enrichment to intelligent support routing and self-healing jobs.',
    icon: Cpu,
    deliverables: [
      'Stateful multi-agent swarms with deterministic guardrails',
      'Durable workflow pipelines engineered with n8n & LangGraph',
      'Vector semantic search & domain-specific RAG integration',
      'Automatic lead qualification, enrichment, and CRM sync',
      'Human-in-the-loop validation and audit logging'
    ],
    techStack: ['OpenAI GPT-4o', 'LangGraph', 'n8n', 'Python / Node.js', 'Redis'],
  },
  {
    id: 'clinical-health',
    number: '05',
    title: 'Healthcare & Regulated Telehealth Platforms',
    tagline: 'Clinical precision with patient-first ease.',
    description: 'Academic medical center platforms and telehealth triage systems engineered for safety, compliance, and intuitive booking. Verified doctor directories with same-day calendar scheduling.',
    icon: Shield,
    deliverables: [
      'Attending physician directories with verified credentialing',
      'Same-day appointment booking with calendar synchronization',
      'Instant digital video triage routing & intake forms',
      'Full HIPAA/GDPR architectural privacy safeguards',
      'Sub-second search across clinical specialties'
    ],
    techStack: ['React 19', 'Next-Gen Encryption', 'Tailwind v4', 'Supabase', 'Edge API'],
  },
  {
    id: 'design-systems',
    number: '06',
    title: 'Design Systems & Atomic Component Libraries',
    tagline: 'Token-driven consistency that scales effortlessly.',
    description: 'We architect living design systems that bridge Figma and production code. Tokenized color, typography, spacing, and accessible components that empower teams to ship 4x faster with absolute consistency.',
    icon: Paintbrush,
    deliverables: [
      'Atomic component architecture (buttons, inputs, modals, cards)',
      'Design token hierarchy declared at :root for instant theming',
      'Strict WCAG 2.2 AA accessibility and full screen reader testing',
      'Figma Variables sync and automated token compilation',
      'Interactive Storybook documentation and living style guides'
    ],
    techStack: ['CSS Variables', 'Tailwind v4', 'Radix Primitives', 'Storybook', 'TypeScript'],
  }
];

const ENGINEERING_STANDARDS = [
  {
    title: 'Type-Safe TypeScript',
    description: 'Every interface and payload is strictly typed, so whole classes of bugs never reach production.'
  },
  {
    title: 'Edge-First Delivery',
    description: 'Static assets and serverless functions are served from global edge networks, close to your users.'
  },
  {
    title: 'Performance Budgets',
    description: 'We track Core Web Vitals (LCP, INP, CLS) throughout development and fix regressions before launch.'
  },
  {
    title: 'Complete IP & Code Ownership',
    description: 'You own 100% of the repository, design assets, and infrastructure from day one. Zero vendor lock-in.'
  }
];

export default function Services() {
  const [activePillar, setActivePillar] = useState<string>('web-platforms');

  return (
    <div className="w-full bg-background text-primary">
      <SEO 
        title="Engineering Services & Architecture | GRAVIT"
        description="Comprehensive digital engineering: Web Platforms, SaaS Workstations, AI Automations, and Design Systems."
        path="/services"
      />

      {/* Page Intro */}
      <PageIntro
        eyebrow="Capabilities & Architecture"
        title="Engineering that drives conversion."
        subtitle="Design, distributed engineering, and autonomous workflows tailored for high-growth ventures and global enterprises."
      />

      {/* ── Main Pillars Grid ──────────────────────────────── */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-10 lg:px-16 pb-16 sm:pb-20 md:pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {SERVICE_PILLARS.map((pillar, i) => {
            const Icon = pillar.icon;
            const to = DETAIL_PAGES[pillar.id];
            return (
              <div
                key={pillar.id}
                data-reveal
                style={{ '--i': i % 3 } as React.CSSProperties}
                className="flex flex-col rounded-[24px] sm:rounded-[28px] bg-surface p-6 sm:p-8"
              >
                <Icon size={28} strokeWidth={1.5} className="text-primary" aria-hidden="true" />
                <h3 className="mt-5 text-[21px] sm:text-[24px] font-semibold leading-tight tracking-[-0.022em] text-primary">{pillar.title}</h3>
                <p className="mt-1 text-[14px] font-semibold text-secondary">{pillar.tagline}</p>
                <p className="mt-3 text-[15px] sm:text-[17px] leading-[1.47] text-secondary">{pillar.description}</p>

                <ul className="mt-5 flex flex-col gap-2 border-t border-border pt-5 text-[14px] text-secondary">
                  {pillar.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-primary/70" aria-hidden="true" />
                      <span className="leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>

                <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tools">
                  {pillar.techStack.slice(0, 4).map((tech) => (
                    <li key={tech} className="rounded-full bg-surface-hover px-2.5 py-0.5 text-[12px] text-secondary">{tech}</li>
                  ))}
                </ul>

                {to && <Link to={to} className="link-chevron mt-auto pt-6 text-[15px]">Learn more</Link>}
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Engineering Standards Banner ───────────────────── */}
      <section className="border-y border-border bg-surface/40 py-16 px-4 sm:px-6 md:px-10 lg:px-16">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="font-sans text-xs tracking-[-0.005em] text-accent font-semibold">
              The Engineering Floor
            </span>
            <h3 className="text-2xl sm:text-4xl font-semibold tracking-[-0.03em] text-primary mt-1">
              Uncompromising Technical Standards
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ENGINEERING_STANDARDS.map((std, i) => (
              <div key={std.title} className="p-6 rounded-2xl bg-surface/80 border border-border">
                <div className="font-mono text-xs text-accent font-bold mb-2">0{i + 1}</div>
                <h4 className="text-base font-semibold text-primary tracking-tight">{std.title}</h4>
                <p className="mt-1.5 text-xs text-secondary leading-relaxed">{std.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Panel ─────────────────────────────────────── */}
      <CtaPanel />
    </div>
  );
}
