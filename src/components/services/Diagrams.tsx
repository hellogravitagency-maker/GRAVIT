import React from 'react';
import { MessageCircle, Sparkles, Database, BellRing } from 'lucide-react';

// Illustrative diagrams (no real data). Pure CSS animation, started by the global
// reveal observer adding `.is-in`; reduced-motion users see the finished state.

const FLOW = [
  { Icon: MessageCircle, label: 'New lead', sub: 'WhatsApp · website · Instagram' },
  { Icon: Sparkles, label: 'AI qualifies', sub: 'Reads, scores, replies' },
  { Icon: Database, label: 'Saved to CRM', sub: 'Sheets · CRM · ERP' },
  { Icon: BellRing, label: 'Team notified', sub: 'Follow-up task created' },
];

export function AiFlowDiagram({ row = false }: { row?: boolean }) {
  const md = (c: string) => (row ? c : '');
  return (
    <div
      data-reveal
      role="img"
      aria-label="Diagram: a new lead from WhatsApp is qualified by AI, saved to the CRM, and the team is notified"
      className={`diagram ai-flow ${row ? 'is-row' : ''} rounded-[24px] bg-surface p-4 sm:p-6`}
    >
      <ol className={`flex flex-col ${md('md:flex-row md:items-stretch')}`}>
        {FLOW.map(({ Icon, label, sub }, i) => (
          <React.Fragment key={label}>
            <li
              className={`flow-node flex items-center gap-3 rounded-[16px] bg-surface-raised p-3.5 sm:p-4 ring-1 ring-border-subtle ${md('md:flex-1 md:flex-col md:items-start')}`}
              style={{ '--i': i } as React.CSSProperties}
            >
              <span className="flow-icon grid h-10 w-10 shrink-0 place-items-center rounded-[12px] bg-surface text-primary">
                <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-[15px] font-semibold tracking-[-0.012em] text-primary">{label}</span>
                <span className="block text-[13px] text-secondary">{sub}</span>
              </span>
            </li>
            {i < FLOW.length - 1 && (
              <li aria-hidden="true" className={`flow-link relative mx-auto h-6 w-px bg-border ${md('md:mx-0 md:w-6 md:self-center md:h-px md:min-w-6')}`}>
                <span className="flow-dot absolute h-1.5 w-1.5 rounded-full bg-ember" style={{ '--i': i } as React.CSSProperties} />
              </li>
            )}
          </React.Fragment>
        ))}
      </ol>
    </div>
  );
}

const BARS = [38, 52, 46, 64, 58, 72, 80, 92];

export function SaasBuildDiagram() {
  return (
    <div
      data-reveal
      role="img"
      aria-label="Illustration: a SaaS dashboard assembling itself — sidebar, summary tiles, a growing bar chart and table rows"
      className="diagram saas-build overflow-hidden rounded-[24px] bg-surface p-3 sm:p-4"
    >
      <div className="flex gap-3 rounded-[16px] bg-surface-raised p-3 ring-1 ring-border-subtle">
        {/* Sidebar */}
        <div className="sb-part hidden sm:flex w-[22%] flex-col gap-2 pt-1" style={{ '--i': 0 } as React.CSSProperties}>
          <span className="h-3 w-3/4 rounded bg-primary/80" />
          {[0, 1, 2, 3].map((k) => <span key={k} className="h-2.5 w-full rounded bg-border" />)}
        </div>
        <div className="min-w-0 flex-1 flex flex-col gap-3">
          {/* KPI tiles */}
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3].map((k) => (
              <div key={k} className="sb-part rounded-[10px] bg-surface p-2.5" style={{ '--i': k } as React.CSSProperties}>
                <span className="block h-2 w-1/2 rounded bg-border" />
                <span className="mt-2 block h-3.5 w-3/4 rounded bg-primary/70" />
              </div>
            ))}
          </div>
          {/* Chart */}
          <div className="sb-part rounded-[10px] bg-surface p-3" style={{ '--i': 4 } as React.CSSProperties}>
            <div className="flex h-24 sm:h-28 items-end gap-1.5">
              {BARS.map((h, k) => (
                <span
                  key={k}
                  className="sb-bar flex-1 rounded-t-[4px] bg-primary/75"
                  style={{ height: `${h}%`, '--i': k } as React.CSSProperties}
                />
              ))}
            </div>
          </div>
          {/* Rows */}
          <div className="flex flex-col gap-1.5">
            {[0, 1, 2].map((k) => (
              <div key={k} className="sb-row flex items-center gap-2 rounded-[8px] bg-surface px-2.5 py-2" style={{ '--i': k } as React.CSSProperties}>
                <span className="h-4 w-4 rounded-full bg-border" />
                <span className="h-2 flex-1 rounded bg-border" />
                <span className={`h-2 w-10 rounded ${k === 0 ? 'bg-emerald-500/70' : 'bg-border'}`} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ServiceDiagram({ kind, wide = false }: { kind: 'ai-flow' | 'saas-build'; wide?: boolean }) {
  return kind === 'ai-flow' ? <AiFlowDiagram row={wide} /> : <SaasBuildDiagram />;
}
