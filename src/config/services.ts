// Featured services with their own pages (/services/:slug) and home spotlights.
// Only offers GRAVIT confirmed it delivers. No invented metrics; the only price is the
// real lowest budget band from the contact form (Sprint MVP from ₹1.5 lakh).

import { whatsappLink } from './products';

export type ServiceSlug = 'ai-automation' | 'software-saas';

export interface FeaturedService {
  slug: ServiceSlug;
  name: string;
  eyebrow: string;
  title: string;
  titleTone: string;
  lead: string;
  diagram: 'ai-flow' | 'saas-build';
  offers: { title: string; text: string }[];
  steps: { title: string; text: string }[];
  stack: string[];
  price: string;
  faq: { q: string; a: string }[];
  whatsapp: string;
}

export const FEATURED_SERVICES: FeaturedService[] = [
  {
    slug: 'ai-automation',
    name: 'AI Automation',
    eyebrow: 'Services',
    title: 'AI automation',
    titleTone: '',
    lead: 'Automations that answer customers, capture leads and read documents, so your team spends less time on repetitive work.',
    diagram: 'ai-flow',
    offers: [
      { title: 'WhatsApp chatbots', text: 'Auto-reply to customers on WhatsApp Business, capture leads and book orders or appointments, day and night.' },
      { title: 'Lead → CRM pipelines', text: 'Leads from your website, Instagram or ads are qualified by AI and land in your CRM, Google Sheets or Slack with a follow-up task.' },
      { title: 'AI support agents', text: 'Agents that answer from your own documents and take real actions, like checking an order status or raising a refund.' },
      { title: 'Document & invoice automation', text: 'Read invoices, bills and forms (including GST invoices) and enter the data into your accounting or ERP automatically.' },
    ],
    steps: [
      { title: 'Map the workflow', text: 'We list your repetitive tasks and pick the one that saves the most time first.' },
      { title: 'Build a pilot', text: 'A working automation on your real tools and data, not a slide deck.' },
      { title: 'Test with your team', text: 'It runs alongside your team. We fix edge cases and add human approval where it matters.' },
      { title: 'Launch and monitor', text: 'Go live with logs and alerts, so you can always see what the automation did.' },
    ],
    stack: ['n8n', 'OpenAI', 'WhatsApp Business API', 'Supabase', 'Google Workspace'],
    price: 'Fixed quote per workflow. Tell us what you want to automate.',
    faq: [
      { q: 'Do I need technical staff?', a: 'No. We set it up, train your team and hand over simple controls.' },
      { q: 'What if the AI gets something wrong?', a: 'Every automation has guardrails: confidence checks, human approval for sensitive steps, and a log of every action it takes.' },
      { q: 'Can it work with the tools I already use?', a: 'Usually, yes — WhatsApp, Google Sheets, CRMs, email and most tools with an API. We confirm this before we quote.' },
      { q: 'How much does it cost?', a: 'It depends on the workflow. Message us on WhatsApp with what you want to automate and we will send a fixed quote.' },
    ],
    whatsapp: whatsappLink('Hi GRAVIT, I want to automate a workflow with AI.'),
  },
  {
    slug: 'software-saas',
    name: 'SaaS Development',
    eyebrow: 'Services',
    title: 'SaaS and web apps',
    titleTone: '',
    lead: 'We design and build the product, the dashboards, the billing and the hosting behind it.',
    diagram: 'saas-build',
    offers: [
      { title: 'MVP in sprints', text: 'A launchable first version in fixed-scope sprints, so you can start selling and learning early.' },
      { title: 'Dashboards & admin panels', text: 'Role-based dashboards, reports and admin tools that your team and customers enjoy using.' },
      { title: 'Subscriptions & payments', text: 'Plans, trials and recurring billing with Razorpay or Stripe, with invoices and GST-ready receipts.' },
      { title: 'Multi-tenant platforms', text: 'One product serving many organisations, each with its own users, data and branding, kept apart.' },
    ],
    steps: [
      { title: 'Scope', text: 'We agree a fixed scope, timeline and price before any code is written.' },
      { title: 'Design', text: 'A clickable prototype you can test with real users.' },
      { title: 'Build in sprints', text: 'Working software every sprint, with a demo you can try yourself.' },
      { title: 'Launch and grow', text: 'Hosting, monitoring and the next iterations once real customers arrive.' },
    ],
    stack: ['React 19', 'TypeScript', 'Node.js', 'Supabase', 'Razorpay', 'Stripe'],
    price: 'Sprint MVPs from ₹1.5 lakh. Larger platforms are quoted after scoping.',
    faq: [
      { q: 'How long does an MVP take?', a: 'It depends on scope. We agree a fixed scope and timeline before we start, so you know the date up front.' },
      { q: 'Can you take over an existing product?', a: 'Yes. We start with a code audit, then plan fixes and new features from there.' },
      { q: 'Can my customers in India pay with UPI?', a: 'Yes. Razorpay supports UPI, cards and netbanking; Stripe covers international customers.' },
      { q: 'How much does it cost?', a: 'Sprint MVPs start from ₹1.5 lakh. Larger platforms are quoted after a scoping call.' },
    ],
    whatsapp: whatsappLink('Hi GRAVIT, I want to build a SaaS product.'),
  },
];

export const getService = (slug?: string) => FEATURED_SERVICES.find((s) => s.slug === slug);
