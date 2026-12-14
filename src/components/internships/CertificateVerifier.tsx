import React, { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  AlertCircle,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileImage,
  QrCode,
  RotateCcw,
  ScanLine,
  Search,
  ShieldAlert,
  ShieldCheck,
  X,
} from 'lucide-react';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import { Tilt } from '../ui/Interactive';
import { verifyPublicCertificate } from '../../lib/adminApi';
import { generateQrAssets, renderPdfUrlToDataUrl } from '../../lib/certificatePdf';
import type { PublicVerifyResponse } from '../../lib/certificateTypes';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface CertificateVerifierProps {
  onVerified?: (certId: string) => void;
  autoFocus?: boolean;
}

export default function CertificateVerifier({
  onVerified,
  autoFocus = false,
}: CertificateVerifierProps) {
  const { certificateId: routeCertId } = useParams<{ certificateId?: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();

  const initialQuery = (
    routeCertId ||
    searchParams.get('id') ||
    searchParams.get('cert') ||
    ''
  )
    .trim()
    .toUpperCase();

  const [inputValue, setInputValue] = useState(initialQuery);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<PublicVerifyResponse | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [r2PreviewUrl, setR2PreviewUrl] = useState<string>('');
  const [r2PreviewLoading, setR2PreviewLoading] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const requestSeqRef = useRef(0);
  const copyTimerRef = useRef<number | null>(null);

  const runVerification = async (
    rawId: string,
    source: 'web' | 'qr' = 'web',
    syncUrl = false
  ) => {
    const cleanId = rawId.trim().toUpperCase();
    setInputValue(cleanId);
    setErrorMsg(null);

    if (!cleanId) {
      setResult(null);
      return;
    }

    if (syncUrl) {
      navigate(`/verify/${encodeURIComponent(cleanId)}`, { replace: true });
    }

    const seq = ++requestSeqRef.current;
    setIsLoading(true);
    try {
      const res = await verifyPublicCertificate(cleanId, source);
      if (seq !== requestSeqRef.current) return;
      setResult(res);
      onVerified?.(cleanId);
    } catch (err) {
      if (seq !== requestSeqRef.current) return;
      setResult(null);
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Unable to reach GRAVIT verification service right now.'
      );
    } finally {
      if (seq === requestSeqRef.current) {
        setIsLoading(false);
      }
    }
  };

  // Auto-verify whenever /verify/:certificateId or ?id=... arrives in URL
  useEffect(() => {
    const incoming = (
      routeCertId ||
      searchParams.get('id') ||
      searchParams.get('cert') ||
      ''
    )
      .trim()
      .toUpperCase();
    if (incoming && result?.query !== incoming) {
      void runVerification(incoming, routeCertId || searchParams.get('id') ? 'qr' : 'web', false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [routeCertId, searchParams]);

  useEffect(() => {
    if (autoFocus && !initialQuery) {
      inputRef.current?.focus();
    }
  }, [autoFocus, initialQuery]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    const verifiedId =
      result?.status === 'VERIFIED' ? result.certificate?.certificate_id : undefined;
    if (!verifiedId) {
      setQrDataUrl('');
      return;
    }
    const officialUrl = `https://gravit.agency/verify/${encodeURIComponent(verifiedId)}`;
    generateQrAssets(officialUrl)
      .then((res) => {
        if (!cancelled) setQrDataUrl(res.qrDataUrl);
      })
      .catch(() => {
        if (!cancelled) setQrDataUrl('');
      });
    return () => {
      cancelled = true;
    };
  }, [result]);

  useEffect(() => {
    let cancelled = false;
    const certObj = result?.status === 'VERIFIED' ? result.certificate : undefined;
    if (!certObj) {
      setR2PreviewUrl('');
      setR2PreviewLoading(false);
      return;
    }
    if (certObj.image_url) {
      setR2PreviewUrl(certObj.image_url);
      setR2PreviewLoading(false);
      return;
    }
    if (certObj.pdf_view_url) {
      setR2PreviewLoading(true);
      setR2PreviewUrl('');
      renderPdfUrlToDataUrl(certObj.pdf_view_url)
        .then((res) => {
          if (!cancelled) setR2PreviewUrl(res.dataUrl);
        })
        .catch(() => {
          if (!cancelled) setR2PreviewUrl('');
        })
        .finally(() => {
          if (!cancelled) setR2PreviewLoading(false);
        });
    } else {
      setR2PreviewUrl('');
      setR2PreviewLoading(false);
    }
    return () => {
      cancelled = true;
    };
  }, [result]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void runVerification(inputValue, 'web', true);
  };

  const handleReset = () => {
    requestSeqRef.current += 1;
    setInputValue('');
    setResult(null);
    setErrorMsg(null);
    setIsLoading(false);
    if (routeCertId || searchParams.get('id') || searchParams.get('cert')) {
      navigate('/verify', { replace: true });
    }
    inputRef.current?.focus();
  };

  const handleCopyLink = () => {
    if (!result?.certificate || !navigator.clipboard) return;
    const shareUrl = `${window.location.origin}/verify/${encodeURIComponent(
      result.certificate.certificate_id
    )}`;
    navigator.clipboard
      .writeText(shareUrl)
      .then(() => {
        setCopied(true);
        if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
        copyTimerRef.current = window.setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => {});
  };

  const cert = result?.certificate;

  return (
    <div className="w-full max-w-3xl mx-auto">
      {/* Search Bar Container */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl bg-surface-raised border border-border p-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 focus-within:ring-2 focus-within:ring-ember focus-within:border-transparent transition-shadow"
      >
        <div className="relative flex-1 flex items-center">
          <Search
            className="w-4 h-4 text-muted absolute left-3.5 pointer-events-none"
            aria-hidden="true"
          />
          <label htmlFor="cert-verify-input" className="sr-only">
            Certificate Credential ID
          </label>
          <input
            ref={inputRef}
            id="cert-verify-input"
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value.toUpperCase())}
            placeholder="GRV-INT-2026-A8K92X"
            autoComplete="off"
            spellCheck={false}
            className="w-full bg-transparent pl-10 pr-9 py-3 font-mono text-sm uppercase tracking-wider text-primary placeholder:text-muted/60 outline-none"
          />
          {inputValue && (
            <button
              type="button"
              onClick={handleReset}
              aria-label="Clear certificate ID"
              className="absolute right-2.5 p-1.5 rounded-full text-muted hover:text-primary hover:bg-surface transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <Button
          type="submit"
          variant="primary"
          size="md"
          isLoading={isLoading}
          disabled={!inputValue.trim()}
          className="sm:h-11 sm:px-6 shrink-0 font-medium"
        >
          Verify Credential
        </Button>
      </form>

      <div className="mt-3 text-center font-mono text-[11px] text-muted">
        Format: GRV-INT-YYYY-XXXXXX · Live lookup against GRAVIT&apos;s certificate registry
      </div>

      {/* Verification Output Region */}
      <div className="mt-8" aria-live="polite" aria-atomic="true">
        <AnimatePresence mode="wait" initial={false}>
          {!isLoading && !errorMsg && !result && (
            <motion.div
              key="idle"
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: reduceMotion ? 0 : 0.22, ease: EASE }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-3"
            >
              {[
                {
                  Icon: Search,
                  title: 'Credential ID lookup',
                  desc: 'Type the ID printed at the bottom-left of any GRAVIT certificate.',
                },
                {
                  Icon: ScanLine,
                  title: 'Instant QR deep-link',
                  desc: 'Scanning the certificate QR routes straight to /verify/{id}.',
                },
                {
                  Icon: ShieldCheck,
                  title: 'Roll no. & date proof',
                  desc: 'Confirms institution, college roll number, and active issuance status.',
                },
              ].map((step) => (
                <div
                  key={step.title}
                  className="rounded-2xl bg-surface-raised border border-border-subtle px-4 py-3.5 flex items-start gap-3"
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-surface border border-border-subtle text-primary">
                    <step.Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[13px] font-semibold text-primary leading-tight">
                      {step.title}
                    </p>
                    <p className="mt-1 text-[12px] leading-snug text-secondary">{step.desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {isLoading && (
            <motion.div
              key="loading"
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: reduceMotion ? 0 : 0.2, ease: EASE }}
              className="rounded-[24px] sm:rounded-[28px] bg-surface-raised border border-border-subtle overflow-hidden"
            >
              <div className="border-b border-border-subtle px-5 sm:px-8 py-4 flex items-center justify-between gap-3">
                <div className="h-5 w-40 rounded-full bg-surface animate-pulse motion-reduce:animate-none" />
                <span className="font-mono text-[11px] uppercase tracking-wider text-secondary">
                  Querying registry…
                </span>
              </div>
              <div className="p-6 sm:p-8 flex flex-col md:flex-row gap-8 items-start justify-between">
                <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
                  {[0, 1, 2, 3, 4, 5].map((cell) => (
                    <div key={cell} className="space-y-2">
                      <div className="h-3 w-24 rounded bg-surface animate-pulse motion-reduce:animate-none" />
                      <div className="h-5 w-40 rounded-md bg-surface animate-pulse motion-reduce:animate-none" />
                    </div>
                  ))}
                </div>
                <div className="w-full md:w-36 shrink-0 flex flex-col items-center rounded-2xl bg-surface border border-border-subtle p-3.5">
                  <div className="w-24 h-24 rounded-xl bg-background/80 animate-pulse motion-reduce:animate-none" />
                  <div className="mt-2.5 h-3 w-20 rounded bg-background/80 animate-pulse motion-reduce:animate-none" />
                </div>
              </div>
            </motion.div>
          )}

          {!isLoading && errorMsg && (
            <motion.div
              key="error"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.985, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.24, ease: EASE }}
              className="rounded-[24px] bg-surface-raised border border-red-500/30 p-6 sm:p-8 text-center"
            >
              <p className="text-sm font-medium text-red-600 dark:text-red-400">{errorMsg}</p>
            </motion.div>
          )}

          {!isLoading && result?.status === 'VERIFIED' && cert && (
            <motion.div
              key={`verified-${cert.certificate_id}`}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: reduceMotion ? 0 : 0.3, ease: EASE }}
              className="rounded-[24px] sm:rounded-[28px] bg-surface-raised border border-border overflow-hidden"
            >
              {/* Status Header */}
              <div className="bg-emerald-500/[0.07] border-b border-border-subtle px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-3">
                <Badge variant="live" dot>
                  VERIFIED CREDENTIAL
                </Badge>
                <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  <span>Issued by {cert.issuing_organization}</span>
                </div>
              </div>

              {/* Online Certificate Visual Render from Cloudflare Storage */}
              {(r2PreviewLoading || r2PreviewUrl) && (
                <div className="bg-surface border-b border-border-subtle p-4 sm:p-6">
                  {r2PreviewLoading ? (
                    <div className="aspect-[4/3] rounded-xl border border-border-subtle bg-background flex items-center justify-center text-xs font-mono text-secondary animate-pulse motion-reduce:animate-none">
                      Loading certificate preview…
                    </div>
                  ) : (
                    <Tilt max={2}>
                      <img
                        src={r2PreviewUrl}
                        alt={`Official GRAVIT Certificate ${cert.certificate_id} for ${cert.student_name}`}
                        onError={() => {
                          if (cert.pdf_view_url && r2PreviewUrl === cert.image_url) {
                            setR2PreviewLoading(true);
                            renderPdfUrlToDataUrl(cert.pdf_view_url)
                              .then((res) => setR2PreviewUrl(res.dataUrl))
                              .catch(() => setR2PreviewUrl(''))
                              .finally(() => setR2PreviewLoading(false));
                          } else {
                            setR2PreviewUrl('');
                          }
                        }}
                        className="w-full h-auto rounded-xl border border-zinc-200 bg-white shadow-sm"
                      />
                    </Tilt>
                  )}
                </div>
              )}

              {/* Credential Metadata Grid + Official QR Proof */}
              <div className="p-6 sm:p-8 flex flex-col md:flex-row gap-8 items-start justify-between">
                <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-muted">
                      Student Full Name
                    </div>
                    <div className="text-lg sm:text-xl font-semibold tracking-[-0.02em] text-primary mt-1">
                      {cert.student_name}
                    </div>
                  </div>

                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-muted">
                      Credential ID
                    </div>
                    <div className="font-mono text-sm font-semibold text-primary mt-1">
                      {cert.certificate_id}
                    </div>
                  </div>

                  {cert.institution && (
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-wider text-muted">
                        Institution / University
                      </div>
                      <div className="text-base font-medium text-primary mt-1">
                        {cert.institution}
                      </div>
                    </div>
                  )}

                  {cert.roll_number && (
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-wider text-muted">
                        College Roll Number
                      </div>
                      <div className="font-mono text-base font-semibold text-primary mt-1">
                        {cert.roll_number}
                      </div>
                    </div>
                  )}

                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-muted">
                      Course / Program
                    </div>
                    <div className="text-base font-semibold text-primary mt-1">
                      {cert.course_name}
                    </div>
                  </div>

                  {cert.grade && (
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-wider text-muted">
                        Performance Grade
                      </div>
                      <div className="text-base font-medium text-primary mt-1">{cert.grade}</div>
                    </div>
                  )}

                  {(cert.start_date || cert.end_date) && (
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-wider text-muted">
                        Program Duration
                      </div>
                      <div className="text-sm font-medium text-primary mt-1">
                        {cert.start_date} &mdash; {cert.end_date}
                      </div>
                    </div>
                  )}

                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-muted">
                      Date of Issue
                    </div>
                    <div className="text-sm font-medium text-primary mt-1">{cert.issue_date}</div>
                  </div>
                </div>

                {/* Official QR Seal */}
                <div className="w-full md:w-36 shrink-0 flex flex-col items-center rounded-2xl bg-surface border border-border-subtle p-3.5 text-center">
                  <div className="relative w-24 h-24 rounded-xl bg-white border border-zinc-200 p-1.5 flex items-center justify-center overflow-hidden">
                    {qrDataUrl ? (
                      <img
                        src={qrDataUrl}
                        alt={`Official GRAVIT QR code for ${cert.certificate_id}`}
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <QrCode className="w-8 h-8 text-zinc-400" aria-hidden="true" />
                    )}
                  </div>
                  <span className="mt-2 font-mono text-[10px] uppercase tracking-wider text-muted">
                    gravit.agency/verify
                  </span>
                </div>
              </div>

              {/* Footer Action Strip */}
              <div className="bg-surface border-t border-border-subtle px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-[11px] text-muted">
                  Issuing Organization: {cert.issuing_organization}
                </span>
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="tap inline-flex items-center gap-1.5 text-xs font-medium text-secondary hover:text-primary transition-colors cursor-pointer mr-1"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="tap inline-flex items-center gap-1.5 rounded-full bg-surface-raised border border-border px-3.5 py-1.5 text-xs font-medium text-primary hover:bg-surface-hover transition-colors cursor-pointer"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {copied ? (
                        <motion.span
                          key="copied"
                          initial={reduceMotion ? false : { opacity: 0, scale: 0.92 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.14 }}
                          className="inline-flex items-center gap-1.5"
                        >
                          <Check
                            className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400"
                            aria-hidden="true"
                          />
                          <span>Copied Link</span>
                        </motion.span>
                      ) : (
                        <motion.span
                          key="copy"
                          initial={reduceMotion ? false : { opacity: 0, scale: 0.92 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.14 }}
                          className="inline-flex items-center gap-1.5"
                        >
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy Verification Link</span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                  {cert.pdf_view_url && (
                    <a
                      href={cert.pdf_view_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tap inline-flex items-center gap-1.5 rounded-full bg-surface-raised border border-border px-3.5 py-1.5 text-xs font-medium text-primary hover:bg-surface-hover transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Open PDF</span>
                    </a>
                  )}
                  {cert.png_download_url && (
                    <a
                      href={cert.png_download_url}
                      className="tap inline-flex items-center gap-1.5 rounded-full bg-surface-raised border border-border px-3.5 py-1.5 text-xs font-medium text-primary hover:bg-surface-hover transition-colors"
                    >
                      <FileImage className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>PNG</span>
                    </a>
                  )}
                  {cert.pdf_download_url && (
                    <a
                      href={cert.pdf_download_url}
                      className="tap inline-flex items-center gap-1.5 rounded-full bg-primary text-background px-4 py-1.5 text-xs font-medium hover:opacity-90 transition-opacity"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Download PDF</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {!isLoading && result?.status === 'REVOKED' && (
            <motion.div
              key={`revoked-${result.query}`}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.985, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.24, ease: EASE }}
              className="rounded-[24px] bg-surface-raised border border-red-500/35 p-6 sm:p-8 text-center"
            >
              <div className="inline-flex items-center gap-1.5 rounded-full bg-red-500/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-red-600 dark:text-red-400 mb-3">
                <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Credential Revoked</span>
              </div>
              <p className="text-base font-semibold text-primary">
                Credential <span className="font-mono">{cert?.certificate_id || result.query}</span>{' '}
                has been revoked by an authorized GRAVIT administrator.
              </p>
              {cert && (
                <p className="text-xs text-secondary mt-2">
                  Holder: {cert.student_name} · Program: {cert.course_name}
                </p>
              )}
              <p className="text-sm text-secondary mt-2 max-w-md mx-auto">
                This credential is no longer active. Contact{' '}
                <a href="mailto:hello@gravit.agency" className="text-link hover:underline">
                  hello@gravit.agency
                </a>{' '}
                for official verification details.
              </p>
            </motion.div>
          )}

          {!isLoading && result?.status === 'NOT_FOUND' && (
            <motion.div
              key={`notfound-${result.query}`}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.985, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.24, ease: EASE }}
              className="rounded-[24px] bg-surface-raised border border-red-500/30 p-6 sm:p-8 text-center"
            >
              <div className="inline-flex items-center gap-1.5 rounded-full bg-red-500/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-red-600 dark:text-red-400 mb-3">
                <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Record Not Found</span>
              </div>
              <p className="text-base font-semibold text-primary">
                No GRAVIT credential matches{' '}
                <span className="font-mono break-all">{result.query}</span>.
              </p>
              <p className="text-sm text-secondary mt-1.5 max-w-md mx-auto">
                Double-check the Credential ID printed on the certificate (including hyphens) or
                contact{' '}
                <a href="mailto:hello@gravit.agency" className="text-link hover:underline">
                  hello@gravit.agency
                </a>
                .
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
