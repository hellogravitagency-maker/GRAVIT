import React, { useEffect, useRef, useState } from 'react';
import { Maximize2, Pause, Play, Volume2, VolumeX } from 'lucide-react';

interface ProjectVideoProps {
  src: string;
  poster: string;
  label: string;
  durationLabel?: string;
  hasAudio?: boolean;
  /** Play muted automatically once scrolled into view (still respects prefers-reduced-motion). */
  autoPlayInView?: boolean;
  /** If true, renders video immediately without waiting for scroll intersection. */
  eager?: boolean;
  className?: string;
}

export default function ProjectVideo({
  src,
  poster,
  label,
  durationLabel,
  hasAudio = false,
  autoPlayInView = true,
  eager = false,
  className = '',
}: ProjectVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const wantPlayRef = useRef(false);

  const [readySrc, setReadySrc] = useState<string | undefined>(eager ? src : undefined);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    wantPlayRef.current = autoPlayInView && !mq.matches;

    const onMotionChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
      if (e.matches) {
        wantPlayRef.current = false;
        videoRef.current?.pause();
      }
    };
    mq.addEventListener('change', onMotionChange);

    const el = containerRef.current;
    if (!el || !('IntersectionObserver' in window)) {
      setReadySrc(src);
      return () => mq.removeEventListener('change', onMotionChange);
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setReadySrc(src);
          if (wantPlayRef.current && videoRef.current) {
            videoRef.current.play().catch(() => {});
          }
        } else if (videoRef.current && !videoRef.current.paused) {
          videoRef.current.pause();
        }
      },
      { threshold: 0.2, rootMargin: '160px 0px' }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      mq.removeEventListener('change', onMotionChange);
    };
  }, [src, autoPlayInView]);

  useEffect(() => {
    if (readySrc && wantPlayRef.current && videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, [readySrc]);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (!readySrc) setReadySrc(src);
    if (v.paused) {
      wantPlayRef.current = true;
      v.play().catch(() => {});
    } else {
      wantPlayRef.current = false;
      v.pause();
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    const nextMuted = !v.muted;
    v.muted = nextMuted;
    setMuted(nextMuted);
    if (!nextMuted && v.paused) {
      wantPlayRef.current = true;
      v.play().catch(() => {});
    }
  };

  const handleFullscreen = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    } else if ('webkitEnterFullscreen' in el) {
      (el as HTMLVideoElement & { webkitEnterFullscreen?: () => void }).webkitEnterFullscreen?.();
    }
  };

  const handleTimeUpdate = () => {
    const v = videoRef.current;
    if (!v || !v.duration || !Number.isFinite(v.duration)) return;
    setProgress((v.currentTime / v.duration) * 100);
  };

  const handleScrub = (e: React.MouseEvent<HTMLDivElement>) => {
    const v = videoRef.current;
    if (!v || !v.duration || !Number.isFinite(v.duration)) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    v.currentTime = ratio * v.duration;
    setProgress(ratio * 100);
  };

  return (
    <div
      ref={containerRef}
      className={`group/vid relative aspect-video w-full overflow-hidden rounded-[20px] sm:rounded-[26px] bg-[#0A0A0F] ring-1 ring-black/10 dark:ring-white/15 shadow-[0_32px_70px_-34px_rgba(0,0,0,0.55)] ${className}`}
    >
      <video
        ref={videoRef}
        src={readySrc}
        poster={poster}
        muted={muted}
        loop
        playsInline
        preload={eager ? 'metadata' : 'none'}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={handleTimeUpdate}
        onClick={togglePlay}
        className="absolute inset-0 h-full w-full cursor-pointer object-cover"
        aria-label={label}
      />

      {/* Subtle bottom scrim for crisp control legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 via-black/15 to-transparent opacity-90 transition-opacity duration-300 sm:opacity-0 sm:group-hover/vid:opacity-100 sm:group-focus-within/vid:opacity-100"
      />

      {/* Center play cue when paused (always shown for reduced-motion users) */}
      {!playing && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label={`Play ${label}`}
          className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors hover:bg-black/30 focus-visible:outline-2 focus-visible:outline-ember focus-visible:outline-offset-[-2px]"
        >
          <span className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-white/92 text-[#0A0A0F] shadow-xl backdrop-blur-md transition-transform duration-300 hover:scale-105">
            <Play size={22} className="translate-x-0.5 fill-current" />
          </span>
        </button>
      )}

      {/* Minimal top-right duration pill */}
      {durationLabel && !playing && (
        <span className="pointer-events-none absolute top-3.5 right-3.5 rounded-full bg-black/65 px-2.5 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-md ring-1 ring-white/15">
          {reducedMotion ? `FILM · ${durationLabel}` : durationLabel}
        </span>
      )}

      {/* Bottom control bar */}
      <div
        className={`absolute inset-x-0 bottom-0 flex flex-col gap-2 px-3 pb-3 pt-2 sm:px-4 sm:pb-4 transition-opacity duration-300 ${
          playing
            ? 'opacity-100 sm:opacity-0 sm:group-hover/vid:opacity-100 sm:group-focus-within/vid:opacity-100'
            : 'opacity-100'
        }`}
      >
        {/* Interactive hairline scrub bar */}
        <div
          role="slider"
          aria-label="Video progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
          tabIndex={0}
          onClick={handleScrub}
          onKeyDown={(e) => {
            const v = videoRef.current;
            if (!v || !v.duration) return;
            if (e.key === 'ArrowRight') v.currentTime = Math.min(v.duration, v.currentTime + 3);
            if (e.key === 'ArrowLeft') v.currentTime = Math.max(0, v.currentTime - 3);
          }}
          className="group/bar flex h-3 w-full cursor-pointer items-center"
        >
          <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/30 transition-all group-hover/bar:h-[4px]">
            <div
              className="h-full rounded-full bg-white transition-[width] duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? 'Pause video' : 'Play video'}
              className="tap flex h-8 items-center gap-1.5 rounded-full bg-black/65 px-3 text-[12px] font-medium text-white backdrop-blur-md ring-1 ring-white/15 hover:bg-black/80"
            >
              {playing ? <Pause size={13} className="fill-current" /> : <Play size={13} className="fill-current" />}
              <span>{playing ? 'Pause' : 'Play'}</span>
            </button>
            {durationLabel && (
              <span className="hidden sm:inline-block px-1 font-mono text-[11px] text-white/80">
                {durationLabel}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            {hasAudio && (
              <button
                type="button"
                onClick={toggleMute}
                aria-pressed={!muted}
                aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
                className="tap grid h-8 w-8 place-items-center rounded-full bg-black/65 text-white backdrop-blur-md ring-1 ring-white/15 hover:bg-black/80"
              >
                {muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
              </button>
            )}
            <button
              type="button"
              onClick={handleFullscreen}
              aria-label="Open video fullscreen"
              className="tap grid h-8 w-8 place-items-center rounded-full bg-black/65 text-white backdrop-blur-md ring-1 ring-white/15 hover:bg-black/80"
            >
              <Maximize2 size={13} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
