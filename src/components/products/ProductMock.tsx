import React, { useState } from 'react';

// Pure CSS/JSX illustrations — no images, a few hundred bytes, crisp on any phone.
// They show the planned interaction, not a screenshot of a shipped build.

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

function Bars() {
  return (
    <span className="flex h-[40%] min-h-[10px] items-end gap-[2px]" aria-hidden="true">
      {[0.5, 1, 0.7, 0.9].map((h, i) => (
        <span
          key={i}
          className="mock-bar w-[3px] rounded-full bg-white/80"
          style={{ height: `${h * 100}%`, animationDelay: `${i * 0.15}s` }}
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

export default function ProductMock({ visual, interactive = true }: { visual: 'notch' | 'dock'; interactive?: boolean }) {
  return visual === 'notch' ? <NotchMock interactive={interactive} /> : <DockMock interactive={interactive} />;
}
