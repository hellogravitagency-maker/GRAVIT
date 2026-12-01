import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Check, Copy, Download, Pause, Play, RefreshCw, Volume2, VolumeX } from 'lucide-react';
import SEO from '../components/SEO';
import Badge from '../components/ui/Badge';
import EchoFeaturesSection from '../components/products/EchoFeaturesSection';
import EchoSplashHeading from '../components/products/EchoSplashHeading';
import ProductMock from '../components/products/ProductMock';
import NotFound from '../components/NotFound';
import { WINDOWS_PRODUCTS, getProduct } from '../config/products';
import { formatApkSize, useEchoRelease } from '../lib/useEchoRelease';

const ECHO_FILM_SRC = '/assets/film/b29z5EB8xVaXiPMgkHMQeA.mp4';
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function EchoFilmStage({ versionName }: { versionName: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const wantPlay = useRef(false);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'center center'],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [0.95, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [18, 0]);

  useEffect(() => {
    wantPlay.current = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
    const el = containerRef.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        const v = videoRef.current;
        if (!v) return;
        if (entry.isIntersecting && wantPlay.current) v.play().catch(() => {});
        else if (!entry.isIntersecting) v.pause();
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    wantPlay.current = v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  const toggleSound = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (!v.muted && v.paused) {
      wantPlay.current = true;
      v.play().catch(() => {});
    }
  };

  return (
    <motion.div
      ref={containerRef}
      style={reduceMotion ? undefined : { scale, y }}
      className="mx-auto w-full max-w-[1024px]"
    >
      <div className="surface-space lift-dark relative aspect-video overflow-hidden rounded-[20px] sm:rounded-[32px] ring-1 ring-black/10 dark:ring-white/15 shadow-[0_50px_120px_-50px_rgba(0,0,0,0.55)]">
        <video
          ref={videoRef}
          src={ECHO_FILM_SRC}
          muted
          loop
          playsInline
          preload="metadata"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          className="absolute inset-0 h-full w-full object-cover"
          aria-label={`ECHO v${versionName} product film`}
        />
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-2.5 sm:p-4">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? 'Pause film' : 'Play film'}
            className="tap glass-panel !rounded-full flex h-9 sm:h-10 min-w-9 items-center justify-center gap-2 px-3 sm:px-4 text-[12px] sm:text-[13px] font-semibold text-primary cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
          >
            {playing ? (
              <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5 fill-current translate-x-[0.5px]" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">{playing ? 'Pause' : 'Play film'}</span>
          </button>
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={!muted}
            aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
            className="tap glass-panel !rounded-full grid h-9 w-9 sm:h-10 sm:w-10 place-items-center text-primary cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
          >
            {muted ? (
              <VolumeX className="h-[17px] w-[17px]" aria-hidden="true" />
            ) : (
              <Volume2 className="h-[17px] w-[17px]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// /products/echo & /echo — clean, concise, motion-choreographed ECHO page.
export default function Echo() {
  const p = getProduct('echo');
  const release = useEchoRelease();
  const reduceMotion = useReducedMotion();
  const [copiedSha, setCopiedSha] = useState(false);

  if (!p) return <NotFound />;

  const sizeLabel = formatApkSize(release.apkSize);

  const handleCopySha = () => {
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(release.sha256).then(() => {
      setCopiedSha(true);
      window.setTimeout(() => setCopiedSha(false), 2000);
    }).catch(() => {});
  };

  return (
    <div className="bg-background">
      <SEO
        title={`ECHO v${release.versionName} for Android | GRAVIT`}
        description={p.summary ? `${p.tagline} ${p.summary}` : p.tagline}
        path="/products/echo"
      />

      {/* Hero */}
      <section className="pt-24 sm:pt-36 pb-8 sm:pb-12 px-5 text-center">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="flex items-center justify-center gap-2"
        >
          <Badge variant="beta" dot>v{release.versionName}</Badge>
          <span className="text-[12px] text-muted">For Android · {sizeLabel}</span>
        </motion.div>

        <EchoSplashHeading title={p.name} as="h1" layout="stacked" className="mt-5" />

        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35, ease: EASE }}
          className="mt-3 text-[16px] sm:text-[19px] font-medium leading-snug tracking-[-0.015em] text-secondary max-w-md mx-auto"
        >
          {p.tagline}
        </motion.p>

        {p.summary && (
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.42, ease: EASE }}
            className="text-lead mt-4 sm:mt-5 max-w-xl mx-auto"
          >
            {p.summary}
          </motion.p>
        )}

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.48, ease: EASE }}
          className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-7"
        >
          <a
            href={release.downloadUrl}
            download={release.fileName}
            className="btn-pill-primary gap-2"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download APK</span>
          </a>
          <a href="#features" className="link-chevron">See what it does</a>
        </motion.div>
      </section>

      {/* Launch Film */}
      <section className="px-3 sm:px-6 pb-10 sm:pb-14" aria-label="ECHO launch film">
        <EchoFilmStage versionName={release.versionName} />
      </section>

      {/* Interactive Screens (v2.6.2 captures) */}
      <motion.section
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="px-3 sm:px-6 pb-10 sm:pb-12"
        aria-label="ECHO app screens"
      >
        <ProductMock visual="echo" interactive showDetails />
        <div className="mx-auto mt-4 flex max-w-[1024px] flex-col sm:flex-row items-center justify-between gap-1.5 px-2 text-[12px] text-muted">
          <span>Captured on Android · v2.6.2 interface</span>
          <span>Current APK v{release.versionName} · Tap, swipe, or use ← →</span>
        </div>
      </motion.section>

      {/* Main Features — scroll-linked showcase with screenshots */}
      <EchoFeaturesSection features={p.features} />

      {/* Direct APK Download + Auto-Update */}
      <section id="download" className="scroll-mt-16 px-3 sm:px-6 py-16 sm:py-24" aria-labelledby="echo-download-heading">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="mx-auto max-w-[1024px] rounded-[28px] bg-surface p-6 sm:p-12"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <p className="eyebrow mb-2">Direct APK · v{release.versionName}</p>
              <h2 id="echo-download-heading" className="display-section text-primary">
                Install once. Updates itself.
              </h2>
              <p className="mt-2 text-[16px] text-secondary max-w-lg">
                Downloads directly from GRAVIT ({sizeLabel}) with built-in in-app updates.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <a
                href={release.downloadUrl}
                download={release.fileName}
                className="btn-pill-primary gap-2"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download APK</span>
              </a>
              <Link to="/download/echo" className="link-chevron">Download page</Link>
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 border-t border-border-subtle pt-6 text-[13px]">
            <div className="flex items-center gap-2.5 text-secondary">
              <RefreshCw className="h-4 w-4 text-ember shrink-0" aria-hidden="true" />
              <span>Future releases auto-update inside ECHO without leaving the app.</span>
            </div>
            <div className="flex items-center justify-between gap-2 text-secondary">
              <span className="truncate font-mono text-[12px]">SHA-256: {release.sha256}</span>
              <button
                type="button"
                onClick={handleCopySha}
                aria-label="Copy SHA-256 checksum"
                className="shrink-0 inline-flex items-center gap-1 rounded-full border border-border-subtle bg-background px-2.5 py-1 text-[11px] font-medium text-primary hover:bg-surface-hover transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
              >
                {copiedSha ? <Check className="h-3 w-3 text-emerald-500" aria-hidden="true" /> : <Copy className="h-3 w-3" aria-hidden="true" />}
                <span>{copiedSha ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>

          {p.stack && p.stack.length > 0 && (
            <ul
              aria-label="ECHO engineering stack"
              className="mt-6 flex flex-wrap items-center gap-2 border-t border-border-subtle pt-5"
            >
              {p.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-border-subtle bg-background/70 px-3 py-1 font-mono text-[11px] text-secondary"
                >
                  {tech}
                </li>
              ))}
            </ul>
          )}
        </motion.div>
      </section>

      {/* FAQ */}
      <section className="surface-canvas px-5 py-16 sm:py-24">
        <div className="mx-auto max-w-[760px]">
          <h2 className="display-section text-primary">Questions</h2>
          <div className="mt-8 divide-y divide-border border-y border-border">
            {p.faq.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg text-[17px] font-semibold tracking-[-0.016em] text-primary transition-colors hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="text-[22px] font-normal text-secondary transition-transform duration-200 group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="mt-3 text-[17px] leading-[1.47] text-secondary">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-3 sm:px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-[1024px] rounded-[28px] bg-surface px-6 py-14 sm:py-20 text-center">
          <h2 className="display-section text-primary">Ready for ECHO v{release.versionName}.</h2>
          <p className="text-lead mt-3 max-w-md mx-auto">Android 8.0+ · Direct APK ({sizeLabel}).</p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4 sm:gap-7">
            <a
              href={release.downloadUrl}
              download={release.fileName}
              className="btn-pill-primary gap-2"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download APK</span>
            </a>
            {WINDOWS_PRODUCTS.map((win) => (
              <Link key={win.slug} to={`/products/${win.slug}`} className="link-chevron">
                See {win.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
