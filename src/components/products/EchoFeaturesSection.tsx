import React, { useEffect, useRef, useState } from 'react';
import {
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
  ChevronLeft,
  ChevronRight,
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

// Music disc geometry (shared across the vinyl disc and orbiting feature nodes on desktop)
const DISC_RADIUS = 280;
const STEP_DEG = 18;
const DISC_DIAMETER = DISC_RADIUS * 2; // 560px

// Concise track labels for compact 2-column pills so nothing truncates even at 320px
const COMPACT_SHORT_TITLES: Record<string, string> = {
  'Media3 & offline cache': 'Media3 cache',
  'AutoEQ & tuning': 'AutoEQ tuning',
  'Built-in auto-updates': 'Auto-updates',
};

const FEATURE_META = [
  {
    Icon: HardDriveDownload,
    color: 'text-sky-500',
    ring: 'border-sky-500/55 ring-sky-500/20',
    bg: 'bg-sky-500/10',
  },
  {
    Icon: Radio,
    color: 'text-ember',
    ring: 'border-ember/65 ring-ember/20',
    bg: 'bg-ember/10',
  },
  {
    Icon: AudioLines,
    color: 'text-violet-500',
    ring: 'border-violet-500/55 ring-violet-500/20',
    bg: 'bg-violet-500/10',
  },
  {
    Icon: SlidersHorizontal,
    color: 'text-fuchsia-500',
    ring: 'border-fuchsia-500/55 ring-fuchsia-500/20',
    bg: 'bg-fuchsia-500/10',
  },
  {
    Icon: Sparkles,
    color: 'text-amber-500',
    ring: 'border-amber-500/55 ring-amber-500/20',
    bg: 'bg-amber-500/10',
  },
  {
    Icon: RefreshCw,
    color: 'text-emerald-500',
    ring: 'border-emerald-500/55 ring-emerald-500/20',
    bg: 'bg-emerald-500/10',
  },
] as const;

type LayoutMode = 'compact' | 'desktop-static' | 'desktop-scroll';

function useFeatureLayoutMode(): LayoutMode {
  const getMode = (): LayoutMode => {
    if (typeof window === 'undefined') return 'desktop-scroll';
    const w = window.innerWidth;
    if (w < 1024) return 'compact';
    if (window.innerHeight < 620) return 'desktop-static';
    return 'desktop-scroll';
  };

  const [mode, setMode] = useState<LayoutMode>(getMode);

  useEffect(() => {
    const update = () => setMode(getMode());
    update();
    window.addEventListener('resize', update, { passive: true });
    return () => window.removeEventListener('resize', update);
  }, []);

  return mode;
}

/**
 * Frameless Android hardware preview.
 * Pre-renders all feature screenshots stacked with GPU opacity transitions so switching
 * features never flashes black or shifts layout on any device.
 */
function EchoFeaturePhone({
  features,
  activeIdx,
  reduceMotion,
  compact = false,
}: {
  features: EchoFeatureItem[];
  activeIdx: number;
  reduceMotion: boolean | null;
  compact?: boolean;
}) {
  return (
    <div
      className={
        compact
          ? 'relative mx-auto w-[196px] min-[380px]:w-[238px] sm:w-[258px] md:w-[268px] shrink-0'
          : 'relative mx-auto w-[min(296px,31dvh)] xl:w-[min(324px,32dvh)] shrink-0'
      }
    >
      {/* Soft ambient floor shadow beneath the phone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-3.5 left-1/2 h-6 w-[74%] -translate-x-1/2 rounded-full bg-black/20 dark:bg-black/70 blur-xl"
      />

      <div className="relative rounded-[28px] sm:rounded-[34px] lg:rounded-[40px] bg-[#0e0e11] p-[6px] sm:p-[8px] lg:p-[10px] ring-1 ring-black/15 dark:ring-white/15 shadow-[0_28px_66px_-20px_rgba(0,0,0,0.34)] dark:shadow-[0_38px_86px_-18px_rgba(0,0,0,0.88)]">
        <div
          className="mx-auto mb-[3px] h-[3px] w-[24px] rounded-full bg-white/15"
          aria-hidden="true"
        />
        <div className="relative aspect-[9/20] overflow-hidden rounded-[22px] sm:rounded-[26px] lg:rounded-[30px] bg-[#0e0e11]">
          {features.map((item, idx) => {
            if (!item.image) return null;
            const isCurrent = idx === activeIdx;
            return (
              <img
                key={item.image + item.title}
                src={item.image}
                alt={isCurrent ? item.imageAlt || item.title : ''}
                aria-hidden={!isCurrent}
                width={390}
                height={867}
                loading={idx === 0 ? 'eager' : 'lazy'}
                decoding="async"
                draggable={false}
                style={{
                  transitionDuration: reduceMotion ? '0ms' : '240ms',
                }}
                className={`absolute inset-0 h-full w-full object-cover object-top select-none transition-opacity ease-out ${
                  isCurrent ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                }`}
              />
            );
          })}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-tr from-transparent via-white/[0.02] to-white/[0.08]"
          />
        </div>
      </div>
    </div>
  );
}

/**
 * Simple, clean Vinyl Music Disc dial anchored to the exact same center as DialFeatureRow.
 */
function MusicDiscDial({
  dialPosition,
  reduceMotion,
}: {
  dialPosition: MotionValue<number>;
  reduceMotion: boolean | null;
}) {
  const discRotate = useTransform(dialPosition, (pos) => pos * STEP_DEG);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute right-[96px] xl:right-[112px] top-1/2 z-10 h-0 w-0"
    >
      {/* Rotating vinyl music disc centered at (+DISC_RADIUS, 0) */}
      <motion.div
        style={{
          left: '0px',
          top: `${-DISC_RADIUS}px`,
          width: `${DISC_DIAMETER}px`,
          height: `${DISC_DIAMETER}px`,
          rotate: reduceMotion ? 0 : discRotate,
        }}
        className="absolute origin-center rounded-full bg-[#121216] ring-1 ring-black/20 dark:ring-white/15 shadow-[0_24px_70px_-16px_rgba(0,0,0,0.45)]"
      >
        {/* Subtle vinyl light sheen */}
        <div
          className="absolute inset-0 rounded-full opacity-80"
          style={{
            background:
              'conic-gradient(from 200deg at 50% 50%, rgba(255,255,255,0.08) 0deg, transparent 48deg, transparent 160deg, rgba(255,255,255,0.05) 210deg, transparent 275deg, rgba(255,255,255,0.07) 360deg)',
          }}
        />

        {/* Clean concentric vinyl grooves */}
        <svg viewBox={`0 0 ${DISC_DIAMETER} ${DISC_DIAMETER}`} className="absolute inset-0 h-full w-full fill-none">
          <circle cx={DISC_RADIUS} cy={DISC_RADIUS} r={DISC_RADIUS - 14} className="stroke-white/[0.08]" strokeWidth="1" />
          <circle cx={DISC_RADIUS} cy={DISC_RADIUS} r={DISC_RADIUS - 38} className="stroke-white/[0.06]" strokeWidth="1" />
          <circle cx={DISC_RADIUS} cy={DISC_RADIUS} r={DISC_RADIUS - 64} className="stroke-white/[0.05]" strokeWidth="1" />
          <circle cx={DISC_RADIUS} cy={DISC_RADIUS} r={DISC_RADIUS - 92} className="stroke-white/[0.06]" strokeWidth="1" />
          <circle cx={DISC_RADIUS} cy={DISC_RADIUS} r={DISC_RADIUS - 124} className="stroke-white/[0.05]" strokeWidth="1" />

          {/* Clean record center label + spindle ring */}
          <circle
            cx={DISC_RADIUS}
            cy={DISC_RADIUS}
            r={94}
            className="fill-[#1B1B21] stroke-white/[0.12]"
            strokeWidth="1.25"
          />
          <circle cx={DISC_RADIUS} cy={DISC_RADIUS} r={78} className="stroke-ember/35" strokeWidth="1" />
          <circle cx={DISC_RADIUS} cy={DISC_RADIUS} r={10} className="fill-[#0B0B0E] stroke-white/20" strokeWidth="1.5" />
        </svg>
      </motion.div>

      {/* Fixed 9-o'clock ember needle marker pointing directly at the active track */}
      <div className="absolute left-0 top-0 -translate-y-1/2 flex items-center">
        <span className="ml-[26px] flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-ember shadow-[0_0_8px_rgba(255,106,57,0.75)]" />
          <span className="h-[1.5px] w-3.5 rounded-full bg-ember/60" />
        </span>
      </div>
    </div>
  );
}

/** Single feature track orbiting the edge of the music disc (desktop lg+). */
function DialFeatureRow({
  feature,
  featureIndex,
  dialPosition,
  isActive,
  onSelect,
}: {
  key?: string;
  feature: EchoFeatureItem;
  featureIndex: number;
  dialPosition: MotionValue<number>;
  isActive: boolean;
  onSelect: () => void;
}) {
  const meta = FEATURE_META[featureIndex % FEATURE_META.length];
  const Icon = meta.Icon;

  const x = useTransform(dialPosition, (pos) => {
    const offset = featureIndex - pos;
    const rad = (offset * STEP_DEG * Math.PI) / 180;
    return DISC_RADIUS * (1 - Math.cos(rad));
  });

  const y = useTransform(dialPosition, (pos) => {
    const offset = featureIndex - pos;
    const rad = (offset * STEP_DEG * Math.PI) / 180;
    return DISC_RADIUS * Math.sin(rad);
  });

  const opacity = useTransform(dialPosition, (pos) => {
    const abs = Math.abs(featureIndex - pos);
    if (abs <= 0.5) return 1 - abs * 0.35;
    if (abs <= 1.5) return 0.82 - (abs - 0.5) * 0.36;
    if (abs <= 2.5) return 0.46 - (abs - 1.5) * 0.32;
    return Math.max(0.05, 0.14 - (abs - 2.5) * 0.09);
  });

  const scale = useTransform(dialPosition, (pos) => {
    const abs = Math.abs(featureIndex - pos);
    return Math.max(0.84, 1 - abs * 0.06);
  });

  const zIndex = useTransform(dialPosition, (pos) =>
    Math.round(30 - Math.abs(featureIndex - pos) * 5)
  );

  return (
    <motion.div
      style={{ x, y, opacity, scale, zIndex }}
      className="absolute right-[96px] xl:right-[112px] top-1/2 w-0 h-0"
    >
      <button
        type="button"
        onClick={onSelect}
        aria-pressed={isActive}
        aria-label={`${String(featureIndex + 1).padStart(2, '0')} ${feature.title}: ${feature.text}`}
        className="group absolute right-[-22px] top-0 -translate-y-1/2 flex items-center justify-end gap-3.5 text-right cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember rounded-2xl py-0.5"
      >
        <div className="w-[216px] xl:w-[244px]">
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
                  ? 'bg-background dark:bg-[#1E1E24] px-3.5 py-1 text-[15px] font-semibold tracking-[-0.016em] text-primary ring-1 ring-black/[0.08] dark:ring-white/[0.14] shadow-[0_8px_22px_-6px_rgba(0,0,0,0.16)]'
                  : 'text-[14.5px] font-medium tracking-[-0.014em] text-secondary group-hover:text-primary'
              }`}
            >
              {feature.title}
            </span>
          </div>

          {isActive && (
            <p className="mt-1.5 text-[13px] leading-[1.38] text-secondary">
              {feature.text}
            </p>
          )}
        </div>

        {/* Circular track node on the music disc rim */}
        <span
          className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border transition-all duration-200 ${
            isActive
              ? `bg-background dark:bg-[#1E1E24] ring-[3px] ${meta.ring} shadow-[0_10px_24px_-6px_rgba(0,0,0,0.22)]`
              : 'bg-background/90 dark:bg-[#18181D] border-black/[0.08] dark:border-white/[0.1] group-hover:border-black/20 dark:group-hover:border-white/25'
          }`}
        >
          <Icon className={`h-4 w-4 ${meta.color}`} aria-hidden="true" />
        </span>
      </button>
    </motion.div>
  );
}

/**
 * Clean, zero-glitch responsive layout for Mobile (< 768px) and Tablet (768px–1023px):
 * - On Mobile: vertical stack (Phone + prev/next -> Spinning vinyl disc card -> 2×3 track grid)
 * - On Tablet: side-by-side grid (Phone left, Spinning vinyl disc card + 2×3 track grid right)
 */
function CompactFeaturesStage({
  features,
  activeIdx,
  reduceMotion,
  onSelect,
  onStep,
}: {
  features: EchoFeatureItem[];
  activeIdx: number;
  reduceMotion: boolean | null;
  onSelect: (idx: number) => void;
  onStep: (delta: number) => void;
}) {
  const total = features.length;
  const current = features[activeIdx] ?? features[0];
  const activeMeta = FEATURE_META[activeIdx % FEATURE_META.length];
  const ActiveIcon = activeMeta.Icon;

  return (
    <div className="mt-6 md:mt-8 grid grid-cols-1 md:grid-cols-12 items-center gap-6 md:gap-8">
      {/* Phone preview: flanked by prev/next on mobile, clean column on tablet */}
      <div className="md:col-span-5 flex items-center justify-center gap-2 min-[380px]:gap-3.5">
        <button
          type="button"
          onClick={() => onStep(-1)}
          disabled={activeIdx === 0}
          aria-label="Previous feature"
          className="md:hidden tap grid h-9 w-9 min-[380px]:h-10 min-[380px]:w-10 shrink-0 place-items-center rounded-full border border-border-subtle bg-surface text-primary hover:bg-surface-hover disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>

        <EchoFeaturePhone
          features={features}
          activeIdx={activeIdx}
          reduceMotion={reduceMotion}
          compact
        />

        <button
          type="button"
          onClick={() => onStep(1)}
          disabled={activeIdx === total - 1}
          aria-label="Next feature"
          className="md:hidden tap grid h-9 w-9 min-[380px]:h-10 min-[380px]:w-10 shrink-0 place-items-center rounded-full border border-border-subtle bg-surface text-primary hover:bg-surface-hover disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Vinyl Music Disc Card + 2×3 Track Grid */}
      <div className="min-w-0 w-full md:col-span-7">
        {/* Active track card featuring a clean rotating mini vinyl music disc */}
        <div className="mx-auto max-w-md md:max-w-none rounded-[24px] border border-border-subtle bg-surface p-4 sm:p-5 text-left">
          <div className="flex items-center gap-3.5 sm:gap-4">
            {/* Rotating Vinyl Music Disc */}
            <div
              aria-hidden="true"
              style={{
                transform: reduceMotion ? undefined : `rotate(${activeIdx * 60}deg)`,
                transition: reduceMotion ? 'none' : 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="relative grid h-14 w-14 md:h-16 md:w-16 shrink-0 place-items-center rounded-full bg-[#121216] ring-1 ring-black/20 dark:ring-white/15 shadow-sm"
            >
              <span className="absolute inset-[5px] rounded-full border border-white/[0.08]" />
              <span className="absolute inset-[11px] rounded-full border border-white/[0.06]" />
              <span className="relative grid h-7 w-7 md:h-8 md:w-8 place-items-center rounded-full bg-[#1E1E24] border border-white/15">
                <ActiveIcon className={`h-3.5 w-3.5 ${activeMeta.color}`} />
              </span>
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-[15.5px] sm:text-[16px] md:text-[18px] font-semibold leading-snug tracking-[-0.018em] text-primary">
                  {current.title}
                </h3>
                <span className="font-mono text-[11px] text-muted shrink-0 pt-0.5">
                  {String(activeIdx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                </span>
              </div>
              <p className="mt-1 text-[13.5px] md:text-[14.5px] leading-[1.45] text-secondary">
                {current.text}
              </p>
            </div>
          </div>

          {/* Tablet prev / next row inside card */}
          <div className="hidden md:flex items-center justify-between border-t border-border-subtle mt-4 pt-3">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted">
              Select a track
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onStep(-1)}
                disabled={activeIdx === 0}
                aria-label="Previous feature"
                className="tap grid h-9 w-9 place-items-center rounded-full border border-border-subtle bg-background text-primary hover:bg-surface-hover disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onStep(1)}
                disabled={activeIdx === total - 1}
                aria-label="Next feature"
                className="tap grid h-9 w-9 place-items-center rounded-full border border-border-subtle bg-background text-primary hover:bg-surface-hover disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Clean 2-column track selector — all 6 features fit with zero truncation or overflow */}
        <div
          role="tablist"
          aria-label="ECHO features"
          className="mx-auto md:max-w-none mt-3 grid max-w-md grid-cols-2 gap-2 md:gap-2.5"
        >
          {features.map((f, idx) => {
            const isSelected = idx === activeIdx;
            const meta = FEATURE_META[idx % FEATURE_META.length];
            const PillIcon = meta.Icon;
            return (
              <button
                key={f.title}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelect(idx)}
                className={`flex min-h-[42px] md:min-h-[46px] items-center gap-2 rounded-2xl border px-3 py-2 text-left text-[12px] min-[360px]:text-[12.5px] md:text-[13.5px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember ${
                  isSelected
                    ? 'border-primary bg-primary text-background shadow-xs'
                    : 'border-border-subtle bg-surface text-secondary hover:text-primary'
                }`}
              >
                <PillIcon
                  className={`h-3.5 w-3.5 shrink-0 ${isSelected ? 'text-background' : meta.color}`}
                  aria-hidden="true"
                />
                <span className="min-w-0 truncate md:hidden">
                  {COMPACT_SHORT_TITLES[f.title] ?? f.title}
                </span>
                <span className="hidden md:inline min-w-0 truncate">{f.title}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/**
 * Desktop (lg+ >= 1024px) split stage with Phone (left) and Vinyl Music Disc Dial (right).
 */
function DesktopFeaturesStage({
  features,
  scrollDriven,
  reduceMotion,
}: {
  features: EchoFeatureItem[];
  scrollDriven: boolean;
  reduceMotion: boolean | null;
}) {
  const total = features.length;
  const trackRef = useRef<HTMLDivElement>(null);

  const [activeIdx, setActiveIdx] = useState(0);

  const rawDial = useMotionValue(0);
  const smoothDial = useSpring(rawDial, { stiffness: 250, damping: 28, mass: 0.6 });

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
      setActiveIdx(clamped);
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

  const dialPosition = reduceMotion ? rawDial : smoothDial;

  return (
    <div
      ref={trackRef}
      className={`relative mx-auto max-w-[1080px] ${
        scrollDriven ? 'h-[280vh]' : 'py-16 lg:py-20'
      }`}
    >
      <div className={scrollDriven ? 'sticky top-16 pt-5 pb-8' : ''}>
        <div className="flex items-end justify-between gap-4 text-left">
          <div>
            <p className="text-[12px] font-semibold tracking-[0.02em] text-muted mb-1">Main features</p>
            <h2
              id="echo-features-heading"
              className="text-[22px] sm:text-[26px] lg:text-[32px] font-semibold leading-[1.12] tracking-[-0.024em] text-primary max-w-xl"
            >
              Everything for music. <span className="text-secondary">Nothing in your way.</span>
            </h2>
          </div>

          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted shrink-0">
            <span>{String(activeIdx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')} · </span>
            <span>{scrollDriven ? 'Scroll or click' : 'Tap a track'}</span>
          </p>
        </div>

        <div className="mt-6 grid items-center gap-8 xl:gap-10 grid-cols-12">
          {/* LEFT: Frameless Android phone */}
          <div className="min-w-0 col-span-4 flex justify-center">
            <EchoFeaturePhone
              features={features}
              activeIdx={activeIdx}
              reduceMotion={reduceMotion}
            />
          </div>

          {/* RIGHT: Clean Vinyl Music Disc Dial */}
          <div className="min-w-0 w-full col-span-8">
            <div
              role="region"
              aria-label="ECHO main features music disc dial"
              onKeyDown={onKeyDown}
              className="relative h-[min(450px,58dvh)] w-full overflow-hidden select-none rounded-[28px]"
            >
              {/* Soft top & bottom fade masks */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-30 h-14 bg-gradient-to-b from-surface-canvas to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-14 bg-gradient-to-t from-surface-canvas to-transparent"
              />

              {/* Rotating Music Disc */}
              <MusicDiscDial dialPosition={dialPosition} reduceMotion={reduceMotion} />

              {/* Orbiting feature tracks */}
              {features.map((feature, idx) => (
                <DialFeatureRow
                  key={feature.title}
                  feature={feature}
                  featureIndex={idx}
                  dialPosition={dialPosition}
                  isActive={idx === activeIdx}
                  onSelect={() => selectFeature(idx)}
                />
              ))}

              {/* Simple step pill */}
              <div className="absolute right-4 top-1/2 z-30 -translate-y-1/2 flex flex-col items-center gap-1 rounded-full border border-white/15 bg-[#1B1B21]/90 p-1 text-white backdrop-blur-md shadow-lg">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  disabled={activeIdx === 0}
                  aria-label="Previous feature"
                  className="tap grid h-8 w-8 place-items-center rounded-full text-white hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
                >
                  <ChevronUp className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="font-mono text-[10px] font-semibold leading-none text-white/75 py-1 select-none">
                  {String(activeIdx + 1).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={() => step(1)}
                  disabled={activeIdx === total - 1}
                  aria-label="Next feature"
                  className="tap grid h-8 w-8 place-items-center rounded-full text-white hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
                >
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function EchoFeaturesSection({ features }: { features: EchoFeatureItem[] }) {
  const layoutMode = useFeatureLayoutMode();
  const reduceMotion = useReducedMotion();
  const [compactIdx, setCompactIdx] = useState(0);

  const total = features.length;
  const selectCompact = (targetIdx: number) => {
    setCompactIdx(Math.max(0, Math.min(total - 1, targetIdx)));
  };

  return (
    <section
      id="features"
      className="surface-canvas scroll-mt-16 px-4 sm:px-6 overflow-x-clip"
      aria-labelledby="echo-features-heading"
    >
      {layoutMode === 'compact' ? (
        <div className="mx-auto max-w-[1080px] py-12 sm:py-16">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-2 text-center md:text-left">
            <div>
              <p className="text-[12px] font-semibold tracking-[0.02em] text-muted mb-1">Main features</p>
              <h2
                id="echo-features-heading"
                className="text-[22px] sm:text-[26px] lg:text-[32px] font-semibold leading-[1.12] tracking-[-0.024em] text-primary max-w-xl mx-auto md:mx-0"
              >
                Everything for music. <span className="text-secondary">Nothing in your way.</span>
              </h2>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted shrink-0">
              {String(compactIdx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')} · Tap a track
            </p>
          </div>

          <CompactFeaturesStage
            features={features}
            activeIdx={compactIdx}
            reduceMotion={reduceMotion}
            onSelect={selectCompact}
            onStep={(delta) => selectCompact(compactIdx + delta)}
          />
        </div>
      ) : (
        <DesktopFeaturesStage
          features={features}
          scrollDriven={layoutMode === 'desktop-scroll' && !reduceMotion}
          reduceMotion={reduceMotion}
        />
      )}
    </section>
  );
}
