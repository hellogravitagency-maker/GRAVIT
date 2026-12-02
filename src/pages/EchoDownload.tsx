import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { Check, Copy, Download } from 'lucide-react';
import SEO from '../components/SEO';
import Badge from '../components/ui/Badge';
import EchoSplashHeading from '../components/products/EchoSplashHeading';
import { formatApkSize, parseReleaseNotes, useEchoRelease } from '../lib/useEchoRelease';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

// /download/echo — clean, direct same-origin APK download page.
export default function EchoDownload() {
  const release = useEchoRelease();
  const reduceMotion = useReducedMotion();
  const [downloaded, setDownloaded] = useState(false);
  const [copiedSha, setCopiedSha] = useState(false);

  const sizeLabel = formatApkSize(release.apkSize);
  const notes = parseReleaseNotes(release.releaseNotes);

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
        title={`Download ECHO v${release.versionName} | GRAVIT`}
        description={`Direct Android APK download for ECHO v${release.versionName} (${sizeLabel}).`}
        path="/download/echo"
      />

      <section className="pt-24 sm:pt-36 pb-20 sm:pb-28 px-5">
        <div className="mx-auto max-w-[760px] text-center">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="flex items-center justify-center gap-2"
          >
            <Badge variant="beta" dot>v{release.versionName}</Badge>
            <span className="text-[12px] text-muted">Android 8.0+ · {sizeLabel}</span>
          </motion.div>

          <EchoSplashHeading title="ECHO" as="h1" layout="stacked" className="mt-5" />
          <p className="mt-3 text-[16px] sm:text-[19px] font-medium tracking-[-0.015em] text-secondary">
            Download for Android
          </p>
          <p className="text-lead mt-3 max-w-lg mx-auto">
            Direct APK download from GRAVIT. Updates itself inside the app.
          </p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
            className="mt-10 rounded-[28px] bg-surface p-6 sm:p-10 text-left"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
              <div>
                <p className="text-[22px] font-semibold tracking-[-0.02em] text-primary">{release.fileName}</p>
                <p className="mt-1 text-[14px] text-secondary">Version {release.versionName} · {sizeLabel}</p>
              </div>
              <a
                href={release.downloadUrl}
                download={release.fileName}
                onClick={() => setDownloaded(true)}
                className="btn-pill-primary gap-2 justify-center shrink-0"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{downloaded ? 'Download started' : 'Download APK'}</span>
              </a>
            </div>

            {downloaded && (
              <p role="status" aria-live="polite" className="mt-4 text-[13px] text-secondary">
                Open <strong className="text-primary">{release.fileName}</strong> on your phone to install.
              </p>
            )}

            <div className="mt-6 border-t border-border-subtle pt-5 flex items-center justify-between gap-3">
              <span className="min-w-0 flex-1 truncate font-mono text-[12px] text-muted">SHA-256: {release.sha256}</span>
              <button
                type="button"
                onClick={handleCopySha}
                aria-label="Copy SHA-256 checksum"
                className="shrink-0 inline-flex min-h-[34px] items-center gap-1 rounded-full bg-background px-3 py-1 text-[11px] font-medium text-primary hover:bg-surface-hover transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
              >
                {copiedSha ? <Check className="h-3 w-3 text-emerald-500" aria-hidden="true" /> : <Copy className="h-3 w-3" aria-hidden="true" />}
                <span>{copiedSha ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </motion.div>

          <div className="mt-6 rounded-[24px] bg-surface p-6 sm:p-8 text-left">
            <h2 className="text-[17px] font-semibold text-primary">What&apos;s new in v{release.versionName}</h2>
            <ul className="mt-3 space-y-2">
              {notes.map((line) => (
                <li key={line} className="text-[14px] leading-[1.45] text-secondary">
                  • {line}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex items-center justify-center gap-6">
            <Link to="/products/echo" className="link-chevron">About ECHO</Link>
            <Link to="/products" className="link-chevron">All products</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
