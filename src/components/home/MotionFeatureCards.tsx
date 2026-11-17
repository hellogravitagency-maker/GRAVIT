import React, { useRef, useState, useEffect } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion,
  MotionValue,
} from 'motion/react';
import ExperienceVisual from './features/ExperienceVisual';
import ProductVisual from './features/ProductVisual';
import AIVisual from './features/AIVisual';
import SystemsVisual from './features/SystemsVisual';

interface FeatureItem {
  id: 'experience' | 'product' | 'ai' | 'systems';
  number: string;
  tag: string;
  title: string;
  description: string;
  specs: string[];
  colSpan: string;
}

const features: FeatureItem[] = [
  {
    id: 'experience',
    number: '01 / 04',
    tag: 'Experience',
    title: 'Digital Experiences',
    description: 'Sub-second transitions, fluid interaction, and zero-latency commerce.',
    specs: ['0.4s LCP', '100 Lighthouse', '120 FPS Fluid'],
    colSpan: 'lg:col-span-7',
  },
  {
    id: 'product',
    number: '02 / 04',
    tag: 'Engineering',
    title: 'Product Engineering',
    description: 'Type-safe full-stack applications with resilient edge runtimes.',
    specs: ['Strict TypeScript', 'Zero-Downtime CI', 'Edge API'],
    colSpan: 'lg:col-span-5',
  },
  {
    id: 'ai',
    number: '03 / 04',
    tag: 'Workflow',
    title: 'AI & Automation',
    description: 'Event-driven multi-agent pipelines and deterministic workflows.',
    specs: ['240ms Latency', 'Zero-Fail State', 'LangGraph'],
    colSpan: 'lg:col-span-5',
  },
  {
    id: 'systems',
    number: '04 / 04',
    tag: 'Scale',
    title: 'Digital Systems',
    description: 'Design tokens and accessible component architectures built to scale.',
    specs: ['100% Tokenized', 'WCAG 2.2 AA', 'Zero Drift'],
    colSpan: 'lg:col-span-7',
  },
];

const VISUALS = {
  experience: ExperienceVisual,
  product: ProductVisual,
  ai: AIVisual,
  systems: SystemsVisual,
};

const BentoFeatureCard: React.FC<{
  feature: FeatureItem;
  scrollY: MotionValue<number>;
  isDesktop: boolean;
}> = ({
  feature,
  scrollY,
  isDesktop,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const isActive = useInView(cardRef, { amount: 0.3 });
  const Visual = VISUALS[feature.id];

  // Apple spotlight mouse cursor tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const spotlightBg = useMotionTemplate`
    radial-gradient(
      500px circle at ${mouseX}px ${mouseY}px,
      rgba(255, 106, 57, 0.08),
      transparent 80%
    )
  `;

  return (
    <motion.div
      ref={cardRef}
      style={{ y: isDesktop ? scrollY : 0 }}
      onMouseMove={handleMouseMove}
      className={`group relative flex flex-col justify-between rounded-3xl border border-border/70 dark:border-white/[0.08] bg-surface/50 dark:bg-[#121218]/70 backdrop-blur-xl hover:border-border hover:shadow-xl transition-all duration-300 p-5 sm:p-7 overflow-hidden ${feature.colSpan}`}
    >
      {/* Apple Spotlight Cursor Glow */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: spotlightBg }}
      />

      {/* Card Header Content */}
      <div className="relative z-10">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs tracking-wider text-accent font-bold">
            {feature.number}
          </span>
          <span className="font-sans text-[9.5px] tracking-[-0.005em] text-muted px-2.5 py-0.5 rounded-full bg-surface/80 border border-border-subtle font-semibold">
            {feature.tag}
          </span>
        </div>

        <h3 className="mt-3.5 text-xl sm:text-2xl font-semibold tracking-[-0.03em] text-primary">
          {feature.title}
        </h3>

        <p className="mt-1.5 text-xs sm:text-sm text-secondary leading-relaxed font-normal">
          {feature.description}
        </p>

        {/* Apple Specs Pill Row */}
        <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
          {feature.specs.map((spec) => (
            <span
              key={spec}
              className="font-mono text-[9px] sm:text-[9.5px] px-2.5 py-0.5 rounded-md bg-surface/90 border border-border-subtle text-secondary font-medium shadow-2xs"
            >
              {spec}
            </span>
          ))}
        </div>
      </div>

      {/* Integrated Interactive Stage */}
      <div className="relative z-10 mt-6 w-full h-[220px] sm:h-[240px]">
        <Visual isActive={isActive} />
      </div>
    </motion.div>
  );
};

export default function MotionFeatureCards() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkWidth = () => {
      setIsDesktop(window.innerWidth >= 1024 && !prefersReducedMotion);
    };
    checkWidth();
    window.addEventListener('resize', checkWidth);
    return () => window.removeEventListener('resize', checkWidth);
  }, [prefersReducedMotion]);

  // Section Scroll-Driven Progress
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Parallax offsets for the 4 bento cards
  const yCard1 = useTransform(scrollYProgress, [0, 0.5, 1], [30, 0, -30]);
  const yCard2 = useTransform(scrollYProgress, [0, 0.5, 1], [65, 0, -55]);
  const yCard3 = useTransform(scrollYProgress, [0, 0.5, 1], [50, 0, -45]);
  const yCard4 = useTransform(scrollYProgress, [0, 0.5, 1], [25, 0, -25]);

  const yTransforms = [yCard1, yCard2, yCard3, yCard4];

  return (
    <section
      ref={sectionRef}
      className="pt-16 md:pt-24 pb-14 md:pb-22 w-full bg-background text-primary border-t border-border-subtle relative overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-10 lg:px-16 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14 md:mb-16 px-2">
          <div className="inline-flex items-center gap-2 font-sans text-xs tracking-[-0.005em] text-accent font-medium px-3.5 py-1 rounded-full bg-accent/10 border border-accent/20 mb-4 shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-ember animate-pulse" />
            <span>What We Build</span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-sans font-semibold tracking-[-0.04em] text-primary leading-[1.08]">
            Digital systems engineered <br className="hidden sm:inline" />
            with <span className="font-serif italic font-normal text-accent">precision.</span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-secondary leading-relaxed tracking-[-0.015em] max-w-2xl mx-auto font-normal">
            Production websites, software platforms, and autonomous workflows. Engineered to perform.
          </p>

          {/* Scroll Progress Hairline */}
          <div className="w-28 h-[2px] bg-border-subtle rounded-full mx-auto mt-6 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-accent to-accent/40 origin-left"
              style={{ scaleX: scrollYProgress }}
            />
          </div>
        </div>

        {/* Bento Grid — Asymmetric 7/5 & 5/7 columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
          {features.map((feature, idx) => (
            <BentoFeatureCard
              key={feature.id}
              feature={feature}
              scrollY={yTransforms[idx]}
              isDesktop={isDesktop}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
