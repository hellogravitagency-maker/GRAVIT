import React, { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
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
          className={`${playing ? 'mock-bar' : ''} w-[2px] rounded-full bg-current transition-all duration-300`}
          style={{
            height: `${(playing ? h : 0.35 + (i % 2) * 0.25) * 100}%`,
            animationDelay: `${i * 0.14}s`,
          }}
        />
      ))}
    </span>
  );
}

// Home band: GRAVIT's flagship studio product (ECHO for Android).
// Open editorial layout with the 3D phone carousel floating cleanly on the
// canvas ground — no heavy outer box or dark container behind the devices.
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

  const total = SHOWCASE_SCREENS.length;
  const current = SHOWCASE_SCREENS[active];
  const prevIdx = (active - 1 + total) % total;
  const nextIdx = (active + 1) % total;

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
    stageWidth > 0 ? Math.min(Math.max(stageWidth * 0.26, 86), 168) : 112;
  const spread = hoveredStage ? Math.min(baseSpread * 1.12, 186) : baseSpread;

  return (
    <section
      className="surface-canvas px-5 sm:px-6 py-20 sm:py-28 overflow-x-clip"
      aria-labelledby="echo-home-title"
    >
      <div className="mx-auto max-w-[1180px]">
        {/* Section Header */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
          className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-6 pb-8 sm:pb-12 border-b border-border-subtle"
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

        {/* Open Two-Column Product Stage — zero outer box, zero carousel background */}
        <div className="mt-10 sm:mt-14 grid items-center gap-12 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Left Column: Morphing ECHO Head, Simple Copy, Switcher & CTAs */}
          <div className="lg:col-span-5 flex flex-col items-center text-center lg:items-start lg:text-left min-w-0">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: 0.05, ease: EASE_OUT }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-x-2.5 gap-y-1.5"
            >
              <Badge variant="beta" dot className="tabular-nums">
                v{release.versionName}
              </Badge>
              <span className="font-mono text-[11.5px] sm:text-[12px] text-muted tabular-nums">
                {echo.platform} · {formatApkSize(release.apkSize)}
              </span>
            </motion.div>

            {/* Same continuous 5-bar logo ↔ ECHO morph animation as /products/echo */}
            <EchoSplashHeading
              title={echo.name}
              as="h3"
              layout="stacked"
              align="left"
              className="mt-2 sm:mt-3"
            />

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: 0.1, ease: EASE_OUT }}
              className="mt-1 max-w-[26ch] text-[19px] sm:text-[22px] font-medium leading-[1.3] tracking-[-0.02em] text-primary"
            >
              {echo.tagline}
            </motion.p>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: 0.14, ease: EASE_OUT }}
              className="mt-3 max-w-[38ch] text-[15px] sm:text-[16px] leading-[1.55] text-secondary"
            >
              A fast, native Android music player with lossless playback, synced lyrics, and listening rooms.
            </motion.p>

            {/* Minimal Screen Switcher */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: 0.18, ease: EASE_OUT }}
              className="mt-7 flex flex-wrap justify-center lg:justify-start gap-1.5 sm:gap-2"
              role="tablist"
              aria-label="ECHO featured screens"
              onKeyDown={onTabKeyDown}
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
                    className={`relative min-h-[34px] rounded-full px-3.5 py-1 text-[12.5px] sm:text-[13px] font-medium tracking-[-0.01em] transition-colors duration-200 cursor-pointer active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember ${
                      selected
                        ? 'text-background'
                        : 'text-secondary hover:text-primary ring-1 ring-border-subtle hover:ring-border bg-transparent'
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
            </motion.div>

            {/* Clean Stack Row */}
            {echo.stack && echo.stack.length > 0 && (
              <ul
                aria-label="Technology stack"
                className="mt-7 pt-5 w-full border-t border-border-subtle flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2"
              >
                {echo.stack.map((tech) => (
                  <li
                    key={tech}
                    className="font-mono text-[11px] tracking-[0.01em] text-muted"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Right Column: Borderless Floating 3D Phone Fan (no background card!) */}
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
                if (e.pointerType === 'mouse') setHoveredStage(false);
              }}
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              onPointerCancel={() => {
                pointerStartX.current = null;
              }}
              className="relative flex w-full flex-col justify-between bg-transparent select-none touch-pan-y"
            >
              {/* Floating 3D Phone Fan */}
              <div className="relative flex h-[320px] min-[400px]:h-[360px] sm:h-[420px] md:h-[440px] lg:h-[468px] w-full items-center justify-center [perspective:1300px]">
                {SHOWCASE_SCREENS.map((scr, idx) => {
                  const offset = getOffset(idx);
                  const abs = Math.abs(offset);
                  const isCenter = offset === 0;
                  const visible = abs <= 1;

                  const x = offset * spread;
                  const y = isCenter ? (hoveredStage ? -6 : -2) : 14;
                  const rotate = reduceMotion || isCenter ? 0 : offset * 4;
                  const rotateY = reduceMotion || isCenter ? 0 : offset * -14;
                  const scale = isCenter ? (hoveredStage ? 1.02 : 1) : visible ? 0.84 : 0.72;
                  const opacity = !visible ? 0 : isCenter ? 1 : hoveredStage ? 0.88 : 0.68;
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
                          : { y: 6, opacity: 0.96, scale: 0.87 }
                      }
                      transition={reduceMotion ? { duration: 0 } : FAN_SPRING}
                      style={{ transformStyle: 'preserve-3d' }}
                      className={`absolute w-[122px] min-[400px]:w-[140px] sm:w-[178px] md:w-[186px] lg:w-[198px] rounded-[24px] sm:rounded-[30px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember ${
                        visible ? 'cursor-pointer' : 'pointer-events-none'
                      }`}
                    >
                      <div
                        className={`relative rounded-[23px] sm:rounded-[29px] bg-[#0d0d10] p-[4.5px] sm:p-[5.5px] ring-1 transition-all duration-300 ${
                          isCenter
                            ? 'ring-black/15 dark:ring-white/25 shadow-[0_32px_64px_-22px_rgba(0,0,0,0.45)] dark:shadow-[0_34px_70px_-18px_rgba(0,0,0,0.85)]'
                            : 'ring-black/10 dark:ring-white/12 shadow-[0_22px_42px_-20px_rgba(0,0,0,0.3)] dark:shadow-[0_20px_40px_-16px_rgba(0,0,0,0.7)]'
                        }`}
                      >
                        <div
                          className="mx-auto mb-[3px] h-[2.5px] w-[20px] rounded-full bg-white/18"
                          aria-hidden="true"
                        />
                        <div className="relative aspect-[9/20] overflow-hidden rounded-[19px] sm:rounded-[24px] bg-black">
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
                              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-white/[0.08]"
                            />
                          )}
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* Clean Theme-Aware Progress Hairline */}
              {!reduceMotion && (
                <div
                  aria-hidden="true"
                  className="mx-auto mt-5 h-[2px] w-full max-w-[440px] overflow-hidden rounded-full bg-border-subtle"
                >
                  {autoCycle && (
                    <motion.div
                      key={`progress-${active}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: CYCLE_MS / 1000, ease: 'linear' }}
                      style={{ transformOrigin: 'left' }}
                      className="h-full w-full bg-ember"
                    />
                  )}
                </div>
              )}

              {/* Minimal Theme-Aware Caption & Transport Bar */}
              <div className="mx-auto mt-4 flex w-full max-w-[440px] items-center justify-between gap-4">
                <div className="min-w-0 flex-1 min-h-[44px]">
                  <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.1em] text-muted tabular-nums">
                    <span className="h-1.5 w-1.5 rounded-full bg-ember" aria-hidden="true" />
                    <span>{String(active + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
                  </div>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={current.id}
                      initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -5 }}
                      transition={{ duration: reduceMotion ? 0 : 0.2, ease: EASE_OUT }}
                    >
                      <p className="mt-0.5 text-[15px] font-semibold tracking-[-0.015em] text-primary">
                        {current.title ?? current.label}
                      </p>
                      {current.caption && (
                        <p className="mt-0.5 text-[12.5px] leading-[1.35] text-secondary line-clamp-1">
                          {current.caption}
                        </p>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((v) => !v)}
                    aria-label={isPlaying ? 'Pause preview cycle' : 'Play preview cycle'}
                    aria-pressed={isPlaying}
                    className="inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-secondary hover:text-primary ring-1 ring-border-subtle hover:ring-border bg-transparent transition-colors active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
                  >
                    <AcousticBars playing={isPlaying && !reduceMotion} />
                    {isPlaying ? (
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Play className="h-3.5 w-3.5 translate-x-[0.5px]" aria-hidden="true" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActive(prevIdx)}
                    aria-label="Previous ECHO screen"
                    className="grid h-9 w-9 place-items-center rounded-full text-secondary hover:text-primary ring-1 ring-border-subtle hover:ring-border bg-transparent transition-colors active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActive(nextIdx)}
                    aria-label="Next ECHO screen"
                    className="grid h-9 w-9 place-items-center rounded-full text-secondary hover:text-primary ring-1 ring-border-subtle hover:ring-border bg-transparent transition-colors active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Download & Learn More CTA directly under the phone cards */}
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: 0.12, ease: EASE_OUT }}
                className="mx-auto mt-7 flex w-full max-w-[440px] flex-col min-[420px]:flex-row items-stretch min-[420px]:items-center justify-center gap-3 min-[420px]:gap-6"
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
                  className="link-chevron inline-flex min-h-[44px] items-center justify-center"
                >
                  Learn more
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
