import React from 'react';
import { Expandable } from '../ui/Interactive';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Capabilities',
    question: 'What types of digital products does GRAVIT build?',
    answer: 'We architect and engineer high-performance web flagships, full-stack B2B SaaS platforms, complex data workstations, and autonomous multi-agent AI pipelines. We bridge the gap between creative visual direction and zero-compromise engineering.'
  },
  {
    id: 'faq-2',
    category: 'Clients',
    question: 'Who does GRAVIT work with?',
    answer: 'We partner with venture-backed startups, ambitious founders, creative institutions, and modern enterprises seeking custom digital software without technical debt or generic templates.'
  },
  {
    id: 'faq-3',
    category: 'Methodology',
    question: 'What is your engineering and delivery process?',
    answer: 'Our work follows a 7-stage lifecycle: Discover → Strategize → Design → Engineer → Validate → Launch → Evolve. We ship in focused milestones, giving you functional, tested staging builds every two weeks.'
  },
  {
    id: 'faq-4',
    category: 'Commercials',
    question: 'How are engagements scoped and priced?',
    answer: 'We provide transparent, milestone-based proposals following an initial technical scoping call. We do not use arbitrary markups or hidden fees. Engagements typically range from targeted sprint prototypes to comprehensive multi-month full-stack engineering builds.'
  },
  {
    id: 'faq-5',
    category: 'Stack',
    question: 'What technologies and infrastructure do you build on?',
    answer: 'Our core production stack is React 19, TypeScript, Next.js, Vite, Tailwind CSS v4, Supabase (PostgreSQL), and Cloudflare Edge. For AI and automation, we deploy LangGraph, Temporal, and n8n pipelines.'
  },
  {
    id: 'faq-6',
    category: 'Collaboration',
    question: 'How does project communication work?',
    answer: 'You communicate directly with the lead software architects and designers building your product via dedicated Slack/Discord channels, weekly async video demos, and shared GitHub/Figma repositories. No non-technical account managers in the middle.'
  },
  {
    id: 'faq-7',
    category: 'Ownership',
    question: 'Who owns the intellectual property and code?',
    answer: 'You do. 100% of the repository, source code, Figma design files, and production assets transfer to your organization upon project completion. No proprietary platform lock-in.'
  }
];

export default function Faq() {
  return (
    <section className="px-5 py-16 sm:py-24 md:py-28" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-[760px]">
        <div data-reveal>
          <h2 id="faq-heading" className="display-section text-primary">Questions</h2>
        </div>
        <div className="mt-8 sm:mt-10 flex flex-col gap-2">
          {FAQS.map((faq, i) => (
            <div key={faq.id} data-reveal style={{ '--i': i } as React.CSSProperties}>
              <Expandable title={faq.question} defaultOpen={i === 0}>{faq.answer}</Expandable>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
