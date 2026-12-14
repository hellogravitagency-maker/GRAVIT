import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, CheckCircle2, Sparkles, Terminal } from 'lucide-react';
import SEO from '../components/SEO';
import { Logo } from '../components/Logo';
import Badge from '../components/ui/Badge';
import { Expandable } from '../components/ui/Interactive';
import CertificateVerifier from '../components/internships/CertificateVerifier';
import StudentArtifactsBento from '../components/internships/StudentArtifactsBento';
import { generateBreadcrumbSchema } from '../lib/seo';
import { whatsappLink } from '../config/products';
import {
  INTERNSHIP_FAQ,
  INTERNSHIP_TRACKS,
  PROGRAM_METRICS,
  PROGRAM_STAGES,
  TRACK_CATEGORIES,
  type InternshipTrack,
  type TrackCategory,
} from '../config/internships';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const PILL_SPRING = { type: 'spring' as const, duration: 0.36, bounce: 0.14 };
const DOMAIN_CATEGORIES = TRACK_CATEGORIES.filter(
  (category): category is Exclude<TrackCategory, 'All'> => category !== 'All'
);

function TrackCardContent({ track }: { track: InternshipTrack }) {
  return (
    <>
      <div>
        <div className="flex items-start justify-between gap-4">
          <div className="h-14 w-14 rounded-2xl bg-background/80 dark:bg-white/[0.05] border border-border-subtle p-2 flex items-center justify-center shrink-0">
            <img
              src={track.icon}
              alt=""
              aria-hidden="true"
              width={48}
              height={48}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          </div>
          <div className="text-right">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted tracking-wider">
              {track.code}
            </span>
            <span className="mt-1 block rounded-full bg-background/80 dark:bg-white/[0.06] border border-border-subtle px-2.5 py-0.5 text-[11.5px] font-medium text-secondary">
              {track.duration} · {track.mode}
            </span>
          </div>
        </div>

        <h3 className="mt-5 text-[20px] sm:text-[21px] font-semibold leading-tight tracking-[-0.022em] text-primary">
          {track.title}
        </h3>

        <p className="mt-2 text-[14.5px] leading-[1.5] text-secondary">{track.summary}</p>

        {/* Concrete Deliverable Highlight */}
        <div className="mt-4 rounded-xl bg-background/70 dark:bg-white/[0.035] border border-border-subtle px-3 py-2.5 flex items-start gap-2">
          <CheckCircle2
            className="w-3.5 h-3.5 mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400"
            aria-hidden="true"
          />
          <span className="text-[12.5px] leading-snug text-primary/90">
            <span className="font-mono text-[10.5px] uppercase tracking-wider text-muted mr-1.5">
              Ships:
            </span>
            {track.sprintOutcome}
          </span>
        </div>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Track stack">
          {track.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full bg-background/70 dark:bg-white/[0.06] border border-border-subtle px-2.5 py-0.5 font-mono text-[11px] text-secondary"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 pt-3 border-t border-border-subtle">
        <Link
          to={`/internships/apply/${track.slug}`}
          className="tap group/btn w-full inline-flex items-center justify-between py-1 min-h-[44px] text-[14px] font-medium text-primary transition-colors"
        >
          <span className="group-hover/btn:underline underline-offset-4">Apply for track</span>
          <ArrowRight
            size={15}
            className="text-secondary transition-transform group-hover/btn:translate-x-1 group-hover/btn:text-primary motion-reduce:transition-none motion-reduce:group-hover/btn:translate-x-0"
            aria-hidden="true"
          />
        </Link>
      </div>
    </>
  );
}

interface InternshipsProps {
  mode?: 'internships' | 'verify';
}

export default function Internships({ mode = 'internships' }: InternshipsProps) {
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState<TrackCategory>('All');
  const reduceMotion = useReducedMotion();
  const filterId = useId();
  const filterTabsRef = useRef<Array<HTMLButtonElement | null>>([]);

  const isVerifyMode = mode === 'verify';
  const hasUrlCertId = Boolean(searchParams.get('id') || searchParams.get('cert'));

  // Scroll to #verify when arriving via QR code (?id=...) or #verify / #tracks hash
  useEffect(() => {
    const targetId =
      hasUrlCertId && !isVerifyMode
        ? 'verify'
        : location.hash
          ? location.hash.replace('#', '')
          : null;

    if (!targetId) return;

    const timer = window.setTimeout(() => {
      const el = document.getElementById(targetId);
      if (!el) return;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }, 140);

    return () => window.clearTimeout(timer);
  }, [hasUrlCertId, isVerifyMode, location.hash]);

  const filteredTracks = useMemo(() => {
    if (activeCategory === 'All') return INTERNSHIP_TRACKS;
    return INTERNSHIP_TRACKS.filter((t) => t.category === activeCategory);
  }, [activeCategory]);

  const categoryCounts = useMemo(() => {
    const counts = Object.fromEntries(
      TRACK_CATEGORIES.map((category) => [category, 0])
    ) as Record<TrackCategory, number>;
    counts.All = INTERNSHIP_TRACKS.length;
    for (const track of INTERNSHIP_TRACKS) {
      counts[track.category] += 1;
    }
    return counts;
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  };

  const handleFilterKeyDown = (e: React.KeyboardEvent) => {
    const currentIdx = TRACK_CATEGORIES.indexOf(activeCategory);
    let nextIdx = currentIdx;
    if (e.key === 'ArrowRight') nextIdx = (currentIdx + 1) % TRACK_CATEGORIES.length;
    else if (e.key === 'ArrowLeft')
      nextIdx = (currentIdx - 1 + TRACK_CATEGORIES.length) % TRACK_CATEGORIES.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = TRACK_CATEGORIES.length - 1;
    else return;

    e.preventDefault();
    setActiveCategory(TRACK_CATEGORIES[nextIdx]);
    filterTabsRef.current[nextIdx]?.focus();
  };

  const breadcrumbs = generateBreadcrumbSchema([
    { name: 'Home', item: '/' },
    {
      name: isVerifyMode ? 'Verify Credential' : 'Internships',
      item: isVerifyMode ? '/verify' : '/internships',
    },
  ]);

  const verificationSection = (
    <section
      id="verify"
      aria-labelledby="verify-heading"
      className={
        isVerifyMode
          ? 'bg-background pt-28 sm:pt-36 md:pt-40 pb-16 sm:pb-24 px-4 sm:px-6 md:px-10 lg:px-16 scroll-mt-24'
          : 'bg-background py-16 sm:py-24 md:py-28 px-4 sm:px-6 md:px-10 lg:px-16 scroll-mt-24'
      }
    >
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="rounded-[28px] sm:rounded-[36px] bg-surface border border-border-subtle px-5 py-10 sm:px-10 sm:py-14 md:px-14 md:py-16"
        >
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <div className="inline-flex items-center gap-2 mb-3">
              <Badge variant="ember" dot>
                Digital Proof Registry
              </Badge>
            </div>
            {isVerifyMode ? (
              <h1 id="verify-heading" className="display-hero text-primary">
                Verify Student <span className="text-secondary">Credential.</span>
              </h1>
            ) : (
              <h2 id="verify-heading" className="display-section text-primary">
                Verify Student <span className="text-secondary">Credential.</span>
              </h2>
            )}
            <p className="text-lead mt-4">
              Scan the QR code on any GRAVIT internship certificate or enter its Credential ID to
              validate authenticity, roll number, and cohort dates.
            </p>
          </div>

          <CertificateVerifier autoFocus={isVerifyMode} />
        </motion.div>
      </div>
    </section>
  );

  const tracksSection = (
    <section
      id="tracks"
      aria-labelledby="tracks-heading"
      className="surface-canvas overflow-x-clip py-16 sm:py-24 px-4 sm:px-6 md:px-10 lg:px-16 scroll-mt-24"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-xl">
            <p className="eyebrow mb-2">Open cohorts · 12 domains</p>
            <h2 id="tracks-heading" className="display-section text-primary">
              Choose your track.
            </h2>
            <p className="mt-3 text-[15px] sm:text-[17px] text-secondary leading-[1.47]">
              Each track pairs weekly engineering sprints with senior code reviews and issues a
              course-specific credential linked to your college roll number.
            </p>
          </div>

          {/* Animated Category Filters */}
          <div
            role="tablist"
            aria-label="Filter internship tracks by domain"
            onKeyDown={handleFilterKeyDown}
            className="flex flex-wrap gap-2 xl:shrink-0"
          >
            {TRACK_CATEGORIES.map((category, idx) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  ref={(el) => {
                    filterTabsRef.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  tabIndex={active ? 0 : -1}
                  onClick={() => setActiveCategory(category)}
                  className={`relative tap inline-flex items-center gap-2 rounded-full px-4 py-2 min-h-[40px] text-[13px] font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember ${
                    active
                      ? 'text-background'
                      : 'bg-surface text-secondary border border-border-subtle hover:text-primary hover:bg-surface-hover'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId={`tracks-filter-pill-${filterId}`}
                      transition={reduceMotion ? { duration: 0 } : PILL_SPRING}
                      className="absolute inset-0 rounded-full bg-primary"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-2">
                    {active && (
                      <span className="h-1.5 w-1.5 rounded-full bg-ember" aria-hidden="true" />
                    )}
                    <span>{category}</span>
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        active ? 'text-background/70' : 'text-muted'
                      }`}
                    >
                      {categoryCounts[category]}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile: 4 Horizontal-Scrolling Domain Rows */}
        <div className="md:hidden flex flex-col gap-8">
          {DOMAIN_CATEGORIES.filter(
            (category) => activeCategory === 'All' || activeCategory === category
          ).map((category) => {
            const rowTracks = filteredTracks.filter((track) => track.category === category);
            if (rowTracks.length === 0) return null;

            return (
              <div key={category} className="min-w-0">
                <div className="flex items-center justify-between gap-3 mb-3.5">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="h-1.5 w-1.5 rounded-full bg-ember shrink-0" aria-hidden="true" />
                    <h3 className="text-[17px] font-semibold tracking-[-0.018em] text-primary truncate">
                      {category}
                    </h3>
                    <span className="rounded-full bg-surface border border-border-subtle px-2 py-0.5 font-mono text-[10.5px] tabular-nums text-muted">
                      {rowTracks.length}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-[10.5px] uppercase tracking-wider text-muted shrink-0">
                    <span>Swipe</span>
                    <ArrowRight size={12} aria-hidden="true" />
                  </span>
                </div>

                <div
                  role="region"
                  aria-label={`${category} courses horizontal list`}
                  className="swipe-fade -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3.5 overflow-x-auto px-4 pb-1 [scrollbar-width:none]"
                >
                  {rowTracks.map((track) => (
                    <article
                      key={track.code}
                      className="intern-track-card group w-[82%] sm:w-[58%] shrink-0 snap-start flex flex-col justify-between rounded-[24px] bg-surface border border-border-subtle p-5"
                    >
                      <TrackCardContent track={track} />
                    </article>
                  ))}
                  <div aria-hidden="true" className="w-2 shrink-0" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Tablet & Desktop: Multi-Column Animated Grid */}
        <motion.div
          layout
          className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredTracks.map((track) => (
              <motion.article
                layout={!reduceMotion}
                key={track.code}
                initial={reduceMotion ? false : { opacity: 0, scale: 0.97, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                transition={{ duration: reduceMotion ? 0 : 0.22, ease: EASE }}
                className="intern-track-card group flex flex-col justify-between rounded-[24px] sm:rounded-[28px] bg-surface hover:bg-surface-hover border border-border-subtle p-6 sm:p-7"
              >
                <TrackCardContent track={track} />
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );

  return (
    <div className="w-full bg-background text-primary">
      <SEO
        title={
          isVerifyMode
            ? 'Student Credential Verification | GRAVIT'
            : 'Student Development & Internships | GRAVIT'
        }
        description="Apply for GRAVIT student development cohorts across software engineering, AI & data, cloud, cybersecurity, UI/UX design, and digital marketing, or verify student credentials instantly."
        path={isVerifyMode ? '/verify' : '/internships'}
        jsonLd={breadcrumbs}
      />

      {/* 01 · Hero or Direct Verification Lead */}
      {isVerifyMode ? (
        verificationSection
      ) : (
        <section className="bg-background pt-24 sm:pt-32 md:pt-36 pb-14 sm:pb-20 px-4 sm:px-6 md:px-10 lg:px-16 overflow-hidden">
          <div className="max-w-[1400px] mx-auto">
            <div className="max-w-3xl mx-auto text-center">
              <p className="eyebrow mb-3 sm:mb-4 inline-flex items-center justify-center gap-2 text-[14px] sm:text-[16px]">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-ember opacity-75 animate-ping motion-reduce:hidden" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-ember" />
                </span>
                <span>GRAVIT · Student Development Cohorts</span>
              </p>

              <h1 className="display-hero text-primary max-w-4xl mx-auto">
                Learn by shipping.{' '}
                <span className="text-secondary">Grow with engineers.</span>
              </h1>

              <p className="text-lead mt-5 sm:mt-6 max-w-2xl mx-auto">
                4 to 8 week cohorts across software engineering, AI systems, cloud security, and
                product design. Ship weekly builds under senior review and graduate with a
                QR-verified credential.
              </p>

              <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-7">
                <button
                  type="button"
                  onClick={() => scrollToSection('tracks')}
                  className="btn-pill-primary w-full sm:w-auto max-w-[280px] sm:max-w-none cursor-pointer"
                >
                  Explore 12 tracks
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('verify')}
                  className="link-chevron min-h-[44px] cursor-pointer"
                >
                  Verify a credential
                </button>
              </div>

              {/* Compact Spec Strip */}
              <motion.dl
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, delay: 0.06, ease: EASE }}
                className="mx-auto mt-9 sm:mt-11 grid max-w-[840px] grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-border-subtle rounded-[22px] border border-border-subtle bg-surface/80"
              >
                {PROGRAM_METRICS.map((metric, idx) => (
                  <div
                    key={metric.label}
                    className={`px-4 py-3.5 text-center ${
                      idx % 2 === 1 ? 'border-l sm:border-l-0 border-border-subtle' : ''
                    }`}
                  >
                    <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                      {metric.label}
                    </dt>
                    <dd className="mt-1 text-[14px] sm:text-[15px] font-semibold tracking-[-0.015em] text-primary">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </motion.dl>
            </div>

            {/* Student Track Ticker Marquee */}
            <div className="mt-10 sm:mt-14 mx-auto max-w-[1180px]">
              <div className="flex items-center justify-between px-1 mb-3">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted">
                  <Sparkles className="w-3 h-3 text-ember" aria-hidden="true" />
                  <span>Quick-jump to any open student track</span>
                </span>
                <span className="hidden sm:inline font-mono text-[10.5px] text-muted">
                  Hover or focus to pause
                </span>
              </div>

              <div className="marquee swipe-fade overflow-hidden py-1" aria-label="All 12 internship tracks">
                <div className="marquee-track flex w-max gap-2.5">
                  {INTERNSHIP_TRACKS.map((track) => (
                    <Link
                      key={track.code}
                      to={`/internships/apply/${track.slug}`}
                      className="tap inline-flex items-center gap-2.5 rounded-full bg-surface hover:bg-surface-hover border border-border-subtle pl-2 pr-3.5 py-1.5 text-[12.5px] font-medium text-primary transition-colors shrink-0"
                    >
                      <span className="h-6 w-6 rounded-full bg-background border border-border-subtle p-0.5 flex items-center justify-center shrink-0">
                        <img
                          src={track.icon}
                          alt=""
                          aria-hidden="true"
                          width={18}
                          height={18}
                          className="h-full w-full object-contain"
                        />
                      </span>
                      <span>{track.title}</span>
                      <span className="font-mono text-[10px] text-muted">{track.duration}</span>
                    </Link>
                  ))}
                  {INTERNSHIP_TRACKS.map((track) => (
                    <Link
                      key={`dup-${track.code}`}
                      to={`/internships/apply/${track.slug}`}
                      aria-hidden="true"
                      tabIndex={-1}
                      className="tap inline-flex items-center gap-2.5 rounded-full bg-surface hover:bg-surface-hover border border-border-subtle pl-2 pr-3.5 py-1.5 text-[12.5px] font-medium text-primary transition-colors shrink-0"
                    >
                      <span className="h-6 w-6 rounded-full bg-background border border-border-subtle p-0.5 flex items-center justify-center shrink-0">
                        <img
                          src={track.icon}
                          alt=""
                          aria-hidden="true"
                          width={18}
                          height={18}
                          className="h-full w-full object-contain"
                        />
                      </span>
                      <span>{track.title}</span>
                      <span className="font-mono text-[10px] text-muted">{track.duration}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 02 · Tracks Grid */}
      {tracksSection}

      {/* 03 · Built for Campus & Career Bento */}
      <StudentArtifactsBento onJumpToVerify={() => scrollToSection('verify')} />

      {/* 04 · Program Structure / Cohort Architecture */}
      <section
        id="structure"
        aria-labelledby="structure-heading"
        className="surface-canvas py-16 sm:py-24 px-4 sm:px-6 md:px-10 lg:px-16 scroll-mt-24"
      >
        <div className="max-w-[1080px] mx-auto">
          <div className="max-w-2xl">
            <p className="eyebrow mb-2">Student development</p>
            <h2 id="structure-heading" className="display-section text-primary">
              How the cohort runs.
            </h2>
            <p className="mt-3 text-[15px] sm:text-[17px] text-secondary leading-[1.47]">
              Structured around engineering practice rather than passive video lectures—from initial
              track matching to public credential verification.
            </p>
          </div>

          <ol className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {PROGRAM_STAGES.map((stage, i) => (
              <motion.li
                key={stage.title}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.48,
                  delay: reduceMotion ? 0 : Math.min(i, 3) * 0.06,
                  ease: EASE,
                }}
                className="rounded-[24px] bg-surface border border-border-subtle p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-background border border-border-subtle font-mono text-[11px] font-semibold tabular-nums text-primary">
                      0{i + 1}
                    </span>
                    <span className="font-mono text-[10.5px] uppercase tracking-wider text-muted">
                      Stage {i + 1} of 4
                    </span>
                  </div>
                  <h3 className="mt-4 text-[20px] sm:text-[22px] font-semibold tracking-[-0.02em] text-primary">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-[15px] sm:text-[15.5px] leading-[1.52] text-secondary">
                    {stage.desc}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-border-subtle">
                  <p className="inline-flex items-center gap-2 rounded-full bg-background border border-border-subtle px-3 py-1 font-mono text-[11.5px] text-primary">
                    <Terminal className="w-3.5 h-3.5 text-ember" aria-hidden="true" />
                    <span>Output: {stage.deliverable}</span>
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* 05 · Verification Portal in standard /internships mode */}
      {!isVerifyMode && verificationSection}

      {/* 06 · Internship FAQ */}
      <section
        id="faq"
        aria-labelledby="intern-faq-heading"
        className={`${
          isVerifyMode ? 'bg-background' : 'surface-canvas'
        } py-16 sm:py-24 px-4 sm:px-6 md:px-10 lg:px-16 scroll-mt-24`}
      >
        <div className="mx-auto max-w-[780px]">
          <p className="eyebrow mb-2">Questions</p>
          <h2 id="intern-faq-heading" className="display-section text-primary">
            Internship &amp; Verification FAQ
          </h2>
          <div className="mt-8 flex flex-col gap-2.5">
            {INTERNSHIP_FAQ.map((faq, i) => (
              <div key={faq.id} data-reveal style={{ '--i': Math.min(i, 4) } as React.CSSProperties}>
                <Expandable title={faq.question} defaultOpen={i === 0}>
                  {faq.answer}
                </Expandable>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 07 · Closing Student CTA */}
      <section className="bg-background px-3 sm:px-6 py-14 sm:py-20">
        <div className="gsap-zoom mx-auto max-w-[1180px] rounded-[28px] sm:rounded-[36px] bg-surface border border-border-subtle px-6 py-14 sm:py-20 text-center">
          <div
            data-reveal
            className="logo-ring relative mx-auto mb-6 grid h-16 w-16 place-items-center text-primary"
            aria-hidden="true"
          >
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
              <circle
                cx="50"
                cy="50"
                r="46"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                pathLength="100"
              />
            </svg>
            <Logo className="h-7 w-7" />
          </div>

          <p className="eyebrow mb-2">Student cohorts</p>
          <h2 className="display-section text-primary max-w-2xl mx-auto">
            Ready to ship your first sprint?
          </h2>
          <p className="text-lead mt-4 max-w-xl mx-auto">
            Choose a track and submit your roll number, institution, and GitHub or portfolio link.
          </p>

          <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 sm:gap-7">
            <Link
              to="/internships/apply"
              className="btn-pill-primary w-full sm:w-auto max-w-[280px] sm:max-w-none"
            >
              Apply for a Cohort
            </Link>
            <a
              href={whatsappLink(
                'Hi GRAVIT, I have a question about the student internship cohorts.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="link-chevron"
            >
              Ask on WhatsApp
            </a>
            <button
              type="button"
              onClick={() => scrollToSection('verify')}
              className="link-chevron min-h-[44px] cursor-pointer"
            >
              Verify a credential
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
