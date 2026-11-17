import React, { useState } from 'react';
import { Layers, Copy, Check } from 'lucide-react';

interface SystemsVisualProps {
  isActive?: boolean;
}

interface ColorToken {
  name: string;
  variable: string;
  hex: string;
  usage: string;
}

const TOKENS: ColorToken[] = [
  { name: 'Space', variable: '--gravit-space', hex: '#0A0A0F', usage: 'Deep dark ground' },
  { name: 'Ember', variable: '--gravit-ember', hex: '#FF6A39', usage: 'Signal accent' },
  { name: 'Canvas', variable: '--gravit-canvas', hex: '#E9E8E1', usage: 'Warm editorial' },
  { name: 'Nova', variable: '--gravit-nova', hex: '#F8F8F0', usage: 'Light surface' },
];

export default function SystemsVisual({ isActive: _isActive }: SystemsVisualProps) {
  const [selectedToken, setSelectedToken] = useState<ColorToken>(TOKENS[1]);
  const [copied, setCopied] = useState(false);

  const copyToken = (val: string) => {
    navigator.clipboard?.writeText(val);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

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
            <Layers size={13} className="text-accent" />
            <span className="font-mono text-xs font-semibold text-primary">
              Design Tokens & Typography
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => copyToken(selectedToken.variable)}
          className="inline-flex items-center gap-1.5 font-mono text-[10px] px-2.5 py-1 rounded-md bg-surface border border-border-subtle hover:bg-surface-hover text-secondary hover:text-primary transition-all cursor-pointer"
        >
          {copied ? (
            <>
              <Check size={10} className="text-emerald-500" />
              <span className="text-emerald-500 font-medium">Copied!</span>
            </>
          ) : (
            <>
              <Copy size={10} />
              <span>Copy Var</span>
            </>
          )}
        </button>
      </div>

      {/* Main Specimen Area: Color Matrix + Typography Scale */}
      <div className="flex-1 my-3 flex flex-col justify-between gap-2.5 overflow-hidden min-h-[140px]">
        {/* Token Chips */}
        <div className="grid grid-cols-4 gap-2">
          {TOKENS.map((token) => {
            const isSelected = selectedToken.variable === token.variable;
            return (
              <div
                key={token.variable}
                onClick={() => {
                  setSelectedToken(token);
                  copyToken(token.variable);
                }}
                className={`flex flex-col items-center p-2 rounded-xl border cursor-pointer transition-all duration-200 ${
                  isSelected
                    ? 'border-accent bg-surface shadow-sm ring-1 ring-ember/30'
                    : 'border-border-subtle/80 bg-surface/70 hover:border-border'
                }`}
              >
                <div
                  className="w-full h-5 sm:h-6 rounded-md border border-black/10 dark:border-white/10 shadow-inner"
                  style={{ backgroundColor: token.hex }}
                />
                <span className="mt-1.5 font-mono text-[9.5px] font-semibold text-primary">
                  {token.name}
                </span>
                <span className="font-mono text-[8px] text-muted">
                  {token.hex}
                </span>
              </div>
            );
          })}
        </div>

        {/* Typography Scale Preview */}
        <div className="p-2.5 sm:p-3 rounded-xl border border-border-subtle/90 bg-background/95 flex flex-col gap-1.5 shadow-xs">
          <div className="flex items-baseline justify-between">
            <span className="font-sans text-xs font-semibold text-primary">Geist Sans</span>
            <span className="font-mono text-[9px] text-muted">Primary UI · 400/500/600</span>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="font-serif italic text-xs text-primary">Instrument Serif</span>
            <span className="font-mono text-[9px] text-muted">Editorial Accent</span>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="font-mono text-[10px] text-primary font-medium">Space Mono</span>
            <span className="font-mono text-[9px] text-muted">Metadata & Telemetry</span>
          </div>
        </div>
      </div>

      {/* Telemetry Footer */}
      <div className="pt-2.5 border-t border-border-subtle/80 flex items-center justify-between font-mono text-[10px]">
        <span className="text-accent font-medium truncate max-w-[160px] sm:max-w-none">
          {selectedToken.variable}
        </span>
        <span className="text-secondary text-[9.5px]">
          WCAG 2.2 AA · 100% Tokenized
        </span>
      </div>
    </div>
  );
}
