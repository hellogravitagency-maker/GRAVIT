import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy, Download, ExternalLink, QrCode, X } from 'lucide-react';
import { generateQrAssets } from '../../lib/certificatePdf';
import type { IssuedCertificateRecord } from '../../lib/certificateTypes';

interface CertificateQrModalProps {
  certificate: IssuedCertificateRecord | null;
  onClose: () => void;
}

export function getOfficialVerifyUrl(certificateId: string): string {
  return `https://gravit.agency/verify/${encodeURIComponent(certificateId)}`;
}

export default function CertificateQrModal({
  certificate,
  onClose,
}: CertificateQrModalProps) {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const officialUrl = certificate ? getOfficialVerifyUrl(certificate.certificate_id) : '';

  useEffect(() => {
    let cancelled = false;
    if (!officialUrl) {
      setQrDataUrl('');
      return;
    }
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
  }, [officialUrl]);

  if (!certificate) return null;

  const handleCopy = () => {
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(officialUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`QR verification proof for ${certificate.certificate_id}`}
    >
      <div className="w-full max-w-md rounded-[24px] sm:rounded-[28px] bg-background border border-border p-6 sm:p-8 shadow-2xl relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close QR dialog"
          className="absolute top-5 right-5 h-8 w-8 rounded-full bg-surface hover:bg-surface-hover flex items-center justify-center text-secondary hover:text-primary cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-center">
          <h2 className="text-xl font-semibold tracking-[-0.02em] text-primary">
            {certificate.student_name}
          </h2>
          <p className="text-xs text-secondary mt-0.5">
            {certificate.course_name} · <span className="font-mono">{certificate.roll_number}</span>
          </p>

          {/* Crisp White QR Card */}
          <div className="mt-5 mx-auto w-52 h-52 rounded-2xl bg-white border border-zinc-200 p-4 flex items-center justify-center shadow-xs">
            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt={`QR code redirecting to ${officialUrl}`}
                className="w-full h-full object-contain"
              />
            ) : (
              <QrCode className="w-12 h-12 text-zinc-400" />
            )}
          </div>

          <div className="mt-4 rounded-2xl bg-surface border border-border-subtle px-4 py-3 text-left">
            <div className="font-mono text-[10px] uppercase tracking-wider text-muted">
              Unique Certificate ID
            </div>
            <div className="font-mono text-sm font-semibold text-primary mt-0.5">
              {certificate.certificate_id}
            </div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-muted mt-2.5">
              Official QR Redirect Target
            </div>
            <div className="font-mono text-[11px] text-secondary break-all mt-0.5">
              {officialUrl}
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-2.5">
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-surface hover:bg-surface-hover border border-border-subtle py-2.5 px-3 text-xs font-medium text-primary cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied URL' : 'Copy URL'}</span>
              </button>
              <a
                href={`/api/admin/certificates/${certificate.id}/qr`}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-surface hover:bg-surface-hover border border-border-subtle py-2.5 px-3 text-xs font-medium text-primary"
              >
                <Download className="w-3.5 h-3.5" />
                <span>QR PNG</span>
              </a>
            </div>

            <Link
              to={`/verify/${encodeURIComponent(certificate.certificate_id)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill-primary w-full !text-[13.5px] font-medium"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open Official Verification Page</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
