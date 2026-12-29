import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Ban,
  Check,
  Copy,
  Download,
  ExternalLink,
  Eye,
  FileImage,
  Plus,
  QrCode,
  RefreshCw,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import Badge from '../ui/Badge';
import CertificateQrModal, { getOfficialVerifyUrl } from './CertificateQrModal';
import {
  classifyCertificateDesign,
  findCourseCertificateSpec,
} from '../../config/courseCertificates';
import { adminApi } from '../../lib/adminApi';
import { downloadBlob, renderPdfUrlToDataUrl } from '../../lib/certificatePdf';
import type { CourseRecord, IssuedCertificateRecord } from '../../lib/certificateTypes';

interface AdminCertificatesViewProps {
  onReissue?: (cert: IssuedCertificateRecord) => void;
  onIssueNew?: () => void;
}

const formatDesignLabel = (cert: IssuedCertificateRecord): string => {
  const kind = classifyCertificateDesign({
    templateId: cert.template_id,
    templateFileUrl: cert.template_file_url,
  });
  if (kind === 'msme') return 'MSME & AICTE (New)';
  if (kind === 'track') return '3D Track Icon';
  return cert.template_name || 'Custom';
};

export default function AdminCertificatesView({
  onReissue,
  onIssueNew,
}: AdminCertificatesViewProps) {
  const [certificates, setCertificates] = useState<IssuedCertificateRecord[]>([]);
  const [courses, setCourses] = useState<CourseRecord[]>([]);
  const [counts, setCounts] = useState<{ total: number; active: number; revoked: number } | null>(
    null
  );
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);

  const [search, setSearch] = useState('');
  const [courseFilter, setCourseFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [designFilter, setDesignFilter] = useState<'all' | 'track' | 'msme'>('all');
  const [designCounts, setDesignCounts] = useState<{
    all: number;
    track: number;
    msme: number;
  } | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [downloadingPngId, setDownloadingPngId] = useState<string | null>(null);

  // Preview Modal
  const [previewCert, setPreviewCert] = useState<IssuedCertificateRecord | null>(null);
  const [previewImgUrl, setPreviewImgUrl] = useState<string | null>(null);
  const [previewLoading, setPreviewLoading] = useState(false);

  // QR Modal
  const [qrModalCert, setQrModalCert] = useState<IssuedCertificateRecord | null>(null);

  // Revoke Modal
  const [revokeTarget, setRevokeTarget] = useState<IssuedCertificateRecord | null>(null);
  const [revokeReason, setRevokeReason] = useState('');
  const [revoking, setRevoking] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let objectUrlToRevoke: string | null = null;
    if (!previewCert) {
      setPreviewImgUrl(null);
      return;
    }
    setPreviewLoading(true);
    setPreviewImgUrl(null);

    const loadPreview = async () => {
      try {
        const pngRes = await fetch(`/api/admin/certificates/${previewCert.id}/png?view=1`, {
          credentials: 'include',
        });
        if (pngRes.ok) {
          const blob = await pngRes.blob();
          objectUrlToRevoke = URL.createObjectURL(blob);
          if (!cancelled) setPreviewImgUrl(objectUrlToRevoke);
          return;
        }
        const pdfRendered = await renderPdfUrlToDataUrl(
          `/api/admin/certificates/${previewCert.id}/pdf?view=1`
        );
        if (!cancelled) setPreviewImgUrl(pdfRendered.dataUrl);
      } catch {
        if (!cancelled) setPreviewImgUrl(null);
      } finally {
        if (!cancelled) setPreviewLoading(false);
      }
    };

    void loadPreview();
    return () => {
      cancelled = true;
      if (objectUrlToRevoke) URL.revokeObjectURL(objectUrlToRevoke);
    };
  }, [previewCert]);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [certRes, crsRes, statsRes] = await Promise.all([
        adminApi.listCertificates({
          q: search,
          course_id: courseFilter,
          status: statusFilter,
          design: designFilter === 'all' ? '' : designFilter,
          page,
          limit: 20,
        }),
        adminApi.listCourses().catch(() => ({ courses: [] })),
        adminApi.getStats().catch(() => null),
      ]);
      setCertificates(certRes.certificates);
      setTotal(certRes.pagination.total);
      if (certRes.designCounts) {
        setDesignCounts(certRes.designCounts);
      }
      setCourses(crsRes.courses || []);
      if (statsRes) {
        setCounts({
          total: statsRes.stats.totalCertificates,
          active: statsRes.stats.activeCertificates,
          revoked: statsRes.stats.revokedCertificates,
        });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load certificates');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, courseFilter, statusFilter, designFilter]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    void loadData();
  };

  const handleCopyVerifyUrl = (cert: IssuedCertificateRecord) => {
    navigator.clipboard?.writeText(getOfficialVerifyUrl(cert.certificate_id));
    setCopiedId(cert.id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const handleDownloadPng = async (cert: IssuedCertificateRecord) => {
    setDownloadingPngId(cert.id);
    setError(null);
    try {
      const res = await fetch(`/api/admin/certificates/${cert.id}/png`, {
        credentials: 'include',
      });
      if (res.ok) {
        const blob = await res.blob();
        downloadBlob(blob, `${cert.certificate_id}.png`);
        return;
      }
      // Fallback for older certificates that only archived PDF
      const rendered = await renderPdfUrlToDataUrl(`/api/admin/certificates/${cert.id}/pdf`);
      const pngRes = await fetch(rendered.dataUrl);
      const blob = await pngRes.blob();
      downloadBlob(blob, `${cert.certificate_id}.png`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to download PNG');
    } finally {
      setDownloadingPngId(null);
    }
  };

  const handleConfirmRevoke = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!revokeTarget) return;
    setRevoking(true);
    try {
      await adminApi.revokeCertificate(
        revokeTarget.id,
        revokeReason.trim() || 'Revoked by administrator'
      );
      setRevokeTarget(null);
      setRevokeReason('');
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to revoke certificate');
    } finally {
      setRevoking(false);
    }
  };

  const handleRestore = async (cert: IssuedCertificateRecord) => {
    try {
      await adminApi.restoreCertificate(cert.id);
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to restore certificate');
    }
  };

  const selectCls =
    'rounded-full bg-background border border-border px-3.5 py-2 text-xs text-primary outline-none focus-visible:ring-2 focus-visible:ring-ember';

  return (
    <div className="space-y-5">
      {/* Header + Minimal Counts */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-baseline gap-3">
          <h1 className="text-xl sm:text-2xl font-semibold tracking-[-0.03em] text-primary">
            Registry
          </h1>
          {counts && (
            <span className="font-mono text-[11px] text-muted">
              {counts.total} issued · {counts.active} active · {counts.revoked} revoked
            </span>
          )}
        </div>

        {onIssueNew && (
          <button
            type="button"
            onClick={onIssueNew}
            className="btn-pill-primary !py-2 !px-4 !min-h-[36px] !text-xs font-medium cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Issue Certificate</span>
          </button>
        )}
      </div>

      {error && (
        <div className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-600 dark:text-red-400">
          {error}
        </div>
      )}

      {/* Design Edition Tabs: Separate 3D Track Icon vs MSME & AICTE (New) */}
      <div
        role="tablist"
        aria-label="Certificate design edition"
        className="inline-flex flex-wrap items-center rounded-2xl sm:rounded-full bg-surface border border-border-subtle p-1 gap-1"
      >
        {(
          [
            {
              id: 'all',
              label: 'All Designs',
              count: designCounts?.all ?? counts?.total,
            },
            {
              id: 'track',
              label: '3D Track Icon',
              count: designCounts?.track,
            },
            {
              id: 'msme',
              label: 'MSME & AICTE (New)',
              count: designCounts?.msme,
            },
          ] as const
        ).map((tab) => {
          const active = designFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setDesignFilter(tab.id);
                setPage(1);
              }}
              className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                active
                  ? 'bg-primary text-background shadow-2xs'
                  : 'text-secondary hover:text-primary'
              }`}
            >
              <span>{tab.label}</span>
              {typeof tab.count === 'number' && (
                <span
                  className={`font-mono text-[10.5px] px-1.5 py-0.5 rounded-full ${
                    active ? 'bg-background/15 text-background' : 'bg-background text-muted'
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Search & Filters */}
      <form
        onSubmit={handleSearch}
        className="rounded-[20px] bg-surface border border-border-subtle p-2.5 flex flex-col sm:flex-row items-stretch sm:items-center gap-2"
      >
        <div className="flex-1 relative flex items-center">
          <Search className="w-4 h-4 text-muted absolute left-3.5 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search ID, student, or roll no..."
            className="w-full rounded-full bg-background border border-border pl-10 pr-4 py-2 text-xs text-primary placeholder:text-muted/60 outline-none focus-visible:ring-2 focus-visible:ring-ember"
          />
        </div>

        {courses.length > 0 && (
          <select
            value={courseFilter}
            onChange={(e) => {
              setCourseFilter(e.target.value);
              setPage(1);
            }}
            className={selectCls}
          >
            <option value="">All Courses</option>
            {courses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.course_name}
              </option>
            ))}
          </select>
        )}

        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
          className={selectCls}
        >
          <option value="">All Statuses</option>
          <option value="active">Active</option>
          <option value="revoked">Revoked</option>
        </select>

        <button
          type="submit"
          className="rounded-full bg-primary text-background px-4 py-2 text-xs font-medium shrink-0 cursor-pointer hover:opacity-90"
        >
          Search
        </button>
      </form>

      {/* Certificates Table */}
      <div className="rounded-[24px] bg-surface border border-border-subtle overflow-hidden">
        <div className="overflow-x-auto">
          {loading ? (
            <div className="p-10 text-center text-sm text-secondary">Loading registry…</div>
          ) : certificates.length === 0 ? (
            <div className="p-10 text-center space-y-3">
              <p className="text-sm text-secondary">No certificates found.</p>
              {onIssueNew && (
                <button
                  type="button"
                  onClick={onIssueNew}
                  className="btn-pill-primary !py-2 !px-4 !min-h-[36px] !text-xs cursor-pointer"
                >
                  Issue First Certificate
                </button>
              )}
            </div>
          ) : (
            <table className="w-full text-left text-xs">
              <thead className="border-b border-border-subtle font-mono uppercase text-[10.5px] text-muted">
                <tr>
                  <th className="py-3.5 px-5">Credential ID</th>
                  <th className="py-3.5 px-4">Student</th>
                  <th className="py-3.5 px-4">Course</th>
                  <th className="py-3.5 px-4">Design</th>
                  <th className="py-3.5 px-4">Issued</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {certificates.map((cert) => {
                  const design = classifyCertificateDesign({
                    templateId: cert.template_id,
                    templateFileUrl: cert.template_file_url,
                  });
                  const spec = findCourseCertificateSpec({
                    templateId: cert.template_id,
                    courseName: cert.course_name,
                  });
                  return (
                    <tr key={cert.id} className="hover:bg-surface-hover/60 transition-colors">
                      <td className="py-3.5 px-5 font-mono font-semibold text-primary whitespace-nowrap">
                        {cert.certificate_id}
                        {cert.reissued_from_id && (
                          <span className="ml-2 rounded-full bg-ember/15 px-2 py-0.5 text-[9.5px] text-primary">
                            REISSUED
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-medium text-primary">{cert.student_name}</div>
                        <div className="font-mono text-[11px] text-muted">{cert.roll_number}</div>
                      </td>
                      <td className="py-3.5 px-4 text-secondary">{cert.course_name}</td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        {design === 'msme' ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-ember/12 border border-ember/30 px-2.5 py-0.5 text-[10.5px] font-medium text-primary">
                            <span className="h-1.5 w-1.5 rounded-full bg-ember" aria-hidden="true" />
                            <span>MSME &amp; AICTE (New)</span>
                          </span>
                        ) : design === 'track' ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-background border border-border-subtle px-2.5 py-0.5 text-[10.5px] font-medium text-secondary">
                            {spec?.iconUrl && (
                              <img
                                src={spec.iconUrl}
                                alt=""
                                className="h-3.5 w-3.5 object-contain shrink-0"
                              />
                            )}
                            <span>3D Track Icon</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center rounded-full bg-background border border-border-subtle px-2.5 py-0.5 text-[10.5px] font-medium text-muted">
                            {cert.template_name || 'Custom'}
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-secondary whitespace-nowrap">
                        {cert.issue_date}
                      </td>
                      <td className="py-3.5 px-4">
                        <Badge variant={cert.status === 'active' ? 'live' : 'ember'} dot>
                          {cert.status}
                        </Badge>
                      </td>
                      <td className="py-3.5 px-5 text-right whitespace-nowrap space-x-1">
                        <button
                          type="button"
                          onClick={() => setPreviewCert(cert)}
                          title="Preview Certificate"
                          className="inline-flex items-center gap-1 rounded-full bg-background border border-border-subtle px-2.5 py-1 text-[11px] text-primary hover:border-border cursor-pointer"
                        >
                          <Eye className="w-3 h-3" />
                          <span>View</span>
                        </button>
                        <Link
                          to={`/verify/${encodeURIComponent(cert.certificate_id)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="View Online"
                          className="inline-flex items-center gap-1 rounded-full bg-background border border-border-subtle px-2.5 py-1 text-[11px] text-link hover:border-border"
                        >
                          <ExternalLink className="w-3 h-3" />
                          <span>Online</span>
                        </Link>
                        <a
                          href={`/api/admin/certificates/${cert.id}/pdf`}
                          title="Download PDF"
                          className="inline-flex items-center gap-1 rounded-full bg-background border border-border-subtle px-2.5 py-1 text-[11px] text-primary hover:border-border"
                        >
                          <Download className="w-3 h-3" />
                          <span>PDF</span>
                        </a>
                        <button
                          type="button"
                          disabled={downloadingPngId === cert.id}
                          onClick={() => void handleDownloadPng(cert)}
                          title="Download PNG"
                          className="inline-flex items-center gap-1 rounded-full bg-background border border-border-subtle px-2.5 py-1 text-[11px] text-primary hover:border-border disabled:opacity-45 cursor-pointer"
                        >
                          <FileImage className="w-3 h-3" />
                          <span>{downloadingPngId === cert.id ? '…' : 'PNG'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setQrModalCert(cert)}
                          title="QR Code"
                          className="inline-flex items-center gap-1 rounded-full bg-background border border-border-subtle px-2 py-1 text-[11px] text-primary hover:border-border cursor-pointer"
                        >
                          <QrCode className="w-3 h-3 text-ember" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCopyVerifyUrl(cert)}
                          title="Copy Verify Link"
                          className="inline-flex items-center gap-1 rounded-full bg-background border border-border-subtle px-2 py-1 text-[11px] text-primary hover:border-border cursor-pointer"
                        >
                          {copiedId === cert.id ? (
                            <Check className="w-3 h-3 text-emerald-500" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                        </button>
                        {onReissue && (
                          <button
                            type="button"
                            onClick={() => onReissue(cert)}
                            title="Reissue"
                            className="inline-flex items-center gap-1 rounded-full bg-background border border-border-subtle px-2 py-1 text-[11px] text-primary hover:border-border cursor-pointer"
                          >
                            <RefreshCw className="w-3 h-3" />
                          </button>
                        )}
                        {cert.status === 'active' ? (
                          <button
                            type="button"
                            onClick={() => setRevokeTarget(cert)}
                            title="Revoke"
                            className="inline-flex items-center gap-1 rounded-full border border-red-500/30 bg-red-500/10 px-2 py-1 text-[11px] text-red-600 dark:text-red-400 hover:bg-red-500/20 cursor-pointer"
                          >
                            <Ban className="w-3 h-3" />
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleRestore(cert)}
                            title="Restore"
                            className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-1 text-[11px] text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 cursor-pointer"
                          >
                            <RotateCcw className="w-3 h-3" />
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>

        {total > 20 && (
          <div className="px-5 py-3.5 border-t border-border-subtle flex items-center justify-between text-xs text-secondary">
            <span>
              Page {page} · {total} records
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
                className="rounded-full bg-background border border-border-subtle px-3.5 py-1 disabled:opacity-40 cursor-pointer"
              >
                Prev
              </button>
              <button
                type="button"
                disabled={page * 20 >= total}
                onClick={() => setPage((p) => p + 1)}
                className="rounded-full bg-background border border-border-subtle px-3.5 py-1 disabled:opacity-40 cursor-pointer"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Preview Modal */}
      {previewCert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="w-full max-w-4xl rounded-[24px] bg-background border border-border p-5 sm:p-6 shadow-2xl relative max-h-[92vh] flex flex-col">
            <button
              type="button"
              onClick={() => setPreviewCert(null)}
              aria-label="Close preview"
              className="absolute top-4 right-4 h-8 w-8 rounded-full bg-surface hover:bg-surface-hover flex items-center justify-center text-secondary hover:text-primary cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex flex-wrap items-center gap-3 pr-10 mb-4">
              <span className="font-mono text-sm font-semibold text-primary">
                {previewCert.certificate_id}
              </span>
              <Badge variant={previewCert.status === 'active' ? 'live' : 'ember'} dot>
                {previewCert.status}
              </Badge>
              <span className="rounded-full bg-surface border border-border-subtle px-2.5 py-0.5 text-[11px] font-medium text-secondary">
                {formatDesignLabel(previewCert)}
              </span>
              <span className="text-xs text-secondary">
                {previewCert.student_name} · {previewCert.course_name}
              </span>
            </div>

            {previewCert.revoked_reason && (
              <div className="mb-3 rounded-2xl bg-red-500/10 border border-red-500/25 px-4 py-2 text-xs text-red-600 dark:text-red-400">
                Revoked: {previewCert.revoked_reason}
              </div>
            )}

            <div className="flex-1 min-h-[340px] rounded-2xl border border-border-subtle overflow-auto bg-surface p-4 flex items-center justify-center">
              {previewLoading ? (
                <span className="text-xs text-secondary">Rendering preview…</span>
              ) : previewImgUrl ? (
                <img
                  src={previewImgUrl}
                  alt={`Certificate ${previewCert.certificate_id}`}
                  className="max-h-[58vh] w-auto rounded-lg shadow-sm border border-zinc-200 bg-white"
                />
              ) : (
                <span className="text-xs text-secondary">Preview unavailable.</span>
              )}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-muted font-mono">Issued {previewCert.issue_date}</span>
              <div className="flex flex-wrap gap-2">
                <Link
                  to={`/verify/${encodeURIComponent(previewCert.certificate_id)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-surface border border-border-subtle px-4 py-2 text-xs font-medium text-link hover:bg-surface-hover"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>View Online</span>
                </Link>
                <a
                  href={`/api/admin/certificates/${previewCert.id}/pdf?view=1`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-surface border border-border-subtle px-4 py-2 text-xs font-medium text-primary hover:bg-surface-hover"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Open PDF</span>
                </a>
                <a
                  href={`/api/admin/certificates/${previewCert.id}/qr`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-surface border border-border-subtle px-4 py-2 text-xs font-medium text-primary hover:bg-surface-hover"
                >
                  <QrCode className="w-3.5 h-3.5" />
                  <span>QR</span>
                </a>
                <button
                  type="button"
                  onClick={() => void handleDownloadPng(previewCert)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-surface border border-border-subtle px-4 py-2 text-xs font-medium text-primary hover:bg-surface-hover cursor-pointer"
                >
                  <FileImage className="w-3.5 h-3.5" />
                  <span>PNG</span>
                </button>
                <a
                  href={`/api/admin/certificates/${previewCert.id}/pdf`}
                  className="btn-pill-primary !py-2 !px-5 !min-h-[36px] !text-xs font-medium"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>PDF</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Revoke Modal */}
      {revokeTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-[24px] bg-background border border-border p-6 shadow-2xl">
            <h2 className="text-lg font-semibold tracking-[-0.02em] text-primary">
              Revoke {revokeTarget.certificate_id}
            </h2>
            <form onSubmit={handleConfirmRevoke} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-medium text-secondary mb-1.5">Reason *</label>
                <textarea
                  rows={3}
                  required
                  value={revokeReason}
                  onChange={(e) => setRevokeReason(e.target.value)}
                  placeholder="Reason for revocation…"
                  className="w-full rounded-xl bg-surface border border-border px-3.5 py-2.5 text-xs text-primary outline-none focus-visible:ring-2 focus-visible:ring-ember"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setRevokeTarget(null)}
                  className="btn-pill-secondary !py-2 !px-4 !min-h-[38px] !text-xs cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={revoking}
                  className="tap rounded-full bg-red-600 hover:bg-red-700 px-5 py-2 text-xs font-medium text-white disabled:opacity-50 cursor-pointer"
                >
                  {revoking ? 'Revoking…' : 'Revoke'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <CertificateQrModal certificate={qrModalCert} onClose={() => setQrModalCert(null)} />
    </div>
  );
}
