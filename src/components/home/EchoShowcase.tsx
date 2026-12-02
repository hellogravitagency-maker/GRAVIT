import React, { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { ChevronLeft, ChevronRight, Download, Pause, Play } from 'lucide-react';
import Badge from '../ui/Badge';
import EchoSplashHeading from '../products/EchoSplashHeading';
import { ECHO_SCREENS, getProduct, type ProductScreen } from '../../config/products';
import { formatApkSize, useEchoRelease } from '../../lib/useEchoRelease';

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
const FAN_SPRING = { type: 'spring' as const, stiffness: 280, damping: 28 };
const PILL_SPRING = { type: 'spring' as const, duration: 0.42, bounce: 0.16 };
const CYCLE_MS = 3800;

const FEATURED_SCREEN_IDS = ['now-playing', 'home', 'lyrics', 'jam', 'sound-capsule'];
const SHOWCASE_SCREENS: ProductScreen[] = FEATURED_SCREEN_IDS
  .map((id) => ECHO_SCREENS.find((s) => s.id === id))
  .filter((s): s is ProductScreen => Boolean(s));

function AcousticBars({ playing }: { playing: boolean }) {
  return (
    <span className="inline-flex h-3 items-end gap-[2px]" aria-hidden="true">
      {[0.45, 1, 0.65, 0.85].map((h, i) => (
        <span
          key={i}
          className={`${playing ? 'mock-bar' : ''} w-[2px] rounded-full bg-white/80 transition-all duration-300`}
          style={{
            height: `${(playing ? h : 0.35 + (i % 2) * 0.25) * 100}%`,
            animationDelay: `${i * 0.14}s`,
          }}
        />
      ))}
    </span>
  );
}

// Home band: GRAVIT's flagship studio product (ECHO for Android), positioned above Concept demos.
export default function EchoShowcase() {
  const echo = getProduct('echo');
  const release = useEchoRelease();
  const reduceMotion = useReducedMotion();
  const uid = useId();

  const [active, setActive] = useState(0);
  const [hoveredStage, setHoveredStage] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isInView, setIsInView] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const pointerStartX = useRef<number | null>(null);
  const tabsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const [stageWidth, setStageWidth] = useState(0);

  // Subtle hardware sheen tracked to mouse pointer on hover-capable devices
  const rawX = useMotionValue(50);
  const rawY = useMotionValue(42);
  const spotX = useSpring(rawX, { stiffness: 220, damping: 32, mass: 0.5 });
  const spotY = useSpring(rawY, { stiffness: 220, damping: 32, mass: 0.5 });
  const spotlightBg = useMotionTemplate`radial-gradient(380px circle at ${spotX}% ${spotY}%, rgba(255,255,255,0.08), transparent 70%)`;

  const total = SHOWCASE_SCREENS.length;
  const current = SHOWCASE_SCREENS[active];
  const prevIdx = (active - 1 + total) % total;
  const nextIdx = (active + 1) % total;

  // Track stage width so the 3D phone fan scales cleanly from 320px phones to 1440px+ desktops
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const updateWidth = () => setStageWidth(el.clientWidth);
    updateWidth();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', updateWidth);
      return () => window.removeEventListener('resize', updateWidth);
    }
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setStageWidth(entry.contentRect.width);
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Pause auto-cycling when offscreen, hovered, paused by user, or reduced-motion
  useEffect(() => {
    const el = stageRef.current;
    if (!el || !('IntersectionObserver' in window)) {
      setIsInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const autoCycle = isInView && isPlaying && !hoveredStage && !reduceMotion;

  useEffect(() => {
    if (!autoCycle) return;
    const id = window.setTimeout(() => {
      setActive((v) => (v + 1) % total);
    }, CYCLE_MS);
    return () => window.clearTimeout(id);
  }, [autoCycle, active, total]);

  if (!echo || total === 0) return null;

  const getOffset = (idx: number) => {
    let diff = idx - active;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const handleStageMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || e.pointerType !== 'mouse' || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    rawX.set(((e.clientX - rect.left) / rect.width) * 100);
    rawY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  const handleStageLeave = () => {
    setHoveredStage(false);
    rawX.set(50);
    rawY.set(42);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (pointerStartX.current === null) return;
    const delta = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(delta) < 36) return;
    setActive(delta < 0 ? nextIdx : prevIdx);
  };

  const onTabKeyDown = (e: React.KeyboardEvent) => {
    let next = active;
    if (e.key === 'ArrowRight') next = nextIdx;
    else if (e.key === 'ArrowLeft') next = prevIdx;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = total - 1;
    else return;
    e.preventDefault();
    setActive(next);
    tabsRef.current[next]?.focus();
  };

  const baseSpread =
    stageWidth > 0 ? Math.min(Math.max(stageWidth * 0.24, 60), 152) : 96;
  const spread = hoveredStage ? Math.min(baseSpread * 1.15, 172) : baseSpread;

  return (
    <section
      className="surface-canvas px-5 sm:px-6 py-16 sm:py-24"
      aria-labelledby="echo-home-title"
    >
      <div className="mx-auto max-w-[1180px]">
        {/* Section Header */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
          className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-6"
        >
          <div className="max-w-2xl">
            <p className="eyebrow mb-2 text-[17px] sm:text-[21px]">From the studio</p>
            <h2 id="echo-home-title" className="display-section text-primary">
              We ship our own apps too.{' '}
              <span className="text-secondary">Built in-house.</span>
            </h2>
          </div>
          <Link
            to="/products"
            className="link-chevron inline-flex min-h-[44px] items-center self-start sm:self-auto shrink-0 text-[15px] sm:text-[17px]"
          >
            All products
          </Link>
        </motion.div>

        {/* Main Animated Product Card */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.985 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
          className="mt-8 sm:mt-10 rounded-[24px] sm:rounded-[32px] bg-surface border border-border-subtle p-5 sm:p-8 lg:p-10 xl:p-11 shadow-[0_24px_70px_-34px_rgba(0,0,0,0.08)] dark:shadow-[0_28px_80px_-34px_rgba(0,0,0,0.65)]"
        >
          <div className="grid items-center gap-8 md:gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-12">
            {/* Left Column: Identity, Interactive Screen Switcher, CTAs */}
            <div className="lg:col-span-5 flex flex-col min-w-0">
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: 0.05, ease: EASE_OUT }}
                className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5"
              >
                <Badge variant="beta" dot className="tabular-nums">
                  v{release.versionName}
                </Badge>
                <span className="text-[12px] sm:text-[12.5px] text-muted tabular-nums">
                  Studio product · For {echo.platform} · {formatApkSize(release.apkSize)}
                </span>
              </motion.div>

              <EchoSplashHeading
                title={echo.name}
                as="h3"
                layout="inline"
                className="mt-4 sm:mt-5"
              />

              <motion.p
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: 0.1, ease: EASE_OUT }}
                className="mt-2.5 max-w-[34ch] text-[18px] sm:text-[21px] font-medium leading-[1.3] tracking-[-0.018em] text-primary"
              >
                {echo.tagline}
              </motion.p>

              <motion.p
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: 0.14, ease: EASE_OUT }}
                className="mt-3 max-w-[46ch] text-[15px] leading-[1.58] text-secondary"
              >
                Lossless local MP3, FLAC, and WAV playback, 250 MB Media3 cache, synced lyrics,
                Live Jam rooms, and 2,500+ AutoEQ profiles.
              </motion.p>

              {/* Interactive Screen Pills synced to the 3D Stage */}
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: 0.18, ease: EASE_OUT }}
                className="mt-6 sm:mt-7"
              >
                <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted mb-2.5">
                  Explore screens
                </p>
                <div
                  role="tablist"
                  aria-label="ECHO featured screens"
                  onKeyDown={onTabKeyDown}
                  className="flex flex-wrap gap-1.5 sm:gap-2"
                >
                  {SHOWCASE_SCREENS.map((scr, idx) => {
                    const selected = idx === active;
                    return (
                      <button
                        key={scr.id}
                        ref={(el) => {
                          tabsRef.current[idx] = el;
                        }}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        aria-controls={`echo-home-stage-${uid}`}
                        tabIndex={selected ? 0 : -1}
                        onClick={() => setActive(idx)}
                        className={`relative min-h-[36px] rounded-full px-3.5 py-1.5 text-[12.5px] sm:text-[13px] font-medium tracking-[-0.01em] transition-colors duration-200 cursor-pointer active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember ${
                          selected
                            ? 'text-background'
                            : 'text-secondary hover:text-primary bg-black/[0.045] hover:bg-black/[0.08] dark:bg-white/[0.06] dark:hover:bg-white/[0.11]'
                        }`}
                      >
                        {selected && (
                          <motion.span
                            layoutId={`echo-home-tab-${uid}`}
                            transition={reduceMotion ? { duration: 0 } : PILL_SPRING}
                            className="absolute inset-0 rounded-full bg-primary"
                            aria-hidden="true"
                          />
                        )}
                        <span className="relative z-10">{scr.label}</span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>

              {/* CTAs */}
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: 0.22, ease: EASE_OUT }}
                className="mt-7 sm:mt-8 flex flex-col min-[420px]:flex-row min-[420px]:flex-wrap items-stretch min-[420px]:items-center gap-3 min-[420px]:gap-5"
              >
                <a
                  href={release.downloadUrl}
                  download={release.fileName}
                  className="group btn-pill-primary w-full min-[420px]:w-auto justify-center gap-2"
                >
                  <Download
                    className="h-4 w-4 shrink-0 transition-transform duration-150 ease-out group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                  <span>Download APK</span>
                </a>
                <Link
                  to="/products/echo"
                  className="link-chevron inline-flex min-h-[44px] items-center justify-center min-[420px]:justify-start px-2"
                >
                  Learn more
                </Link>
              </motion.div>

              {/* Verified Stack Strip */}
              {echo.stack && echo.stack.length > 0 && (
                <ul
                  aria-label="Technology stack"
                  className="mt-6 pt-5 border-t border-border-subtle flex flex-wrap items-center gap-1.5 sm:gap-2"
                >
                  {echo.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md bg-black/[0.04] dark:bg-white/[0.055] px-2.5 py-1 font-mono text-[11px] tracking-[0.02em] text-secondary"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Right Column: Interactive 3D Acoustic Phone Stage */}
            <div className="lg:col-span-7 min-w-0">
              <div
                ref={stageRef}
                id={`echo-home-stage-${uid}`}
                role="region"
                aria-roledescription="carousel"
                aria-label={`ECHO interactive preview — ${current.label}`}
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse') setHoveredStage(true);
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType === 'mouse') handleStageLeave();
                }}
                onPointerMove={handleStageMove}
                onPointerDown={handlePointerDown}
                onPointerUp={handlePointerUp}
                onPointerCancel={() => {
                  pointerStartX.current = null;
                }}
                className="surface-space relative flex w-full flex-col justify-between overflow-hidden rounded-[20px] sm:rounded-[26px] p-4 sm:p-6 ring-1 ring-black/10 dark:ring-white/14 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] bg-[radial-gradient(115%_88%_at_50%_8%,#26262d_0%,#0c0c10_68%,#060608_100%)] select-none touch-pan-y"
              >
                {/* Pointer-tracked subtle hardware sheen (hover-capable pointers only) */}
                {!reduceMotion && (
                  <motion.div
                    aria-hidden="true"
                    style={{ background: spotlightBg }}
                    className="pointer-events-none absolute inset-0 z-0 hidden [@media(hover:hover)]:block"
                  />
                )}

                {/* Ambient acoustic wave rings behind active device */}
                {!reduceMotion && isPlaying && isInView && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center"
                  >
                    {[0, 1].map((ring) => (
                      <motion.span
                        key={ring}
                        initial={{ opacity: 0, scale: 0.72 }}
                        animate={{ opacity: [0, 0.22, 0], scale: [0.72, 1.4, 1.8] }}
                        transition={{
                          duration: 3.4,
                          delay: ring * 1.7,
                          repeat: Infinity,
                          ease: 'easeOut',
                        }}
                        className="absolute h-48 w-48 sm:h-64 sm:w-64 rounded-full border border-white/15"
                      />
                    ))}
                  </div>
                )}

                {/* Top Telemetry Bar */}
                <div className="relative z-20 flex items-center justify-between gap-2.5">
                  <div className="inline-flex min-w-0 items-center gap-2 rounded-full bg-white/[0.07] px-3 py-1.5 ring-1 ring-white/10">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-ember" aria-hidden="true" />
                    <span className="truncate font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.1em] text-white/85 tabular-nums">
                      {String(active + 1).padStart(2, '0')} / {String(total).padStart(2, '0')} · {current.label}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsPlaying((v) => !v)}
                    aria-label={isPlaying ? 'Pause preview cycle' : 'Play preview cycle'}
                    aria-pressed={isPlaying}
                    className="inline-flex h-10 sm:h-9 shrink-0 items-center gap-2 rounded-full bg-white/[0.08] hover:bg-white/[0.15] px-3.5 text-[11px] font-medium text-white/90 ring-1 ring-white/12 transition-colors duration-150 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
                  >
                    <AcousticBars playing={isPlaying && !reduceMotion} />
                    {isPlaying ? (
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Play className="h-3.5 w-3.5 translate-x-[0.5px]" aria-hidden="true" />
                    )}
                  </button>
                </div>

                {/* 3D Phone Fan Stage — sized so phones never clip on any viewport */}
                <div className="relative z-10 my-3 sm:my-4 flex h-[272px] min-[400px]:h-[304px] sm:h-[354px] md:h-[372px] lg:h-[390px] w-full items-center justify-center [perspective:1200px]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-1 h-8 w-44 sm:w-64 rounded-full bg-black/80 blur-xl"
                  />

                  {SHOWCASE_SCREENS.map((scr, idx) => {
                    const offset = getOffset(idx);
                    const abs = Math.abs(offset);
                    const isCenter = offset === 0;
                    const visible = abs <= 1;

                    const x = offset * spread;
                    const y = isCenter ? (hoveredStage ? -5 : -2) : 10;
                    const rotate = reduceMotion || isCenter ? 0 : offset * 3.5;
                    const rotateY = reduceMotion || isCenter ? 0 : offset * -14;
                    const scale = isCenter ? (hoveredStage ? 1.02 : 1) : visible ? 0.83 : 0.72;
                    const opacity = !visible ? 0 : isCenter ? 1 : hoveredStage ? 0.84 : 0.62;
                    const zIndex = 30 - abs * 10;

                    return (
                      <motion.button
                        key={scr.id}
                        type="button"
                        onClick={() => setActive(idx)}
                        tabIndex={visible ? 0 : -1}
                        aria-label={isCenter ? `${scr.label} (active screen)` : `Preview ${scr.label}`}
                        aria-pressed={isCenter}
                        animate={
                          reduceMotion
                            ? { x: isCenter ? 0 : offset * baseSpread, scale, opacity, zIndex }
                            : { x, y, rotate, rotateY, scale, opacity, zIndex }
                        }
                        whileHover={
                          reduceMotion || !visible || isCenter
                            ? undefined
                            : { y: 4, opacity: 0.94, scale: 0.86 }
                        }
                        transition={reduceMotion ? { duration: 0 } : FAN_SPRING}
                        style={{ transformStyle: 'preserve-3d' }}
                        className={`absolute w-[110px] min-[400px]:w-[124px] sm:w-[146px] md:w-[154px] lg:w-[162px] rounded-[20px] sm:rounded-[26px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember ${
                          visible ? 'cursor-pointer' : 'pointer-events-none'
                        }`}
                      >
                        <div
                          className={`relative rounded-[19px] sm:rounded-[25px] bg-[#0e0e11] p-[4px] sm:p-[5px] ring-1 transition-all duration-300 ${
                            isCenter
                              ? 'ring-white/25 shadow-[0_26px_60px_-14px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.08)_inset]'
                              : 'ring-white/12 shadow-[0_18px_36px_-14px_rgba(0,0,0,0.75)] brightness-[0.8]'
                          }`}
                        >
                          <div
                            className="mx-auto mb-[2.5px] h-[2.5px] w-[18px] rounded-full bg-white/15"
                            aria-hidden="true"
                          />
                          <div className="relative aspect-[9/20] overflow-hidden rounded-[15px] sm:rounded-[20px] bg-black">
                            <img
                              src={scr.src}
                              alt={scr.alt}
                              width={390}
                              height={867}
                              loading="lazy"
                              decoding="async"
                              draggable={false}
                              className="h-full w-full object-cover object-top select-none"
                            />
                            {isCenter && (
                              <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-white/[0.09]"
                              />
                            )}
                          </div>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Bottom Animated Caption + Transport Controls */}
                <div className="relative z-20 flex items-end justify-between gap-3 pt-1">
                  <div className="min-w-0 flex-1 min-h-[42px]">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={current.id}
                        initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                        transition={{ duration: reduceMotion ? 0 : 0.2, ease: EASE_OUT }}
                      >
                        <p className="text-[14px] sm:text-[15px] font-semibold tracking-[-0.015em] text-white">
                          {current.title ?? current.label}
                        </p>
                        {current.caption && (
                          <p className="mt-0.5 text-[12px] sm:text-[13px] leading-[1.35] text-white/65 line-clamp-2">
                            {current.caption}
                          </p>
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActive(prevIdx)}
                      aria-label="Previous ECHO screen"
                      className="grid h-10 w-10 sm:h-9 sm:w-9 place-items-center rounded-full bg-white/[0.08] hover:bg-white/[0.16] text-white/90 ring-1 ring-white/12 transition-colors duration-150 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActive(nextIdx)}
                      aria-label="Next ECHO screen"
                      className="grid h-10 w-10 sm:h-9 sm:w-9 place-items-center rounded-full bg-white/[0.08] hover:bg-white/[0.16] text-white/90 ring-1 ring-white/12 transition-colors duration-150 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Subtle Auto-Cycle Progress Track */}
                {!reduceMotion && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-white/[0.06]"
                  >
                    {autoCycle && (
                      <motion.div
                        key={`progress-${active}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: CYCLE_MS / 1000, ease: 'linear' }}
                        style={{ transformOrigin: 'left' }}
                        className="h-full w-full bg-ember/75"
                      />
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
