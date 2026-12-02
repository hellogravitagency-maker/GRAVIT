import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import {
  Check,
  Copy,
  Download,
  FileAudio,
  Headphones,
  Palette,
  Pause,
  Play,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import SEO from '../components/SEO';
import Badge from '../components/ui/Badge';
import EchoFeaturesSection from '../components/products/EchoFeaturesSection';
import EchoSplashHeading from '../components/products/EchoSplashHeading';
import ProductMock from '../components/products/ProductMock';
import NotFound from '../components/NotFound';
import { WINDOWS_PRODUCTS, getProduct } from '../config/products';
import { formatApkSize, parseReleaseNotes, useEchoRelease } from '../lib/useEchoRelease';

const ECHO_FILM_SRC = '/assets/film/b29z5EB8xVaXiPMgkHMQeA.mp4';
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function formatPublishedDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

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
  const scale = useTransform(scrollYProgress, [0, 1], [0.96, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [16, 0]);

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
      className="mx-auto w-full max-w-[1060px]"
    >
      <div className="surface-space lift-dark relative aspect-video overflow-hidden rounded-[20px] sm:rounded-[28px] lg:rounded-[32px] ring-1 ring-black/10 dark:ring-white/15 shadow-[0_40px_100px_-45px_rgba(0,0,0,0.5)]">
        <video
          ref={videoRef}
          src={ECHO_FILM_SRC}
          muted
          loop
          playsInline
          preload="metadata"
          onClick={togglePlay}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          className="absolute inset-0 h-full w-full cursor-pointer object-cover"
          aria-label={`ECHO v${versionName} product film`}
        />

        {/* Subtle gradient scrims so film pills stay legible on bright frames */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 via-black/20 to-transparent"
        />

        <div className="pointer-events-none absolute left-3 top-3 sm:left-5 sm:top-5 hidden sm:inline-flex items-center gap-2 rounded-full bg-black/45 px-3 py-1 backdrop-blur-md ring-1 ring-white/15">
          <span className="h-1.5 w-1.5 rounded-full bg-ember" aria-hidden="true" />
          <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-white/85">
            ECHO · Product Film
          </span>
        </div>

        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-2.5 sm:p-4 lg:p-5">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? 'Pause film' : 'Play film'}
            className="tap glass-panel !rounded-full flex h-11 sm:h-10 min-w-[44px] items-center justify-center gap-2 px-3.5 sm:px-4 text-[12px] sm:text-[13px] font-semibold text-primary cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
          >
            {playing ? (
              <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5 fill-current translate-x-[0.5px]" aria-hidden="true" />
            )}
            <span className="hidden min-[400px]:inline">{playing ? 'Pause' : 'Play film'}</span>
          </button>
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={!muted}
            aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
            className="tap glass-panel !rounded-full grid h-11 w-11 sm:h-10 sm:w-10 place-items-center text-primary cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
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

// /products/echo & /echo — responsive, motion-choreographed ECHO showcase.
export default function Echo() {
  const p = getProduct('echo');
  const release = useEchoRelease();
  const reduceMotion = useReducedMotion();
  const [copiedSha, setCopiedSha] = useState(false);

  if (!p) return <NotFound />;

  const sizeLabel = formatApkSize(release.apkSize);
  const releaseNotes = parseReleaseNotes(release.releaseNotes);
  const publishedLabel = formatPublishedDate(release.publishedAt);

  const handleCopySha = () => {
    if (!navigator.clipboard) return;
    navigator.clipboard
      .writeText(release.sha256)
      .then(() => {
        setCopiedSha(true);
        window.setTimeout(() => setCopiedSha(false), 2000);
      })
      .catch(() => {});
  };

  const heroSpecs = [
    { label: 'Release', value: `v${release.versionName}` },
    { label: 'Android', value: '8.0 – 15' },
    { label: 'Package', value: `${sizeLabel} APK` },
    { label: 'Engine', value: 'Kotlin · Media3' },
  ];

  const installSteps = [
    { step: '01', title: 'Download the APK', text: `Direct ${sizeLabel} package hosted by GRAVIT.` },
    { step: '02', title: 'Install on Android', text: 'Open the file and allow installs from your browser.' },
    { step: '03', title: 'Updates itself', text: 'Future versions download and update inside ECHO.' },
  ];

  return (
    <div className="bg-background">
      <SEO
        title={`ECHO v${release.versionName} for Android | GRAVIT`}
        description={`${p.tagline} Lossless local playback, Media3 cache, synced lyrics, Live Jam, and 2,500+ AutoEQ profiles.`}
        path="/products/echo"
      />

      {/* 1. Hero */}
      <section className="pt-24 sm:pt-32 lg:pt-36 pb-8 sm:pb-12 px-4 sm:px-6 text-center">
        <div className="mx-auto max-w-[1060px]">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="flex flex-wrap items-center justify-center gap-2"
          >
            <Badge variant="beta" dot>v{release.versionName}</Badge>
            <span className="text-[12px] text-muted">For Android · {sizeLabel}</span>
            <a
              href="#whats-new"
              className="text-[12px] font-medium text-link hover:underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember rounded-full px-1.5 py-0.5"
            >
              What&apos;s new
            </a>
          </motion.div>

          <EchoSplashHeading title={p.name} as="h1" layout="stacked" className="mt-4 sm:mt-5" />

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, delay: 0.05, ease: EASE }}
            className="mt-3 text-[18px] sm:text-[22px] font-semibold leading-snug tracking-[-0.02em] text-primary max-w-xl mx-auto"
          >
            {p.tagline}
          </motion.p>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.09, ease: EASE }}
            className="mt-3 text-[15px] sm:text-[17px] leading-[1.5] text-secondary max-w-2xl mx-auto"
          >
            Local MP3, FLAC, and WAV playback, a 250 MB Media3 cache, millisecond-synced lyrics,
            Live Jam rooms, and 2,500+ AutoEQ headphone profiles — built native in Kotlin &amp; Jetpack Compose.
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.13, ease: EASE }}
            className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-7"
          >
            <a
              href={release.downloadUrl}
              download={release.fileName}
              className="btn-pill-primary w-full sm:w-auto max-w-[290px] sm:max-w-none gap-2"
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Download APK</span>
            </a>
            <div className="flex items-center justify-center gap-6">
              <a href="#features" className="link-chevron">See what it does</a>
              <a href="#screens" className="link-chevron">Screens</a>
            </div>
          </motion.div>

          {/* Compact verified spec strip */}
          <motion.dl
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.17, ease: EASE }}
            className="mx-auto mt-9 sm:mt-11 grid max-w-[780px] grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-border-subtle rounded-[20px] border border-border-subtle bg-surface/70"
          >
            {heroSpecs.map((spec, idx) => (
              <div
                key={spec.label}
                className={`px-4 py-3.5 text-center ${idx % 2 === 1 ? 'border-l sm:border-l-0 border-border-subtle' : ''}`}
              >
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                  {spec.label}
                </dt>
                <dd className="mt-0.5 text-[14px] sm:text-[15px] font-semibold tracking-[-0.015em] text-primary">
                  {spec.value}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </section>

      {/* 2. Launch Film */}
      <section className="px-3 sm:px-6 pb-14 sm:pb-20" aria-label="ECHO launch film">
        <EchoFilmStage versionName={release.versionName} />
      </section>

      {/* 3. Interactive Screens (v2.6.2 captures) */}
      <motion.section
        id="screens"
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="scroll-mt-16 px-3 sm:px-6 pb-14 sm:pb-20"
        aria-labelledby="echo-screens-heading"
      >
        <div className="mx-auto max-w-[1024px] text-center mb-6 sm:mb-8 px-2">
          <p className="eyebrow mb-1.5">Interface</p>
          <h2 id="echo-screens-heading" className="display-section text-primary">
            Eight screens. <span className="text-secondary">Built for listening.</span>
          </h2>
          <p className="mt-2.5 text-[15px] sm:text-[17px] text-secondary max-w-xl mx-auto">
            Explore real Android captures — tap any device, swipe, or jump using the dock below.
          </p>
        </div>

        <ProductMock visual="echo" interactive showDetails />

        <div className="mx-auto mt-4 flex max-w-[1024px] flex-col sm:flex-row items-center justify-between gap-1.5 px-2 text-center sm:text-left text-[12px] text-muted">
          <span>Captured on Android · v2.6.2 interface</span>
          <span>Current APK v{release.versionName} · Tap, swipe, or use ← →</span>
        </div>
      </motion.section>

      {/* 4. Main Features — responsive dual-mode showcase */}
      <EchoFeaturesSection features={p.features} />

      {/* 5. Engineering Capabilities Bento Grid */}
      <section
        id="capabilities"
        className="scroll-mt-16 px-4 sm:px-6 py-16 sm:py-24"
        aria-labelledby="echo-capabilities-heading"
      >
        <div className="mx-auto max-w-[1080px]">
          <div className="max-w-2xl">
            <p className="eyebrow mb-2">Under the hood</p>
            <h2 id="echo-capabilities-heading" className="display-section text-primary">
              Engineered for sound. <span className="text-secondary">Respectful of your device.</span>
            </h2>
          </div>

          <div className="mt-8 sm:mt-12 grid gap-4 sm:gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {/* Visual card 1: Song Identification */}
            <article className="bento-card min-w-0 border border-border-subtle p-6 flex flex-col justify-between md:col-span-1 lg:col-span-2">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-12 items-center">
                <div className="min-w-0 sm:col-span-7">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-background border border-border-subtle text-ember">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-[20px] sm:text-[22px] font-semibold tracking-[-0.02em] text-primary">
                    Instant song identification
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.5] text-secondary">
                    Recognize tracks playing around you right from the shortcut sheet and jump straight into playback, lyrics, or your library.
                  </p>
                </div>
                <div className="sm:col-span-5 flex justify-center sm:justify-end">
                  <div className="w-[144px] sm:w-[156px] rounded-[24px] bg-[#0e0e11] p-[5px] ring-1 ring-black/15 dark:ring-white/15 shadow-lg">
                    <div className="aspect-[9/16] overflow-hidden rounded-[19px] bg-black">
                      <img
                        src="/assets/products/echo/identify.webp"
                        alt="ECHO Identify Song screen"
                        width={390}
                        height={693}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </article>

            {/* Card 2: AutoEQ */}
            <article className="bento-card min-w-0 border border-border-subtle p-6 flex flex-col justify-between">
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-background border border-border-subtle text-primary">
                  <Headphones className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-[20px] font-semibold tracking-[-0.02em] text-primary">
                  2,500+ AutoEQ profiles
                </h3>
                <p className="mt-2 text-[15px] leading-[1.5] text-secondary">
                  Tailored frequency curves for your headphones alongside real-time tempo, pitch, and crossfade controls.
                </p>
              </div>
              <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                Tempo · Pitch · Crossfade
              </p>
            </article>

            {/* Card 3: Local & Offline */}
            <article className="bento-card min-w-0 border border-border-subtle p-6 flex flex-col justify-between">
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-background border border-border-subtle text-primary">
                  <FileAudio className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-[20px] font-semibold tracking-[-0.02em] text-primary">
                  Cloud &amp; local formats
                </h3>
                <p className="mt-2 text-[15px] leading-[1.5] text-secondary">
                  Stream or play local MP3, FLAC, and WAV files in one library, backed by a 250 MB Media3 cache for instant repeat plays.
                </p>
              </div>
              <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                MP3 · FLAC · WAV · 250 MB Cache
              </p>
            </article>

            {/* Card 4: Privacy & Telemetry */}
            <article className="bento-card min-w-0 border border-border-subtle p-6 flex flex-col justify-between">
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-background border border-border-subtle text-primary">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-[20px] font-semibold tracking-[-0.02em] text-primary">
                  Privacy controls built in
                </h3>
                <p className="mt-2 text-[15px] leading-[1.5] text-secondary">
                  View your top genres and artists in Sound Capsule, with an explicit Privacy toggle in Settings for optional listening telemetry.
                </p>
              </div>
              <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                Sound Capsule · Opt-in controls
              </p>
            </article>

            {/* Visual card 5: Themes & Light Mode */}
            <article className="bento-card min-w-0 border border-border-subtle p-6 flex flex-col justify-between">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-background border border-border-subtle text-primary">
                    <Palette className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-[20px] font-semibold tracking-[-0.02em] text-primary">
                    12 palettes &amp; 5 icons
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.5] text-secondary">
                    Switch between true AMOLED dark and crisp Light themes, plus 5 launcher icon styles.
                  </p>
                </div>
                <div className="w-[84px] sm:w-[94px] shrink-0 rounded-[16px] bg-[#0e0e11] p-[3.5px] ring-1 ring-black/15 dark:ring-white/15 shadow-md">
                  <div className="aspect-[9/17] overflow-hidden rounded-[12.5px] bg-black">
                    <img
                      src="/assets/products/echo/light_mode.webp"
                      alt="ECHO Light theme preview"
                      width={390}
                      height={736}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 6. Direct APK Download + Release Notes (High-contrast Space surface) */}
      <section
        id="download"
        className="surface-space scroll-mt-16 px-4 sm:px-6 py-16 sm:py-24"
        aria-labelledby="echo-download-heading"
      >
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="mx-auto max-w-[1080px]"
        >
          {/* Open editorial release header */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-8 sm:pb-10">
            <div className="max-w-xl">
              <div className="flex flex-wrap items-center gap-2.5 mb-3">
                <Badge variant="beta" dot>Direct APK · v{release.versionName}</Badge>
                {publishedLabel && (
                  <span className="font-mono text-[11px] text-muted">{publishedLabel}</span>
                )}
              </div>
              <h2 id="echo-download-heading" className="display-section text-primary">
                Install once. <span className="text-secondary">Updates itself.</span>
              </h2>
              <p className="mt-3 text-[15px] sm:text-[17px] leading-[1.5] text-secondary">
                Download directly from GRAVIT ({sizeLabel}) for Android 8.0 through Android 15.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-6 shrink-0">
              <a
                href={release.downloadUrl}
                download={release.fileName}
                className="btn-pill-primary w-full sm:w-auto gap-2"
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Download APK</span>
              </a>
              <Link to="/download/echo" className="link-chevron justify-center sm:justify-start">
                Dedicated download page
              </Link>
            </div>
          </div>

          {/* 3-step install architectural strip */}
          <ol className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border-subtle rounded-[22px] border border-border-subtle bg-surface/70">
            {installSteps.map((item) => (
              <li key={item.step} className="p-5 sm:p-6 flex items-start gap-3.5">
                <span className="font-mono text-[11px] font-semibold text-ember pt-0.5 shrink-0">
                  {item.step}
                </span>
                <div className="min-w-0">
                  <p className="text-[15px] font-semibold tracking-[-0.015em] text-primary">
                    {item.title}
                  </p>
                  <p className="mt-1 text-[13.5px] leading-[1.45] text-secondary">
                    {item.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          {/* Bottom split: Release Notes + Build Verification & Stack */}
          <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12 items-stretch">
            {/* Left: What's new */}
            <div
              id="whats-new"
              className="min-w-0 w-full overflow-hidden lg:col-span-7 scroll-mt-20 rounded-[24px] bg-surface border border-border-subtle p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="eyebrow">Release notes</p>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-secondary">
                    <RefreshCw className="h-3.5 w-3.5 text-ember" aria-hidden="true" />
                    In-app updater
                  </span>
                </div>

                <h3 className="mt-2.5 text-[22px] sm:text-[26px] font-semibold leading-tight tracking-[-0.022em] text-primary">
                  What&apos;s new in v{release.versionName}
                </h3>

                <ul className="mt-5 space-y-3">
                  {releaseNotes.map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-2.5 text-[14px] sm:text-[15px] leading-[1.5] text-secondary"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ember" aria-hidden="true" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right: Build verification, SHA-256 & Engineering stack */}
            <div className="min-w-0 w-full overflow-hidden lg:col-span-5 rounded-[24px] bg-surface border border-border-subtle p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <p className="eyebrow">Build &amp; verification</p>
                <dl className="mt-4 divide-y divide-border-subtle border-y border-border-subtle text-[13.5px]">
                  <div className="flex items-center justify-between gap-3 py-2.5">
                    <dt className="text-muted">Package</dt>
                    <dd className="font-mono text-[12px] text-primary truncate">{release.fileName}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-3 py-2.5">
                    <dt className="text-muted">Size</dt>
                    <dd className="font-mono text-[12px] text-primary">{sizeLabel}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-3 py-2.5">
                    <dt className="text-muted">Android</dt>
                    <dd className="font-mono text-[12px] text-primary">8.0 – 15</dd>
                  </div>
                </dl>

                {/* SHA-256 checksum bar */}
                <div className="mt-4">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted mb-2">
                    SHA-256 Checksum
                  </p>
                  <div className="flex w-full min-w-0 items-center justify-between gap-2 rounded-2xl border border-border-subtle bg-background/60 px-3 py-2 text-secondary">
                    <span className="min-w-0 flex-1 truncate font-mono text-[11.5px]">
                      {release.sha256}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopySha}
                      aria-label="Copy SHA-256 checksum"
                      className="shrink-0 inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-border-subtle bg-surface px-3 py-1 text-[11.5px] font-medium text-primary hover:bg-surface-hover transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
                    >
                      {copiedSha ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>{copiedSha ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>
              </div>

              {p.stack && p.stack.length > 0 && (
                <div className="border-t border-border-subtle pt-5">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted mb-3">
                    Engineering stack
                  </p>
                  <ul
                    aria-label="ECHO engineering stack"
                    className="flex flex-wrap items-center gap-2"
                  >
                    {p.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-border-subtle bg-background/70 px-3 py-1 font-mono text-[11.5px] text-secondary"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </section>

      {/* 7. FAQ */}
      <section className="surface-canvas px-4 sm:px-6 py-16 sm:py-24">
        <div className="mx-auto max-w-[760px]">
          <p className="eyebrow mb-2">Support</p>
          <h2 className="display-section text-primary">Questions</h2>
          <div className="mt-8 divide-y divide-border border-y border-border">
            {p.faq.map((f) => (
              <details key={f.q} className="group py-4 sm:py-5">
                <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 rounded-lg text-[16px] sm:text-[18px] font-semibold tracking-[-0.016em] text-primary transition-colors hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember [&::-webkit-details-marker]:hidden">
                  <span>{f.q}</span>
                  <span
                    className="shrink-0 text-[22px] font-normal text-secondary transition-transform duration-200 group-open:rotate-45"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-2.5 pr-6 text-[15px] sm:text-[17px] leading-[1.5] text-secondary">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Bottom CTA */}
      <section className="px-3 sm:px-6 py-16 sm:py-24">
        <div className="mx-auto max-w-[1080px] rounded-[24px] sm:rounded-[28px] bg-surface border border-border-subtle px-5 py-12 sm:px-10 sm:py-20 text-center">
          <p className="eyebrow mb-2">ECHO for Android</p>
          <h2 className="display-section text-primary">Ready for v{release.versionName}.</h2>
          <p className="text-lead mt-3 max-w-md mx-auto">Android 8.0+ · Direct APK ({sizeLabel}).</p>
          <div className="mt-7 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 sm:gap-7">
            <a
              href={release.downloadUrl}
              download={release.fileName}
              className="btn-pill-primary w-full sm:w-auto max-w-[280px] sm:max-w-none gap-2"
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Download APK</span>
            </a>
            <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-7">
              {WINDOWS_PRODUCTS.map((win) => (
                <Link key={win.slug} to={`/products/${win.slug}`} className="link-chevron">
                  See {win.name}
                </Link>
              ))}
              <Link to="/products" className="link-chevron">
                All products
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
