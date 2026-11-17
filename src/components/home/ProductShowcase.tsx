import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { HERO_ITEMS } from './HeroCards';

// Product-led hero stage: one large dark frame showing a live capability widget,
// switched by an Apple-style segmented control. Switching is instant and interruptible —
// only the active widget is mounted, so idle widgets cost nothing.
export default function ProductShowcase() {
  const [active, setActive] = useState(0);
  const tabsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const item = HERO_ITEMS[active];

  const onKeyDown = (e: React.KeyboardEvent) => {
    const last = HERO_ITEMS.length - 1;
    let next = active;
    if (e.key === 'ArrowRight') next = active === last ? 0 : active + 1;
    else if (e.key === 'ArrowLeft') next = active === 0 ? last : active - 1;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = last;
    else return;
    e.preventDefault();
    setActive(next);
    tabsRef.current[next]?.focus();
  };

  return (
    <div className="mx-auto w-full max-w-[1180px] px-3 sm:px-6">
      <div
        className="surface-space hero-window relative overflow-hidden rounded-[24px] sm:rounded-[36px] ring-1 ring-white/10 shadow-[0_50px_120px_-50px_rgba(0,0,0,0.55)]"
        data-center="true"
      >
        <div
          id="showcase-panel"
          role="tabpanel"
          aria-labelledby={`showcase-tab-${item.id}`}
          className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] md:h-[520px]"
        >
          {/* Copy */}
          <div key={`copy-${item.id}`} className="showcase-in flex flex-col justify-end gap-3 p-7 pb-2 sm:p-10 md:p-12">
            <p className="text-[12px] font-semibold text-secondary">{item.category}</p>
            <h2 className="text-[28px] sm:text-[34px] md:text-[40px] font-semibold leading-[1.1] tracking-[-0.028em] text-primary">
              {item.title}
            </h2>
            {item.link && (
              <Link to={item.link} className="link-chevron mt-1 text-[15px] sm:text-[17px]">
                Explore
              </Link>
            )}
            <p className="mt-6 hidden md:block text-[12px] tabular-nums text-muted" aria-hidden="true">
              {String(active + 1).padStart(2, '0')} / {String(HERO_ITEMS.length).padStart(2, '0')}
            </p>
          </div>

          {/* Live widget */}
          <div className="relative flex items-center justify-center p-4 sm:p-8 md:p-10">
            <div
              key={`ui-${item.id}`}
              className="showcase-in relative flex h-[300px] sm:h-[340px] md:h-[380px] w-full max-w-[460px] flex-col overflow-hidden rounded-[20px] bg-[linear-gradient(180deg,#1c1c1e_0%,#0b0b0c_60%)] ring-1 ring-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
            >
              <div className="flex items-center gap-1.5 px-4 pt-3.5 pb-2" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              </div>
              <div className={`min-h-0 flex-1 md:[zoom:1.12] ${item.fill ? 'px-2 pb-2' : 'flex flex-col justify-center px-4 pb-4'}`}>
                {item.content}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Segmented control */}
      <div className="mt-5 sm:mt-6 flex justify-center">
        <div
          role="tablist"
          aria-label="GRAVIT capabilities"
          onKeyDown={onKeyDown}
          className="flex max-w-full gap-1 overflow-x-auto rounded-full bg-surface p-1 [scrollbar-width:none]"
        >
          {HERO_ITEMS.map((it, i) => {
            const selected = i === active;
            return (
              <button
                key={it.id}
                ref={(el) => { tabsRef.current[i] = el; }}
                id={`showcase-tab-${it.id}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls="showcase-panel"
                tabIndex={selected ? 0 : -1}
                onPointerDown={() => setActive(i)}
                onClick={() => setActive(i)}
                className={`shrink-0 whitespace-nowrap rounded-full px-3.5 sm:px-4 h-8 text-[12px] sm:text-[13px] tracking-[-0.01em] transition-[background-color,color,box-shadow] duration-200 ${
                  selected
                    ? 'bg-background text-primary shadow-[0_1px_3px_rgba(0,0,0,0.12)]'
                    : 'text-secondary hover:text-primary'
                }`}
              >
                {it.category}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
