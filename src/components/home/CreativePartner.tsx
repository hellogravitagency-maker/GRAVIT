import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const capabilities = [
  {
    index: '01',
    title: 'Commercial Stills',
    desc: 'Product, architectural, and industrial imagery shot with tactile physical lighting.',
  },
  {
    index: '02',
    title: 'Editorial Direction',
    desc: 'Seasonal lookbooks, narrative campaigns, and complete visual identity systems.',
  },
  {
    index: '03',
    title: 'Cinema & Motion',
    desc: 'Commercial brand films, cinematography, and master audio engineering.',
  },
  {
    index: '04',
    title: 'Asset Engineering',
    desc: 'Lossless AVIF/WebP assets calibrated for zero layout shift and sub-second delivery.',
  },
];

export default function CreativePartner() {
  return (
    <section className="surface-space relative w-full py-20 sm:py-28 md:py-36 text-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-10 lg:px-16">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Partnership Narrative & Disciplines */}
          <div className="lg:col-span-6 flex flex-col items-start">
            
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 text-xs font-mono tracking-wider text-white/70 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-ember" />
              <span className="uppercase text-[11px] text-white/50">04b / Production Atelier</span>
              <span className="text-white/20">·</span>
              <span className="text-white font-medium">INEX STUDIO × GRAVIT</span>
            </div>

            {/* Headline */}
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-semibold text-white leading-[1.12] tracking-[-0.03em]">
              Visual mastery meets{' '}
              <span className="font-serif italic font-normal text-accent">
                software precision.
              </span>
            </h2>

            {/* Body */}
            <p className="mt-4 text-sm sm:text-base text-white/70 leading-relaxed max-w-xl font-normal">
              High-converting digital platforms need imagery with emotional gravity. GRAVIT collaborates with <strong className="text-white font-medium">INEX STUDIO</strong>—our commercial production atelier—to shoot bespoke photography, editorial lookbooks, and brand films engineered for sub-second web delivery.
            </p>

            {/* 4 Capabilities Grid */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 w-full">
              {capabilities.map((item) => (
                <div
                  key={item.index}
                  className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 hover:border-white/[0.18] transition-colors"
                >
                  <span className="font-mono text-xs text-accent font-medium block mb-1">
                    {item.index}
                  </span>
                  <h3 className="text-sm font-semibold text-white tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-white/60 leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full">
              <Link
                to="/inex"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-white/90 px-6 py-3 text-[17px] font-normal text-black transition-[background-color,transform] active:scale-[0.97] min-h-[44px]"
              >
                <span>Launch Live Studio Site</span>
                <ArrowUpRight size={14} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] px-6 py-3.5 text-xs sm:text-sm font-medium text-white/80 hover:text-white transition-all min-h-[44px]"
              >
                <span>Commission Joint Project</span>
              </Link>
            </div>

          </div>

          {/* Right Column: Editorial Visual Card */}
          <div className="lg:col-span-6">
            <Link
              to="/inex"
              className="group block relative rounded-2xl border border-white/10 bg-[#0E0F15] p-2.5 sm:p-3 shadow-2xl overflow-hidden hover:border-white/25 transition-all duration-300"
            >
              {/* 16:10 Aspect Visual Frame */}
              <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-black border border-white/[0.06]">
                <img
                  src="/images/inex-studio.webp"
                  alt="INEX STUDIO Commercial Production Atelier"
                  className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
                
                {/* Subtle dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Top Badge */}
                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full bg-black/60 backdrop-blur-md px-3 py-1 text-[11px] font-mono tracking-wider text-white border border-white/10">
                    <span className="w-1.5 h-1.5 rounded-full bg-ember" />
                    <span>COMMERCIAL PRODUCTION ATELIER</span>
                  </span>
                  
                  <span className="w-7 h-7 rounded-full bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-center text-white/80 group-hover:bg-white group-hover:text-black transition-all">
                    <ArrowUpRight size={13} />
                  </span>
                </div>

                {/* Bottom Overlay Label */}
                <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between">
                  <div>
                    <span className="text-[10px] font-sans tracking-[-0.005em] text-accent block font-semibold">
                      Production Stage
                    </span>
                    <span className="text-base sm:text-lg font-semibold text-white tracking-tight mt-0.5 block">
                      Commercial Photography &amp; Film
                    </span>
                  </div>
                  
                  <span className="hidden sm:inline-flex items-center gap-1 text-xs font-mono text-white/80 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 group-hover:bg-white group-hover:text-black transition-colors">
                    <span>Enter Studio</span>
                    <ArrowUpRight size={11} />
                  </span>
                </div>
              </div>

              {/* Minimal Telemetry Metadata */}
              <div className="mt-3 px-3 py-1 flex items-center justify-between text-xs font-mono text-white/50">
                <span>Medium Format &amp; Cinema</span>
                <span>•</span>
                <span>Bengaluru &amp; Global</span>
                <span>•</span>
                <span className="text-accent">Lossless AVIF Delivery</span>
              </div>
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
}
