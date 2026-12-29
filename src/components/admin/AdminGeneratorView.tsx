import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  Check,
  ChevronDown,
  Copy,
  Download,
  ExternalLink,
  FileImage,
  FileText,
  Plus,
  QrCode,
  RefreshCw,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  COURSE_CERTIFICATE_SPECS,
  MSME_AICTE_TEMPLATE_ID,
  findCourseCertificateSpec,
  type CourseCertificateSpec,
} from '../../config/courseCertificates';
import { adminApi } from '../../lib/adminApi';
import { downloadBlob, generateCertificatePackage } from '../../lib/certificatePdf';
import {
  parseFieldConfiguration,
  type CertificateRenderPayload,
  type CertificateTemplateRecord,
  type CourseRecord,
  type IssuedCertificateRecord,
} from '../../lib/certificateTypes';
import CertificateDateField, { formatCertificateDate } from './CertificateDateField';
import CertificatePreviewCanvas from './CertificatePreviewCanvas';
import { getOfficialVerifyUrl } from './CertificateQrModal';
import type { EditorDraftSeed } from './AdminCertificateEditorView';

interface AdminGeneratorViewProps {
  reissueSource?: IssuedCertificateRecord | null;
  onClearReissue?: () => void;
  onOpenRegistry?: () => void;
  onOpenInEditor?: (draft: EditorDraftSeed) => void;
}

const formatIssueDate = () => formatCertificateDate(new Date());

const DEFAULT_SPEC =
  COURSE_CERTIFICATE_SPECS.find((s) => s.slug === 'full-stack-development') ||
  COURSE_CERTIFICATE_SPECS[0];

export default function AdminGeneratorView({
  reissueSource,
  onClearReissue,
  onOpenRegistry,
  onOpenInEditor,
}: AdminGeneratorViewProps) {
  const [templates, setTemplates] = useState<CertificateTemplateRecord[]>([]);
  const [allTemplates, setAllTemplates] = useState<CertificateTemplateRecord[]>([]);
  const [courses, setCourses] = useState<CourseRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Direct Quick Issue Form State
  const [studentName, setStudentName] = useState('');
  const [rollNumber, setRollNumber] = useState('');
  const [institution, setInstitution] = useState('');
  const [courseName, setCourseName] = useState(DEFAULT_SPEC.courseName);
  const [templateId, setTemplateId] = useState(DEFAULT_SPEC.templateId);
  const [startDate, setStartDate] = useState('June 15, 2026');
  const [endDate, setEndDate] = useState('August 30, 2026');
  const [issueDate, setIssueDate] = useState(formatIssueDate);
  const [grade, setGrade] = useState('Outstanding');
  const [showInstitution, setShowInstitution] = useState(true);
  const [showAffiliationLogos, setShowAffiliationLogos] = useState(true);

  const [certId, setCertId] = useState('');
  const [verifyUrl, setVerifyUrl] = useState('');
  const [generatingId, setGeneratingId] = useState(false);
  const [issuing, setIssuing] = useState(false);
  const [exporting, setExporting] = useState<'pdf' | 'png' | null>(null);
  const [issuedCert, setIssuedCert] = useState<IssuedCertificateRecord | null>(null);
  const [copiedUrl, setCopiedUrl] = useState(false);

  const activeTemplate = useMemo(
    () =>
      templates.find((t) => t.id === templateId) ||
      allTemplates.find((t) => t.id === templateId) ||
      templates[0] ||
      allTemplates[0] ||
      null,
    [allTemplates, templates, templateId]
  );

  const activeSpec = useMemo(
    () =>
      findCourseCertificateSpec({
        templateId: activeTemplate?.id,
        courseName,
      }),
    [activeTemplate?.id, courseName]
  );

  const isMsmeTemplate = activeTemplate?.id === MSME_AICTE_TEMPLATE_ID;
  const isTrackTemplate = useMemo(
    () => COURSE_CERTIFICATE_SPECS.some((s) => s.templateId === activeTemplate?.id),
    [activeTemplate?.id]
  );
  const hasMsmeTemplate = useMemo(
    () =>
      templates.some((t) => t.id === MSME_AICTE_TEMPLATE_ID) ||
      allTemplates.some((t) => t.id === MSME_AICTE_TEMPLATE_ID),
    [allTemplates, templates]
  );

  // Sync dynamic completion statement & toggleable layers (institution + affiliation badges)
  const effectiveTemplate = useMemo<CertificateTemplateRecord | null>(() => {
    if (!activeTemplate) return null;
    const parsed = parseFieldConfiguration(activeTemplate.field_configuration);
    const updated = parsed.map((f) => {
      if (f.key === 'institution') {
        return { ...f, visible: showInstitution };
      }
      if (!isMsmeTemplate && (f.key === 'msme_logo' || f.key === 'aicte_logo')) {
        return { ...f, visible: showAffiliationLogos };
      }
      if (
        isMsmeTemplate &&
        f.key === 'body_text' &&
        activeSpec?.completionStatement
      ) {
        return { ...f, templateText: activeSpec.completionStatement };
      }
      return f;
    });
    return {
      ...activeTemplate,
      field_configuration: JSON.stringify(updated),
    };
  }, [
    activeTemplate,
    activeSpec?.completionStatement,
    isMsmeTemplate,
    showAffiliationLogos,
    showInstitution,
  ]);

  const courseSuggestions = useMemo(() => {
    const titles = new Set<string>(COURSE_CERTIFICATE_SPECS.map((s) => s.courseName));
    courses.forEach((c) => {
      if (c.course_name) titles.add(c.course_name);
    });
    return Array.from(titles);
  }, [courses]);

  const allocateFreshId = async (prefixOverride?: string) => {
    setGeneratingId(true);
    setError(null);
    try {
      const prefix = prefixOverride || activeTemplate?.id_prefix || 'GRV-INT';
      const res = await adminApi.getNextCertificateId(prefix);
      setCertId(res.certificate_id);
      setVerifyUrl(res.verify_url || getOfficialVerifyUrl(res.certificate_id));
      return res;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not allocate unique ID');
      return null;
    } finally {
      setGeneratingId(false);
    }
  };

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    Promise.all([adminApi.listTemplates(), adminApi.listCourses().catch(() => ({ courses: [] }))])
      .then(([tplRes, crsRes]) => {
        if (cancelled) return;
        const activeTpls = tplRes.templates.filter((t) => t.status === 'active');
        const list = activeTpls.length > 0 ? activeTpls : tplRes.templates;
        setAllTemplates(tplRes.templates);
        setTemplates(list);
        setCourses(crsRes.courses || []);

        let initialTpl: CertificateTemplateRecord | undefined;
        if (reissueSource) {
          setStudentName(reissueSource.student_name);
          setRollNumber(reissueSource.roll_number);
          setInstitution(reissueSource.institution || '');
          setCourseName(reissueSource.course_name);
          setStartDate(reissueSource.start_date);
          setEndDate(reissueSource.end_date);
          setGrade(reissueSource.grade || 'Outstanding');
          initialTpl =
            list.find((t) => t.id === reissueSource.template_id) ||
            tplRes.templates.find((t) => t.id === reissueSource.template_id) ||
            list[0];
        } else {
          initialTpl =
            list.find((t) => t.id === DEFAULT_SPEC.templateId) ||
            tplRes.templates.find((t) => t.id === DEFAULT_SPEC.templateId) ||
            list[0];
        }

        if (initialTpl) {
          setTemplateId(initialTpl.id);
          setShowInstitution(true);
          void allocateFreshId(initialTpl.id_prefix);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load templates');
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reissueSource]);

  const selectCourseSpec = (spec: CourseCertificateSpec) => {
    setCourseName(spec.courseName);
    setIssuedCert(null);
    if (isMsmeTemplate) {
      void allocateFreshId(spec.idPrefix);
      return;
    }
    const matchingTpl =
      templates.find((t) => t.id === spec.templateId) ||
      allTemplates.find((t) => t.id === spec.templateId);
    if (matchingTpl) {
      setTemplateId(matchingTpl.id);
      void allocateFreshId(matchingTpl.id_prefix || spec.idPrefix);
    } else {
      void allocateFreshId(spec.idPrefix);
    }
  };

  const switchDesignEdition = (edition: 'track' | 'msme') => {
    setIssuedCert(null);
    if (edition === 'msme') {
      const msmeTpl =
        templates.find((t) => t.id === MSME_AICTE_TEMPLATE_ID) ||
        allTemplates.find((t) => t.id === MSME_AICTE_TEMPLATE_ID);
      if (msmeTpl) {
        setTemplateId(msmeTpl.id);
        setShowInstitution(true);
        const matched = findCourseCertificateSpec({ courseName });
        void allocateFreshId(matched?.idPrefix || msmeTpl.id_prefix);
      }
      return;
    }
    const matched = findCourseCertificateSpec({ courseName }) || DEFAULT_SPEC;
    setCourseName(matched.courseName);
    const trackTpl =
      templates.find((t) => t.id === matched.templateId) ||
      allTemplates.find((t) => t.id === matched.templateId) ||
      templates[0];
    if (trackTpl) {
      setTemplateId(trackTpl.id);
      setShowInstitution(true);
      void allocateFreshId(trackTpl.id_prefix || matched.idPrefix);
    }
  };

  const handleCourseNameInput = (value: string) => {
    setCourseName(value);
    setIssuedCert(null);
    const matched = findCourseCertificateSpec({ courseName: value });
    if (matched) {
      if (isMsmeTemplate) {
        void allocateFreshId(matched.idPrefix);
        return;
      }
      const matchingTpl =
        templates.find((t) => t.id === matched.templateId) ||
        allTemplates.find((t) => t.id === matched.templateId);
      if (matchingTpl && matchingTpl.id !== templateId) {
        setTemplateId(matchingTpl.id);
        void allocateFreshId(matchingTpl.id_prefix || matched.idPrefix);
      }
    }
  };

  const effectiveId = (certId || `${activeSpec?.idPrefix || 'GRV-INT'}-2026-PREVIEW`)
    .trim()
    .toUpperCase();
  const effectiveVerifyUrl = verifyUrl || getOfficialVerifyUrl(effectiveId);

  const previewPayload: CertificateRenderPayload = {
    certificate_id: effectiveId,
    student_name: studentName.trim() || 'Student Name',
    roll_number: rollNumber.trim().toUpperCase() || 'ROLL-NO',
    institution: showInstitution ? institution.trim() : '',
    course_name: courseName.trim() || 'Course / Program',
    start_date: startDate.trim() || 'Start Date',
    end_date: endDate.trim() || 'Completion Date',
    issue_date: issueDate.trim() || formatIssueDate(),
    grade: grade.trim() || 'Outstanding',
    verify_url: effectiveVerifyUrl,
  };

  const handleCertIdChange = (value: string) => {
    const clean = value.toUpperCase().replace(/[^A-Z0-9-]/g, '');
    setCertId(clean);
    setVerifyUrl(clean ? getOfficialVerifyUrl(clean) : '');
    setIssuedCert(null);
  };

  const handleExport = async (format: 'pdf' | 'png') => {
    if (!effectiveTemplate) return;
    setExporting(format);
    setError(null);
    try {
      const { pdfBlob, pngBlob } = await generateCertificatePackage(effectiveTemplate, previewPayload);
      if (format === 'pdf') {
        downloadBlob(pdfBlob, `${effectiveId}.pdf`);
      } else {
        downloadBlob(pngBlob, `${effectiveId}.png`);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : `Failed to export ${format.toUpperCase()}`);
    } finally {
      setExporting(null);
    }
  };

  const handleIssueSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!effectiveTemplate) {
      setError('No active certificate template found.');
      return;
    }
    if (
      !studentName.trim() ||
      !rollNumber.trim() ||
      !courseName.trim() ||
      !certId.trim() ||
      !startDate.trim() ||
      !endDate.trim() ||
      !issueDate.trim()
    ) {
      setError('Enter Student Name, Roll Number, Course, Credential ID, and all Dates.');
      return;
    }

    setIssuing(true);
    setError(null);
    try {
      const cleanPayload: CertificateRenderPayload = {
        certificate_id: effectiveId,
        student_name: studentName.trim(),
        roll_number: rollNumber.trim().toUpperCase(),
        institution: showInstitution ? institution.trim() : '',
        course_name: courseName.trim(),
        start_date: startDate.trim(),
        end_date: endDate.trim(),
        issue_date: issueDate.trim(),
        grade: grade.trim() || 'Outstanding',
        verify_url: getOfficialVerifyUrl(effectiveId),
      };

      const { pdfBlob, pngBlob, qrBlob } = await generateCertificatePackage(
        effectiveTemplate,
        cleanPayload
      );

      const matchedCourse = courses.find(
        (c) => c.course_name.toLowerCase() === cleanPayload.course_name.toLowerCase()
      );

      const res = await adminApi.issueCertificate(
        {
          certificate_id: cleanPayload.certificate_id,
          course_id: matchedCourse?.id || null,
          template_id: effectiveTemplate.id,
          student_name: cleanPayload.student_name,
          roll_number: cleanPayload.roll_number,
          institution: cleanPayload.institution,
          course_name: cleanPayload.course_name,
          grade: cleanPayload.grade,
          start_date: cleanPayload.start_date,
          end_date: cleanPayload.end_date,
          issue_date: cleanPayload.issue_date,
          show_roll_number: true,
          show_grade: true,
          allow_duplicate: true,
          reissued_from_id: reissueSource?.id || null,
        },
        pdfBlob,
        qrBlob,
        pngBlob
      );

      setIssuedCert(res.certificate);
      onClearReissue?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to issue certificate');
    } finally {
      setIssuing(false);
    }
  };

  const handlePrepareNext = () => {
    setIssuedCert(null);
    setStudentName('');
    setRollNumber('');
    setInstitution('');
    onClearReissue?.();
    void allocateFreshId(activeTemplate?.id_prefix || activeSpec?.idPrefix || 'GRV-INT');
  };

  const inputCls =
    'w-full rounded-xl bg-background border border-border px-3.5 py-2.5 text-xs text-primary placeholder:text-muted/55 outline-none focus-visible:ring-2 focus-visible:ring-ember transition-shadow';

  if (loading) {
    return (
      <div className="rounded-[24px] bg-surface border border-border-subtle p-10 text-center text-sm text-secondary">
        Loading generator…
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Minimal Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <h1 className="text-xl sm:text-2xl font-semibold tracking-[-0.03em] text-primary">
            {reissueSource ? `Reissue ${reissueSource.certificate_id}` : 'Issue Certificate'}
          </h1>
          {reissueSource && onClearReissue && (
            <button
              type="button"
              onClick={handlePrepareNext}
              className="inline-flex items-center gap-1 rounded-full bg-surface border border-border-subtle px-2.5 py-1 text-[11px] text-secondary hover:text-primary cursor-pointer"
            >
              <X className="w-3 h-3" />
              <span>Cancel reissue</span>
            </button>
          )}
        </div>

        {onOpenRegistry && (
          <button
            type="button"
            onClick={onOpenRegistry}
            className="text-xs font-medium text-secondary hover:text-primary transition-colors cursor-pointer"
          >
            View Registry &rarr;
          </button>
        )}
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-600 dark:text-red-400 flex items-center gap-2"
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left: Direct Quick Issue Form */}
        <form
          onSubmit={handleIssueSubmit}
          className="xl:col-span-5 rounded-[24px] bg-surface border border-border-subtle p-5 sm:p-6 space-y-4"
        >
          {/* Design Style Switcher */}
          {hasMsmeTemplate && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-medium text-secondary">
                  Certificate Design
                </span>
                {!isMsmeTemplate && (
                  <label className="inline-flex items-center gap-1 text-[10.5px] text-secondary cursor-pointer">
                    <input
                      type="checkbox"
                      checked={showAffiliationLogos}
                      onChange={(e) => {
                        setShowAffiliationLogos(e.target.checked);
                        setIssuedCert(null);
                      }}
                      className="accent-ember"
                    />
                    <span>MSME &amp; AICTE</span>
                  </label>
                )}
              </div>
              <div className="grid grid-cols-2 rounded-xl bg-background border border-border-subtle p-1 gap-1">
                <button
                  type="button"
                  onClick={() => switchDesignEdition('track')}
                  className={`rounded-lg py-1.5 px-2.5 text-[11px] font-medium transition-colors cursor-pointer ${
                    isTrackTemplate
                      ? 'bg-primary text-background'
                      : 'text-secondary hover:text-primary'
                  }`}
                >
                  3D Track Icon
                </button>
                <button
                  type="button"
                  onClick={() => switchDesignEdition('msme')}
                  className={`rounded-lg py-1.5 px-2.5 text-[11px] font-medium transition-colors cursor-pointer ${
                    isMsmeTemplate
                      ? 'bg-primary text-background'
                      : 'text-secondary hover:text-primary'
                  }`}
                >
                  MSME &amp; AICTE (New)
                </button>
              </div>
            </div>
          )}

          {/* Course Certificate Picker with Icons */}
          <div>
            <span className="block text-[11px] font-medium text-secondary mb-2">
              Course Certificate
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {COURSE_CERTIFICATE_SPECS.map((spec) => {
                const selected =
                  activeTemplate?.id === spec.templateId ||
                  courseName.trim().toLowerCase() === spec.courseName.toLowerCase();
                return (
                  <button
                    key={spec.slug}
                    type="button"
                    onClick={() => selectCourseSpec(spec)}
                    className={`flex items-center gap-2 rounded-xl border px-2.5 py-1.5 text-left text-[11px] font-medium transition-all cursor-pointer ${
                      selected
                        ? 'bg-primary text-background border-primary shadow-2xs'
                        : 'bg-background text-primary border-border-subtle hover:border-border'
                    }`}
                  >
                    <img
                      src={spec.iconUrl}
                      alt=""
                      className="h-5 w-5 shrink-0 object-contain"
                    />
                    <span className="truncate">{spec.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Credential ID */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="cert-id" className="text-[11px] font-medium text-secondary">
                Credential ID *
              </label>
              <button
                type="button"
                disabled={generatingId}
                onClick={() =>
                  void allocateFreshId(activeTemplate?.id_prefix || activeSpec?.idPrefix)
                }
                className="inline-flex items-center gap-1 text-[11px] font-medium text-link hover:underline cursor-pointer disabled:opacity-50"
              >
                <RefreshCw className={`w-3 h-3 ${generatingId ? 'animate-spin' : ''}`} />
                <span>New ID</span>
              </button>
            </div>
            <input
              id="cert-id"
              type="text"
              required
              value={certId}
              onChange={(e) => handleCertIdChange(e.target.value)}
              placeholder="GRV-FSD-2026-XXXXXX"
              className={`${inputCls} font-mono uppercase tracking-wider font-medium`}
            />
          </div>

          {/* Student Name */}
          <div>
            <label htmlFor="student-name" className="block text-[11px] font-medium text-secondary mb-1.5">
              Student Name *
            </label>
            <input
              id="student-name"
              type="text"
              required
              value={studentName}
              onChange={(e) => {
                setStudentName(e.target.value);
                setIssuedCert(null);
              }}
              placeholder="e.g. Saketh"
              className={inputCls}
            />
          </div>

          {/* Roll No + Institution */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="roll-no" className="block text-[11px] font-medium text-secondary mb-1.5">
                Roll Number *
              </label>
              <input
                id="roll-no"
                type="text"
                required
                value={rollNumber}
                onChange={(e) => {
                  setRollNumber(e.target.value.toUpperCase());
                  setIssuedCert(null);
                }}
                placeholder="e.g. 24RU5A0504"
                className={`${inputCls} font-mono uppercase`}
              />
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="institution" className="text-[11px] font-medium text-secondary">
                  College / University
                </label>
                <label className="inline-flex items-center gap-1 text-[10.5px] text-secondary cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showInstitution}
                    onChange={(e) => {
                      setShowInstitution(e.target.checked);
                      setIssuedCert(null);
                    }}
                    className="accent-ember"
                  />
                  <span>Show</span>
                </label>
              </div>
              <input
                id="institution"
                type="text"
                disabled={!showInstitution}
                value={institution}
                onChange={(e) => {
                  setInstitution(e.target.value);
                  setIssuedCert(null);
                }}
                placeholder={showInstitution ? 'e.g. Rayalaseema University (optional)' : 'Hidden on certificate'}
                className={`${inputCls} disabled:opacity-50`}
              />
            </div>
          </div>

          {/* Course Name + Grade */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label htmlFor="course-name" className="block text-[11px] font-medium text-secondary mb-1.5">
                Course Title *
              </label>
              <input
                id="course-name"
                type="text"
                required
                list="gravit-course-suggestions"
                value={courseName}
                onChange={(e) => handleCourseNameInput(e.target.value)}
                placeholder="e.g. Full Stack Development"
                className={inputCls}
              />
              <datalist id="gravit-course-suggestions">
                {courseSuggestions.map((title) => (
                  <option key={title} value={title} />
                ))}
              </datalist>
            </div>
            <div>
              <label htmlFor="grade" className="block text-[11px] font-medium text-secondary mb-1.5">
                Grade
              </label>
              <input
                id="grade"
                type="text"
                value={grade}
                onChange={(e) => {
                  setGrade(e.target.value);
                  setIssuedCert(null);
                }}
                placeholder="Outstanding"
                className={inputCls}
              />
            </div>
          </div>

          {/* Dates (Dropdown Calendar & Presets) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <CertificateDateField
              id="start-date"
              label="Start Date"
              required
              mode="start"
              value={startDate}
              onChange={(val) => {
                setStartDate(val);
                setIssuedCert(null);
              }}
            />
            <CertificateDateField
              id="end-date"
              label="Completion Date"
              required
              mode="end"
              align="right"
              referenceDate={startDate}
              recommendedDuration={activeSpec?.duration}
              value={endDate}
              onChange={(val) => {
                setEndDate(val);
                setIssuedCert(null);
              }}
            />
          </div>

          <div
            className={`grid grid-cols-1 ${templates.length > 1 ? 'sm:grid-cols-2' : ''} gap-3`}
          >
            <CertificateDateField
              id="issue-date"
              label="Issue Date"
              required
              mode="issue"
              referenceDate={endDate}
              value={issueDate}
              onChange={(val) => {
                setIssueDate(val);
                setIssuedCert(null);
              }}
            />

            {/* Template selector (allows picking custom uploaded templates too) */}
            {templates.length > 1 && (
              <div>
                <label
                  htmlFor="template-select"
                  className="block text-[11px] font-medium text-secondary mb-1.5"
                >
                  Template
                </label>
                <div className="relative">
                  <select
                    id="template-select"
                    value={templateId}
                    onChange={(e) => {
                      const nextTpl = templates.find((t) => t.id === e.target.value);
                      setTemplateId(e.target.value);
                      setIssuedCert(null);
                      const spec = findCourseCertificateSpec({ templateId: nextTpl?.id });
                      if (spec) setCourseName(spec.courseName);
                      if (nextTpl?.id_prefix) {
                        void allocateFreshId(nextTpl.id_prefix);
                      }
                    }}
                    className={`${inputCls} appearance-none pr-9 cursor-pointer hover:border-primary/45`}
                  >
                    {templates.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.template_name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="w-3.5 h-3.5 text-muted absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="pt-2 space-y-2.5">
            <button
              type="submit"
              disabled={issuing || !activeTemplate || !certId.trim()}
              className="btn-pill-primary w-full !min-h-[44px] !text-xs font-medium disabled:opacity-45 cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>
                {issuing
                  ? 'Generating & Issuing…'
                  : reissueSource
                    ? 'Confirm Reissue'
                    : 'Issue Certificate'}
              </span>
            </button>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                disabled={!activeTemplate || exporting !== null}
                onClick={() => void handleExport('pdf')}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-background border border-border-subtle hover:border-border py-2 px-3 text-xs font-medium text-primary transition-colors disabled:opacity-45 cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-secondary" />
                <span>{exporting === 'pdf' ? 'Rendering…' : 'Download PDF'}</span>
              </button>
              <button
                type="button"
                disabled={!activeTemplate || exporting !== null}
                onClick={() => void handleExport('png')}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-background border border-border-subtle hover:border-border py-2 px-3 text-xs font-medium text-primary transition-colors disabled:opacity-45 cursor-pointer"
              >
                <FileImage className="w-3.5 h-3.5 text-secondary" />
                <span>{exporting === 'png' ? 'Rendering…' : 'Download PNG'}</span>
              </button>
            </div>
          </div>
        </form>

        {/* Right: Live 1:1 Certificate Preview & Post-Issue Bar */}
        <div className="xl:col-span-7 space-y-4">
          {issuedCert && (
            <div className="rounded-[20px] border border-emerald-500/30 bg-emerald-500/[0.07] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                <span className="text-xs font-medium text-primary">Issued</span>
                <span className="font-mono text-xs font-semibold text-primary">
                  {issuedCert.certificate_id}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <Link
                  to={`/verify/${encodeURIComponent(issuedCert.certificate_id)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-primary text-background px-3 py-1.5 text-[11px] font-medium hover:opacity-90"
                >
                  <ExternalLink className="w-3 h-3" />
                  <span>View Online</span>
                </Link>
                <a
                  href={`/api/admin/certificates/${issuedCert.id}/pdf?view=1`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-background border border-border text-primary px-3 py-1.5 text-[11px] font-medium hover:bg-surface"
                >
                  <FileText className="w-3 h-3" />
                  <span>Open PDF</span>
                </a>
                <a
                  href={`/api/admin/certificates/${issuedCert.id}/pdf`}
                  className="inline-flex items-center gap-1 rounded-full bg-background border border-border text-primary px-3 py-1.5 text-[11px] font-medium hover:bg-surface"
                >
                  <Download className="w-3 h-3" />
                  <span>PDF</span>
                </a>
                <a
                  href={`/api/admin/certificates/${issuedCert.id}/png`}
                  className="inline-flex items-center gap-1 rounded-full bg-background border border-border text-primary px-3 py-1.5 text-[11px] font-medium hover:bg-surface"
                >
                  <FileImage className="w-3 h-3" />
                  <span>PNG</span>
                </a>
                <a
                  href={`/api/admin/certificates/${issuedCert.id}/qr`}
                  className="inline-flex items-center gap-1 rounded-full bg-background border border-border text-primary px-3 py-1.5 text-[11px] font-medium hover:bg-surface"
                >
                  <QrCode className="w-3 h-3" />
                  <span>QR</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(getOfficialVerifyUrl(issuedCert.certificate_id));
                    setCopiedUrl(true);
                    setTimeout(() => setCopiedUrl(false), 1800);
                  }}
                  className="inline-flex items-center gap-1 rounded-full bg-background border border-border text-primary px-3 py-1.5 text-[11px] font-medium hover:bg-surface cursor-pointer"
                >
                  {copiedUrl ? (
                    <Check className="w-3 h-3 text-emerald-500" />
                  ) : (
                    <Copy className="w-3 h-3" />
                  )}
                  <span>{copiedUrl ? 'Copied' : 'Copy Link'}</span>
                </button>
                <button
                  type="button"
                  onClick={handlePrepareNext}
                  className="inline-flex items-center gap-1 rounded-full bg-background border border-border text-primary px-3 py-1.5 text-[11px] font-medium hover:bg-surface cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                  <span>Next</span>
                </button>
              </div>
            </div>
          )}

          <div className="rounded-[24px] bg-surface border border-border-subtle p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3 mb-3 text-[11px] font-mono text-muted">
              <span className="inline-flex items-center gap-2 uppercase tracking-wider">
                {activeSpec && (
                  <img
                    src={activeSpec.iconUrl}
                    alt=""
                    className="h-4 w-4 shrink-0 object-contain"
                  />
                )}
                <span>{effectiveTemplate?.template_name || 'Live Preview'}</span>
              </span>
              <div className="flex items-center gap-3">
                <span className="truncate hidden sm:inline">/verify/{effectiveId}</span>
                {onOpenInEditor && effectiveTemplate && (
                  <button
                    type="button"
                    onClick={() =>
                      onOpenInEditor({
                        templateId: effectiveTemplate.id,
                        studentName: studentName.trim(),
                        rollNumber: rollNumber.trim().toUpperCase(),
                        institution: institution.trim(),
                        courseName: courseName.trim(),
                        startDate: startDate.trim(),
                        endDate: endDate.trim(),
                        issueDate: issueDate.trim(),
                        grade: grade.trim(),
                        certId: effectiveId,
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-full bg-background border border-border-subtle hover:border-border px-2.5 py-1 text-[10.5px] font-sans font-medium text-primary cursor-pointer shrink-0"
                  >
                    <SlidersHorizontal className="w-3 h-3" />
                    <span>Open in Editor</span>
                  </button>
                )}
              </div>
            </div>
            {effectiveTemplate ? (
              <CertificatePreviewCanvas template={effectiveTemplate} payload={previewPayload} />
            ) : (
              <div className="aspect-[4/3] rounded-xl border border-dashed border-border flex items-center justify-center text-xs text-secondary">
                No active template available.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
