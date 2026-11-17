import React from 'react';
import { Link, useParams } from 'react-router-dom';
import SEO from '../components/SEO';
import NotFound from '../components/NotFound';
import { BrowserFrame } from '../components/ui/Interactive';
import { shot } from '../config/mockups';
import { FEATURED_SERVICES, getService } from '../config/services';

// /services/:slug — local nav → hero → diagram → offers → steps → price → FAQ → CTA.
export default function ServiceDetail() {
  const { slug } = useParams();
  const s = getService(slug);
  if (!s) return <NotFound />;
  const other = FEATURED_SERVICES.find((x) => x.slug !== s.slug)!;

  return (
    <div className="bg-background">
      <SEO title={`${s.name} | GRAVIT`} description={`${s.title} ${s.lead}`} />

      {/* Apple-style local nav: sticks under the global bar, title left, action right */}
      <div className="glass-nav sticky top-[72px] sm:top-[84px] z-[150] mx-3 sm:mx-4 md:mx-8 lg:mx-auto lg:max-w-5xl rounded-2xl !border">
        <div className="mx-auto flex h-12 max-w-[1024px] items-center justify-between px-4 sm:px-6 lg:px-5">
          <span className="text-[17px] sm:text-[19px] font-semibold tracking-[-0.016em] text-primary">{s.name}</span>
          <nav aria-label={`${s.name} sections`} className="flex items-center gap-6">
            <span className="hidden md:flex items-center gap-6 text-[12px] text-primary/80">
              <a href="#included" className="hover:text-primary">What’s included</a>
              <a href="#how" className="hover:text-primary">How it works</a>
              <a href="#faq" className="hover:text-primary">FAQ</a>
            </span>
            <a
              href={s.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="tap inline-flex h-7 items-center rounded-full bg-primary px-3.5 text-[12px] text-background"
            >
              Get a quote
            </a>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <section className="px-5 pt-14 sm:pt-24 pb-10 text-center">
        <p className="eyebrow mb-2 text-[17px] sm:text-[21px]">{s.eyebrow}</p>
        <h1 className="page-title display-hero text-primary max-w-4xl mx-auto">
          {s.title}{s.titleTone && <span className="text-secondary"> {s.titleTone}</span>}
        </h1>
        <p className="text-lead mt-5 max-w-2xl mx-auto">{s.lead}</p>
        <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-7">
          <a href={s.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-pill-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-[#25D366]" aria-hidden="true" />
            Talk to us on WhatsApp
          </a>
          <a href="#included" className="link-chevron">What’s included</a>
        </div>
      </section>

      <section className="px-3 sm:px-6 pb-16 sm:pb-24" aria-label={`${s.name} example`}>
        <div className="mx-auto max-w-[960px]">
          {s.slug === 'ai-automation' ? (
            <div className="surface-space lift-dark overflow-hidden rounded-[24px] sm:rounded-[32px]">
              <img src="/assets/film/still-ai-flow.webp" alt="Workflow: a webhook lead goes to an AI agent and lead score, then WhatsApp, Gmail and the CRM" width={900} height={475} className="w-full" />
            </div>
          ) : (
            <div className="hover-scroll">
              <BrowserFrame src={shot('saas', 'desktop')} alt="STRATA analytics concept demo" url="strata · concept demo" live />
              <p className="mt-3 text-center text-[13px] text-muted">STRATA is one of our concept demos. <Link to="/concepts/saas-dashboard" className="text-link hover:underline">Open it</Link></p>
            </div>
          )}
        </div>
      </section>

      {/* Offers */}
      <section id="included" className="surface-canvas scroll-mt-28 px-5 py-16 sm:py-24">
        <div className="mx-auto max-w-[1024px]">
          <h2 data-reveal className="display-section text-primary max-w-2xl">
            What we build
          </h2>
          <ul className="mt-8 sm:mt-10 grid gap-3 sm:grid-cols-2">
            {s.offers.map((o, i) => (
              <li key={o.title} data-reveal style={{ '--i': i } as React.CSSProperties} className="rounded-[22px] bg-surface p-6 sm:p-7">
                <h3 className="text-[19px] sm:text-[21px] font-semibold tracking-[-0.018em] text-primary">{o.title}</h3>
                <p className="mt-1.5 text-[15px] sm:text-[17px] leading-[1.45] text-secondary">{o.text}</p>
              </li>
            ))}
          </ul>
          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Tools we use">
            {s.stack.map((t) => (
              <li key={t} className="rounded-full bg-surface px-3 py-1 text-[13px] text-secondary">{t}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Steps */}
      <section id="how" className="scroll-mt-28 px-5 py-16 sm:py-24">
        <div className="mx-auto max-w-[1024px]">
          <h2 data-reveal className="display-section text-primary">How it works.</h2>
          <ol className="mt-8 sm:mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {s.steps.map((st, i) => (
              <li key={st.title} data-reveal style={{ '--i': i } as React.CSSProperties} className="border-t border-border pt-5">
                <span className="text-[13px] font-semibold tabular-nums text-muted">0{i + 1}</span>
                <h3 className="mt-1 text-[19px] font-semibold tracking-[-0.018em] text-primary">{st.title}</h3>
                <p className="mt-1 text-[15px] leading-[1.45] text-secondary">{st.text}</p>
              </li>
            ))}
          </ol>
          <p data-reveal className="mt-10 rounded-[18px] bg-surface px-5 py-4 text-[15px] sm:text-[17px] text-primary">
            <span className="font-semibold">Pricing · </span>
            <span className="text-secondary">{s.price}</span>
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-28 px-5 pb-16 sm:pb-24">
        <div className="mx-auto max-w-[760px]">
          <h2 className="display-section text-primary">Questions</h2>
          <div className="mt-6 divide-y divide-border border-y border-border">
            {s.faq.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-semibold tracking-[-0.016em] text-primary [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="text-[22px] font-normal text-secondary transition-transform duration-200 group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="mt-3 text-[17px] leading-[1.47] text-secondary">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-3 sm:px-6 pb-20 sm:pb-28">
        <div data-reveal className="mx-auto max-w-[1180px] rounded-[28px] bg-surface px-6 py-14 sm:py-20 text-center">
          <h2 className="display-section text-primary">Tell us what you need</h2>
          <p className="text-lead mt-3 max-w-md mx-auto">One WhatsApp message is enough to start. We reply within 24 hours.</p>
          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-7">
            <a href={s.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-pill-primary">Chat on WhatsApp</a>
            <Link to={`/services/${other.slug}`} className="link-chevron">See {other.name}</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
