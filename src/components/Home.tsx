import React, { ReactNode, Suspense, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { lazyWithRetry } from '../lib/lazyWithRetry';
import SEO from './SEO';
import CtaPanel from './CtaPanel';
import ProcessSection from './home/ProcessSection';
import Faq from './home/Faq';
import { MobileWork, MobileInexCard } from './home/MobileSections';
import HeroFilm from './home/HeroFilm';
import DeviceHero from './home/DeviceHero';
import WhatWeDo from './home/WhatWeDo';

// Long, image/animation-heavy sections are desktop-only and lazy: phones never download them.
// Desktop work showcase is lazy: phones get the lighter MobileWork carousel instead.
const WorkShowcase = lazyWithRetry(() => import('./home/WorkShowcase'));
const EchoShowcase = lazyWithRetry(() => import('./home/EchoShowcase'));

const DESKTOP = '(min-width: 768px)';
function useIsDesktop() {
  const [desktop, setDesktop] = useState(() => typeof window !== 'undefined' && window.matchMedia(DESKTOP).matches);
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP);
    const on = () => setDesktop(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return desktop;
}

/** Defers heavy below-the-fold chunks & images until the user scrolls near them. */
function NearViewport({
  children,
  fallback,
  rootMargin = '800px 0px',
}: {
  children: ReactNode;
  fallback: ReactNode;
  rootMargin?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(() =>
    typeof window !== 'undefined' &&
    (Boolean(window.location.hash) || !('IntersectionObserver' in window))
  );

  useEffect(() => {
    if (shown || !ref.current) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [shown, rootMargin]);

  return shown ? <>{children}</> : <div ref={ref}>{fallback}</div>;
}

// Plain facts for the hero. ₹ figure = lowest budget band in the contact form.
const FACTS = ['Sprint MVPs from ₹1.5 lakh', 'Replies within 24 hours'];

export default function Home() {
  const desktop = useIsDesktop();

  return (
    <main className="bg-background text-primary w-full font-sans relative">
      <SEO
        title="GRAVIT | We build what others imagine"
        description="We build what others imagine. High-performance digital products, scalable SaaS platforms and autonomous AI systems engineered for ambitious teams."
      />

      {/* ══════════════════════════════════════════════════════════════
          01: HERO
      ══════════════════════════════════════════════════════════════ */}
      <section className="hero relative w-full overflow-hidden bg-background pt-24 sm:pt-32 md:pt-36 pb-12 sm:pb-16">
        <div className="hero-content relative z-10 flex flex-col items-center text-center px-5 sm:px-6 max-w-4xl mx-auto">
          <p className="hero-eyebrow eyebrow text-[17px] sm:text-[21px] mb-2 sm:mb-3">GRAVIT Studio</p>

          <h1 className="hero-headline display-hero text-primary">
            <span className="hero-line block">We build what</span>
            <span className="hero-line block text-secondary">others imagine.</span>
          </h1>

          <p className="hero-subtitle text-lead mt-5 sm:mt-6 max-w-2xl">
            We design and build websites, web apps and AI automations.
          </p>

          <div className="hero-ctas mt-7 sm:mt-9 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-7">
            <Link to="/contact" className="btn-pill-primary">Start a project</Link>
            <Link to="/work" className="link-chevron">See our work</Link>
          </div>

          <ul className="mt-7 flex flex-col items-center gap-1.5 text-[14px] text-secondary md:hidden" aria-label="About GRAVIT">
            {FACTS.map((f) => (
              <li key={f} className="flex items-center gap-2"><span className="h-1 w-1 rounded-full bg-ember" aria-hidden="true" />{f}</li>
            ))}
          </ul>

          <ul className="hero-stack mt-8 sm:mt-10 hidden md:flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-[12px] text-muted" aria-label="Our core stack">
            {['React 19', 'Next.js', 'TypeScript', 'Node.js', 'Supabase', 'OpenAI', 'n8n'].map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>

        {/* Product stage: GSAP pins the hero and grows this to full size on scroll (desktop) */}
        <div className="hero-stage relative w-full mt-9 sm:mt-12 md:mt-14 origin-top">
          <div className="hero-stage-inner w-full">
            <HeroFilm />
          </div>
        </div>
      </section>

      {/* Real sites on real screens, right under the film */}
      <section className="pt-16 sm:pt-24" aria-labelledby="devices-title">
        <h2 id="devices-title" data-reveal className="mb-8 sm:mb-10 px-5 text-center text-[24px] sm:text-[32px] font-semibold tracking-[-0.024em] text-primary">
          Sites we've built
        </h2>
        <DeviceHero />
      </section>

      {desktop ? (
        <NearViewport fallback={<div className="h-[900px]" aria-hidden="true" />}>
          <Suspense fallback={<div className="h-[900px]" aria-hidden="true" />}>
            <WorkShowcase section="clients" />
          </Suspense>
        </NearViewport>
      ) : (
        <MobileWork section="clients" />
      )}

      <NearViewport fallback={<div className="surface-canvas h-[560px]" aria-hidden="true" />}>
        <Suspense fallback={<div className="surface-canvas h-[560px]" aria-hidden="true" />}>
          <EchoShowcase />
        </Suspense>
      </NearViewport>

      {desktop ? (
        <NearViewport fallback={<div className="h-[720px]" aria-hidden="true" />}>
          <Suspense fallback={<div className="h-[720px]" aria-hidden="true" />}>
            <WorkShowcase section="concepts" />
          </Suspense>
        </NearViewport>
      ) : (
        <MobileWork section="concepts" />
      )}

      <WhatWeDo />

      <ProcessSection />

      <MobileInexCard />

      <Faq />

      <CtaPanel />
    </main>
  );
}
