import React from 'react';
import { Link } from 'react-router-dom';
import { shot } from '../../config/mockups';
import { BrowserFrame, PhoneFrame } from '../ui/Interactive';

// Services on Home: four tiles, each showing real work or a frame from our film.
const tile = 'tap flex flex-col overflow-hidden rounded-[24px] sm:rounded-[28px] p-6 sm:p-9';

function Head({ k, title, text }: { k: string; title: string; text: string }) {
  return (
    <>
      <span className="text-[12px] font-semibold text-secondary">{k}</span>
      <span className="mt-1 text-[24px] sm:text-[30px] font-semibold leading-tight tracking-[-0.024em] text-primary">{title}</span>
      <span className="mt-1.5 max-w-md text-[15px] sm:text-[17px] text-secondary">{text}</span>
    </>
  );
}

export default function WhatWeDo() {
  return (
    <section className="px-3 sm:px-6 py-16 sm:py-24" aria-labelledby="services-title">
      <div className="mx-auto max-w-[1180px]">
        <div data-reveal className="px-2 sm:px-0">
          <p className="eyebrow mb-2 text-[17px] sm:text-[21px]">Services</p>
          <h2 id="services-title" className="display-section text-primary">What we build</h2>
        </div>

        <div className="mt-10 grid gap-3 md:grid-cols-6 md:gap-4">
          <Link to="/services" data-reveal className={`hover-scroll md:col-span-4 bg-surface ${tile}`}>
            <Head k="Websites" title="Fast on any phone" text="Mobile-first sites that load quickly on 4G and are easy to update." />
            <BrowserFrame src={shot('velora', 'desktop')} alt="VÉLORA resort concept website" url="velora.resort" className="mt-7 -mb-14 sm:-mb-20" />
          </Link>

          <Link to="/services" data-reveal style={{ '--i': 1 } as React.CSSProperties} className={`md:col-span-2 bg-surface ${tile}`}>
            <Head k="Interface design" title="Clear screens" text="Layouts and design systems, tested on real phones." />
            <div className="mt-7 -mb-24 sm:-mb-28 mx-auto w-[58%] md:w-[80%]">
              <PhoneFrame src={shot('utsha', 'phone')} alt="UTSHA fashion concept on a phone" />
            </div>
          </Link>

          <Link to="/services/ai-automation" data-reveal className={`surface-space lift-dark md:col-span-3 ${tile}`}>
            <Head k="AI automation" title="Less manual work" text="WhatsApp bots, lead pipelines and invoice reading, connected to the tools you already use." />
            <img
              src="/assets/film/still-ai-flow.webp"
              alt="Workflow: a webhook lead goes to an AI agent and lead score, then WhatsApp, Gmail and the CRM"
              width={900}
              height={475}
              loading="lazy"
              decoding="async"
              className="mt-7 -mx-6 sm:-mx-9 -mb-6 sm:-mb-9 w-[calc(100%+3rem)] sm:w-[calc(100%+4.5rem)] max-w-none"
            />
          </Link>

          <Link to="/services/software-saas" data-reveal style={{ '--i': 1 } as React.CSSProperties} className={`hover-scroll md:col-span-3 bg-surface ${tile}`}>
            <Head k="SaaS and web apps" title="Products people pay for" text="Dashboards, logins and Razorpay or Stripe billing. MVPs from ₹1.5 lakh." />
            <BrowserFrame src={shot('saas', 'desktop')} alt="STRATA analytics concept demo" url="strata · concept demo" className="mt-7 -mb-14 sm:-mb-16" />
          </Link>
        </div>
      </div>
    </section>
  );
}
