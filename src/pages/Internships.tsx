import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Terminal } from 'lucide-react';
import SEO from '../components/SEO';
import CtaPanel from '../components/CtaPanel';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { Expandable } from '../components/ui/Interactive';
import CertificateVerifier from '../components/internships/CertificateVerifier';
import { generateBreadcrumbSchema } from '../lib/seo';
import {
  INTERNSHIP_FAQ,
  INTERNSHIP_TRACKS,
  PROGRAM_METRICS,
  PROGRAM_STAGES,
  TRACK_CATEGORIES,
  type TrackCategory,
} from '../config/internships';

interface InternshipsProps {
  mode?: 'internships' | 'verify';
}

export default function Internships({ mode = 'internships' }: InternshipsProps) {
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState<TrackCategory>('All');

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
          ? 'pt-28 sm:pt-36 md:pt-40 pb-16 sm:pb-24 px-4 sm:px-6 md:px-10 lg:px-16 scroll-mt-24'
          : 'py-16 sm:py-24 md:py-28 px-4 sm:px-6 md:px-10 lg:px-16 scroll-mt-24'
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
              Scan the QR code on any GRAVIT internship certificate or enter its Credential ID to validate authenticity, roll number, and cohort dates.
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
      className={`${
        isVerifyMode ? 'surface-canvas' : 'bg-background'
      } py-16 sm:py-24 px-4 sm:px-6 md:px-10 lg:px-16 scroll-mt-24`}
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="eyebrow mb-2">Open Cohorts · 12 Domains</p>
            <h2 id="tracks-heading" className="display-section text-primary">
              Internship Tracks
            </h2>
            <p className="mt-3 text-[15px] sm:text-[17px] text-secondary leading-[1.47]">
              Each track pairs weekly engineering sprints with senior code reviews and issues a course-specific credential linked to your college roll number.
            </p>
          </div>

          {/* Category Filters */}
          <div
            role="tablist"
            aria-label="Filter internship tracks by domain"
            className="flex flex-wrap gap-2"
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
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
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
                    className={`font-mono text-[11px] ${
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
              className="group flex flex-col justify-between rounded-[24px] sm:rounded-[28px] bg-surface hover:bg-surface-hover/70 border border-border-subtle transition-colors p-6 sm:p-7"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="h-13 w-13 rounded-2xl bg-white dark:bg-[#F4F4F6] border border-border-subtle p-1.5 flex items-center justify-center shrink-0">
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

                <p
                  className="mt-4 font-mono text-[11.5px] text-muted"
                  aria-label="Track stack"
                >
                  {track.stack.join(' · ')}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-border-subtle">
                <Link
                  to={`/internships/apply/${track.slug}`}
                  className="tap group/btn w-full inline-flex items-center justify-between py-1 min-h-[44px] text-[14px] font-medium text-primary transition-colors"
                >
                  <span className="group-hover/btn:underline underline-offset-4">
                    Apply for Track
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
            : 'Internships & Credential Verification | GRAVIT'
        }
        description="Apply for GRAVIT software engineering, AI & data, cloud, cybersecurity, UI/UX design, and digital marketing internships or verify student credentials instantly via Credential ID and QR code."
        path={isVerifyMode ? '/verify' : '/internships'}
        jsonLd={breadcrumbs}
      />

      {/* Hero or Direct Verification Lead */}
      {isVerifyMode ? (
        verificationSection
      ) : (
        <section className="pt-28 sm:pt-36 md:pt-40 pb-12 sm:pb-16 px-4 sm:px-6 md:px-10 lg:px-16">
          <div className="max-w-[1400px] mx-auto">
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center justify-center gap-2 mb-4">
                <span className="h-2 w-2 rounded-full bg-ember" aria-hidden="true" />
                <p className="eyebrow">GRAVIT Product Studio · Student Cohorts</p>
              </div>

              <h1 className="page-title display-hero text-primary">
                Build real software.{' '}
                <span className="text-secondary">Graduate with proof.</span>
              </h1>

              <p className="text-lead mt-5 sm:mt-6 max-w-2xl mx-auto">
                Work alongside GRAVIT engineers across full-stack software, AI & data pipelines, cloud security, and product design. Every graduate earns a course-specific credential verified by public ID and QR lookup.
              </p>

              <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-5">
                <Button
                  type="button"
                  variant="primary"
                  size="lg"
                  onClick={() => scrollToSection('tracks')}
                  className="w-full sm:w-auto"
                >
                  Explore Tracks
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  leftIcon={<ShieldCheck className="w-4 h-4" aria-hidden="true" />}
                  onClick={() => scrollToSection('verify')}
                  className="w-full sm:w-auto"
                >
                  Verify a Certificate
                </Button>
              </div>
            </div>

            {/* Key Program Metrics Strip */}
            <div className="mt-12 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 rounded-[24px] bg-surface border border-border-subtle divide-y lg:divide-y-0 lg:divide-x divide-border-subtle overflow-hidden">
              {PROGRAM_METRICS.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={`p-5 sm:p-6 ${idx % 2 === 1 ? 'border-l border-border-subtle lg:border-l-0' : ''}`}
                >
                  <div className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    {metric.label}
                  </div>
                  <div className="mt-1.5 text-base sm:text-lg font-semibold tracking-[-0.02em] text-primary">
                    {metric.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Tracks Grid */}
      {tracksSection}

      {/* Program Structure / Cohort Architecture */}
      <section
        id="structure"
        aria-labelledby="structure-heading"
        className={`${
          isVerifyMode ? 'bg-background' : 'surface-canvas'
        } py-16 sm:py-24 px-4 sm:px-6 md:px-10 lg:px-16 scroll-mt-24`}
      >
        <div className="max-w-[1024px] mx-auto">
          <div className="max-w-2xl">
            <p className="eyebrow mb-2">Studio Experience</p>
            <h2 id="structure-heading" className="display-section text-primary">
              How the cohort runs
            </h2>
            <p className="mt-3 text-[15px] sm:text-[17px] text-secondary leading-[1.47]">
              Structured around engineering practice rather than passive video lectures—from initial track matching to public credential verification.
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
                <span className="font-mono text-xs text-muted">0{i + 1}</span>
                <h3 className="mt-1.5 text-[20px] sm:text-[22px] font-semibold tracking-[-0.02em] text-primary">
                  {stage.title}
                </h3>
                <p className="mt-2 text-[15px] sm:text-[16px] leading-[1.5] text-secondary">
                  {stage.desc}
                </p>
                <p className="mt-3 inline-flex items-center gap-2 font-mono text-xs text-primary">
                  <Terminal className="w-3.5 h-3.5 text-ember" aria-hidden="true" />
                  <span>Output: {stage.deliverable}</span>
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Verification Portal in standard /internships mode */}
      {!isVerifyMode && verificationSection}

      {/* Internship FAQ */}
      <section
        id="faq"
        aria-labelledby="intern-faq-heading"
        className="surface-canvas py-16 sm:py-24 px-4 sm:px-6 md:px-10 lg:px-16 scroll-mt-24"
      >
        <div className="mx-auto max-w-[760px]">
          <p className="eyebrow mb-2">Questions</p>
          <h2 id="intern-faq-heading" className="display-section text-primary">
            Internship & Verification FAQ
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

      {/* Closing Studio CTA */}
      <div className="pt-12 sm:pt-16">
        <CtaPanel />
      </div>
    </div>
  );
}
