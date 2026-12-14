import { useEffect, useRef, useState } from 'react';

const SRC_DESKTOP = '/assets/film/gravit-hero-720.mp4';
const SRC_PHONE = '/assets/film/gravit-hero-480.mp4'; // lighter for 4G
const POSTER = '/assets/film/hero-poster.webp';

// Hero stage: the 16:9 brand film in a large rounded frame. Plays muted on load
// (motion allowed), pauses when scrolled away, resumes when back. Sound is opt-in.
export default function HeroFilm() {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string>();
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const wantPlay = useRef(false);

  useEffect(() => {
    setSrc(window.matchMedia('(min-width: 768px)').matches ? SRC_DESKTOP : SRC_PHONE);
    wantPlay.current = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
    const el = box.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => {
      const v = video.current;
      if (!v) return;
      if (e.isIntersecting && wantPlay.current) v.play().catch(() => {});
      else if (!e.isIntersecting) v.pause();
    }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Start as soon as the source is set (the observer may have fired before it existed)
  useEffect(() => {
    const v = video.current;
    if (src && v && wantPlay.current) v.play().catch(() => {});
  }, [src]);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    wantPlay.current = v.paused; // the viewer's choice beats scroll autoplay
    if (v.paused) v.play().catch(() => {}); else v.pause();
  };
  const toggleSound = () => {
    const v = video.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (!v.muted && v.paused) { wantPlay.current = true; v.play().catch(() => {}); }
  };

  return (
    <div ref={box} className="mx-auto w-full max-w-[1180px] px-3 sm:px-6">
      <div className="surface-space lift-dark relative aspect-video overflow-hidden rounded-[20px] sm:rounded-[32px] ring-1 ring-black/10 dark:ring-white/15 shadow-[0_50px_120px_-50px_rgba(0,0,0,0.6)]">
        <video
          ref={video}
          src={src}
          poster={POSTER}
          muted
          loop
          playsInline
          preload="metadata"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          className="absolute inset-0 h-full w-full object-cover"
          aria-label="GRAVIT brand film: Beyond websites (36 seconds)"
        />
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-2.5 sm:p-4">
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? 'Pause film' : 'Play film'}
            className="tap glass-panel !rounded-full flex h-9 sm:h-10 min-w-9 items-center justify-center gap-2 px-3 sm:px-4 text-[12px] sm:text-[13px] font-semibold text-primary"
          >
            <span aria-hidden="true">{playing ? '❚❚' : '▶'}</span>
            <span className="hidden sm:inline">{playing ? 'Pause' : 'Play film'}</span>
          </button>
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={!muted}
            aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
            className="tap glass-panel !rounded-full grid h-9 w-9 sm:h-10 sm:w-10 place-items-center text-primary"
          >
            <svg viewBox="0 0 24 24" className="h-[17px] w-[17px] fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M11 5 6 9H2v6h4l5 4V5z" />
              {muted ? <path d="m23 9-6 6M17 9l6 6" /> : <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" />}
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
