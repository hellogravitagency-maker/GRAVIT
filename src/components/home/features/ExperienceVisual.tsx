import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lock, Monitor, Smartphone, Zap, CheckCircle2 } from 'lucide-react';

interface ExperienceVisualProps {
  isActive?: boolean;
}

export default function ExperienceVisual({ isActive: _isActive }: ExperienceVisualProps) {
  const [deviceMode, setDeviceMode] = useState<'desktop' | 'mobile'>('desktop');

  return (
    <div className="relative w-full h-full flex flex-col justify-between overflow-hidden rounded-2xl bg-surface/60 dark:bg-black/40 border border-border-subtle p-3.5 sm:p-4 select-none backdrop-blur-sm transition-colors duration-300">
      {/* Top Header / View Controller */}
      <div className="flex items-center justify-between pb-2.5 border-b border-border-subtle/80 gap-2">
        <div className="flex items-center gap-2">
          {/* Window dots (Apple style) */}
          <div className="hidden sm:flex items-center gap-1.5 mr-1">
            <span className="w-2.5 h-2.5 rounded-full bg-red-400/80 dark:bg-red-500/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80 dark:bg-amber-500/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80 dark:bg-emerald-500/70" />
          </div>

          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-background/80 border border-border-subtle font-mono text-[10px] text-secondary">
            <Lock size={9} className="text-emerald-500 shrink-0" />
            <span className="truncate max-w-[130px] sm:max-w-none">gravit.agency/experience</span>
          </div>
        </div>

        {/* Device Switcher */}
        <div className="flex items-center p-0.5 rounded-lg bg-surface border border-border-subtle font-mono text-[10px]">
          <button
            type="button"
            onClick={() => setDeviceMode('desktop')}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md transition-all cursor-pointer ${
              deviceMode === 'desktop'
                ? 'bg-primary text-background font-medium shadow-xs'
                : 'text-muted hover:text-secondary'
            }`}
          >
            <Monitor size={11} />
            <span className="text-[10px]">Desktop</span>
          </button>
          <button
            type="button"
            onClick={() => setDeviceMode('mobile')}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md transition-all cursor-pointer ${
              deviceMode === 'mobile'
                ? 'bg-primary text-background font-medium shadow-xs'
                : 'text-muted hover:text-secondary'
            }`}
          >
            <Smartphone size={11} />
            <span className="text-[10px]">Mobile</span>
          </button>
        </div>
      </div>

      {/* Main Preview Screen */}
      <div className="flex-1 my-3 flex items-center justify-center overflow-hidden min-h-[140px]">
        <AnimatePresence mode="wait">
          {deviceMode === 'desktop' ? (
            <motion.div
              key="desktop"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="w-full h-full flex flex-col justify-between rounded-xl border border-border-subtle/90 bg-background/95 p-3.5 sm:p-4 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] uppercase tracking-wider text-accent font-bold px-2 py-0.5 rounded bg-accent/10 border border-accent/20">
                  Flagship E-Commerce
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] text-emerald-500 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Edge Rendered
                </span>
              </div>

              <div className="my-2">
                <h4 className="font-serif italic text-base sm:text-lg font-medium text-primary leading-tight">
                  VÉLORA — Style Moves With You.
                </h4>
                <p className="text-[11.5px] text-secondary mt-1 line-clamp-1 font-light">
                  Zero-latency checkout architecture with sub-second page transitions.
                </p>
              </div>

              <div className="flex items-center justify-between pt-2.5 border-t border-border-subtle/70 font-mono text-[9.5px]">
                <div className="flex items-center gap-2 text-muted">
                  <span>React 19</span>
                  <span>·</span>
                  <span>Tailwind v4</span>
                  <span>·</span>
                  <span>Edge CDN</span>
                </div>
                <span className="text-secondary font-medium">99.99% Uptime</span>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="mobile"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="w-[180px] h-full flex flex-col justify-between rounded-2xl border border-border-subtle/90 bg-background/95 p-3 shadow-md"
            >
              <div className="w-10 h-1 bg-border rounded-full mx-auto" />
              <div className="text-center my-auto py-2">
                <span className="font-mono text-[8px] uppercase tracking-wider text-accent font-bold block mb-1">
                  120Hz Touch
                </span>
                <h4 className="font-serif italic text-xs font-medium text-primary">
                  Fluid Gestures
                </h4>
                <p className="text-[9px] text-muted mt-0.5 font-light">
                  Hardware-accelerated scroll
                </p>
              </div>
              <div className="w-12 h-1 bg-border rounded-full mx-auto" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Telemetry Footer */}
      <div className="pt-2.5 border-t border-border-subtle/80 flex items-center justify-between font-mono text-[10px]">
        <div className="flex items-center gap-1.5 text-secondary">
          <Zap size={11} className="text-accent" />
          <span>0.4s LCP · 100 Lighthouse Performance</span>
        </div>
        <span className="text-emerald-500 font-medium flex items-center gap-1">
          <CheckCircle2 size={11} /> Verified SLA
        </span>
      </div>
    </div>
  );
}
