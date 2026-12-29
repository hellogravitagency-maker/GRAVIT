import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';

/* ─────────────────────────── Shared screen video hook ───────────────────────────
   Plays muted looping video right inside device bezels when visible, pauses offscreen,
   and respects prefers-reduced-motion. */

function useScreenVideo(videoSrc?: string, live = true, eager = false) {
  const hostRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const wantPlay = useRef(false);
  const [readySrc, setReadySrc] = useState<string | undefined>(eager ? videoSrc : undefined);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    if (!videoSrc) {
      setReadySrc(undefined);
      setPlaying(false);
      return;
    }

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    wantPlay.current = live && !mq.matches;

    const el = hostRef.current;
    if (!el || !('IntersectionObserver' in window)) {
      setReadySrc(videoSrc);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setReadySrc(videoSrc);
          if (wantPlay.current && videoRef.current) {
            videoRef.current.play().catch(() => {});
          }
        } else if (videoRef.current && !videoRef.current.paused) {
          videoRef.current.pause();
        }
      },
      { threshold: 0.15, rootMargin: '200px 0px' }
    );
    io.observe(el);

    return () => io.disconnect();
  }, [videoSrc, live]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v || !readySrc) return;
    if (wantPlay.current && live) v.play().catch(() => {});
    else if (!live && !v.paused) v.pause();
  }, [readySrc, live]);

  const togglePlay = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const v = videoRef.current;
    if (!v || !videoSrc) return;
    if (!readySrc) setReadySrc(videoSrc);
    if (v.paused) {
      wantPlay.current = true;
      v.play().catch(() => {});
    } else {
      wantPlay.current = false;
      v.pause();
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    const next = !v.muted;
    v.muted = next;
    setMuted(next);
    if (!next && v.paused) {
      wantPlay.current = true;
      v.play().catch(() => {});
    }
  };

  return { hostRef, videoRef, readySrc, playing, setPlaying, muted, togglePlay, toggleMute };
}

/* ─────────────────────────── Device frames ───────────────────────────
   Screens hold either a live looping MP4 video (`videoSrc`) OR a tall real
   screenshot that slowly scrolls (`live`), like someone browsing. */

export function PhoneFrame({
  src,
  alt,
  videoSrc,
  poster,
  live = true,
  eager = false,
  className = '',
}: {
  src: string;
  alt: string;
  videoSrc?: string;
  poster?: string;
  live?: boolean;
  eager?: boolean;
  className?: string;
}) {
  const vid = useScreenVideo(videoSrc, live, eager);

  return (
    <div className={`relative rounded-[18%/8.3%] bg-[#0b0b0c] p-[3.2%] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.45)] ring-1 ring-black/10 dark:ring-white/15 ${className}`}>
      <div
        ref={vid.hostRef}
        className="device-screen relative aspect-[390/844] overflow-hidden rounded-[15%/7%] bg-white"
      >
        {videoSrc ? (
          <video
            ref={vid.videoRef}
            src={vid.readySrc}
            poster={poster ?? src}
            muted
            loop
            playsInline
            preload={eager ? 'metadata' : 'none'}
            onPlay={() => vid.setPlaying(true)}
            onPause={() => vid.setPlaying(false)}
            aria-label={alt}
            className="absolute inset-0 h-full w-full object-cover object-top select-none"
          />
        ) : (
          <img
            src={src}
            alt={alt}
            width={390}
            height={3400}
            loading={eager ? 'eager' : 'lazy'}
            fetchPriority={eager ? 'high' : 'auto'}
            decoding="async"
            draggable={false}
            className="live-screen absolute inset-x-0 top-0 w-full select-none"
            data-live={live}
            style={{ '--dur': '26s' } as React.CSSProperties}
          />
        )}
        <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[1.6%] h-[3.4%] w-[30%] -translate-x-1/2 rounded-full bg-[#0b0b0c]" />
      </div>
    </div>
  );
}

export function LaptopFrame({
  src,
  alt,
  videoSrc,
  poster,
  hasAudio = false,
  live = true,
  eager = false,
  className = '',
}: {
  src: string;
  alt: string;
  videoSrc?: string;
  poster?: string;
  hasAudio?: boolean;
  live?: boolean;
  eager?: boolean;
  className?: string;
}) {
  const vid = useScreenVideo(videoSrc, live, eager);

  return (
    <div className={`group/laptop relative ${className}`}>
      <div className="rounded-t-[14px] sm:rounded-t-[20px] bg-[#0b0b0c] p-[1.4%] pb-[2%] ring-1 ring-black/10 dark:ring-white/15 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.45)]">
        <div
          ref={vid.hostRef}
          className="device-screen relative aspect-[16/10] overflow-hidden rounded-[4px] sm:rounded-[6px] bg-white"
        >
          {videoSrc ? (
            <>
              <video
                ref={vid.videoRef}
                src={vid.readySrc}
                poster={poster}
                muted={vid.muted}
                loop
                playsInline
                preload={eager ? 'metadata' : 'none'}
                onPlay={() => vid.setPlaying(true)}
                onPause={() => vid.setPlaying(false)}
                aria-label={alt}
                className="absolute inset-0 h-full w-full object-cover object-center select-none"
              />
              {/* Unobtrusive glass controls tucked in the bottom-left screen corner */}
              <div
                className={`absolute left-2.5 bottom-2.5 z-10 flex items-center gap-1.5 transition-opacity duration-200 ${
                  vid.playing
                    ? 'opacity-0 group-hover/laptop:opacity-100 group-focus-within/laptop:opacity-100'
                    : 'opacity-100'
                }`}
              >
                <button
                  type="button"
                  onClick={vid.togglePlay}
                  aria-label={vid.playing ? 'Pause preview video' : 'Play preview video'}
                  className="tap grid h-7 w-7 place-items-center rounded-full bg-black/65 text-white backdrop-blur-md ring-1 ring-white/20 hover:bg-black/85"
                >
                  {vid.playing ? <Pause size={12} className="fill-current" /> : <Play size={12} className="translate-x-[0.5px] fill-current" />}
                </button>
                {hasAudio && (
                  <button
                    type="button"
                    onClick={vid.toggleMute}
                    aria-pressed={!vid.muted}
                    aria-label={vid.muted ? 'Turn video sound on' : 'Turn video sound off'}
                    className="tap grid h-7 w-7 place-items-center rounded-full bg-black/65 text-white backdrop-blur-md ring-1 ring-white/20 hover:bg-black/85"
                  >
                    {vid.muted ? <VolumeX size={12} /> : <Volume2 size={12} />}
                  </button>
                )}
              </div>
            </>
          ) : (
            <img
              src={src}
              alt={alt}
              width={960}
              height={1950}
              loading={eager ? 'eager' : 'lazy'}
              fetchPriority={eager ? 'high' : 'auto'}
              decoding="async"
              draggable={false}
              className="live-screen absolute inset-x-0 top-0 w-full select-none"
              data-live={live}
              style={{ '--dur': '30s' } as React.CSSProperties}
            />
          )}
        </div>
      </div>
      <div aria-hidden="true" className="relative mx-[-6%] h-[10px] sm:h-[14px] rounded-b-[12px] bg-gradient-to-b from-[#d6d6db] to-[#a8a8ae] dark:from-[#3a3a3e] dark:to-[#232326]">
        <span className="absolute left-1/2 top-0 h-[40%] w-[14%] -translate-x-1/2 rounded-b-[6px] bg-black/15" />
      </div>
    </div>
  );
}

/* ─────────────────────────── Tilt ───────────────────────────
   Card follows the finger/pointer a few degrees and springs back.
   Pure transform via CSS vars; no re-renders. */

export function Tilt({
  children, className = '', max = 6, as: Tag = 'div',
}: { children: React.ReactNode; className?: string; max?: number; as?: 'div' | 'li' }) {
  const ref = useRef<HTMLElement | null>(null);
  const raf = useRef(0);

  const set = (rx: number, ry: number, s: number) => {
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      el.style.setProperty('--rx', `${rx}deg`);
      el.style.setProperty('--ry', `${ry}deg`);
      el.style.setProperty('--ts', String(s));
    });
  };
  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || (e.pointerType === 'touch' && e.buttons === 0)) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    set(-y * max, x * max, e.buttons ? 0.98 : 1);
  };
  const reset = () => set(0, 0, 1);

  return (
    <Tag
      ref={ref as never}
      className={`tilt ${className}`}
      onPointerMove={onMove}
      onPointerDown={onMove}
      onPointerUp={reset}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      {children}
    </Tag>
  );
}

/* ─────────────────────────── Swipe row ───────────────────────────
   Scroll-snap carousel with page dots. Knows which slide is active so
   slides can animate only when they are the one in view. */

export function SwipeRow<T>({
  items, label, render, slideClass = 'w-[78%] sm:w-[46%]', className = '',
}: {
  items: T[];
  label: string;
  render: (item: T, i: number, active: boolean) => React.ReactNode;
  slideClass?: string;
  className?: string;
}) {
  const scroller = useRef<HTMLUListElement>(null);
  const slides = useRef<Array<HTMLLIElement | null>>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const root = scroller.current;
    if (!root || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        });
      },
      { root, threshold: 0.6 }
    );
    slides.current.forEach((s) => s && io.observe(s));
    return () => io.disconnect();
  }, [items.length]);

  const go = useCallback((i: number) => {
    const root = scroller.current, el = slides.current[i];
    if (root && el) root.scrollTo({ left: el.offsetLeft - root.offsetLeft - 20, behavior: 'smooth' });
  }, []);

  return (
    <div className={className}>
      <ul
        ref={scroller}
        aria-label={label}
        className="swipe-fade flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-1 [scrollbar-width:none]"
      >
        {items.map((it, i) => (
          <li
            key={i}
            ref={(el) => { slides.current[i] = el; }}
            data-i={i}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${items.length}`}
            className={`shrink-0 snap-start ${slideClass}`}
          >
            {render(it, i, i === active)}
          </li>
        ))}
        <li aria-hidden="true" className="w-1 shrink-0" />
      </ul>
      {items.length > 1 && (
        <div className="mt-4 flex justify-center gap-1.5" role="group" aria-label={`${label}: choose slide`}>
          {items.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show slide ${i + 1}`}
              aria-current={i === active}
              className="grid h-6 place-items-center px-0.5"
            >
              <span className={`block h-1.5 rounded-full transition-all duration-300 ease-[var(--ease-out-quint)] ${i === active ? 'w-5 bg-primary' : 'w-1.5 bg-border'}`} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────── Expandable ───────────────────────────
   Tap a row to reveal detail in place; height animates via grid rows. */

export function Expandable({
  title, children, meta, defaultOpen = false,
}: { title: React.ReactNode; children: React.ReactNode; meta?: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = React.useId();
  return (
    <div className="tap rounded-[18px] bg-surface">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={id}
        className="flex w-full items-center gap-3 px-5 py-4 text-left"
      >
        {meta}
        <span className="min-w-0 flex-1 text-[17px] font-semibold tracking-[-0.016em] text-primary">{title}</span>
        <span
          aria-hidden="true"
          className={`grid h-7 w-7 shrink-0 place-items-center rounded-full bg-surface-hover text-[18px] leading-none text-secondary transition-transform duration-300 ease-[var(--ease-out-quint)] ${open ? 'rotate-45' : ''}`}
        >
          +
        </span>
      </button>
      <div
        id={id}
        role="region"
        className={`grid transition-[grid-template-rows,opacity] duration-400 ease-[var(--ease-out-quint)] ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
      >
        <div className="overflow-hidden">
          <div className="px-5 pb-5 text-[15px] leading-[1.47] text-secondary">{children}</div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────── Browser frame ───────────────────────────
   Minimal window chrome around a desktop screenshot. The screen scrolls
   only while hovered/focused (`.hover-scroll` on an ancestor) or when live. */

export function BrowserFrame({
  src, alt, url, live = false, className = '',
}: { src: string; alt: string; url?: string; live?: boolean; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-[14px] bg-surface-raised ring-1 ring-border-subtle shadow-[0_20px_50px_-24px_rgba(0,0,0,0.35)] ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-border-subtle px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-border" />
        <span className="h-2 w-2 rounded-full bg-border" />
        <span className="h-2 w-2 rounded-full bg-border" />
        {url && <span className="ml-2 truncate rounded-full bg-surface px-2.5 py-0.5 text-[11px] text-muted">{url}</span>}
      </div>
      <div className="device-screen relative aspect-[16/10] overflow-hidden bg-white">
        <img
          src={src}
          alt={alt}
          width={960}
          height={1950}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="live-screen absolute inset-x-0 top-0 w-full select-none"
          data-live={live}
          data-hover="true"
          style={{ '--dur': '18s' } as React.CSSProperties}
        />
      </div>
    </div>
  );
}
