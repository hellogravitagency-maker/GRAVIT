import { useCallback, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Download, Eye, Mail } from 'lucide-react';
import SEO from '../components/SEO';
import NotFound from '../components/NotFound';
import InternshipApplyForm, {
  type ApplicationDraftPreview,
} from '../components/internships/InternshipApplyForm';
import BrochureModal from '../components/internships/BrochureModal';
import { generateBreadcrumbSchema } from '../lib/seo';
import { INTERNSHIP_TRACKS } from '../config/internships';
import { PHONE_DISPLAY, whatsappLink } from '../config/products';

export default function InternshipApply() {
  const { slug } = useParams<{ slug?: string }>();
  const navigate = useNavigate();
  const [brochureOpen, setBrochureOpen] = useState(false);

  const activeTrack = slug
    ? INTERNSHIP_TRACKS.find((t) => t.slug === slug)
    : INTERNSHIP_TRACKS[0];

  const [draftPreview, setDraftPreview] = useState<ApplicationDraftPreview>({
    fullName: '',
    rollNo: '',
    college: '',
    mode: 'Remote',
    subTrack: activeTrack?.internshipTracks[0]
      ? `${activeTrack.internshipTracks[0].code} · ${activeTrack.internshipTracks[0].title}`
      : 'Track A',
  });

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
    { name: 'Courses & Internships', item: '/internships' },
    { name: activeTrack.title, item: `/internships/courses/${activeTrack.slug}` },
    { name: 'Apply', item: `/internships/apply/${activeTrack.slug}` },
  ]);

  return (
    <div className="w-full bg-background text-primary">
      <SEO
        title={`Apply · ${activeTrack.title} | GRAVIT`}
        description={`Apply for ${activeTrack.title} (${activeTrack.duration}) course and internship at GRAVIT.`}
        path={`/internships/apply/${activeTrack.slug}`}
        jsonLd={breadcrumbs}
      />

      <section className="pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-10">
        <div className="max-w-[1120px] mx-auto">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 text-[13px] text-secondary">
            <Link
              to={`/internships/courses/${activeTrack.slug}`}
              className="inline-flex items-center gap-1.5 hover:text-primary transition-colors min-h-[36px]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to {activeTrack.title}</span>
            </Link>
            <span className="font-mono text-[11px] text-muted">{activeTrack.code}</span>
          </div>

          <h1 className="text-[clamp(1.9rem,4.4vw,3rem)] font-semibold tracking-[-0.03em] text-primary">
            Apply for {activeTrack.title}
          </h1>
          <p className="mt-2.5 text-[15.5px] text-secondary max-w-xl">
            {activeTrack.duration} ({activeTrack.weeksLabel}) · Your name, roll number, and college
            map directly to your certificates.
          </p>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Application Form */}
            <div className="lg:col-span-7 rounded-[24px] surface-canvas border border-border-subtle p-5 sm:p-8">
              <InternshipApplyForm
                activeTrack={activeTrack}
                onTrackChange={handleTrackChange}
                selectedSubTrack={draftPreview.subTrack}
                onPreviewChange={handlePreviewChange}
              />
            </div>

            {/* Clean Sticky Summary Sidebar */}
            <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
              {/* Selected Course & Brochure */}
              <div className="rounded-[22px] bg-surface border border-border-subtle p-5 flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setBrochureOpen(true)}
                  className="tap group w-16 shrink-0 rounded-lg overflow-hidden border border-border cursor-pointer"
                  aria-label={`Preview ${activeTrack.title} brochure`}
                >
                  <img
                    src={activeTrack.brochure.darkCover}
                    alt={`${activeTrack.title} brochure cover`}
                    width={160}
                    height={226}
                    className="hover-zoom w-full h-auto block"
                  />
                </button>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] text-muted">{activeTrack.brochure.pages}-page PDF</p>
                  <p className="text-[15px] font-semibold text-primary truncate">
                    {activeTrack.title}
                  </p>
                  <div className="mt-2.5 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setBrochureOpen(true)}
                      className="tap inline-flex items-center gap-1 rounded-full bg-background border border-border-subtle px-3 py-1.5 text-[12px] font-medium text-primary hover:bg-surface-hover cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Preview</span>
                    </button>
                    <a
                      href={activeTrack.brochure.darkUrl}
                      download={`${activeTrack.title.replace(/[^a-z0-9]+/gi, '-')}-GRAVIT.pdf`}
                      className="tap inline-flex items-center gap-1 rounded-full bg-primary text-background px-3 py-1.5 text-[12px] font-medium hover:opacity-90"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>PDF</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Interactive Proposed Internship Tracks with Official 3D Icons */}
              <div className="rounded-[22px] bg-surface border border-border-subtle p-5">
                <p className="text-[13px] font-semibold text-primary mb-3">
                  Select an internship focus
                </p>
                <div className="space-y-2">
                  {activeTrack.internshipTracks.map((st, idx) => {
                    const value = `${st.code} · ${st.title}`;
                    const selected = draftPreview.subTrack?.startsWith(st.code);
                    return (
                      <button
                        key={st.code}
                        type="button"
                        onClick={() =>
                          setDraftPreview((prev) => ({ ...prev, subTrack: value }))
                        }
                        aria-pressed={Boolean(selected)}
                        className={`tap w-full text-left rounded-xl p-3 border flex items-start gap-3 cursor-pointer ${
                          selected
                            ? 'bg-background border-primary'
                            : 'bg-background/60 border-border-subtle hover:border-border'
                        }`}
                      >
                        <img
                          src={`/assets/courses/${activeTrack.slug}/track-${['a', 'b', 'c'][idx] || 'a'}.webp`}
                          alt=""
                          aria-hidden="true"
                          width={34}
                          height={34}
                          loading="lazy"
                          className="h-[34px] w-[34px] object-contain shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-[13px] font-semibold text-primary">
                            {st.title}
                            <span className="ml-1.5 font-mono text-[10px] font-normal text-muted">
                              {st.code}
                            </span>
                          </p>
                          <p className="text-[12.5px] text-secondary leading-snug mt-0.5">
                            {st.summary}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quiet Help Strip */}
              <div className="rounded-[22px] bg-surface border border-border-subtle p-5 text-[13.5px] space-y-2">
                <p className="font-semibold text-primary">Questions?</p>
                <a
                  href={whatsappLink(
                    `Hi GRAVIT, I have a question about applying for ${activeTrack.title} (${activeTrack.code}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary hover:underline underline-offset-4"
                >
                  <span className="h-2 w-2 rounded-full bg-[#25D366]" aria-hidden="true" />
                  <span>WhatsApp · {PHONE_DISPLAY}</span>
                </a>
                <a
                  href="mailto:hello@gravit.agency"
                  className="flex items-center gap-2 text-secondary hover:text-primary transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>hello@gravit.agency</span>
                </a>
                <div className="pt-2 border-t border-border-subtle">
                  <Link to="/verify" className="link-chevron text-[13px]">
                    Verify a certificate
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <BrochureModal
        open={brochureOpen}
        onClose={() => setBrochureOpen(false)}
        title={activeTrack.title}
        code={activeTrack.code}
        brochure={activeTrack.brochure}
      />
    </div>
  );
}
