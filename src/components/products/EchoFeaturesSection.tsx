import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  type MotionValue,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  AudioLines,
  ChevronDown,
  ChevronUp,
  HardDriveDownload,
  Radio,
  RefreshCw,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';

export interface EchoFeatureItem {
  title: string;
  text: string;
  image?: string;
  imageAlt?: string;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Arc geometry matching the compact circular wheel dial
const ARC_RADIUS = 340;
const STEP_DEG = 13.5;

const FEATURE_META = [
  {
    Icon: HardDriveDownload,
    color: 'text-sky-500',
    ring: 'border-sky-500/55 ring-sky-500/20',
  },
  {
    Icon: Radio,
    color: 'text-ember',
    ring: 'border-ember/65 ring-ember/20',
  },
  {
    Icon: AudioLines,
    color: 'text-violet-500',
    ring: 'border-violet-500/55 ring-violet-500/20',
  },
  {
    Icon: SlidersHorizontal,
    color: 'text-fuchsia-500',
    ring: 'border-fuchsia-500/55 ring-fuchsia-500/20',
  },
  {
    Icon: Sparkles,
    color: 'text-amber-500',
    ring: 'border-amber-500/55 ring-amber-500/20',
  },
  {
    Icon: RefreshCw,
    color: 'text-emerald-500',
    ring: 'border-emerald-500/55 ring-emerald-500/20',
  },
] as const;

function useIsStickyViewport() {
  const [matches, setMatches] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : true
  );
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setMatches(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return matches;
}

/** Frameless Android hardware preview — sits directly on the section surface with no outer card. */
function EchoFeaturePhone({
  feature,
  pointerX,
  pointerY,
  reduceMotion,
}: {
  feature: EchoFeatureItem;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  reduceMotion: boolean | null;
}) {
  const phoneShiftX = useTransform(pointerX, [-1, 1], [6, -6]);
  const phoneShiftY = useTransform(pointerY, [-1, 1], [5, -5]);

  return (
    <motion.div
      style={reduceMotion ? undefined : { x: phoneShiftX, y: phoneShiftY }}
      className="relative mx-auto w-[262px] sm:w-[292px] md:w-[min(296px,32vh)] lg:w-[min(326px,34vh)] xl:w-[min(348px,35vh)]"
    >
      {/* Soft ambient floor shadow directly beneath the phone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-5 left-1/2 h-8 w-[76%] -translate-x-1/2 rounded-full bg-black/20 dark:bg-black/70 blur-xl"
      />

      <div className="relative rounded-[36px] sm:rounded-[40px] lg:rounded-[44px] bg-[#0e0e11] p-[8px] sm:p-[9px] lg:p-[10px] ring-1 ring-black/15 dark:ring-white/15 shadow-[0_34px_76px_-20px_rgba(0,0,0,0.34)] dark:shadow-[0_40px_90px_-18px_rgba(0,0,0,0.88)]">
        <div
          className="mx-auto mb-[4px] h-[3.5px] w-[28px] rounded-full bg-white/15"
          aria-hidden="true"
        />
        <div className="relative aspect-[9/20] overflow-hidden rounded-[28px] sm:rounded-[31px] lg:rounded-[34px] bg-black">
          <AnimatePresence mode="wait" initial={false}>
            {feature?.image && (
              <motion.img
                key={feature.image + feature.title}
                src={feature.image}
                alt={feature.imageAlt || feature.title}
                width={390}
                height={867}
                loading="lazy"
                decoding="async"
                initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -12, scale: 1.02 }}
                transition={{ duration: reduceMotion ? 0 : 0.24, ease: EASE }}
                className="h-full w-full object-cover object-top select-none"
              />
            )}
          </AnimatePresence>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-white/[0.08]"
          />
        </div>
      </div>
    </motion.div>
  );
}

/** Circular dial item whose arc position is continuously scroll-driven and text responds to pointer movement. */
function DialFeatureRow({
  feature,
  featureIndex,
  dialPosition,
  pointerX,
  pointerY,
  isActive,
  reduceMotion,
  onSelect,
}: {
  key?: string;
  feature: EchoFeatureItem;
  featureIndex: number;
  dialPosition: MotionValue<number>;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  isActive: boolean;
  reduceMotion: boolean | null;
  onSelect: () => void;
}) {
  const meta = FEATURE_META[featureIndex % FEATURE_META.length];
  const Icon = meta.Icon;

  // Continuous 60fps arc motion driven by scroll / dial progress
  const x = useTransform(dialPosition, (pos) => {
    const offset = featureIndex - pos;
    const rad = (offset * STEP_DEG * Math.PI) / 180;
    return ARC_RADIUS * (1 - Math.cos(rad));
  });

  const y = useTransform(dialPosition, (pos) => {
    const offset = featureIndex - pos;
    const rad = (offset * STEP_DEG * Math.PI) / 180;
    return ARC_RADIUS * Math.sin(rad);
  });

  const opacity = useTransform(dialPosition, (pos) => {
    const abs = Math.abs(featureIndex - pos);
    if (abs <= 0.5) return 1 - abs * 0.4;
    if (abs <= 1.5) return 0.8 - (abs - 0.5) * 0.36;
    if (abs <= 2.5) return 0.44 - (abs - 1.5) * 0.28;
    return Math.max(0.06, 0.16 - (abs - 2.5) * 0.1);
  });

  const scale = useTransform(dialPosition, (pos) => {
    const abs = Math.abs(featureIndex - pos);
    return Math.max(0.82, 1 - abs * 0.065);
  });

  const zIndex = useTransform(dialPosition, (pos) =>
    Math.round(30 - Math.abs(featureIndex - pos) * 5)
  );

  // Pointer/mouse movement shifts the text layer with depth parallax
  const textDepth = isActive ? 14 : 8;
  const textShiftX = useTransform(pointerX, [-1, 1], [-textDepth, textDepth]);
  const textShiftY = useTransform(pointerY, [-1, 1], [-textDepth * 0.65, textDepth * 0.65]);

  return (
    <motion.div
      style={{ x, y, opacity, scale, zIndex }}
      className="absolute right-[68px] sm:right-[104px] top-1/2 -translate-y-1/2 origin-right"
    >
      <button
        type="button"
        onClick={onSelect}
        aria-pressed={isActive}
        aria-label={`${String(featureIndex + 1).padStart(2, '0')} ${feature.title}: ${feature.text}`}
        className="group flex items-center justify-end gap-2.5 sm:gap-3.5 text-right cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember rounded-2xl py-0.5"
      >
        {/* Pointer-responsive text block */}
        <motion.div
          style={reduceMotion ? undefined : { x: textShiftX, y: textShiftY }}
          className="max-w-[190px] sm:max-w-[265px]"
        >
          <div className="inline-flex items-center justify-end gap-1.5">
            <span
              className={`font-mono text-[10px] tracking-[0.1em] transition-colors ${
                isActive ? 'text-ember font-semibold' : 'text-muted'
              }`}
            >
              {String(featureIndex + 1).padStart(2, '0')}
            </span>
            <span
              className={`inline-block rounded-full transition-all duration-200 ${
                isActive
                  ? 'bg-background dark:bg-[#1E1E24] px-3 py-1 text-[13px] sm:text-[15px] font-semibold tracking-[-0.016em] text-primary ring-1 ring-black/[0.08] dark:ring-white/[0.14] shadow-[0_6px_20px_-6px_rgba(0,0,0,0.14)]'
                  : 'text-[13px] sm:text-[14.5px] font-medium tracking-[-0.014em] text-secondary group-hover:text-primary'
              }`}
            >
              {feature.title}
            </span>
          </div>

          {isActive && (
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.2, ease: EASE }}
              className="mt-1 text-[11.5px] sm:text-[12.5px] leading-[1.35] text-secondary"
            >
              {feature.text}
            </motion.p>
          )}
        </motion.div>

        {/* Compact circular / squircle icon badge riding along the arc */}
        <span
          className={`grid h-9 w-9 sm:h-10 sm:w-10 shrink-0 place-items-center rounded-[13px] border transition-all duration-200 ${
            isActive
              ? `bg-background dark:bg-[#1E1E24] ring-[3px] ${meta.ring} shadow-[0_8px_20px_-6px_rgba(0,0,0,0.18)]`
              : 'bg-background/75 dark:bg-white/[0.05] border-black/[0.06] dark:border-white/[0.08] group-hover:border-black/15 dark:group-hover:border-white/20'
          }`}
        >
          <Icon className={`h-4 w-4 ${meta.color}`} aria-hidden="true" />
        </span>
      </button>
    </motion.div>
  );
}

export default function EchoFeaturesSection({ features }: { features: EchoFeatureItem[] }) {
  const total = features.length;
  const trackRef = useRef<HTMLDivElement>(null);
  const dialRef = useRef<HTMLDivElement>(null);
  const pointerStartY = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();
  const isStickyViewport = useIsStickyViewport();
  const scrollDriven = isStickyViewport && !reduceMotion;

  const [activeIdx, setActiveIdx] = useState(0);

  // Raw dial index [0 .. total - 1] smoothed with a spring for weighted rotation
  const rawDial = useMotionValue(0);
  const smoothDial = useSpring(rawDial, { stiffness: 260, damping: 30, mass: 0.6 });

  // Pointer coordinates normalized [-1 .. 1] for mouse-driven text parallax
  const rawPointerX = useMotionValue(0);
  const rawPointerY = useMotionValue(0);
  const pointerX = useSpring(rawPointerX, { stiffness: 220, damping: 26, mass: 0.4 });
  const pointerY = useSpring(rawPointerY, { stiffness: 220, damping: 26, mass: 0.4 });

  // Scroll-driven progress through the sticky runway
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (!scrollDriven || total <= 1) return;
    rawDial.set(Math.max(0, Math.min(1, latest)) * (total - 1));
  });

  useMotionValueEvent(smoothDial, 'change', (latest) => {
    const snapped = Math.max(0, Math.min(total - 1, Math.round(latest)));
    setActiveIdx((prev) => (prev === snapped ? prev : snapped));
  });

  const current = features[activeIdx] ?? features[0];

  const selectFeature = (targetIdx: number) => {
    const clamped = Math.max(0, Math.min(total - 1, targetIdx));
    if (scrollDriven && trackRef.current && total > 1) {
      const el = trackRef.current;
      const rect = el.getBoundingClientRect();
      const trackTop = window.scrollY + rect.top;
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const targetY = trackTop + (clamped / (total - 1)) * scrollable;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    } else {
      rawDial.set(clamped);
      if (reduceMotion) setActiveIdx(clamped);
    }
  };

  const step = (delta: number) => selectFeature(activeIdx + delta);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      step(1);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      step(-1);
    }
  };

  const handleMouseMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || e.pointerType === 'touch') return;
    const host = dialRef.current ?? e.currentTarget;
    const rect = host.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    rawPointerX.set(Math.max(-1, Math.min(1, nx)));
    rawPointerY.set(Math.max(-1, Math.min(1, ny)));
  };

  const handleMouseLeave = () => {
    rawPointerX.set(0);
    rawPointerY.set(0);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    pointerStartY.current = e.clientY;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (pointerStartY.current === null) return;
    const delta = e.clientY - pointerStartY.current;
    pointerStartY.current = null;
    if (Math.abs(delta) < 36) return;
    step(delta < 0 ? 1 : -1);
  };

  return (
    <section
      id="features"
      className="surface-canvas scroll-mt-16 px-4 sm:px-6 overflow-x-clip"
      aria-labelledby="echo-features-heading"
    >
      <div
        ref={trackRef}
        onPointerMove={handleMouseMove}
        onPointerLeave={handleMouseLeave}
        className={`relative mx-auto max-w-[1080px] ${
          scrollDriven ? 'md:h-[300vh]' : 'pt-8 pb-14 sm:pt-10 sm:pb-16'
        }`}
      >
        <div
          className={
            scrollDriven
              ? 'md:sticky md:top-16 pt-6 pb-8 lg:pt-8 lg:pb-10'
              : ''
          }
        >
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-2 text-center md:text-left">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.04em] text-muted mb-1">Main features</p>
              <h2
                id="echo-features-heading"
                className="text-[22px] sm:text-[28px] lg:text-[32px] font-semibold leading-[1.1] tracking-[-0.025em] text-primary max-w-xl mx-auto md:mx-0"
              >
                Everything for music. <span className="text-secondary">Nothing in your way.</span>
              </h2>
            </div>

            <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted shrink-0">
              <span>{String(activeIdx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')} · </span>
              <span className="md:hidden">Tap or swipe</span>
              <span className="hidden md:inline">Scroll or hover</span>
            </p>
          </div>

          <div className="mt-5 sm:mt-7 grid items-center gap-8 md:grid-cols-12 lg:gap-10">
            {/* LEFT: Frameless, larger Android phone directly on the page surface */}
            <div className="md:col-span-5 flex justify-center">
              <EchoFeaturePhone
                feature={current}
                pointerX={pointerX}
                pointerY={pointerY}
                reduceMotion={reduceMotion}
              />
            </div>

            {/* RIGHT: Scroll-driven & pointer-responsive Circular Arc Dial */}
            <div className="md:col-span-7">
              <div
                ref={dialRef}
                role="region"
                aria-label="ECHO main features dial"
                onKeyDown={onKeyDown}
                onPointerDown={handlePointerDown}
                onPointerUp={handlePointerUp}
                onPointerCancel={() => {
                  pointerStartY.current = null;
                }}
                className="relative h-[370px] sm:h-[420px] md:h-[min(430px,58vh)] w-full overflow-hidden touch-pan-y select-none"
              >
                {/* Soft top & bottom fade masks for the arc */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 z-30 h-14 bg-gradient-to-b from-surface-canvas to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-14 bg-gradient-to-t from-surface-canvas to-transparent"
                />

                {/* Compact circular SVG arc track + fixed center pointer notch */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-[-34px] sm:right-0 top-1/2 -translate-y-1/2 h-[440px] w-[100px]"
                >
                  <svg
                    viewBox="0 0 100 440"
                    className="h-full w-full fill-none text-black/15 dark:text-white/15"
                  >
                    <path
                      d="M 92 0 A 340 340 0 0 0 92 440"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                  </svg>

                  {/* Horizontal pointer notch straddling the arc apex */}
                  <div className="absolute right-[72px] top-1/2 -translate-y-1/2 flex items-center">
                    <span
                      className="h-2 w-6 rounded-full bg-primary shadow-[0_2px_8px_rgba(0,0,0,0.2)]"
                      style={{ clipPath: 'polygon(18% 0%, 100% 0%, 100% 100%, 18% 100%, 0% 50%)' }}
                    />
                  </div>
                </div>

                {/* All 6 features gliding smoothly along the circular curve */}
                {features.map((feature, idx) => (
                  <DialFeatureRow
                    key={feature.title}
                    feature={feature}
                    featureIndex={idx}
                    dialPosition={reduceMotion ? rawDial : smoothDial}
                    pointerX={pointerX}
                    pointerY={pointerY}
                    isActive={idx === activeIdx}
                    reduceMotion={reduceMotion}
                    onSelect={() => selectFeature(idx)}
                  />
                ))}

                {/* Up / down step controls */}
                <div className="absolute right-1 sm:right-2 top-1/2 z-30 -translate-y-1/2 translate-y-12 flex flex-col gap-1.5">
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    disabled={activeIdx === 0}
                    aria-label="Previous feature"
                    className="tap grid h-8 w-8 place-items-center rounded-full bg-background/85 dark:bg-white/[0.08] border border-border-subtle text-primary hover:bg-surface-hover disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
                  >
                    <ChevronUp className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    disabled={activeIdx === total - 1}
                    aria-label="Next feature"
                    className="tap grid h-8 w-8 place-items-center rounded-full bg-background/85 dark:bg-white/[0.08] border border-border-subtle text-primary hover:bg-surface-hover disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
                  >
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
