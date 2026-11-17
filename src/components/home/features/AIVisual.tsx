import React, { useState, useEffect } from 'react';
import { Zap, Sparkles, Database, Send, Play, CheckCircle2 } from 'lucide-react';

interface AIVisualProps {
  isActive?: boolean;
}

export default function AIVisual({ isActive }: AIVisualProps) {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const steps = [
    { id: 0, label: 'Trigger', sub: 'Webhook Ingest', icon: Zap },
    { id: 1, label: 'Supervisor', sub: 'Agent Routing', icon: Sparkles },
    { id: 2, label: 'RAG Core', sub: 'Vector Sync', icon: Database },
    { id: 3, label: 'Action', sub: 'API Dispatch', icon: Send },
  ];

  const triggerRun = () => {
    if (isRunning) return;
    setIsRunning(true);
    setActiveStep(0);
    setTimeout(() => setActiveStep(1), 500);
    setTimeout(() => setActiveStep(2), 1100);
    setTimeout(() => setActiveStep(3), 1700);
    setTimeout(() => {
      setIsRunning(false);
    }, 2400);
  };

  useEffect(() => {
    if (!isActive) return;
    const interval = setInterval(() => {
      triggerRun();
    }, 5000);
    return () => clearInterval(interval);
  }, [isActive]);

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

          <div className="flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 rounded-full bg-emerald-400 opacity-75 animate-ping" />
              <span className="relative h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="font-mono text-xs font-semibold text-primary">
              Multi-Agent State Machine
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={triggerRun}
          disabled={isRunning}
          className="inline-flex items-center gap-1.5 font-mono text-[10px] px-2.5 py-1 rounded-md bg-surface border border-border-subtle hover:bg-surface-hover text-secondary hover:text-primary transition-all cursor-pointer disabled:opacity-50"
        >
          <Play size={9} className="text-accent" />
          <span>{isRunning ? 'Processing...' : 'Run Graph'}</span>
        </button>
      </div>

      {/* Main Specimen: 4-Node Graph */}
      <div className="flex-1 my-3 flex items-center justify-between gap-1.5 px-1 sm:px-2 relative min-h-[140px]">
        {/* Background track line */}
        <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 h-[2px] bg-border-subtle/80 z-0" />
        
        {steps.map((s) => {
          const Icon = s.icon;
          const isCurrent = activeStep === s.id;
          const isPast = activeStep > s.id;

          return (
            <div key={s.id} className="relative z-10 flex flex-col items-center flex-1">
              <div
                className={`w-9 h-9 sm:w-11 sm:h-11 rounded-xl border flex items-center justify-center transition-all duration-300 ${
                  isCurrent
                    ? 'border-accent bg-ember text-white scale-110 shadow-lg shadow-black/25 ring-2 ring-ember/30'
                    : isPast
                    ? 'border-emerald-500/40 bg-surface text-emerald-500'
                    : 'border-border/80 bg-background text-muted'
                }`}
              >
                <Icon size={15} />
              </div>
              <span className={`mt-2 font-mono text-[9.5px] font-semibold text-center leading-tight ${
                isCurrent ? 'text-primary font-bold' : 'text-secondary'
              }`}>
                {s.label}
              </span>
              <span className="font-mono text-[8px] text-muted text-center hidden sm:block mt-0.5">
                {s.sub}
              </span>
            </div>
          );
        })}
      </div>

      {/* Telemetry Footer */}
      <div className="pt-2.5 border-t border-border-subtle/80 flex items-center justify-between font-mono text-[10px]">
        <span className="text-secondary">
          240ms Latency · LangGraph & Temporal
        </span>
        <span className="text-emerald-500 font-medium flex items-center gap-1">
          <CheckCircle2 size={11} /> Zero Errors
        </span>
      </div>
    </div>
  );
}
