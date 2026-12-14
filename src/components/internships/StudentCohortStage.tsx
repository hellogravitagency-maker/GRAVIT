import React, { useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { INTERNSHIP_TRACKS, TRACK_CATEGORIES, type TrackCategory } from '../../config/internships';

type DomainCategory = Exclude<TrackCategory, 'All'>;

const DOMAIN_CATEGORIES = TRACK_CATEGORIES.filter(
  (cat): cat is DomainCategory => cat !== 'All'
);

const FEATURED_TRACK_SLUGS: Record<DomainCategory, string> = {
  Engineering: 'full-stack-development',
  'AI & Data': 'gen-ai-agents',
  'Design & Growth': 'ui-ux-design',
  'Cloud & Security': 'cloud-devops',
};

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
const PILL_SPRING = { type: 'spring' as const, duration: 0.4, bounce: 0.14 };

interface StudentCohortStageProps {
  onExploreCategory: (category: DomainCategory) => void;
}

export default function StudentCohortStage({ onExploreCategory }: StudentCohortStageProps) {
  const [activeDomain, setActiveDomain] = useState<DomainCategory>('Engineering');
  const reduceMotion = useReducedMotion();
  const uid = useId();
  const tabsRef = useRef<Array<HTMLButtonElement | null>>([]);

  const domainTracks = INTERNSHIP_TRACKS.filter((t) => t.category === activeDomain);
  const featuredTrack =
    domainTracks.find((t) => t.slug === FEATURED_TRACK_SLUGS[activeDomain]) ?? domainTracks[0];

  if (!featuredTrack) return null;

  const activeIndex = DOMAIN_CATEGORIES.indexOf(activeDomain);

  const handleTabKeyDown = (e: React.KeyboardEvent) => {
    let nextIndex = activeIndex;
    if (e.key === 'ArrowRight') nextIndex = (activeIndex + 1) % DOMAIN_CATEGORIES.length;
    else if (e.key === 'ArrowLeft')
      nextIndex = (activeIndex - 1 + DOMAIN_CATEGORIES.length) % DOMAIN_CATEGORIES.length;
    else if (e.key === 'Home') nextIndex = 0;
    else if (e.key === 'End') nextIndex = DOMAIN_CATEGORIES.length - 1;
    else return;

    e.preventDefault();
    setActiveDomain(DOMAIN_CATEGORIES[nextIndex]);
    tabsRef.current[nextIndex]?.focus();
  };

  return (
    <div className="mx-auto max-w-[1120px] rounded-[24px] sm:rounded-[32px] bg-surface border border-border-subtle p-5 sm:p-8 lg:p-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
        {/* Left: Domain Selection & Student Development Context */}
        <div className="lg:col-span-5 flex flex-col min-w-0">
          <p className="eyebrow">Inside a cohort</p>
          <h2 className="mt-2 text-[24px] sm:text-[30px] font-semibold leading-[1.15] tracking-[-0.024em] text-primary">
            Practice over passive video.
          </h2>
          <p className="mt-3 text-[15px] leading-[1.52] text-secondary max-w-[40ch]">
            Select a discipline to preview what students actually build, ship, and review with
            GRAVIT mentors each week.
          </p>

          <div className="mt-6">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted mb-2.5">
              Choose a domain
            </p>
            <div
              role="tablist"
              aria-label="Preview student internship domains"
              onKeyDown={handleTabKeyDown}
              className="flex flex-wrap gap-1.5 sm:gap-2"
            >
              {DOMAIN_CATEGORIES.map((domain, idx) => {
                const selected = domain === activeDomain;
                return (
                  <button
                    key={domain}
                    ref={(el) => {
                      tabsRef.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls={`cohort-stage-panel-${uid}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveDomain(domain)}
                    className={`relative min-h-[38px] rounded-full px-3.5 py-1.5 text-[13px] font-medium tracking-[-0.01em] transition-colors duration-200 cursor-pointer active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember ${
                      selected
                        ? 'text-background'
                        : 'text-secondary hover:text-primary bg-black/[0.045] hover:bg-black/[0.08] dark:bg-white/[0.06] dark:hover:bg-white/[0.11]'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId={`cohort-domain-pill-${uid}`}
                        transition={reduceMotion ? { duration: 0 } : PILL_SPRING}
                        className="absolute inset-0 rounded-full bg-primary"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{domain}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-border-subtle flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onExploreCategory(activeDomain)}
              className="link-chevron text-[15px] cursor-pointer min-h-[40px]"
            >
              Browse {domainTracks.length} {activeDomain} tracks
            </button>
          </div>
        </div>

        {/* Right: Clean Dark Studio Sprint Preview */}
        <div className="lg:col-span-7 min-w-0">
          <div
            id={`cohort-stage-panel-${uid}`}
            role="tabpanel"
            aria-label={`${activeDomain} cohort preview`}
            className="surface-space lift-dark rounded-[20px] sm:rounded-[24px] p-5 sm:p-7 ring-1 ring-black/10 dark:ring-white/14"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={featuredTrack.slug}
                initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: reduceMotion ? 0 : 0.22, ease: EASE_OUT }}
              >
                {/* Top Telemetry Strip */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/[0.07] px-3 py-1 ring-1 ring-white/10">
                    <span className="h-1.5 w-1.5 rounded-full bg-ember" aria-hidden="true" />
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-white/85">
                      {featuredTrack.code} · Sample Track
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-white/60">
                    {featuredTrack.duration} · {featuredTrack.mode}
                  </span>
                </div>

                {/* Track Heading & Summary */}
                <h3 className="mt-5 text-[22px] sm:text-[26px] font-semibold leading-tight tracking-[-0.024em] text-white">
                  {featuredTrack.title}
                </h3>
                <p className="mt-2 text-[14px] sm:text-[15px] leading-[1.52] text-white/70 max-w-[54ch]">
                  {featuredTrack.summary}
                </p>

                {/* Concrete Student Deliverables */}
                <div className="mt-5 pt-5 border-t border-white/10">
                  <p className="text-[12px] font-semibold text-white/60 mb-3">
                    Weekly sprint deliverables
                  </p>
                  <ul className="space-y-2.5">
                    {featuredTrack.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-[13.5px] sm:text-[14px] leading-snug text-white/90"
                      >
                        <CheckCircle2
                          className="w-4 h-4 mt-0.5 shrink-0 text-emerald-400"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack + Direct Track Apply */}
                <div className="mt-5 pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <ul className="flex flex-wrap gap-1.5" aria-label="Featured track stack">
                    {featuredTrack.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md bg-white/[0.07] px-2.5 py-1 font-mono text-[11px] text-white/75"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={`/internships/apply/${featuredTrack.slug}`}
                    className="tap inline-flex items-center justify-center gap-1.5 rounded-full bg-white text-black px-4 py-2 text-[13px] font-medium hover:bg-white/90 transition-colors shrink-0 min-h-[38px]"
                  >
                    <span>Apply in track</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>

                {/* Quiet Outcome Footer */}
                <div className="mt-4 flex items-center gap-2 text-[12px] text-white/55">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0 text-white/60" aria-hidden="true" />
                  <span>
                    Includes senior code review and QR-verified credential tied to your roll number.
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
