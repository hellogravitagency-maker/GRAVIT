import React, { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  FastForward,
  Info,
  List,
  MessageSquareQuote,
  Pause,
  Play,
  Rewind,
} from 'lucide-react';
import { ECHO_SCREENS, type ProductScreen } from '../../config/products';

// Pure CSS/JSX illustrations for Windows concepts, plus real Android screen
// previews for ECHO inside an unobstructed Android phone bezel.

function Screen({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className="surface-space relative mx-auto aspect-[16/10] w-full max-w-[720px] overflow-hidden rounded-[18px] sm:rounded-[24px] ring-1 ring-white/10 bg-[radial-gradient(120%_90%_at_50%_0%,#2b2b30_0%,#0b0b0c_70%)]"
    >
      {children}
    </div>
  );
}

export function NotchMock({ interactive = true }: { interactive?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <Screen label="X-Notch: a black pill at the top of a Windows desktop that expands to show the song playing">
      <button
        type="button"
        disabled={!interactive}
        onClick={() => setOpen((v) => !v)}
        onMouseEnter={() => interactive && setOpen(true)}
        onMouseLeave={() => interactive && setOpen(false)}
        aria-label={open ? 'Collapse the island' : 'Expand the island'}
        aria-expanded={open}
        className={`absolute left-1/2 top-[5%] -translate-x-1/2 overflow-hidden bg-black text-left ring-1 ring-white/10 shadow-[0_10px_30px_-8px_rgba(0,0,0,0.8)] transition-[width,height,border-radius] duration-500 ease-[var(--ease-out-quint)] ${
          open ? 'h-[46%] w-[70%] rounded-[22px]' : 'h-[9%] w-[34%] rounded-full'
        }`}
      >
        {/* Collapsed: tiny now-playing */}
        <span className={`absolute inset-0 flex items-center justify-between px-[6%] transition-opacity duration-200 ${open ? 'opacity-0' : 'opacity-100'}`}>
          <span className="h-[40%] aspect-square rounded-[4px] bg-gradient-to-br from-white/60 to-white/20" />
          <Bars />
        </span>
        {/* Expanded: player */}
        <span className={`absolute inset-0 flex flex-col justify-between p-[5%] transition-opacity duration-300 ${open ? 'opacity-100 delay-150' : 'opacity-0'}`}>
          <span className="flex items-center gap-[4%]">
            <span className="h-[clamp(28px,9vw,56px)] aspect-square rounded-[10px] bg-gradient-to-br from-white/70 to-white/15" />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[clamp(10px,2.2vw,15px)] font-semibold text-white">Now playing</span>
              <span className="block truncate text-[clamp(9px,1.8vw,13px)] text-white/55">Any music app</span>
            </span>
            <Bars />
          </span>
          <span className="block h-[3px] w-full rounded-full bg-white/15">
            <span className="block h-full w-[38%] rounded-full bg-white/80" />
          </span>
          <span className="flex justify-center gap-[10%] text-white/85 text-[clamp(11px,2.4vw,18px)]" aria-hidden="true">
            <span>⏮</span><span>⏸</span><span>⏭</span>
          </span>
        </span>
      </button>
      {interactive && (
        <span className="absolute bottom-[5%] left-0 right-0 text-center text-[11px] sm:text-[12px] text-white/50">
          {open ? 'Tap the island to close' : 'Tap the island to open'}
        </span>
      )}
    </Screen>
  );
}

function Bars({
  animated = true,
  tone = 'light',
}: {
  animated?: boolean;
  tone?: 'light' | 'theme';
}) {
  const barColor = tone === 'theme' ? 'bg-primary/75' : 'bg-white/80';
  return (
    <span className="flex h-[14px] items-end gap-[2px]" aria-hidden="true">
      {[0.45, 1, 0.65, 0.85].map((h, i) => (
        <span
          key={i}
          className={`${animated ? 'mock-bar' : ''} w-[2.5px] rounded-full ${barColor} transition-all duration-300`}
          style={{
            height: `${(animated ? h : 0.35 + (i % 2) * 0.25) * 100}%`,
            animationDelay: `${i * 0.15}s`,
          }}
        />
      ))}
    </span>
  );
}

const DOCK_APPS = ['#e8e8ed', '#c7c7cc', '#aeaeb2', '#8e8e93', '#d1d1d6', '#b5b5ba', '#9a9aa0'];

export function DockMock({ interactive = true }: { interactive?: boolean }) {
  const [hover, setHover] = useState<number | null>(null);
  const scale = (i: number) => {
    if (!interactive || hover === null) return 1;
    const d = Math.abs(i - hover);
    return d === 0 ? 1.45 : d === 1 ? 1.2 : 1;
  };
  return (
    <Screen label="X-Dock: a translucent row of app icons at the bottom of a Windows desktop">
      <div
        className="absolute bottom-[6%] left-1/2 flex -translate-x-1/2 items-end gap-[1.2vw] sm:gap-2.5 rounded-[18px] bg-white/10 px-[2.2%] py-[1.6%] ring-1 ring-white/15 backdrop-blur-xl"
        onMouseLeave={() => setHover(null)}
      >
        {DOCK_APPS.map((c, i) => (
          <span key={c} className="relative flex flex-col items-center">
            <span
              onMouseEnter={() => setHover(i)}
              onPointerDown={() => setHover(i)}
              className="block aspect-square w-[clamp(22px,6.4vw,48px)] origin-bottom rounded-[24%] shadow-[0_4px_10px_rgba(0,0,0,0.35)] transition-transform duration-200 ease-[var(--ease-apple)]"
              style={{ background: `linear-gradient(160deg, ${c}, #3a3a3c)`, transform: `scale(${scale(i)})` }}
            />
            <span className={`mt-[3px] h-[3px] w-[3px] rounded-full ${i < 3 ? 'bg-white/80' : 'bg-transparent'}`} />
          </span>
        ))}
      </div>
    </Screen>
  );
}

const ECHO_CYCLE_MS = 3800;
const ECHO_SPRING = { type: 'spring' as const, stiffness: 280, damping: 28 };

type EchoBreakpoint = 'xs' | 'sm' | 'md' | 'lg';

function useEchoBreakpoint(): EchoBreakpoint {
  const getBp = (): EchoBreakpoint => {
    if (typeof window === 'undefined') return 'lg';
    const w = window.innerWidth;
    if (w < 400) return 'xs';
    if (w < 640) return 'sm';
    if (w < 1024) return 'md';
    return 'lg';
  };

  const [bp, setBp] = useState<EchoBreakpoint>(getBp);

  useEffect(() => {
    const update = () => setBp(getBp());
    update();
    window.addEventListener('resize', update, { passive: true });
    return () => window.removeEventListener('resize', update);
  }, []);

  return bp;
}

/** Single Android phone frame positioned inside the 3D cover-flow arc. */
function EchoPhoneCard({
  screen,
  offset,
  bp,
  reduceMotion,
  onSelect,
}: {
  key?: string;
  screen: ProductScreen;
  offset: number;
  bp: EchoBreakpoint;
  reduceMotion: boolean | null;
  onSelect: () => void;
}) {
  const abs = Math.abs(offset);
  const isCenter = offset === 0;
  // Show outer ±2 cards only on lg+ where there is >= 1024px horizontal runway
  const maxVisibleOffset = bp === 'lg' ? 2 : 1;
  const visible = abs <= maxVisibleOffset;

  const spreadStep =
    bp === 'xs'
      ? 100
      : bp === 'sm'
        ? 122
        : bp === 'md'
          ? 162
          : abs === 2
            ? 172
            : 196;

  const x = offset * spreadStep;
  const y = isCenter ? -4 : abs === 1 ? 8 : 18;
  const scale = isCenter ? 1 : abs === 1 ? 0.84 : 0.7;
  const rotateY = reduceMotion || isCenter ? 0 : offset * -18;
  const opacity = !visible ? 0 : isCenter ? 1 : abs === 1 ? 0.88 : 0.56;
  const zIndex = 30 - abs * 10;

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      aria-label={isCenter ? `${screen.label} (active screen)` : `View ${screen.label} screen`}
      aria-pressed={isCenter}
      tabIndex={visible ? 0 : -1}
      animate={
        reduceMotion
          ? { x, scale, opacity, zIndex }
          : { x, y, scale, rotateY, opacity, zIndex }
      }
      whileHover={
        reduceMotion || !visible
          ? undefined
          : {
              y: y - 5,
              scale: isCenter ? 1.015 : scale + 0.03,
              opacity: isCenter ? 1 : Math.min(opacity + 0.14, 0.98),
            }
      }
      transition={reduceMotion ? { duration: 0 } : ECHO_SPRING}
      style={{ transformStyle: 'preserve-3d' }}
      className={`absolute w-[150px] min-[400px]:w-[170px] sm:w-[196px] lg:w-[216px] rounded-[26px] sm:rounded-[32px] lg:rounded-[34px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember ${
        visible ? 'cursor-pointer' : 'pointer-events-none'
      } ${abs === 2 ? 'hidden lg:block' : ''}`}
    >
      <div
        className={`relative rounded-[24px] sm:rounded-[30px] lg:rounded-[32px] bg-[#0e0e11] p-[5px] sm:p-[6px] ring-1 transition-all duration-300 ${
          isCenter
            ? 'ring-black/25 dark:ring-white/25 shadow-[0_28px_60px_-14px_rgba(0,0,0,0.42),0_0_0_1px_rgba(255,255,255,0.06)_inset] dark:shadow-[0_32px_70px_-14px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.1)_inset]'
            : 'ring-black/10 dark:ring-white/12 shadow-[0_16px_36px_-14px_rgba(0,0,0,0.28)] brightness-[0.88] dark:brightness-[0.82]'
        }`}
      >
        <div className="mx-auto mb-[3px] h-[3px] w-[22px] rounded-full bg-white/15" aria-hidden="true" />
        <div className="relative aspect-[9/20] overflow-hidden rounded-[19px] sm:rounded-[24px] lg:rounded-[26px] bg-black">
          <img
            src={screen.src}
            alt={screen.alt}
            width={390}
            height={867}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="h-full w-full object-cover object-top select-none"
          />
          {/* Subtle hardware glass highlight on active device */}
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
}

/** Frosted popover drawer listing all ECHO screens for direct jump & keyboard navigation. */
function EchoScreenListPopover({
  screens,
  active,
  tabGroupId,
  tabsRef,
  onSelect,
  onClose,
  onKeyDown,
  reduceMotion,
}: {
  screens: ProductScreen[];
  active: number;
  tabGroupId: string;
  tabsRef: React.MutableRefObject<Array<HTMLButtonElement | null>>;
  onSelect: (idx: number) => void;
  onClose: () => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
  reduceMotion: boolean | null;
}) {
  return (
    <motion.div
      initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
      transition={{ duration: reduceMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="absolute bottom-full left-1/2 z-30 mb-3 w-[calc(100vw-2rem)] sm:w-full max-w-[580px] max-h-[54dvh] overflow-y-auto -translate-x-1/2 rounded-[22px] border border-black/[0.08] dark:border-white/[0.14] bg-background/95 dark:bg-[#141417]/95 p-2.5 backdrop-blur-2xl shadow-[0_24px_60px_-16px_rgba(0,0,0,0.28)] dark:shadow-[0_28px_70px_-16px_rgba(0,0,0,0.85)]"
    >
      <div className="flex items-center justify-between px-2 pb-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
          All ECHO screens ({screens.length})
        </span>
        <button
          type="button"
          onClick={onClose}
          className="min-h-[32px] text-[12px] font-medium text-secondary hover:text-primary px-2.5 py-1 rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
        >
          Done
        </button>
      </div>
      <div
        role="listbox"
        aria-label="ECHO app screens"
        onKeyDown={onKeyDown}
        className="grid grid-cols-2 sm:grid-cols-4 gap-1.5"
      >
        {screens.map((screen, idx) => {
          const selected = idx === active;
          return (
            <button
              key={screen.id}
              ref={(el) => { tabsRef.current[idx] = el; }}
              id={`echo-tab-${tabGroupId}-${screen.id}`}
              role="option"
              type="button"
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => onSelect(idx)}
              className={`flex min-h-[48px] items-center gap-2 rounded-xl px-2.5 py-2 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember ${
                selected
                  ? 'bg-primary text-background'
                  : 'bg-surface/70 text-primary hover:bg-surface-hover'
              }`}
            >
              <img
                src={screen.src}
                alt=""
                aria-hidden="true"
                className="h-8 w-4 shrink-0 rounded-[4px] object-cover object-top ring-1 ring-black/15 dark:ring-white/15"
              />
              <span className="min-w-0 flex-1">
                <span className={`block font-mono text-[10px] leading-none ${selected ? 'text-background/70' : 'text-muted'}`}>
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="mt-0.5 block truncate text-[12px] font-medium leading-tight">
                  {screen.label}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}

/** Floating media-player style capsule dock matching the cover-flow reference. */
function EchoFloatingDock({
  current,
  active,
  total,
  isPlaying,
  isLyricsActive,
  showList,
  showInfo,
  reduceMotion,
  onPrev,
  onTogglePlay,
  onNext,
  onToggleLyrics,
  onToggleList,
  onToggleInfo,
}: {
  current: ProductScreen;
  active: number;
  total: number;
  isPlaying: boolean;
  isLyricsActive: boolean;
  showList: boolean;
  showInfo: boolean;
  reduceMotion: boolean | null;
  onPrev: () => void;
  onTogglePlay: () => void;
  onNext: () => void;
  onToggleLyrics: () => void;
  onToggleList: () => void;
  onToggleInfo: () => void;
}) {
  const iconBtn =
    'tap grid h-10 w-10 sm:h-9 sm:w-9 shrink-0 place-items-center rounded-full text-primary/80 hover:text-primary hover:bg-black/[0.06] dark:hover:bg-white/[0.1] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember';

  const activeUtilityBtn =
    'bg-black/[0.08] dark:bg-white/[0.14] text-primary';

  const transportControls = (
    <div className="flex items-center gap-0.5 sm:gap-1 shrink-0">
      <button type="button" onClick={onPrev} aria-label="Previous screen" className={iconBtn}>
        <Rewind className="h-[17px] w-[17px] fill-current" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={onTogglePlay}
        aria-label={isPlaying ? 'Pause auto-cycle' : 'Auto-cycle screens'}
        aria-pressed={isPlaying}
        className="tap grid h-10 w-10 sm:h-9 sm:w-9 shrink-0 place-items-center rounded-full bg-primary text-background hover:opacity-90 transition-opacity cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
      >
        {isPlaying ? (
          <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
        ) : (
          <Play className="h-4 w-4 fill-current translate-x-[0.5px]" aria-hidden="true" />
        )}
      </button>
      <button type="button" onClick={onNext} aria-label="Next screen" className={iconBtn}>
        <FastForward className="h-[17px] w-[17px] fill-current" aria-hidden="true" />
      </button>
    </div>
  );

  const utilityControls = (
    <div className="flex items-center gap-0.5 sm:gap-1 shrink-0">
      <button
        type="button"
        onClick={onToggleLyrics}
        aria-label="Jump to Lyrics screen"
        aria-pressed={isLyricsActive}
        title="Synced Lyrics"
        className={`${iconBtn} relative ${isLyricsActive ? activeUtilityBtn : ''}`}
      >
        <MessageSquareQuote className="h-[17px] w-[17px]" aria-hidden="true" />
        {isLyricsActive && (
          <span className="absolute bottom-1.5 h-1 w-1 rounded-full bg-ember" aria-hidden="true" />
        )}
      </button>
      <button
        type="button"
        onClick={onToggleList}
        aria-label="Toggle all screens list"
        aria-expanded={showList}
        title="All screens"
        className={`${iconBtn} ${showList ? activeUtilityBtn : ''}`}
      >
        <List className="h-[17px] w-[17px]" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={onToggleInfo}
        aria-label={showInfo ? 'Hide screen details' : 'Show screen details'}
        aria-pressed={showInfo}
        title="Screen details"
        className={`${iconBtn} ${showInfo ? activeUtilityBtn : ''}`}
      >
        <Info className="h-[17px] w-[17px]" aria-hidden="true" />
      </button>
    </div>
  );

  return (
    <div
      className="mx-auto w-full max-w-[660px] rounded-[24px] sm:rounded-full border border-black/[0.08] dark:border-white/[0.14] bg-white/80 dark:bg-white/[0.07] px-3 py-2.5 sm:px-3.5 sm:py-2 backdrop-blur-2xl shadow-[0_18px_46px_-18px_rgba(0,0,0,0.16)] dark:shadow-[0_24px_60px_-16px_rgba(0,0,0,0.7)]"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
        {/* Desktop left transport */}
        <div className="hidden sm:block">{transportControls}</div>

        {/* Center active-screen mini-pill with progress bar */}
        <button
          type="button"
          onClick={onToggleList}
          aria-label={`${current.title ?? current.label} — open screen list`}
          className="group relative flex min-w-0 flex-1 items-center gap-2.5 overflow-hidden rounded-2xl border border-black/[0.06] dark:border-white/[0.09] bg-black/[0.04] dark:bg-black/45 px-2.5 py-1.5 text-left transition-colors hover:bg-black/[0.07] dark:hover:bg-black/60 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
        >
          <img
            src={current.src}
            alt=""
            aria-hidden="true"
            className="h-9 w-[20px] shrink-0 rounded-[5px] object-cover object-top ring-1 ring-black/15 dark:ring-white/15"
          />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-semibold leading-tight text-primary">
              {current.title ?? current.label}
            </p>
            <p className="truncate text-[11px] leading-tight text-secondary mt-0.5">
              {current.label} · {String(active + 1).padStart(2, '0')}/{String(total).padStart(2, '0')}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0 pr-0.5">
            <Bars animated={isPlaying && !reduceMotion} tone="theme" />
          </div>

          {/* Hairline progress bar */}
          <div className="pointer-events-none absolute inset-x-2.5 bottom-0.5 h-[2px] overflow-hidden rounded-full bg-black/10 dark:bg-white/15">
            {isPlaying && !reduceMotion ? (
              <motion.div
                key={`progress-${active}-${isPlaying}`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: ECHO_CYCLE_MS / 1000, ease: 'linear' }}
                style={{ transformOrigin: 'left center' }}
                className="h-full w-full rounded-full bg-ember"
              />
            ) : (
              <div
                className="h-full rounded-full bg-primary/70 transition-all duration-300"
                style={{ width: `${((active + 1) / total) * 100}%` }}
              />
            )}
          </div>
        </button>

        {/* Desktop right utility icons */}
        <div className="hidden sm:block">{utilityControls}</div>

        {/* Mobile single bottom control row */}
        <div className="flex items-center justify-between sm:hidden">
          {transportControls}
          {utilityControls}
        </div>
      </div>
    </div>
  );
}

export function EchoMock({
  interactive = true,
  showDetails = false,
}: {
  interactive?: boolean;
  showDetails?: boolean;
}) {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showList, setShowList] = useState(false);
  const [showInfo, setShowInfo] = useState(showDetails);
  const tabsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const pointerStartX = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();
  const bp = useEchoBreakpoint();
  const tabGroupId = useId();

  const total = ECHO_SCREENS.length;
  const current = ECHO_SCREENS[active];
  const prevIdx = (active - 1 + total) % total;
  const nextIdx = (active + 1) % total;
  const lyricsIdx = ECHO_SCREENS.findIndex((s) => s.id === 'lyrics');

  const autoCycleActive = interactive && isPlaying && !reduceMotion && !hovered && !showList;

  useEffect(() => {
    if (!autoCycleActive) return;
    const id = window.setTimeout(() => {
      setActive((v) => (v + 1) % total);
    }, ECHO_CYCLE_MS);
    return () => window.clearTimeout(id);
  }, [autoCycleActive, active, total]);

  const handlePointerDown = (e: React.PointerEvent) => {
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (pointerStartX.current === null) return;
    const delta = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(delta) < 42) return;
    setActive(delta < 0 ? nextIdx : prevIdx);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const last = total - 1;
    let next = active;
    if (e.key === 'ArrowRight') next = active === last ? 0 : active + 1;
    else if (e.key === 'ArrowLeft') next = active === 0 ? last : active - 1;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = last;
    else if (e.key === 'Escape' && showList) {
      setShowList(false);
      return;
    } else return;
    e.preventDefault();
    setActive(next);
    tabsRef.current[next]?.focus();
  };

  // Compact card preview mode (mirrors NotchMock & DockMock: calm, tactile, interactive on hover/tap)
  if (!interactive) {
    const cardScreens = [ECHO_SCREENS[1], ECHO_SCREENS[0], ECHO_SCREENS[2]]; // Home, Now Playing, Lyrics
    return (
      <div
        role="region"
        aria-label="ECHO Android app interactive preview"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={() => setActive((v) => (v + 1) % cardScreens.length)}
        className="surface-space relative mx-auto aspect-[16/10] w-full overflow-hidden rounded-[18px] sm:rounded-[24px] ring-1 ring-white/10 bg-[radial-gradient(120%_90%_at_50%_0%,#2b2b30_0%,#0b0b0c_70%)] cursor-pointer select-none"
      >
        <div className="relative flex h-full w-full items-center justify-center">
          {cardScreens.map((scr, idx) => {
            const rel = (idx - (active % cardScreens.length) + cardScreens.length) % cardScreens.length;
            const isFront = rel === 0;
            const isRight = rel === 1;
            const spread = hovered ? 128 : 96;
            const x = isFront ? 0 : isRight ? spread : -spread;
            const rotate = isFront ? 0 : isRight ? (hovered ? 7 : 4) : (hovered ? -7 : -4);
            const scale = isFront ? (hovered ? 1.03 : 1) : 0.84;

            return (
              <motion.div
                key={scr.id}
                animate={
                  reduceMotion
                    ? { x: isFront ? 0 : isRight ? 96 : -96, scale: isFront ? 1 : 0.84, opacity: isFront ? 1 : 0.5 }
                    : {
                        x,
                        y: isFront ? (hovered ? -6 : -2) : 10,
                        rotate,
                        scale,
                        opacity: isFront ? 1 : hovered ? 0.82 : 0.55,
                        zIndex: isFront ? 20 : 10,
                      }
                }
                transition={{ type: 'spring', stiffness: 280, damping: 26 }}
                className="absolute w-[29%] min-w-[104px] max-w-[168px] rounded-[22px] bg-[#0b0b0c] p-[5px] ring-1 ring-white/15 shadow-[0_24px_50px_-14px_rgba(0,0,0,0.85)]"
              >
                <div className="aspect-[9/20] overflow-hidden rounded-[17px] bg-black">
                  <img
                    src={scr.src}
                    alt={scr.alt}
                    width={390}
                    height={867}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-[5%] flex items-center justify-center gap-2.5 text-[11px] sm:text-[12px] text-white/55">
          <Bars />
          <span>{cardScreens[active % cardScreens.length].label} · Tap to cycle</span>
        </div>
      </div>
    );
  }

  const getOffset = (idx: number) => {
    let diff = idx - active;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <div className="mx-auto w-full max-w-[1024px]">
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onKeyDown={onKeyDown}
        className="relative py-2 sm:py-4"
      >
        {/* Top Stage Header: live screen index + clickable progress dots */}
        <div className="relative z-10 flex items-center justify-between gap-4 px-1 sm:px-2 pb-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-ember" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted truncate">
              {String(active + 1).padStart(2, '0')} / {String(total).padStart(2, '0')} · {current.label}
            </span>
          </div>

          <div className="flex items-center gap-0.5 sm:gap-1 shrink-0" role="group" aria-label="Quick screen jump">
            {ECHO_SCREENS.map((screen, idx) => {
              const selected = idx === active;
              return (
                <button
                  key={screen.id}
                  type="button"
                  onClick={() => setActive(idx)}
                  aria-label={`Show ${screen.label}`}
                  aria-pressed={selected}
                  className="grid h-8 min-w-[14px] place-items-center px-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember rounded-full"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-300 ${
                      selected
                        ? 'w-4 sm:w-5 bg-primary'
                        : 'w-1.5 bg-black/15 dark:bg-white/20 hover:bg-black/35 dark:hover:bg-white/40'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Open 3D Perspective Cover-Flow Stage with CSS edge mask */}
        <div
          role="region"
          aria-roledescription="carousel"
          id={`echo-screen-panel-${tabGroupId}`}
          aria-label={`ECHO app screens — ${current.label}`}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            pointerStartX.current = null;
          }}
          style={{
            maskImage: 'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
          }}
          className="relative z-10 flex h-[380px] min-[400px]:h-[430px] sm:h-[490px] lg:h-[540px] w-full items-center justify-center overflow-hidden touch-pan-y select-none [perspective:1200px]"
        >
          {/* Ambient stage pedestal shadow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-5 h-10 w-[220px] sm:w-[320px] rounded-full bg-black/15 dark:bg-black/75 blur-2xl"
          />

          {ECHO_SCREENS.map((screen, idx) => (
            <EchoPhoneCard
              key={screen.id}
              screen={screen}
              offset={getOffset(idx)}
              bp={bp}
              reduceMotion={reduceMotion}
              onSelect={() => setActive(idx)}
            />
          ))}
        </div>

        {/* Toggleable Editorial Screen Details */}
        <AnimatePresence initial={false}>
          {showInfo && (
            <motion.div
              key="echo-info-caption"
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 overflow-hidden"
            >
              <div className="mx-auto max-w-lg px-2 pb-4 text-center">
                <h3 className="text-[18px] sm:text-[21px] font-semibold tracking-[-0.02em] text-primary">
                  {current.title ?? current.label}
                </h3>
                {current.caption && (
                  <p className="mt-1 text-[13px] sm:text-[14px] leading-[1.45] text-secondary">
                    {current.caption}
                  </p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Screen List Overlay + Media-Player Dock */}
        <div className="relative z-20 mt-1">
          <AnimatePresence>
            {showList && (
              <EchoScreenListPopover
                screens={ECHO_SCREENS}
                active={active}
                tabGroupId={tabGroupId}
                tabsRef={tabsRef}
                onSelect={(idx) => {
                  setActive(idx);
                  setShowList(false);
                }}
                onClose={() => setShowList(false)}
                onKeyDown={onKeyDown}
                reduceMotion={reduceMotion}
              />
            )}
          </AnimatePresence>

          <EchoFloatingDock
            current={current}
            active={active}
            total={total}
            isPlaying={isPlaying && !reduceMotion}
            isLyricsActive={current.id === 'lyrics'}
            showList={showList}
            showInfo={showInfo}
            reduceMotion={reduceMotion}
            onPrev={() => setActive(prevIdx)}
            onTogglePlay={() => setIsPlaying((p) => !p)}
            onNext={() => setActive(nextIdx)}
            onToggleLyrics={() => {
              if (lyricsIdx >= 0) setActive(lyricsIdx);
            }}
            onToggleList={() => setShowList((v) => !v)}
            onToggleInfo={() => setShowInfo((v) => !v)}
          />
        </div>
      </div>
    </div>
  );
}

export default function ProductMock({
  visual,
  interactive = true,
  showDetails = false,
}: {
  visual: 'notch' | 'dock' | 'echo';
  interactive?: boolean;
  showDetails?: boolean;
}) {
  if (visual === 'echo') return <EchoMock interactive={interactive} showDetails={showDetails} />;
  return visual === 'notch' ? <NotchMock interactive={interactive} /> : <DockMock interactive={interactive} />;
}
