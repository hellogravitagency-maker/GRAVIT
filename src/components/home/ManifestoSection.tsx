import React, { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ShieldCheck, Zap, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const PILLARS = [
  {
    index: '01',
    title: 'Bespoke Architecture',
    desc: 'Zero commodity templates or throwaway code. Every system is custom-architected for longevity and competitive advantage.',
    icon: ShieldCheck,
  },
  {
    index: '02',
    title: 'Sensory Tactility',
    desc: 'Physics-based spring curves, sub-100ms response times, and micro-interactions that feel alive under touch.',
    icon: Sparkles,
  },
  {
    index: '03',
    title: 'Sub-Second Velocity',
    desc: 'Edge-distributed pipelines, lossless modern asset compression, and zero layout shift on mobile networks.',
    icon: Zap,
  },
];

export default function ManifestoSection() {
  const containerRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add({ motion: '(prefers-reduced-motion: no-preference)', desktop: '(min-width: 768px)' }, (ctx) => {
      const { motion } = ctx.conditions!;
      if (!motion || !textRef.current) return;

      const lines = textRef.current.querySelectorAll('.manifesto-reveal');

      gsap.fromTo(
        lines,
        {
          opacity: 0.25,
          y: 20,
        },
        {
          opacity: 1,
          y: 0,
          stagger: 0.18,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 75%',
            end: 'center 50%',
            scrub: 1,
          },
        }
      );
    });
  }, { scope: containerRef });

  return (
    <section 
      ref={containerRef} 
      className="relative w-full py-20 sm:py-28 md:py-36 bg-[#0A0A0F] text-[#F8F8F0] overflow-hidden border-t border-white/[0.08]"
    >
      {/* Subtle Warm Radial Glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-accent/[0.04] blur-[160px] pointer-events-none" 
        aria-hidden="true"
      />

      {/* Architectural Corner Reticles (Precision Grid Markers) */}
      <div className="absolute top-6 left-6 text-white/20 font-mono text-[10px] hidden sm:block select-none pointer-events-none">
        + 12.9716° N / 77.5946° E
      </div>
      <div className="absolute top-6 right-6 text-white/20 font-mono text-[10px] hidden sm:block select-none pointer-events-none">
        STUDIO MANIFESTO // 001
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-10 lg:px-16 relative z-10">
        
        {/* Section Eyebrow */}
        <div className="flex justify-center mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/[0.03] text-xs font-sans tracking-[-0.005em] text-accent backdrop-blur-md font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-ember animate-pulse" />
            <span>Our Engineering Creed</span>
          </div>
        </div>

        {/* The Central Manifesto Statement */}
        <div 
          ref={textRef} 
          className="max-w-4xl mx-auto text-center space-y-6 sm:space-y-8"
        >
          {/* Movement 1: The Stance */}
          <h2 className="manifesto-reveal text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-[-0.04em] text-white leading-[1.08]">
            We reject the generic.
          </h2>

          {/* Movement 2: The Craft & Purpose */}
          <p className="manifesto-reveal text-xl sm:text-3xl md:text-4xl lg:text-[44px] font-normal tracking-[-0.03em] text-white/80 leading-[1.3] sm:leading-[1.24] max-w-3xl mx-auto">
            Every pixel, every line of code, and every interaction is engineered with{' '}
            <span className="font-serif italic font-normal text-accent selection:bg-ember selection:text-black">
              intention
            </span>
            {' '}— to build digital products that{' '}
            <span className="font-semibold text-white">
              refuse to be ignored.
            </span>
          </p>
        </div>

        {/* 3 Grounding Conviction Pillars */}
        <div className="mt-16 sm:mt-24 pt-12 sm:pt-16 border-t border-white/[0.08] grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div 
                key={pillar.index}
                className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 sm:p-7 hover:border-white/[0.18] hover:bg-white/[0.03] transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs text-accent font-semibold tracking-widest">
                      {pillar.index}
                    </span>
                    <Icon size={18} className="text-white/40 group-hover:text-accent transition-colors" />
                  </div>
                  <h3 className="text-lg font-semibold text-white tracking-tight mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/60 leading-relaxed font-normal">
                    {pillar.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.05] flex items-center justify-between text-[11px] font-mono text-white/40">
                  <span>GRAVIT STANDARD</span>
                  <span className="text-accent group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Studio Telemetry Footer */}
        <div className="mt-12 sm:mt-16 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-white/40 border-t border-white/[0.05] pt-6">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>GRAVIT STUDIO · BENGALURU &amp; REMOTE GLOBAL</span>
          </div>
          <div>
            <span>ETHOS // CRAFT · VELOCITY · PERMANENCE</span>
          </div>
        </div>

      </div>
    </section>
  );
}
