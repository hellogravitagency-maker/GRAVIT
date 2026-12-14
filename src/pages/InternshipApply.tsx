import { useCallback, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, CheckCircle2, Mail, QrCode, ShieldCheck } from 'lucide-react';
import SEO from '../components/SEO';
import NotFound from '../components/NotFound';
import InternshipApplyForm, {
  type ApplicationDraftPreview,
} from '../components/internships/InternshipApplyForm';
import { Tilt } from '../components/ui/Interactive';
import { generateBreadcrumbSchema } from '../lib/seo';
import { INTERNSHIP_TRACKS } from '../config/internships';
import { PHONE_DISPLAY, whatsappLink } from '../config/products';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function InternshipApply() {
  const { slug } = useParams<{ slug?: string }>();
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();

  const [draftPreview, setDraftPreview] = useState<ApplicationDraftPreview>({
    fullName: '',
    rollNo: '',
    college: '',
    mode: 'Remote',
  });

  const activeTrack = slug
    ? INTERNSHIP_TRACKS.find((t) => t.slug === slug)
    : INTERNSHIP_TRACKS[0];

  const handlePreviewChange = useCallback((next: ApplicationDraftPreview) => {
    setDraftPreview(next);
  }, []);

  if (!activeTrack) {
    return <NotFound />;
  }

  const handleTrackChange = (nextSlug: string) => {
    navigate(`/internships/apply/${nextSlug}`, { replace: true });
  };

  const breadcrumbs = generateBreadcrumbSchema([
    { name: 'Home', item: '/' },
    { name: 'Internships', item: '/internships' },
    { name: activeTrack.title, item: `/internships/apply/${activeTrack.slug}` },
  ]);

  return (
    <div className="w-full bg-background text-primary">
      <SEO
        title={`Apply · ${activeTrack.title} | GRAVIT Internships`}
        description={`Apply for the ${activeTrack.title} (${activeTrack.code}, ${activeTrack.duration}) internship cohort at GRAVIT.`}
        path={`/internships/apply/${activeTrack.slug}`}
        jsonLd={breadcrumbs}
      />

      {/* Header */}
      <section className="pt-28 sm:pt-36 pb-10 sm:pb-12 px-4 sm:px-6 md:px-10 lg:px-16">
        <div className="max-w-[1200px] mx-auto">
          <div className="mb-6">
            <Link
              to="/internships#tracks"
              className="inline-flex items-center gap-2 text-[13px] font-medium text-secondary hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to all tracks</span>
            </Link>
          </div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, ease: EASE }}
            className="flex items-center gap-2 mb-3"
          >
            <span className="h-2 w-2 rounded-full bg-ember" aria-hidden="true" />
            <p className="eyebrow">
              Cohort Application · <span className="font-mono text-xs">{activeTrack.code}</span>
            </p>
          </motion.div>

          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.04, ease: EASE }}
            className="display-section text-primary max-w-3xl"
          >
            Apply for {activeTrack.title}
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: EASE }}
            className="text-lead mt-4 max-w-2xl"
          >
            {activeTrack.summary}
          </motion.p>
        </div>
      </section>

      {/* Main Application Layout */}
      <section className="pb-20 sm:pb-28 px-4 sm:px-6 md:px-10 lg:px-16">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left: Form */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.1, ease: EASE }}
            className="lg:col-span-7 rounded-[24px] sm:rounded-[28px] surface-canvas border border-border-subtle p-6 sm:p-8 md:p-10"
          >
            <InternshipApplyForm
              activeTrack={activeTrack}
              onTrackChange={handleTrackChange}
              onPreviewChange={handlePreviewChange}
            />
          </motion.div>

          {/* Right: Live Draft Certificate Preview + Track Brief + Support */}
          <aside className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col gap-4">
            {/* Live Student Certificate Draft Preview */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.14, ease: EASE }}
            >
              <Tilt max={3}>
                <div className="surface-space lift-dark intern-sheen rounded-[24px] sm:rounded-[28px] border border-white/12 p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-white/10">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-white/75">
                      <span className="h-1.5 w-1.5 rounded-full bg-ember" aria-hidden="true" />
                      <span>Live Draft · Credential Card</span>
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-400">
                      {activeTrack.code}
                    </span>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="h-12 w-12 rounded-2xl bg-white/[0.08] border border-white/10 p-1.5 flex items-center justify-center shrink-0">
                        <img
                          src={activeTrack.icon}
                          alt=""
                          aria-hidden="true"
                          width={40}
                          height={40}
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <div className="min-w-0">
                        <span className="block font-mono text-[10px] uppercase tracking-wider text-white/50">
                          Track Preview
                        </span>
                        <span className="block text-[16px] font-semibold tracking-[-0.018em] text-white truncate">
                          {activeTrack.title}
                        </span>
                      </div>
                    </div>

                    <div className="h-12 w-12 rounded-lg bg-white p-1.5 flex items-center justify-center shrink-0">
                      <QrCode className="w-8 h-8 text-zinc-900" aria-hidden="true" />
                    </div>
                  </div>

                  <dl className="mt-4 pt-4 border-t border-white/10 grid grid-cols-2 gap-3 text-left">
                    <div>
                      <dt className="font-mono text-[9.5px] uppercase tracking-wider text-white/45">
                        Student Name
                      </dt>
                      <dd className="mt-0.5 text-[13px] font-medium text-white truncate">
                        {draftPreview.fullName || 'Your Full Name'}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[9.5px] uppercase tracking-wider text-white/45">
                        Roll Number
                      </dt>
                      <dd className="mt-0.5 font-mono text-[12.5px] text-white/90 truncate">
                        {draftPreview.rollNo || '23RU1A0512'}
                      </dd>
                    </div>
                    <div className="col-span-2 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <dt className="font-mono text-[9.5px] uppercase tracking-wider text-white/45">
                          Institution
                        </dt>
                        <dd className="mt-0.5 text-[12.5px] text-white/80 truncate">
                          {draftPreview.college || 'College / University Name'}
                        </dd>
                      </div>
                      <span className="rounded-full bg-white/[0.08] px-2.5 py-0.5 font-mono text-[10.5px] text-white/75 shrink-0">
                        {draftPreview.mode}
                      </span>
                    </div>
                  </dl>
                </div>
              </Tilt>
            </motion.div>

            {/* Selected Track Brief */}
            <div className="rounded-[24px] sm:rounded-[28px] bg-surface border border-border-subtle p-6 sm:p-7">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeTrack.slug}
                  initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : 0.16, ease: EASE } }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -3, transition: { duration: 0.09, ease: EASE } }}
                >
                  <div className="flex items-center gap-4">
                    <div className="h-13 w-13 rounded-2xl bg-background border border-border-subtle p-1.5 flex items-center justify-center shrink-0">
                      <img
                        src={activeTrack.icon}
                        alt=""
                        aria-hidden="true"
                        width={48}
                        height={48}
                        decoding="async"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <span className="block font-mono text-[11px] text-muted tracking-wider">
                        {activeTrack.code} · {activeTrack.category}
                      </span>
                      <h2 className="mt-0.5 text-[19px] font-semibold tracking-[-0.02em] text-primary">
                        {activeTrack.title}
                      </h2>
                    </div>
                  </div>

                  <dl className="grid grid-cols-2 gap-4 mt-5 pt-5 border-t border-border-subtle">
                    <div>
                      <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                        Duration
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-primary">
                        {activeTrack.duration}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                        Format
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-primary">{activeTrack.mode}</dd>
                    </div>
                  </dl>

                  <div className="mt-5 pt-5 border-t border-border-subtle">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-muted mb-3">
                      What you’ll ship
                    </p>
                    <ul className="flex flex-col gap-2.5 text-[13.5px] text-secondary">
                      {activeTrack.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2
                            size={15}
                            className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                            aria-hidden="true"
                          />
                          <span className="leading-snug">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 pt-5 border-t border-border-subtle">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-muted mb-1.5">
                      Core stack
                    </p>
                    <p className="font-mono text-[12px] text-secondary">
                      {activeTrack.stack.join(' · ')}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Verified Credential Record */}
            <div className="rounded-[24px] sm:rounded-[28px] bg-surface border border-border-subtle p-6 sm:p-7">
              <div className="flex items-center gap-2.5 text-primary">
                <ShieldCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
                <h2 className="text-[16px] font-semibold tracking-[-0.015em]">
                  Verified Certificate Record
                </h2>
              </div>
              <p className="mt-2 text-[13.5px] leading-[1.5] text-secondary">
                Graduates receive a course-specific credential stamped with their college roll number
                and a QR code tied to GRAVIT’s public registry.
              </p>
              <Link to="/verify" className="link-chevron mt-4 text-[14px]">
                Verify a certificate
              </Link>
            </div>

            {/* Direct Cohort Support */}
            <div className="rounded-[24px] sm:rounded-[28px] bg-surface border border-border-subtle p-6 sm:p-7">
              <p className="text-[14px] font-semibold text-primary">
                Questions about this cohort?
              </p>
              <p className="mt-1 text-[13.5px] text-secondary">
                Reach our Bengaluru studio directly for academic NOC or schedule questions.
              </p>
              <div className="mt-4 flex flex-col gap-2.5 text-[13.5px]">
                <a
                  href={whatsappLink(
                    `Hi GRAVIT, I have a question about the ${activeTrack.title} (${activeTrack.code}) internship track.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-medium text-primary hover:underline underline-offset-4"
                >
                  <span className="h-2 w-2 rounded-full bg-[#25D366]" aria-hidden="true" />
                  <span>WhatsApp · {PHONE_DISPLAY}</span>
                </a>
                <a
                  href="mailto:hello@gravit.agency"
                  className="inline-flex items-center gap-2 text-secondary hover:text-primary transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>hello@gravit.agency</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
