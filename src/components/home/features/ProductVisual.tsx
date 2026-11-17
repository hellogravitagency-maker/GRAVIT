import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Code, GitCommit, Check } from 'lucide-react';

interface ProductVisualProps {
  isActive?: boolean;
}

export default function ProductVisual({ isActive: _isActive }: ProductVisualProps) {
  const [activeTab, setActiveTab] = useState<'code' | 'deploy'>('code');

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
            <Code size={12} className="text-accent" />
            <span className="font-mono text-xs font-semibold text-primary">
              {activeTab === 'code' ? 'api/checkout.ts' : 'ci/cd-pipeline'}
            </span>
          </div>
        </div>

        {/* View Switcher */}
        <div className="flex items-center p-0.5 rounded-lg bg-surface border border-border-subtle font-mono text-[10px]">
          <button
            type="button"
            onClick={() => setActiveTab('code')}
            className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
              activeTab === 'code'
                ? 'bg-primary text-background font-medium shadow-xs'
                : 'text-muted hover:text-secondary'
            }`}
          >
            TypeScript
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('deploy')}
            className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
              activeTab === 'deploy'
                ? 'bg-primary text-background font-medium shadow-xs'
                : 'text-muted hover:text-secondary'
            }`}
          >
            Deploy
          </button>
        </div>
      </div>

      {/* Main Specimen Area */}
      <div className="flex-1 my-3 flex flex-col justify-center overflow-hidden min-h-[140px]">
        <AnimatePresence mode="wait">
          {activeTab === 'code' ? (
            <motion.div
              key="code"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="w-full h-full flex flex-col justify-between rounded-xl border border-border-subtle/90 bg-background/95 p-3 sm:p-3.5 font-mono text-[10.5px] sm:text-[11px] leading-relaxed overflow-x-auto shadow-xs"
            >
              <div className="flex items-center justify-between text-muted text-[9px] border-b border-border-subtle/60 pb-1.5 mb-1.5">
                <span>Next.js · Edge Runtime</span>
                <span className="text-emerald-500 font-semibold">Strict 0 Errors</span>
              </div>
              <div className="space-y-0.5">
                <div>
                  <span className="text-accent">export async function</span>{' '}
                  <span className="text-primary font-semibold">POST</span>(req: <span className="text-primary">Request</span>) {'{'}
                </div>
                <div className="pl-3 text-secondary">
                  <span className="text-accent">const</span> {'{ planId }'} = <span className="text-accent">await</span> req.json();
                </div>
                <div className="pl-3 text-secondary">
                  <span className="text-accent">const</span> session = <span className="text-accent">await</span> stripe.checkout.create({'{'}
                </div>
                <div className="pl-6 text-emerald-500">
                  mode: 'subscription', plan: planId
                </div>
                <div className="pl-3 text-secondary">
                  {'}'});
                </div>
                <div className="pl-3 text-secondary">
                  <span className="text-accent">return</span> Response.json({'{'} url: session.url {'}'});
                </div>
                <div>{'}'}</div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="deploy"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="w-full h-full flex flex-col justify-between rounded-xl border border-border-subtle/90 bg-background/95 p-3 sm:p-3.5 font-mono text-[10.5px] sm:text-[11px] shadow-xs"
            >
              <div className="text-muted flex items-center justify-between pb-1.5 border-b border-border-subtle/60 text-[9.5px]">
                <span className="flex items-center gap-1.5">
                  <GitCommit size={12} className="text-accent" />
                  <span>main: feat(billing): stripe-edge</span>
                </span>
                <span className="text-emerald-500 font-medium">Build Passing</span>
              </div>

              <div className="space-y-1.5 py-1.5">
                <div className="flex items-center justify-between text-secondary">
                  <span className="flex items-center gap-1.5">
                    <Check size={11} className="text-emerald-500" />
                    <span>TypeScript Strict Analysis</span>
                  </span>
                  <span className="text-muted text-[9px]">0 errors</span>
                </div>
                <div className="flex items-center justify-between text-secondary">
                  <span className="flex items-center gap-1.5">
                    <Check size={11} className="text-emerald-500" />
                    <span>Integration Test Suite</span>
                  </span>
                  <span className="text-muted text-[9px]">142/142</span>
                </div>
                <div className="flex items-center justify-between text-primary font-medium">
                  <span className="flex items-center gap-1.5 text-emerald-500">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Edge CDN Routing</span>
                  </span>
                  <span className="text-muted text-[9px]">0ms cold start</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Telemetry Footer */}
      <div className="pt-2.5 border-t border-border-subtle/80 flex items-center justify-between font-mono text-[10px]">
        <span className="text-secondary">
          TypeScript · Node.js · Edge Runtime
        </span>
        <span className="text-emerald-500 font-medium flex items-center gap-1">
          <Check size={11} /> Ready to Deploy
        </span>
      </div>
    </div>
  );
}
