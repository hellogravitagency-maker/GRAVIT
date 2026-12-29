import { useId, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Award,
  CheckCircle2,
  Clock,
  FileCheck2,
  GitMerge,
  GraduationCap,
  QrCode,
  ShieldCheck,
} from 'lucide-react';
import { WEEKLY_RHYTHM } from '../../config/internships';
import { Tilt } from '../ui/Interactive';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const PILL_SPRING = { type: 'spring' as const, duration: 0.36, bounce: 0.14 };

interface StudentArtifactsBentoProps {
  onJumpToVerify: () => void;
}

export default function StudentArtifactsBento({ onJumpToVerify }: StudentArtifactsBentoProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const reduceMotion = useReducedMotion();
  const uid = useId();
  const activeBeat = WEEKLY_RHYTHM[activeIdx] ?? WEEKLY_RHYTHM[0];

  return (
    <section
      id="student-outcomes"
      aria-labelledby="outcomes-heading"
      className="bg-background py-16 sm:py-24 px-4 sm:px-6 md:px-10 lg:px-16 scroll-mt-24"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="eyebrow mb-2">Dual certification &amp; outcomes</p>
          <h2 id="outcomes-heading" className="display-section text-primary">
            What you actually leave with.
          </h2>
          <p className="mt-3 text-[15px] sm:text-[17px] text-secondary leading-[1.48]">
            Every 6-month course pairs 12 mini projects, a deployed final capstone, and a
            mentor-led internship track—culminating in two QR-verifiable certificates.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
          {/* Tile 1 (7 cols · Dark Anchor): Dual Certificates + QR Registry */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="md:col-span-7"
          >
            <Tilt max={2.5} className="h-full">
              <div className="surface-space lift-dark intern-sheen h-full rounded-[26px] sm:rounded-[30px] border border-white/10 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.08] px-3 py-1 font-mono text-[11px] text-white/85">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                      <span>Two Certificates · Live D1 Registry</span>
                    </span>
                    <span className="font-mono text-[11px] text-white/50">
                      Unique ID + QR Proof
                    </span>
                  </div>

                  <h3 className="mt-5 text-[24px] sm:text-[28px] font-semibold tracking-[-0.024em] text-white">
                    One for the course. One for the internship.
                  </h3>
                  <p className="mt-2 text-[14.5px] sm:text-[15.5px] leading-[1.5] text-white/70 max-w-[54ch]">
                    Each certificate carries the learner&apos;s name, program, dates, an authorised
                    signature, and a unique Credential ID recruiters can verify in real time.
                  </p>

                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                      <div className="flex items-center gap-2 text-white">
                        <Award className="w-4 h-4 text-ember shrink-0" aria-hidden="true" />
                        <span className="text-[13.5px] font-semibold">Course Completion</span>
                      </div>
                      <p className="mt-1.5 text-[12px] leading-relaxed text-white/65">
                        Attendance, required mini projects, final project rubric pass, and live demo.
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                      <div className="flex items-center gap-2 text-white">
                        <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                        <span className="text-[13.5px] font-semibold">Internship Completion</span>
                      </div>
                      <p className="mt-1.5 text-[12px] leading-relaxed text-white/65">
                        Participation, assigned tasks &amp; team project, evaluation rubric, and handover.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Coded Interactive Certificate Artifact Stage */}
                <div className="mt-6 rounded-2xl border border-white/12 bg-black/45 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex -space-x-2.5 shrink-0">
                      <img
                        src="/assets/certificates/python-development.png"
                        alt=""
                        aria-hidden="true"
                        width={42}
                        height={42}
                        className="h-11 w-11 rounded-xl bg-white/[0.07] p-1 border border-white/15 object-contain"
                      />
                      <img
                        src="/assets/certificates/gen-ai-agents.png"
                        alt=""
                        aria-hidden="true"
                        width={42}
                        height={42}
                        className="h-11 w-11 rounded-xl bg-white/[0.07] p-1 border border-white/15 object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-emerald-400">
                        Verification URL Format
                      </div>
                      <div className="mt-0.5 font-mono text-[12.5px] sm:text-[13px] text-white truncate">
                        GRV-INT-2026-XXXXXX
                      </div>
                      <div className="text-[11.5px] text-white/55 truncate">
                        gravit.agency/verify/&#123;certificate_id&#125;
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                    <div className="relative h-12 w-12 rounded-lg bg-white p-1.5 flex items-center justify-center overflow-hidden shrink-0">
                      <QrCode className="w-8 h-8 text-zinc-900" aria-hidden="true" />
                      <span
                        aria-hidden="true"
                        className="intern-scan-beam pointer-events-none absolute inset-x-0.5 top-0.5 h-0.5 bg-ember"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={onJumpToVerify}
                      className="tap rounded-full bg-white text-black px-4 py-2 text-[12.5px] font-medium hover:bg-white/90 transition-colors cursor-pointer shrink-0"
                    >
                      Open verifier
                    </button>
                  </div>
                </div>
              </div>
            </Tilt>
          </motion.div>

          {/* Tile 2 (5 cols): Academic NOC & Portfolio Evidence */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.55, delay: 0.06, ease: EASE }}
            className="md:col-span-5"
          >
            <div className="h-full rounded-[26px] sm:rounded-[30px] bg-surface border border-border-subtle p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="grid h-10 w-10 place-items-center rounded-2xl bg-background border border-border-subtle text-primary">
                    <GraduationCap className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-ember/10 px-2.5 py-1 font-mono text-[10.5px] font-medium text-primary">
                    College NOC Ready
                  </span>
                </div>

                <h3 className="mt-5 text-[22px] sm:text-[25px] font-semibold tracking-[-0.022em] text-primary">
                  Mapped to your university roll number.
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.5] text-secondary">
                  Designed for semester credit, project evaluations, and career readiness—every
                  record aligns with your official institution details.
                </p>
              </div>

              <ul className="mt-6 space-y-2">
                {[
                  { label: 'Institution & Roll No.', tag: 'Verified at entry' },
                  { label: '12 GitHub Mini Projects', tag: 'README + live output' },
                  { label: '1 Final Capstone Product', tag: '4 options / custom' },
                  { label: 'Career Readiness Kit', tag: 'Résumé + mock prep' },
                ].map((row) => (
                  <li
                    key={row.label}
                    className="flex items-center justify-between gap-3 rounded-xl bg-background/80 dark:bg-white/[0.04] border border-border-subtle px-3.5 py-2.5 text-[13px]"
                  >
                    <span className="flex items-center gap-2 font-medium text-primary truncate">
                      <FileCheck2 className="w-4 h-4 text-ember shrink-0" aria-hidden="true" />
                      <span className="truncate">{row.label}</span>
                    </span>
                    <span className="font-mono text-[11px] text-muted shrink-0">{row.tag}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Tile 3 (5 cols): Senior Engineering PR Review */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
            className="md:col-span-5"
          >
            <div className="h-full rounded-[26px] sm:rounded-[30px] bg-surface border border-border-subtle p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="grid h-10 w-10 place-items-center rounded-2xl bg-background border border-border-subtle text-primary">
                    <GitMerge className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[11px] text-muted">Build Loop</span>
                </div>

                <h3 className="mt-5 text-[22px] sm:text-[25px] font-semibold tracking-[-0.022em] text-primary">
                  Brief to Publish on every project.
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.5] text-secondary">
                  Instead of passive videos, every module follows a repeatable engineering build
                  loop reviewed directly by mentors on GitHub.
                </p>
              </div>

              <div className="mt-6 rounded-2xl bg-background border border-border-subtle p-4">
                <div className="flex items-center justify-between text-[11px] font-mono text-muted pb-2.5 border-b border-border-subtle">
                  <span>PR #12 · feat/final-capstone</span>
                  <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Reviewed</span>
                  </span>
                </div>
                <p className="mt-3 text-[13px] leading-snug text-primary">
                  &ldquo;Working features, clean tests, README setup steps, and live URL verified.
                  Cleared for demo day.&rdquo;
                </p>
                <p className="mt-2 font-mono text-[10.5px] text-muted">
                  Sample mentor feedback · Brief → Design → Build → Test → Review → Publish
                </p>
              </div>
            </div>
          </motion.div>

          {/* Tile 4 (7 cols): Interactive Weekly 9-10hr Rhythm (from PDF p.4) */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.55, delay: 0.12, ease: EASE }}
            className="md:col-span-7"
          >
            <div className="h-full rounded-[26px] sm:rounded-[30px] bg-surface border border-border-subtle p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                    <Clock className="w-3.5 h-3.5 text-ember" aria-hidden="true" />
                    <span>Weekly Rhythm · 9–10 Hours / Week</span>
                  </span>
                  <span className="font-mono text-[11px] text-secondary">
                    Flexible around college timetables
                  </span>
                </div>

                <h3 className="mt-4 text-[22px] sm:text-[26px] font-semibold tracking-[-0.022em] text-primary">
                  How a single course week runs.
                </h3>
                <p className="mt-2 text-[14.5px] sm:text-[15.5px] leading-[1.5] text-secondary max-w-[54ch]">
                  Every brochure follows a steady cadence across 24 guided weeks so you absorb the
                  concept, practise in a lab, build a real project, and review with a mentor.
                </p>
              </div>

              <div className="mt-6">
                <div
                  className="grid grid-cols-2 sm:grid-cols-4 gap-2"
                  role="tablist"
                  aria-label="Weekly course cadence"
                >
                  {WEEKLY_RHYTHM.map((beat, idx) => {
                    const selected = idx === activeIdx;
                    return (
                      <button
                        key={beat.phase}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveIdx(idx)}
                        className={`relative text-left rounded-2xl p-3.5 border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember ${
                          selected
                            ? 'border-primary/30 text-background'
                            : 'border-border-subtle bg-background/70 dark:bg-white/[0.03] text-primary hover:bg-background'
                        }`}
                      >
                        {selected && (
                          <motion.span
                            layoutId={`weekly-beat-pill-${uid}`}
                            transition={reduceMotion ? { duration: 0 } : PILL_SPRING}
                            className="absolute inset-0 rounded-2xl bg-primary"
                            aria-hidden="true"
                          />
                        )}
                        <div className="relative z-10">
                          <span
                            className={`block font-mono text-[10.5px] uppercase tracking-wider ${
                              selected ? 'text-background/70' : 'text-muted'
                            }`}
                          >
                            {beat.day}
                          </span>
                          <span className="mt-1 block text-[14px] font-semibold tracking-tight">
                            {beat.phase}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-3 rounded-2xl bg-background border border-border-subtle px-4 py-3.5 min-h-[68px] flex items-center">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activeBeat.phase}
                      initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                      transition={{ duration: reduceMotion ? 0 : 0.18, ease: EASE }}
                      className="flex items-start gap-3"
                    >
                      <span className="mt-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ember shrink-0">
                        {activeBeat.day}
                      </span>
                      <p className="text-[13.5px] sm:text-[14px] leading-snug text-secondary">
                        <strong className="font-semibold text-primary">{activeBeat.phase}:</strong>{' '}
                        {activeBeat.detail}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
