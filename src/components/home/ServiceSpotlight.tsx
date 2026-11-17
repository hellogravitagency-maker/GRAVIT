import React from 'react';
import { Link } from 'react-router-dom';
import ServiceDiagram from '../services/Diagrams';
import { Expandable } from '../ui/Interactive';
import { getService, type ServiceSlug } from '../../config/services';

// Home band for a featured service: copy + live diagram + the four real offers.
export default function ServiceSpotlight({ slug, tone = 'nova' }: { slug: ServiceSlug; tone?: 'nova' | 'canvas' }) {
  const s = getService(slug)!;
  return (
    <section className={`${tone === 'canvas' ? 'surface-canvas' : 'surface-nova'} px-5 py-16 sm:py-24 md:py-28`} aria-labelledby={`spot-${s.slug}`}>
      <div className="mx-auto grid max-w-[1180px] items-center gap-8 md:grid-cols-2 md:gap-16">
        <div data-reveal>
          <p className="eyebrow mb-2 text-[17px] sm:text-[21px]">{s.eyebrow}</p>
          <h2 id={`spot-${s.slug}`} className="display-section text-primary">
            {s.title} <span className="text-secondary">{s.titleTone}</span>
          </h2>
          <p className="text-lead mt-4">{s.lead}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link to={`/services/${s.slug}`} className="btn-pill-primary">Learn more</Link>
            <a href={s.whatsapp} target="_blank" rel="noopener noreferrer" className="link-chevron">Get a quote on WhatsApp</a>
          </div>
        </div>

        <div className="md:order-none">
          <ServiceDiagram kind={s.diagram} />
        </div>

        {/* Phones: tap to expand, keeps the page short */}
        <div className="flex flex-col gap-2 md:hidden">
          {s.offers.map((o, i) => (
            <div key={o.title} data-reveal style={{ '--i': i } as React.CSSProperties}>
              <Expandable title={o.title}>{o.text}</Expandable>
            </div>
          ))}
        </div>

        <ul className="hidden md:grid gap-3 md:col-span-2 md:grid-cols-4">
          {s.offers.map((o, i) => (
            <li
              key={o.title}
              data-reveal
              style={{ '--i': i } as React.CSSProperties}
              className="rounded-[20px] bg-surface p-5"
            >
              <h3 className="text-[17px] font-semibold tracking-[-0.016em] text-primary">{o.title}</h3>
              <p className="mt-1 text-[14px] leading-[1.45] text-secondary">{o.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
