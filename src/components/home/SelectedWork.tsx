import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';

import { concepts, categories, clients } from '../../config/work';
import type { ConceptProject } from '../../config/work';


export default function SelectedWork({ showHeader = true }: { showHeader?: boolean }) {
  const [activeCategory, setActiveCategory] = useState<string>("All Platforms");
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const filteredConcepts = activeCategory === "All Platforms"
    ? concepts
    : concepts.filter((c) => c.categoryTag === activeCategory);

  const checkScroll = () => {
    if (!scrollContainerRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
  };

  useEffect(() => {
    checkScroll();
    const el = scrollContainerRef.current;
    if (el) {
      el.addEventListener('scroll', checkScroll, { passive: true });
    }
    window.addEventListener('resize', checkScroll);
    return () => {
      if (el) el.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, [filteredConcepts]);

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollContainerRef.current) return;
    const offset = direction === 'left' ? -420 : 420;
    scrollContainerRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    setTimeout(checkScroll, 350);
  };

  const handleSelectCategory = (cat: string) => {
    setActiveCategory(cat);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  };

  return (
    <section id="selected-work" className={`${showHeader ? 'pt-10 md:pt-14 pb-14 md:pb-20' : 'pb-16 md:pb-24'} bg-background`}>
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-10 lg:px-16">
        
        {/* Section Header */}
        {showHeader && (
          <div className="text-center max-w-3xl mx-auto mb-10 md:mb-14 px-2">
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 backdrop-blur px-3.5 py-1 text-xs md:text-sm font-medium text-accent mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
              <span>Interactive Concept Showcase</span>
            </p>
            <h2 className="display-editorial text-4xl md:text-6xl lg:text-7xl text-primary">
              Work that speaks for itself.
            </h2>
            <p className="mt-4 text-base md:text-lg text-secondary max-w-xl mx-auto">
              Explore our fully engineered standalone website concepts. Click any project to launch its live, interactive full-featured experience.
            </p>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════
            01: CONCEPT WORK & LIVE PLATFORMS
            6 Individually Styled, Bespoke Industry Cards (Horizontal Scroll)
        ══════════════════════════════════════════════════════════════ */}
        <div className="mb-14 md:mb-18">
          
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 md:mb-8 px-2">
            <div>
              <span className="font-sans text-xs tracking-[-0.005em] text-accent font-semibold">Flagship Prototypes</span>
              <h3 className="text-2xl md:text-4xl font-semibold tracking-[-0.035em] text-primary mt-1">
                Concept Work & Live Platforms
              </h3>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs text-secondary font-mono hidden sm:inline">
                6 Standalone Platforms · Swipe to Explore
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => scroll('left')}
                  disabled={!canScrollLeft}
                  className="w-8 h-8 rounded-full border border-border bg-surface/80 flex items-center justify-center text-primary disabled:opacity-30 disabled:cursor-not-allowed hover:bg-surface active:scale-95 transition-all"
                  aria-label="Previous platform"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  onClick={() => scroll('right')}
                  disabled={!canScrollRight}
                  className="w-8 h-8 rounded-full border border-border bg-surface/80 flex items-center justify-center text-primary disabled:opacity-30 disabled:cursor-not-allowed hover:bg-surface active:scale-95 transition-all"
                  aria-label="Next platform"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-none touch-pan-x -mx-4 px-4 sm:mx-0 sm:px-0">
            {categories.map((cat) => {
              const count = cat === "All Platforms" 
                ? concepts.length 
                : concepts.filter((c) => c.categoryTag === cat).length;
              const isCurrent = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => handleSelectCategory(cat)}
                  className={`relative shrink-0 inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full text-xs font-medium transition-all active:scale-95 ${
                    isCurrent 
                      ? "text-background font-semibold" 
                      : "text-secondary hover:text-primary bg-surface/70 border border-border hover:bg-surface-hover"
                  }`}
                >
                  {isCurrent && (
                    <motion.span
                      layoutId="activeFilterPill"
                      transition={{ type: "spring", damping: 25, stiffness: 350 }}
                      className="absolute inset-0 rounded-full bg-primary -z-0"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                  <span className={`relative z-10 text-[10px] px-1.5 py-0.2 rounded-full ${
                    isCurrent ? "bg-background/20 text-background" : "bg-white/10 text-muted"
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* ── HORIZONTAL SCROLL CAROUSEL ─────────────────────────── */}
          <div className="relative group/carousel">
            {/* Floating Side Arrow Left (Desktop) */}
            <button
              onClick={() => scroll('left')}
              disabled={!canScrollLeft}
              aria-label="Scroll left"
              className="hidden lg:flex absolute -left-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full items-center justify-center bg-background/90 backdrop-blur-md border border-border shadow-2xl text-primary hover:bg-surface disabled:opacity-0 disabled:pointer-events-none transition-all active:scale-95"
            >
              <ChevronLeft size={20} />
            </button>

            {/* Floating Side Arrow Right (Desktop) */}
            <button
              onClick={() => scroll('right')}
              disabled={!canScrollRight}
              aria-label="Scroll right"
              className="hidden lg:flex absolute -right-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full items-center justify-center bg-background/90 backdrop-blur-md border border-border shadow-2xl text-primary hover:bg-surface disabled:opacity-0 disabled:pointer-events-none transition-all active:scale-95"
            >
              <ChevronRight size={20} />
            </button>

            {/* Scrollable Track */}
            <div 
              ref={scrollContainerRef}
              className="flex gap-4 sm:gap-6 overflow-x-auto pb-6 pt-2 scroll-smooth scrollbar-none snap-x snap-mandatory -mx-4 px-4 sm:-mx-6 sm:px-6 md:mx-0 md:px-0 touch-pan-x"
            >
            {filteredConcepts.map((p) => (
              <a
                key={p.id}
                href={p.route}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex flex-col w-[270px] sm:w-[300px] md:w-[330px] shrink-0 snap-start rounded-[20px] bg-[#0E0F15] border border-white/[0.08] hover:border-white/[0.22] transition-all duration-500 overflow-hidden shadow-[0_12px_36px_rgba(0,0,0,0.45)] hover:shadow-[0_22px_55px_rgba(0,0,0,0.65)] hover:-translate-y-1"
              >
                {/* Media Window */}
                <div className="relative aspect-[16/10] overflow-hidden bg-black">
                  <img
                    src={p.image}
                    alt={p.brandName}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E0F15] via-[#0E0F15]/20 to-transparent" />

                  {/* Top Floating Chrome */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-black/60 backdrop-blur-md px-2.5 py-0.5 border border-white/10 text-[10px] font-mono tracking-wider text-white/80">
                      <span className="text-white/40">{p.number}</span>
                      <span className="w-1 h-1 rounded-full bg-white/30" />
                      <span>{p.industry}</span>
                    </span>
                    <span className="w-7 h-7 rounded-full bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-center text-white/70 group-hover:bg-white group-hover:text-black group-hover:border-white transition-all duration-300">
                      <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </span>
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-[10px] font-sans tracking-[-0.005em] text-white/40 font-medium mb-1">
                      {p.categoryTag}
                    </div>
                    <h4 className="text-lg sm:text-xl font-semibold tracking-[-0.03em] text-white transition-colors">
                      {p.brandName}
                    </h4>
                    <div className="text-[11px] sm:text-xs font-mono text-white/75 tracking-tight mt-0.5 mb-2">
                      {p.headline}
                    </div>
                    <p className="text-[11px] sm:text-xs text-white/50 leading-relaxed line-clamp-2 font-normal">
                      {p.description}
                    </p>
                  </div>

                  {/* Bottom Action Footer */}
                  <div className="mt-4 pt-3 border-t border-white/[0.08] flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-white/40">
                      <span className="h-1.5 w-1.5 rounded-full bg-ember" />
                      <span>Standalone Platform</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-white/90 group-hover:text-white transition-colors">
                      <span>{p.ctaText}</span>
                      <ArrowUpRight size={12} className="text-white/40 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </span>
                  </div>
                </div>
              </a>
            ))}
            </div>

            {/* Bottom scroll hint */}
            <div className="flex items-center justify-between mt-3 px-1 sm:px-2">
              <span className="text-[10px] sm:text-[11px] font-sans text-muted tracking-[-0.005em] font-semibold">
                ← Swipe to explore platforms →
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => scroll('left')}
                  disabled={!canScrollLeft}
                  className="w-8 h-8 rounded-full border border-border bg-surface/80 flex items-center justify-center text-primary disabled:opacity-25 hover:bg-surface active:scale-95 transition-all cursor-pointer"
                  aria-label="Scroll left"
                >
                  <ChevronLeft size={15} />
                </button>
                <button
                  onClick={() => scroll('right')}
                  disabled={!canScrollRight}
                  className="w-8 h-8 rounded-full border border-border bg-surface/80 flex items-center justify-center text-primary disabled:opacity-25 hover:bg-surface active:scale-95 transition-all cursor-pointer"
                  aria-label="Scroll right"
                >
                  <ChevronRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════════════════════════════
            02: CLIENT LAUNCHES (Production Websites)
        ══════════════════════════════════════════════════════════════ */}
        <div className="pt-12 border-t border-border">
          <div className="mb-10 px-2">
            <span className="font-sans text-xs tracking-[-0.005em] text-accent font-semibold">Production Deployments</span>
            <h3 className="text-2xl md:text-3xl font-semibold tracking-[-0.03em] text-primary mt-1">
              Client Sites & Institutional Rebuilds
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {clients.map((p) => (
              <Link
                key={p.name}
                to={`/work/${p.slug}`}
                className="group block rounded-2xl p-3.5 sm:p-4 bg-surface/40 border border-border-subtle hover:border-border hover:bg-surface/80 transition-all duration-500"
              >
                <div className="relative overflow-hidden rounded-xl bg-surface-hover aspect-[16/10]">
                  <div className="w-full h-full transition-transform duration-[1.2s] ease-[var(--ease-apple)] group-hover:scale-[1.03]">
                    <img
                      src={p.image}
                      alt={p.name}
                      loading="lazy"
                      decoding="async"
                      className="gsap-parallax w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="absolute top-3 left-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-black/70 backdrop-blur-md text-[10px] font-mono text-white/90 border border-white/10">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span>LIVE CLIENT DEPLOYMENT</span>
                    </span>
                  </div>
                </div>

                <div className="px-1 pt-4 pb-1">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-sans tracking-[-0.005em] text-accent font-semibold">{p.tag}</p>
                      <h4 className="mt-0.5 text-lg sm:text-xl font-semibold tracking-[-0.03em] text-primary group-hover:text-accent transition-colors">
                        {p.name}
                      </h4>
                      <p className="mt-1 text-xs sm:text-[13px] text-secondary leading-relaxed line-clamp-2 font-normal">
                        {p.result}
                      </p>
                    </div>
                    <span className="w-8 h-8 rounded-full border border-border bg-surface flex items-center justify-center shrink-0 mt-1 text-secondary group-hover:text-primary group-hover:border-primary transition-all">
                      <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>

                  {/* Tech stack */}
                  <div className="mt-4 pt-3 border-t border-border-subtle flex flex-col gap-2">
                    <div className="flex flex-wrap gap-1">
                      {p.stack.map((s) => (
                        <span key={s} className="font-sans text-[9px] tracking-[-0.005em] text-muted px-1.5 py-0.5 rounded bg-surface border border-border-subtle font-semibold">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
