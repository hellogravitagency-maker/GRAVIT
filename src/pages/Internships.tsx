import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Terminal } from 'lucide-react';
import SEO from '../components/SEO';
import { Logo } from '../components/Logo';
import Badge from '../components/ui/Badge';
import { Expandable } from '../components/ui/Interactive';
import CertificateVerifier from '../components/internships/CertificateVerifier';
import StudentCohortStage from '../components/internships/StudentCohortStage';
import { generateBreadcrumbSchema } from '../lib/seo';
import { whatsappLink } from '../config/products';
import {
  INTERNSHIP_FAQ,
  INTERNSHIP_TRACKS,
  PROGRAM_METRICS,
  PROGRAM_STAGES,
  TRACK_CATEGORIES,
  type TrackCategory,
} from '../config/internships';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface InternshipsProps {
  mode?: 'internships' | 'verify';
}

export default function Internships({ mode = 'internships' }: InternshipsProps) {
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState<TrackCategory>('All');
  const reduceMotion = useReducedMotion();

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

  const handleExploreCategory = (category: Exclude<TrackCategory, 'All'>) => {
    setActiveCategory(category);
    scrollToSection('tracks');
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
          : 'surface-canvas py-16 sm:py-24 md:py-28 px-4 sm:px-6 md:px-10 lg:px-16 scroll-mt-24'
      }
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="rounded-[28px] sm:rounded-[36px] bg-surface border border-border-subtle px-5 py-10 sm:px-10 sm:py-14 md:px-14 md:py-16">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <div className="inline-flex items-center gap-2 mb-3">
              <Badge variant="ember" dot>
                Digital Proof Registry
              </Badge>
            </div>
            {isVerifyMode ? (
              <h1 id="verify-heading" className="page-title display-hero text-primary">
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
        </div>
      </div>
    </section>
  );

  const tracksSection = (
    <section
      id="tracks"
      aria-labelledby="tracks-heading"
      className="surface-canvas py-16 sm:py-24 px-4 sm:px-6 md:px-10 lg:px-16 scroll-mt-24"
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

          {/* Category Filters */}
          <div
            role="tablist"
            aria-label="Filter internship tracks by domain"
            className="flex flex-wrap gap-2 xl:shrink-0"
          >
            {TRACK_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`tap inline-flex items-center gap-2 rounded-full px-4 py-2 min-h-[40px] text-[13px] font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember ${
                    active
                      ? 'bg-primary text-background'
                      : 'bg-surface text-secondary border border-border-subtle hover:text-primary hover:bg-surface-hover'
                  }`}
                >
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
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filteredTracks.map((track) => (
            <article
              key={track.code}
              className="group flex flex-col justify-between rounded-[24px] sm:rounded-[28px] bg-surface hover:bg-surface-hover border border-border-subtle transition-colors p-6 sm:p-7"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="h-12 w-12 rounded-2xl bg-white dark:bg-[#F4F4F6] border border-border-subtle p-1.5 flex items-center justify-center shrink-0">
                    <img
                      src={track.icon}
                      alt=""
                      aria-hidden="true"
                      width={44}
                      height={44}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  </div>
                  <div className="text-right">
                    <span className="block font-mono text-[11px] text-muted tracking-wider">
                      {track.code}
                    </span>
                    <span className="mt-0.5 block text-[12px] text-secondary">
                      {track.duration} · {track.mode}
                    </span>
                  </div>
                </div>

                <h3 className="mt-5 text-[20px] sm:text-[21px] font-semibold leading-tight tracking-[-0.022em] text-primary">
                  {track.title}
                </h3>

                <p className="mt-2 text-[14.5px] leading-[1.5] text-secondary">
                  {track.summary}
                </p>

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
                  <span className="group-hover/btn:underline underline-offset-4">
                    Apply for track
                  </span>
                  <ArrowRight
                    size={15}
                    className="text-secondary transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:text-primary motion-reduce:transition-none motion-reduce:group-hover/btn:translate-x-0"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>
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
        <section className="bg-background pt-24 sm:pt-32 md:pt-36 pb-14 sm:pb-20 px-4 sm:px-6 md:px-10 lg:px-16">
          <div className="max-w-[1400px] mx-auto">
            <div className="max-w-3xl mx-auto text-center">
              <motion.p
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, ease: EASE }}
                className="eyebrow mb-3 sm:mb-4 inline-flex items-center justify-center gap-2 text-[15px] sm:text-[17px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-ember" aria-hidden="true" />
                <span>GRAVIT · Student Development</span>
              </motion.p>

              <h1 className="page-title display-hero text-primary max-w-4xl mx-auto">
                Learn by shipping.{' '}
                <span className="text-secondary">Grow with engineers.</span>
              </h1>

              <motion.p
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.06, ease: EASE }}
                className="text-lead mt-5 sm:mt-6 max-w-2xl mx-auto"
              >
                4 to 8 week cohorts across software engineering, AI systems, cloud security, and
                product design. Ship weekly builds under senior review and graduate with a
                QR-verified credential.
              </motion.p>

              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.1, ease: EASE }}
                className="mt-7 sm:mt-9 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-7"
              >
                <button
                  type="button"
                  onClick={() => scrollToSection('tracks')}
                  className="btn-pill-primary w-full sm:w-auto max-w-[280px] sm:max-w-none cursor-pointer"
                >
                  Explore tracks
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('verify')}
                  className="link-chevron min-h-[44px] cursor-pointer"
                >
                  Verify a credential
                </button>
              </motion.div>

              {/* Compact Spec Strip */}
              <motion.dl
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.14, ease: EASE }}
                className="mx-auto mt-9 sm:mt-11 grid max-w-[820px] grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-border-subtle rounded-[20px] border border-border-subtle bg-surface/70"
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

            {/* Interactive Student Cohort Stage */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.18, ease: EASE }}
              className="mt-10 sm:mt-14"
            >
              <StudentCohortStage onExploreCategory={handleExploreCategory} />
            </motion.div>
          </div>
        </section>
      )}

      {/* 02 · Tracks Grid */}
      {tracksSection}

      {/* 03 · Program Structure / Cohort Architecture */}
      <section
        id="structure"
        aria-labelledby="structure-heading"
        className="bg-background py-16 sm:py-24 px-4 sm:px-6 md:px-10 lg:px-16 scroll-mt-24"
      >
        <div className="max-w-[1024px] mx-auto">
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

          <ol className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
            {PROGRAM_STAGES.map((stage, i) => (
              <li
                key={stage.title}
                data-reveal
                style={{ '--i': i % 2 } as React.CSSProperties}
                className="border-t border-border pt-5"
              >
                <span className="font-mono text-xs tabular-nums text-muted">0{i + 1}</span>
                <h3 className="mt-1.5 text-[20px] sm:text-[22px] font-semibold tracking-[-0.02em] text-primary">
                  {stage.title}
                </h3>
                <p className="mt-2 text-[15px] sm:text-[16px] leading-[1.5] text-secondary">
                  {stage.desc}
                </p>
                <p className="mt-3.5 inline-flex items-center gap-2 rounded-full bg-surface border border-border-subtle px-3 py-1 font-mono text-[11.5px] text-primary">
                  <Terminal className="w-3.5 h-3.5 text-ember" aria-hidden="true" />
                  <span>Output: {stage.deliverable}</span>
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 04 · Verification Portal in standard /internships mode */}
      {!isVerifyMode && verificationSection}

      {/* 05 · Internship FAQ */}
      <section
        id="faq"
        aria-labelledby="intern-faq-heading"
        className={`${
          isVerifyMode ? 'surface-canvas' : 'bg-background'
        } py-16 sm:py-24 px-4 sm:px-6 md:px-10 lg:px-16 scroll-mt-24`}
      >
        <div className="mx-auto max-w-[760px]">
          <p className="eyebrow mb-2">Questions</p>
          <h2 id="intern-faq-heading" className="display-section text-primary">
            Internship &amp; Verification FAQ
          </h2>
          <div className="mt-8 flex flex-col gap-2">
            {INTERNSHIP_FAQ.map((faq, i) => (
              <div key={faq.id} data-reveal style={{ '--i': i } as React.CSSProperties}>
                <Expandable title={faq.question} defaultOpen={i === 0}>
                  {faq.answer}
                </Expandable>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 06 · Closing Student CTA */}
      <section className="bg-background px-3 sm:px-6 py-14 sm:py-20">
        <div
          className="gsap-zoom mx-auto max-w-[1180px] rounded-[28px] sm:rounded-[36px] bg-surface border border-border-subtle px-6 py-14 sm:py-20 text-center"
        >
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
            <Link to="/internships/apply" className="btn-pill-primary w-full sm:w-auto max-w-[280px] sm:max-w-none">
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
