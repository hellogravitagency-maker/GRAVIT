import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';
import {
  CERTIFICATE_ISSUANCE_FLOW,
  INTERNSHIP_EVALUATION,
  PROGRAM_STAGES,
  WEEKLY_RHYTHM,
} from '../../config/internships';

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];
const RHYTHM_HOURS = [3, 2, 3, 1.5] as const;
const RHYTHM_TOTAL_HOURS = RHYTHM_HOURS.reduce((sum, h) => sum + h, 0);

interface WorkPlanSectionProps {
  onJumpToVerify: () => void;
}

export default function WorkPlanSection({ onJumpToVerify }: WorkPlanSectionProps) {
  const [activeStage, setActiveStage] = useState(0);
  const [activeRhythm, setActiveRhythm] = useState(0);
  const [activeEval, setActiveEval] = useState(0);
  const reduceMotion = useReducedMotion();
  const stageRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const stage = PROGRAM_STAGES[activeStage] ?? PROGRAM_STAGES[0];
  const stageCount = PROGRAM_STAGES.length;

  const stepStage = (delta: number) => {
    setActiveStage((prev) => (prev + delta + stageCount) % stageCount);
  };

  const handleStageKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let nextIdx = idx;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      nextIdx = (idx + 1) % stageCount;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      nextIdx = (idx - 1 + stageCount) % stageCount;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = stageCount - 1;
    } else {
      return;
    }
    e.preventDefault();
    setActiveStage(nextIdx);
    stageRefs.current[nextIdx]?.focus();
  };

  return (
    <section
      id="work-plan"
      aria-labelledby="work-plan-heading"
      className="bg-background py-14 sm:py-20 px-4 sm:px-6 lg:px-10 scroll-mt-20"
    >
      <div className="max-w-[1120px] mx-auto space-y-5 sm:space-y-6">
        {/* Section Intro */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-2">
          <div className="max-w-xl">
            <p className="eyebrow mb-2">Internship work plan</p>
            <h2
              id="work-plan-heading"
              className="text-[clamp(1.75rem,3.6vw,2.6rem)] font-semibold tracking-[-0.026em] text-primary leading-[1.08]"
            >
              Four stages, mentor-reviewed.
            </h2>
          </div>
          <p className="text-[14.5px] sm:text-[15.5px] text-secondary leading-[1.48] max-w-[44ch] lg:text-right">
            A steady 9–10 hour weekly cadence leading into a four-stage internship,
            weighted rubric, and verified credential.
          </p>
        </div>

        {/* 01 · Connected 4-Stage Internship Progression */}
        <div className="rounded-[24px] sm:rounded-[28px] bg-surface border border-border-subtle overflow-hidden">
          {/* Top Progression Bar */}
          <div className="px-5 sm:px-7 py-3.5 border-b border-border-subtle flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="h-2 w-2 rounded-full bg-ember shrink-0" aria-hidden="true" />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-primary tabular-nums">
                Stage 0{activeStage + 1} / 0{stageCount}
              </span>
              <span className="text-[13.5px] text-secondary truncate">
                · {stage.title}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-background border border-border-subtle px-3 py-1 font-mono text-[11px] text-primary">
                <span className="text-muted">Deliverable:</span>
                <span className="font-medium">{stage.deliverable}</span>
              </span>

              <div className="inline-flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => stepStage(-1)}
                  aria-label="Previous internship stage"
                  className="tap grid h-8 w-8 place-items-center rounded-full bg-background border border-border-subtle text-primary hover:border-border cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => stepStage(1)}
                  aria-label="Next internship stage"
                  className="tap grid h-8 w-8 place-items-center rounded-full bg-background border border-border-subtle text-primary hover:border-border cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* 4-Column Connected Stage Track (all stages visible & scannable) */}
          <div
            role="group"
            aria-label="Internship work plan stages"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
          >
            {PROGRAM_STAGES.map((st, idx) => {
              const isActive = activeStage === idx;
              const isCompleted = idx < activeStage;

              const cellBorderClasses =
                idx === 0
                  ? 'border-b lg:border-b-0 sm:border-r border-border-subtle'
                  : idx === 1
                    ? 'border-b lg:border-b-0 lg:border-r border-border-subtle'
                    : idx === 2
                      ? 'border-b sm:border-b-0 sm:border-r border-border-subtle'
                      : '';

              return (
                <button
                  key={st.title}
                  ref={(el) => {
                    stageRefs.current[idx] = el;
                  }}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveStage(idx)}
                  onKeyDown={(e) => handleStageKeyDown(e, idx)}
                  className={`relative flex flex-col justify-between h-full p-5 sm:p-6 text-left transition-colors duration-200 cursor-pointer ${cellBorderClasses} ${
                    isActive
                      ? 'bg-background/95 dark:bg-white/[0.04]'
                      : 'hover:bg-background/55 dark:hover:bg-white/[0.02]'
                  }`}
                >
                  {/* Top Progress Segment */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-[3px] transition-colors duration-300 ${
                      isActive
                        ? 'bg-ember'
                        : isCompleted
                          ? 'bg-primary'
                          : 'bg-transparent'
                    }`}
                  />

                  <span className="block w-full">
                    <span className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[11px] font-semibold tabular-nums tracking-wider ${
                          isActive || isCompleted ? 'text-primary' : 'text-muted'
                        }`}
                      >
                        0{idx + 1}
                      </span>

                      {isCompleted ? (
                        <span
                          aria-hidden="true"
                          className="grid h-5 w-5 place-items-center rounded-full bg-primary text-background"
                        >
                          <Check className="w-3 h-3" />
                        </span>
                      ) : isActive ? (
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-primary font-semibold">
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-ember"
                          />
                          <span>Focus</span>
                        </span>
                      ) : (
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full border border-border"
                        />
                      )}
                    </span>

                    <span className="mt-4 block text-[17px] font-semibold tracking-[-0.018em] text-primary leading-snug">
                      {st.title}
                    </span>

                    <span
                      className={`mt-2 block text-[13.5px] leading-[1.52] ${
                        isActive ? 'text-primary/85' : 'text-secondary'
                      }`}
                    >
                      {st.desc}
                    </span>
                  </span>

                  <span className="mt-5 pt-3.5 border-t border-border-subtle/80 w-full flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                      Output
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] transition-colors duration-200 ${
                        isActive
                          ? 'bg-primary text-background font-medium'
                          : 'bg-background border border-border-subtle text-primary'
                      }`}
                    >
                      {st.deliverable}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 02 · Asymmetric Bento Pair: Course Weekly Pace + Internship Evaluation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left (6 cols · Light Surface): Course Weekly Pace */}
          <div className="lg:col-span-6 rounded-[24px] sm:rounded-[28px] bg-surface border border-border-subtle p-5 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted">
                    26-week course cadence
                  </p>
                  <h3 className="mt-1 text-[20px] sm:text-[22px] font-semibold tracking-[-0.022em] text-primary">
                    Course weekly pace
                  </h3>
                </div>

                <div className="text-right shrink-0">
                  <span className="block text-[26px] sm:text-[30px] font-semibold tracking-[-0.03em] text-primary tabular-nums leading-none">
                    9–10
                  </span>
                  <span className="mt-1 block font-mono text-[10.5px] uppercase tracking-wider text-muted">
                    hrs / week
                  </span>
                </div>
              </div>

              {/* Proportional Weekly Time Split Bar */}
              <div
                className="mt-5 flex h-2.5 w-full rounded-full overflow-hidden gap-1"
                role="group"
                aria-label="Weekly hour allocation by phase"
              >
                {WEEKLY_RHYTHM.map((item, idx) => {
                  const selected = activeRhythm === idx;
                  const hrs = RHYTHM_HOURS[idx] ?? 2;
                  return (
                    <button
                      key={item.phase}
                      type="button"
                      aria-label={`${item.phase}: ${item.day}`}
                      aria-pressed={selected}
                      onClick={() => setActiveRhythm(idx)}
                      onMouseEnter={() => setActiveRhythm(idx)}
                      style={{ width: `${(hrs / RHYTHM_TOTAL_HOURS) * 100}%` }}
                      className={`h-full rounded-full transition-colors duration-200 cursor-pointer ${
                        selected
                          ? 'bg-ember'
                          : 'bg-primary/20 hover:bg-primary/40'
                      }`}
                    />
                  );
                })}
              </div>

              {/* 4 Scannable Cadence Rows */}
              <div className="mt-4 space-y-2">
                {WEEKLY_RHYTHM.map((w, idx) => {
                  const selected = activeRhythm === idx;
                  return (
                    <button
                      key={w.phase}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setActiveRhythm(idx)}
                      onMouseEnter={() => setActiveRhythm(idx)}
                      onFocus={() => setActiveRhythm(idx)}
                      className={`w-full text-left rounded-2xl border p-3.5 transition-colors duration-200 cursor-pointer ${
                        selected
                          ? 'bg-background border-border'
                          : 'bg-transparent border-transparent hover:bg-background/60 hover:border-border-subtle'
                      }`}
                    >
                      <span className="flex items-center justify-between gap-2">
                        <span className="flex items-center gap-2 min-w-0">
                          <span
                            aria-hidden="true"
                            className={`h-2 w-2 rounded-full shrink-0 transition-colors ${
                              selected ? 'bg-ember' : 'bg-border'
                            }`}
                          />
                          <span className="text-[14.5px] font-semibold text-primary">
                            {w.phase}
                          </span>
                        </span>

                        <span
                          className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] tabular-nums shrink-0 transition-colors ${
                            selected
                              ? 'bg-primary text-background font-medium'
                              : 'bg-background border border-border-subtle text-muted'
                          }`}
                        >
                          {w.day}
                        </span>
                      </span>

                      <span
                        className={`mt-1.5 block pl-4 text-[13px] leading-[1.46] ${
                          selected ? 'text-primary/85' : 'text-secondary'
                        }`}
                      >
                        {w.detail}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right (6 cols · Dark Anchor Surface): Internship Evaluation Rubric */}
          <div className="lg:col-span-6 rounded-[24px] sm:rounded-[28px] surface-space lift-dark border border-white/10 p-5 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-secondary">
                    Mentor assessment rubric
                  </p>
                  <h3 className="mt-1 text-[20px] sm:text-[22px] font-semibold tracking-[-0.022em] text-primary">
                    Internship evaluation
                  </h3>
                </div>

                <div className="text-right shrink-0">
                  <span className="block text-[26px] sm:text-[30px] font-semibold tracking-[-0.03em] text-primary tabular-nums leading-none">
                    100%
                  </span>
                  <span className="mt-1 block font-mono text-[10.5px] uppercase tracking-wider text-secondary">
                    5 criteria
                  </span>
                </div>
              </div>

              {/* Proportional 100% Stacked Composition Strip */}
              <div
                className="mt-5 flex h-2.5 w-full rounded-full overflow-hidden gap-1"
                role="group"
                aria-label="Evaluation weight split totaling 100%"
              >
                {INTERNSHIP_EVALUATION.map((ev, idx) => {
                  const highlighted = activeEval === idx;
                  return (
                    <button
                      key={ev.label}
                      type="button"
                      aria-label={`${ev.label}: ${ev.weight}%`}
                      aria-pressed={highlighted}
                      onClick={() => setActiveEval(idx)}
                      onMouseEnter={() => setActiveEval(idx)}
                      style={{ width: `${ev.weight}%` }}
                      className={`h-full rounded-full transition-colors duration-200 cursor-pointer ${
                        highlighted
                          ? 'bg-ember'
                          : 'bg-white/25 hover:bg-white/45'
                      }`}
                    />
                  );
                })}
              </div>

              {/* 5 Weighted Criterion Bars */}
              <ul className="mt-4 space-y-2">
                {INTERNSHIP_EVALUATION.map((ev, idx) => {
                  const highlighted = activeEval === idx;
                  return (
                    <li key={ev.label}>
                      <button
                        type="button"
                        aria-pressed={highlighted}
                        onClick={() => setActiveEval(idx)}
                        onMouseEnter={() => setActiveEval(idx)}
                        onFocus={() => setActiveEval(idx)}
                        className={`w-full text-left rounded-2xl px-3.5 py-2.5 transition-colors duration-150 cursor-pointer ${
                          highlighted ? 'bg-white/[0.08]' : 'hover:bg-white/[0.04]'
                        }`}
                      >
                        <span className="flex items-center justify-between gap-3 mb-2">
                          <span className="flex items-center gap-2.5 min-w-0">
                            <span className="font-mono text-[10.5px] text-muted tabular-nums shrink-0">
                              0{idx + 1}
                            </span>
                            <span
                              className={`text-[13.5px] sm:text-[14px] font-medium truncate ${
                                highlighted ? 'text-primary' : 'text-primary/85'
                              }`}
                            >
                              {ev.label}
                            </span>
                          </span>

                          <span
                            className={`font-mono text-[12px] font-semibold tabular-nums shrink-0 transition-colors ${
                              highlighted ? 'text-ember' : 'text-primary'
                            }`}
                          >
                            {ev.weight}%
                          </span>
                        </span>

                        <span className="block h-1.5 w-full rounded-full bg-white/[0.09] overflow-hidden">
                          <motion.span
                            initial={{ scaleX: reduceMotion ? ev.weight / 100 : 0 }}
                            whileInView={{ scaleX: ev.weight / 100 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                              duration: reduceMotion ? 0 : 0.45,
                              delay: reduceMotion ? 0 : idx * 0.05,
                              ease: EASE_OUT,
                            }}
                            style={{ width: '100%' }}
                            className={`block h-full origin-left rounded-full transition-colors duration-150 ${
                              highlighted ? 'bg-ember' : 'bg-white/80'
                            }`}
                          />
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <p className="mt-5 pt-4 border-t border-white/10 text-[12.5px] text-secondary leading-snug">
              Mentor evaluation and final handover are completed across stages 01–04 before
              certification sign-off.
            </p>
          </div>
        </div>

        {/* 03 · Certification Issuance Pipeline (bridges straight into #verify) */}
        <div className="rounded-[22px] sm:rounded-[24px] bg-surface border border-border-subtle p-4 sm:p-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
            <div className="inline-flex items-center gap-2 shrink-0">
              <ShieldCheck className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
                Certification flow
              </span>
            </div>

            <ol className="grid grid-cols-2 md:flex md:items-stretch gap-2 flex-1">
              {CERTIFICATE_ISSUANCE_FLOW.map((step, idx) => {
                const isVerifyStep = idx === CERTIFICATE_ISSUANCE_FLOW.length - 1;
                if (isVerifyStep) {
                  return (
                    <li key={step} className="col-span-2 md:col-span-1 md:flex-1">
                      <button
                        type="button"
                        onClick={onJumpToVerify}
                        className="tap w-full h-full rounded-xl bg-primary text-background px-3 md:px-2.5 lg:px-3.5 py-2.5 flex items-center justify-between gap-2 hover:opacity-90 transition-opacity cursor-pointer"
                      >
                        <span className="flex items-center gap-1.5 lg:gap-2 min-w-0">
                          <span className="font-mono text-[10px] text-background/65 tabular-nums shrink-0">
                            0{idx + 1}
                          </span>
                          <span className="text-[12.5px] md:text-[12px] lg:text-[12.5px] font-semibold whitespace-nowrap">
                            {step}
                          </span>
                        </span>
                        <ArrowDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </button>
                    </li>
                  );
                }

                return (
                  <li
                    key={step}
                    className="md:flex-auto rounded-xl bg-background/90 border border-border-subtle px-3 md:px-2.5 lg:px-3 py-2.5 flex items-center justify-between gap-2"
                  >
                    <span className="flex items-center gap-1.5 lg:gap-2 min-w-0">
                      <span className="font-mono text-[10px] text-muted tabular-nums shrink-0">
                        0{idx + 1}
                      </span>
                      <span className="text-[12.5px] md:text-[12px] lg:text-[12.5px] font-medium text-primary leading-tight md:whitespace-nowrap">
                        {step}
                      </span>
                    </span>
                    <ArrowRight
                      className="w-3 h-3 text-muted shrink-0 hidden md:block"
                      aria-hidden="true"
                    />
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
