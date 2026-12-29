import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { LaptopFrame, PhoneFrame } from '../ui/Interactive';
import { SHOWCASE, shot } from '../../config/mockups';

// A laptop and a phone showing the same real site — client sites play their real
// showcase videos directly inside the frames; concept demos smoothly scroll.
export default function DeviceHero() {
  const [i, setI] = useState(0);
  const chips = useRef<Array<HTMLButtonElement | null>>([]);
  const row = useRef<HTMLDivElement>(null);
  const site = SHOWCASE[i];

  // Warm the next site's screenshots once idle so switching feels instant without blocking hero paint
  useEffect(() => {
    const n = SHOWCASE[(i + 1) % SHOWCASE.length];
    const warm = () => {
      [shot(n.slug, 'phone'), shot(n.slug, 'desktop'), n.desktopPoster].forEach((src) => {
        if (!src) return;
        const im = new Image();
        im.src = src;
      });
    };
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    let timerId: number | undefined;
    let idleId: number | undefined;
    if (w.requestIdleCallback) {
      idleId = w.requestIdleCallback(warm, { timeout: i === 0 ? 1500 : 400 });
    } else {
      timerId = window.setTimeout(warm, i === 0 ? 800 : 120);
    }

    // Centre the active chip inside its own row. Never scrollIntoView: that moved the
    // whole page down to this section on load.
    const r = row.current, c = chips.current[i];
    if (r && c && i > 0) {
      const rr = r.getBoundingClientRect(), cr = c.getBoundingClientRect();
      r.scrollTo({ left: r.scrollLeft + (cr.left - rr.left) - (rr.width - cr.width) / 2, behavior: 'smooth' });
    }

    return () => {
      if (idleId !== undefined) w.cancelIdleCallback?.(idleId);
      if (timerId !== undefined) window.clearTimeout(timerId);
    };
  }, [i]);

  const pick = (k: number) => setI(k);

  return (
    <div className="relative mx-auto w-full max-w-[1100px] px-4 sm:px-6">
      <div className="relative pb-[6%] sm:pb-[4%]">
        <div key={`l-${site.slug}`} className="showcase-in mx-auto w-[88%] sm:w-[80%]">
          <LaptopFrame
            src={shot(site.slug, 'desktop')}
            videoSrc={site.desktopVideo}
            poster={site.desktopPoster}
            hasAudio={site.hasAudio}
            alt={`${site.name} website on a laptop`}
            eager={i === 0}
          />
        </div>
        <div className="absolute bottom-0 right-[2%] sm:right-[6%] w-[30%] sm:w-[20%] max-w-[230px]">
          <div className="device-float">
            <div key={`p-${site.slug}`} className="showcase-in">
              <PhoneFrame
                src={shot(site.slug, 'phone')}
                videoSrc={site.mobileVideo}
                alt={`${site.name} website on a phone`}
                eager={i === 0}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Caption */}
      <p className="mt-5 sm:mt-7 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[13px] sm:text-[14px] text-secondary" aria-live="polite">
        <span className={`h-1.5 w-1.5 rounded-full ${site.kind === 'Live client site' ? 'bg-emerald-500' : 'bg-ember'}`} aria-hidden="true" />
        <span>{site.kind} ·</span>
        <span className="font-semibold text-primary">{site.name}</span>
        {site.external ? (
          <a href={site.href} target="_blank" rel="noopener noreferrer" className="link-chevron text-[13px] sm:text-[14px]">Visit site</a>
        ) : (
          <Link to={site.href} className="link-chevron text-[13px] sm:text-[14px]">Open demo</Link>
        )}
      </p>

      {/* Site chips */}
      <div ref={row} className="mt-4 -mx-4 sm:mx-0 flex justify-start sm:justify-center overflow-x-auto px-4 [scrollbar-width:none]" role="tablist" aria-label="Choose a website to preview">
        <div className="flex gap-1.5 rounded-full bg-surface p-1">
          {SHOWCASE.map((s, k) => {
            const on = k === i;
            return (
              <button
                key={s.slug}
                ref={(el) => { chips.current[k] = el; }}
                role="tab"
                type="button"
                aria-selected={on}
                onClick={() => pick(k)}
                className={`tap relative shrink-0 overflow-hidden whitespace-nowrap rounded-full px-3.5 h-8 text-[12px] sm:text-[13px] transition-colors duration-200 ${
                  on ? 'bg-background text-primary shadow-[0_1px_3px_rgba(0,0,0,0.12)]' : 'text-secondary hover:text-primary'
                }`}
              >
                {s.name}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
