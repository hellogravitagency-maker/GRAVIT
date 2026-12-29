import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Download, Eye, FileText, Moon, Printer } from 'lucide-react';
import SEO from '../components/SEO';
import { Expandable } from '../components/ui/Interactive';
import CertificateVerifier from '../components/internships/CertificateVerifier';
import BrochureModal, { type BrochureEdition } from '../components/internships/BrochureModal';
import WorkPlanSection from '../components/internships/WorkPlanSection';
import { generateBreadcrumbSchema } from '../lib/seo';
import { whatsappLink } from '../config/products';
import {
  CERTIFICATE_ISSUANCE_FLOW,
  INTERNSHIP_FAQ,
  INTERNSHIP_TRACKS,
  TRACK_CATEGORIES,
  type InternshipTrack,
  type TrackCategory,
} from '../config/internships';

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];
const PILL_SPRING = { type: 'spring' as const, duration: 0.26, bounce: 0.08 };

interface InternshipsProps {
  mode?: 'internships' | 'verify';
}

export default function Internships({ mode = 'internships' }: InternshipsProps) {
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState<TrackCategory>('All');
  const [gridView, setGridView] = useState<'courses' | 'brochures'>('courses');
  const [edition, setEdition] = useState<BrochureEdition>('dark');
  const [modalTrack, setModalTrack] = useState<InternshipTrack | null>(null);
  const [modalEdition, setModalEdition] = useState<BrochureEdition>('dark');
  const reduceMotion = useReducedMotion();
  const uid = useId();
  const catTabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const isVerifyMode = mode === 'verify';
  const hasUrlCertId = Boolean(searchParams.get('id') || searchParams.get('cert'));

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
    }, 120);

    return () => window.clearTimeout(timer);
  }, [hasUrlCertId, isVerifyMode, location.hash]);

  const filteredTracks = useMemo(() => {
    if (activeCategory === 'All') return INTERNSHIP_TRACKS;
    return INTERNSHIP_TRACKS.filter((t) => t.category === activeCategory);
  }, [activeCategory]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  };

  const openBrochure = (track: InternshipTrack, ed: BrochureEdition = edition) => {
    setModalEdition(ed);
    setModalTrack(track);
  };

  const handleCatKeyDown = (e: React.KeyboardEvent) => {
    const idx = TRACK_CATEGORIES.indexOf(activeCategory);
    let nextIdx = idx;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % TRACK_CATEGORIES.length;
    else if (e.key === 'ArrowLeft')
      nextIdx = (idx - 1 + TRACK_CATEGORIES.length) % TRACK_CATEGORIES.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = TRACK_CATEGORIES.length - 1;
    else return;

    e.preventDefault();
    setActiveCategory(TRACK_CATEGORIES[nextIdx]);
    catTabRefs.current[nextIdx]?.focus();
  };

  const breadcrumbs = generateBreadcrumbSchema([
    { name: 'Home', item: '/' },
    {
      name: isVerifyMode ? 'Verify Credential' : 'Courses & Internships',
      item: isVerifyMode ? '/verify' : '/internships',
    },
  ]);

  const verifyBlock = (
    <section
      id="verify"
      aria-labelledby="verify-heading"
      className={
        isVerifyMode
          ? 'bg-background pt-28 sm:pt-32 pb-14 px-4 sm:px-6 lg:px-10 scroll-mt-20'
          : 'surface-canvas py-14 sm:py-20 px-4 sm:px-6 lg:px-10 scroll-mt-20'
      }
    >
      <div className="max-w-[920px] mx-auto">
        <div className="text-center max-w-xl mx-auto mb-8">
          <p className="eyebrow mb-2">Verification registry</p>
          {isVerifyMode ? (
            <h1
              id="verify-heading"
              className="text-[clamp(2rem,5vw,3.4rem)] font-semibold tracking-[-0.03em] text-primary"
            >
              Verify a certificate.
            </h1>
          ) : (
            <h2
              id="verify-heading"
              className="text-[clamp(1.75rem,3.6vw,2.6rem)] font-semibold tracking-[-0.025em] text-primary"
            >
              Verify a certificate.
            </h2>
          )}
          <p className="mt-2.5 text-[15px] text-secondary">
            Enter a Credential ID or scan the QR code printed on any GRAVIT certificate.
          </p>
        </div>

        <CertificateVerifier autoFocus={isVerifyMode} />

        {isVerifyMode && (
          <div className="mt-10 pt-6 border-t border-border-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[13px] text-secondary">
            <span>{CERTIFICATE_ISSUANCE_FLOW.join(' → ')}</span>
            <Link to="/internships#tracks" className="link-chevron text-[13.5px] shrink-0">
              Browse 12 courses
            </Link>
          </div>
        )}
      </div>
    </section>
  );

  return (
    <div className="w-full bg-background text-primary">
      <SEO
        title={
          isVerifyMode ? 'Verify Credential | GRAVIT' : 'Courses & Internships | GRAVIT'
        }
        description={
          isVerifyMode
            ? 'Verify GRAVIT course completion and internship certificates by Credential ID or QR code.'
            : '12 structured 6-month (26-week) courses with downloadable 24-page brochures, post-course internships, and dual QR-verified certificates.'
        }
        path={isVerifyMode ? '/verify' : '/internships'}
        jsonLd={breadcrumbs}
      />

      {isVerifyMode ? (
        verifyBlock
      ) : (
        <section
          aria-labelledby="internships-hero-heading"
          className="pt-28 sm:pt-36 md:pt-42 pb-14 sm:pb-16 md:pb-20 px-4 sm:px-6 text-center"
        >
          <div className="max-w-4xl mx-auto">
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
              className="eyebrow inline-flex items-center justify-center gap-2 mb-3 sm:mb-4 text-[15px] sm:text-[18px]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-ember" aria-hidden="true" />
              <span>Courses &amp; internships</span>
            </motion.p>

            <motion.h1
              id="internships-hero-heading"
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.04, ease: EASE_OUT }}
              className="display-hero text-primary max-w-4xl mx-auto"
            >
              <span className="block">From first lesson</span>
              <span className="block text-secondary">to real experience.</span>
            </motion.h1>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: EASE_OUT }}
              className="text-lead mt-5 sm:mt-6 max-w-2xl mx-auto"
            >
              12 beginner-friendly, 26-week programs with 12 mini projects, 1 final capstone,
              and two <span className="whitespace-nowrap">QR-verified</span> certificates.
            </motion.p>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15, ease: EASE_OUT }}
              className="mt-7 sm:mt-9 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-7"
            >
              <button
                type="button"
                onClick={() => scrollToSection('tracks')}
                className="btn-pill-primary cursor-pointer"
              >
                Explore courses
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('verify')}
                className="link-chevron min-h-[44px] cursor-pointer"
              >
                Verify a certificate
              </button>
            </motion.div>

            <motion.ul
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.22, ease: EASE_OUT }}
              aria-label="Program overview"
              className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-1.5 text-[12.5px] sm:text-[13px] text-muted"
            >
              <li>12 courses</li>
              <li>26 weeks</li>
              <li>Dark &amp; Print brochures</li>
              <li>Course + Internship certificates</li>
            </motion.ul>
          </div>
        </section>
      )}

      {/* Interactive Courses / Brochures Directory */}
      <section
        id="tracks"
        aria-labelledby="tracks-heading"
        className="surface-canvas py-12 sm:py-16 px-4 sm:px-6 lg:px-10 scroll-mt-20"
      >
        <div className="max-w-[1120px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <h2
              id="tracks-heading"
              className="text-[clamp(1.6rem,3vw,2.2rem)] font-semibold tracking-[-0.025em] text-primary"
            >
              All 12 programs
            </h2>

            <div className="flex flex-wrap items-center gap-2">
              <div
                role="tablist"
                aria-label="Directory view"
                className="inline-flex rounded-full bg-surface border border-border-subtle p-0.5"
              >
                {(['courses', 'brochures'] as const).map((view) => (
                  <button
                    key={view}
                    type="button"
                    role="tab"
                    aria-selected={gridView === view}
                    onClick={() => setGridView(view)}
                    className={`tap rounded-full px-3.5 py-1.5 text-[12.5px] font-medium capitalize cursor-pointer ${
                      gridView === view
                        ? 'bg-primary text-background'
                        : 'text-secondary hover:text-primary'
                    }`}
                  >
                    {view}
                  </button>
                ))}
              </div>

              {gridView === 'brochures' && (
                <div
                  role="tablist"
                  aria-label="PDF edition"
                  className="inline-flex rounded-full bg-surface border border-border-subtle p-0.5"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={edition === 'dark'}
                    onClick={() => setEdition('dark')}
                    className={`tap inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[12px] font-medium cursor-pointer ${
                      edition === 'dark'
                        ? 'bg-primary text-background'
                        : 'text-secondary hover:text-primary'
                    }`}
                  >
                    <Moon className="w-3 h-3" aria-hidden="true" />
                    <span>Dark</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={edition === 'print'}
                    onClick={() => setEdition('print')}
                    className={`tap inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[12px] font-medium cursor-pointer ${
                      edition === 'print'
                        ? 'bg-primary text-background'
                        : 'text-secondary hover:text-primary'
                    }`}
                  >
                    <Printer className="w-3 h-3" aria-hidden="true" />
                    <span>Print</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Domain Filter Bar */}
          <div className="-mx-4 px-4 sm:mx-0 sm:px-0 mb-6 overflow-x-auto pb-1 [scrollbar-width:none]">
            <div
              role="tablist"
              aria-label="Filter by domain"
              onKeyDown={handleCatKeyDown}
              className="inline-flex sm:flex sm:flex-wrap gap-1.5 min-w-max sm:min-w-0"
            >
              {TRACK_CATEGORIES.map((category, idx) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    ref={(el) => {
                      catTabRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    tabIndex={active ? 0 : -1}
                    onClick={() => setActiveCategory(category)}
                    className={`tap relative rounded-full px-3.5 py-2 min-h-[38px] text-[13px] font-medium cursor-pointer shrink-0 ${
                      active
                        ? 'text-background'
                        : 'bg-surface border border-border-subtle text-secondary hover:text-primary'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId={`hub-cat-pill-${uid}`}
                        transition={reduceMotion ? { duration: 0 } : PILL_SPRING}
                        className="absolute inset-0 rounded-full bg-primary"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Directory Grid */}
          <AnimatePresence mode="wait" initial={false}>
            {gridView === 'courses' ? (
              <motion.div
                key="view-courses"
                initial={reduceMotion ? false : { opacity: 0, transform: 'translateY(6px)' }}
                animate={{
                  opacity: 1,
                  transform: 'translateY(0px)',
                  transition: { duration: reduceMotion ? 0 : 0.2, ease: EASE_OUT },
                }}
                exit={
                  reduceMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        transform: 'translateY(-4px)',
                        transition: { duration: 0.13, ease: EASE_OUT },
                      }
                }
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
              >
                {filteredTracks.map((track) => (
                  <article
                    key={track.code}
                    className="group rounded-[22px] bg-surface hover:bg-surface-hover border border-border-subtle p-5 flex flex-col justify-between transition-[background-color,border-color] duration-150"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <img
                          src={track.icon}
                          alt=""
                          aria-hidden="true"
                          width={40}
                          height={40}
                          loading="lazy"
                          className="h-10 w-10 object-contain shrink-0"
                        />
                        <span className="font-mono text-[11px] text-muted">
                          {track.duration} · {track.weeksLabel}
                        </span>
                      </div>

                      <h3 className="mt-4 text-[18px] font-semibold tracking-[-0.018em] text-primary">
                        <Link
                          to={`/internships/courses/${track.slug}`}
                          className="hover:underline underline-offset-4"
                        >
                          {track.title}
                        </Link>
                      </h3>
                      <p className="mt-1.5 text-[13.5px] text-secondary leading-snug line-clamp-2">
                        {track.summary}
                      </p>
                      <p className="mt-3 font-mono text-[11px] text-muted">
                        6 modules · 12 projects · {track.internshipTracks.length} internship tracks
                      </p>
                    </div>

                    <div className="mt-5 pt-3.5 border-t border-border-subtle flex items-center justify-between gap-2">
                      <Link
                        to={`/internships/courses/${track.slug}`}
                        className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-primary hover:underline underline-offset-4"
                      >
                        <span>View course</span>
                        <ArrowRight
                          className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none"
                          aria-hidden="true"
                        />
                      </Link>
                      <button
                        type="button"
                        onClick={() => openBrochure(track)}
                        aria-label={`Preview ${track.title} brochure`}
                        className="tap inline-flex items-center gap-1.5 rounded-full bg-background border border-border-subtle px-3 py-1.5 min-h-[34px] text-[12px] font-medium text-primary hover:bg-surface-hover hover:border-border cursor-pointer"
                      >
                        <FileText className="w-3.5 h-3.5 text-ember shrink-0" aria-hidden="true" />
                        <span>Brochure</span>
                      </button>
                    </div>
                  </article>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key={`view-brochures-${edition}`}
                initial={reduceMotion ? false : { opacity: 0, transform: 'translateY(6px)' }}
                animate={{
                  opacity: 1,
                  transform: 'translateY(0px)',
                  transition: { duration: reduceMotion ? 0 : 0.2, ease: EASE_OUT },
                }}
                exit={
                  reduceMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        transform: 'translateY(-4px)',
                        transition: { duration: 0.13, ease: EASE_OUT },
                      }
                }
                className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
              >
                {filteredTracks.map((track, idx) => {
                  const cover =
                    edition === 'dark' ? track.brochure.darkCover : track.brochure.printCover;
                  const url = edition === 'dark' ? track.brochure.darkUrl : track.brochure.printUrl;
                  const size =
                    edition === 'dark' ? track.brochure.darkSizeMb : track.brochure.printSizeMb;
                  const dlName = `${track.title.replace(/[^a-z0-9]+/gi, '-')}-GRAVIT-${edition}.pdf`;

                  return (
                    <article
                      key={track.code}
                      className="rounded-[20px] bg-surface border border-border-subtle p-3 flex flex-col justify-between"
                    >
                      <div>
                        <button
                          type="button"
                          onClick={() => openBrochure(track, edition)}
                          className="tap group block w-full rounded-xl overflow-hidden border border-border cursor-pointer"
                          aria-label={`Preview ${track.title} ${edition} brochure`}
                        >
                          <img
                            src={cover}
                            alt={`${track.title} ${edition} brochure`}
                            width={640}
                            height={905}
                            loading={idx < 8 ? 'eager' : 'lazy'}
                            decoding="async"
                            className="hover-zoom w-full h-auto block"
                          />
                        </button>
                        <h3 className="mt-2.5 text-[14px] font-semibold text-primary truncate px-0.5">
                          {track.title}
                        </h3>
                        <p className="text-[11px] text-muted px-0.5">
                          {track.brochure.pages} pages · {size} MB
                        </p>
                      </div>

                      <div className="mt-3 flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openBrochure(track, edition)}
                          className="tap flex-1 inline-flex items-center justify-center gap-1 rounded-full bg-background border border-border-subtle py-1.5 text-[12px] font-medium text-primary hover:bg-surface-hover cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Preview</span>
                        </button>
                        <a
                          href={url}
                          download={dlName}
                          aria-label={`Download ${track.title} ${edition} PDF`}
                          className="tap grid h-8 w-8 place-items-center rounded-full bg-primary text-background hover:opacity-90 shrink-0"
                        >
                          <Download className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </article>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Interactive Weekly Pace, Work Plan & Evaluation */}
      {!isVerifyMode && <WorkPlanSection onJumpToVerify={() => scrollToSection('verify')} />}

      {/* Verification Portal */}
      {!isVerifyMode && verifyBlock}

      {/* Full FAQ (all 6 PDF-synced answers) */}
      <section className="bg-background py-14 sm:py-20 px-4 sm:px-6 lg:px-10">
        <div className="max-w-[760px] mx-auto">
          <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.022em] text-primary mb-5">
            Common questions
          </h2>
          <div className="flex flex-col gap-2.5">
            {INTERNSHIP_FAQ.map((faq, i) => (
              <div key={faq.id}>
                <Expandable title={faq.question} defaultOpen={i === 0}>
                  {faq.answer}
                </Expandable>
              </div>
            ))}
          </div>

          <div className="mt-10 pt-8 border-t border-border-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-[18px] font-semibold text-primary">Ready to apply?</p>
              <p className="text-[14px] text-secondary">
                Choose your course and preferred internship track.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link to="/internships/apply" className="btn-pill-primary text-[15px] px-6 py-2.5">
                Apply now
              </Link>
              <a
                href={whatsappLink('Hi GRAVIT, I have a question about courses and internships.')}
                target="_blank"
                rel="noopener noreferrer"
                className="link-chevron text-[14.5px] min-h-[44px]"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {modalTrack && (
        <BrochureModal
          open={Boolean(modalTrack)}
          onClose={() => setModalTrack(null)}
          title={modalTrack.title}
          code={modalTrack.code}
          brochure={modalTrack.brochure}
          initialEdition={modalEdition}
        />
      )}
    </div>
  );
}
