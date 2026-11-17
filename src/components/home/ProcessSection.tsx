import React from 'react';
import { Expandable } from '../ui/Interactive';

// How a project runs. Plain steps, no counters or progress rails.
const STAGES = [
  { title: 'Discovery call', desc: 'We learn your business, look at what you have today and agree what success looks like.', deliverable: 'Short written brief' },
  { title: 'Plan and quote', desc: 'Pages, features, tech choices and a fixed price and timeline, agreed before work starts.', deliverable: 'Scope and fixed quote' },
  { title: 'Design', desc: 'Clickable screens you can try on your own phone, revised until they feel right.', deliverable: 'Approved designs' },
  { title: 'Build', desc: 'We build in short sprints and share a working link you can use after each one.', deliverable: 'Working site or app' },
  { title: 'Test', desc: 'Checks on real phones and slow networks, accessibility and speed, before anyone else sees it.', deliverable: 'Tested release' },
  { title: 'Launch', desc: 'Domain, hosting, analytics and a handover so your team can update content.', deliverable: 'Live site and handover' },
  { title: 'Support', desc: 'A 30-day fix window after launch, then optional monthly maintenance.', deliverable: 'Support plan' },
];

export default function ProcessSection() {
  return (
    <section className="surface-canvas px-5 py-16 sm:py-24" aria-labelledby="process-title">
      <div className="mx-auto max-w-[1024px]">
        <p data-reveal className="eyebrow mb-2 text-[17px] sm:text-[21px]">Process</p>
        <h2 id="process-title" data-reveal className="display-section text-primary">How a project runs</h2>

        {/* Phones: tap a step to read it */}
        <ol className="mt-8 flex flex-col gap-2 md:hidden">
          {STAGES.map((s) => (
            <li key={s.title}>
              <Expandable title={s.title}>
                {s.desc}
                <span className="mt-2 block text-[13px] text-primary">
                  <span className="text-secondary">You get: </span>{s.deliverable}
                </span>
              </Expandable>
            </li>
          ))}
        </ol>

        {/* Desktop: the whole plan at a glance */}
        <ol className="mt-12 hidden md:grid grid-cols-2 gap-x-12 gap-y-10">
          {STAGES.map((s, i) => (
            <li key={s.title} data-reveal style={{ '--i': i % 2 } as React.CSSProperties} className="border-t border-border pt-5">
              <h3 className="text-[21px] font-semibold tracking-[-0.02em] text-primary">{s.title}</h3>
              <p className="mt-1.5 text-[17px] leading-[1.47] text-secondary">{s.desc}</p>
              <p className="mt-3 text-[14px] text-primary"><span className="text-secondary">You get: </span>{s.deliverable}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
