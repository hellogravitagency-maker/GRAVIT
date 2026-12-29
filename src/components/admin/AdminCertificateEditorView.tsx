import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  Check,
  Copy,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileImage,
  FilePlus2,
  FileText,
  Grid,
  ImagePlus,
  Layers,
  Plus,
  QrCode,
  RefreshCw,
  RotateCcw,
  Save,
  ShieldCheck,
  Sparkles,
  Trash2,
  Type,
  Undo2,
  Upload,
  X,
} from 'lucide-react';
import {
  COURSE_CERTIFICATE_SPECS,
  MSME_AICTE_TEMPLATE_ID,
  buildCourseTemplateFields,
  buildEditorialTemplateFields,
  buildMsmeAicteTemplateFields,
  findCourseCertificateSpec,
} from '../../config/courseCertificates';
import { adminApi } from '../../lib/adminApi';
import {
  detectTemplateFileDimensions,
  downloadBlob,
  generateCertificatePackage,
} from '../../lib/certificatePdf';
import {
  parseFieldConfiguration,
  type CertificateRenderPayload,
  type CertificateTemplateRecord,
  type CourseRecord,
  type FieldFontFamily,
  type IssuedCertificateRecord,
  type TemplateFieldConfig,
} from '../../lib/certificateTypes';
import CertificateDateField, { formatCertificateDate } from './CertificateDateField';
import CertificatePreviewCanvas from './CertificatePreviewCanvas';
import { getOfficialVerifyUrl } from './CertificateQrModal';

export interface EditorDraftSeed {
  templateId?: string;
  studentName?: string;
  rollNumber?: string;
  institution?: string;
  courseName?: string;
  startDate?: string;
  endDate?: string;
  issueDate?: string;
  grade?: string;
  certId?: string;
}

interface AdminCertificateEditorViewProps {
  initialTemplateId?: string | null;
  initialDraft?: EditorDraftSeed | null;
  onOpenRegistry?: () => void;
}

type LeftPanelTab = 'content' | 'branding' | 'layers';

const PRESET_TOKENS = [
  { label: 'Student Name', key: 'student_name' },
  { label: 'First Name', key: 'first_name' },
  { label: 'Roll No', key: 'roll_number' },
  { label: 'Institution', key: 'institution' },
  { label: 'Course', key: 'course_name' },
  { label: 'Start Date', key: 'start_date' },
  { label: 'End Date', key: 'end_date' },
  { label: 'Issue Date', key: 'issue_date' },
  { label: 'Grade', key: 'grade' },
  { label: 'Certificate ID', key: 'certificate_id' },
];

const DEFAULT_ASSETS: Record<string, string> = {
  brand_logo: '/assets/certificates/gravit-wordmark-dark.png',
  brand_mark: '/assets/logos/halo-g-dark-mark-transparent.svg',
  msme_logo: '/assets/certificates/msme-logo.png',
  aicte_logo: '/assets/certificates/aicte-logo.png',
  official_stamp: '/assets/certificates/gravit-stamp.png',
  founder_signature: '/assets/certificates/founder-signature.png',
};

export default function AdminCertificateEditorView({
  initialTemplateId,
  initialDraft,
  onOpenRegistry,
}: AdminCertificateEditorViewProps) {
  const navigate = useNavigate();

  const [templates, setTemplates] = useState<CertificateTemplateRecord[]>([]);
  const [courses, setCourses] = useState<CourseRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  // Selected template + editable metadata/fields
  const [activeTemplateId, setActiveTemplateId] = useState<string>('');
  const [tplName, setTplName] = useState('');
  const [tplCourseId, setTplCourseId] = useState('');
  const [tplPrefix, setTplPrefix] = useState('GRV-INT');
  const [tplStatus, setTplStatus] = useState<'active' | 'inactive'>('active');
  const [fields, setFields] = useState<TemplateFieldConfig[]>([]);
  const [history, setHistory] = useState<TemplateFieldConfig[][]>([]);
  const [selectedFieldId, setSelectedFieldId] = useState<string | null>(null);

  // Studio UI controls
  const [leftTab, setLeftTab] = useState<LeftPanelTab>('content');
  const [showGuides, setShowGuides] = useState(true);
  const [zoomMode, setZoomMode] = useState<'fit' | '75' | '100'>('fit');
  const [saving, setSaving] = useState(false);
  const [uploadingAsset, setUploadingAsset] = useState<string | null>(null);
  const [exporting, setExporting] = useState<'pdf' | 'png' | null>(null);
  const [issuing, setIssuing] = useState(false);
  const [issuedCert, setIssuedCert] = useState<IssuedCertificateRecord | null>(null);
  const [copiedUrl, setCopiedUrl] = useState(false);

  // Save As New Template dialog
  const [saveAsOpen, setSaveAsOpen] = useState(false);
  const [newTplName, setNewTplName] = useState('');
  const [newTplPrefix, setNewTplPrefix] = useState('GRV-INT');
  const [newTplCourseId, setNewTplCourseId] = useState('');
  const [creatingTpl, setCreatingTpl] = useState(false);

  // Live Certificate Data
  const [studentName, setStudentName] = useState(
    initialDraft?.studentName || 'Mr. Pothula Saketh Ram'
  );
  const [rollNumber, setRollNumber] = useState(initialDraft?.rollNumber || '23RU1A0579');
  const [institution, setInstitution] = useState(
    initialDraft?.institution || 'Rayalaseema University'
  );
  const [courseName, setCourseName] = useState(initialDraft?.courseName || 'UI/UX Design');
  const [startDate, setStartDate] = useState(initialDraft?.startDate || 'July 24, 2026');
  const [endDate, setEndDate] = useState(initialDraft?.endDate || 'September 24, 2026');
  const [issueDate, setIssueDate] = useState(
    initialDraft?.issueDate || formatCertificateDate(new Date())
  );
  const [grade, setGrade] = useState(initialDraft?.grade || 'Outstanding');
  const [certId, setCertId] = useState(initialDraft?.certId || '');
  const [generatingId, setGeneratingId] = useState(false);

  const assetInputRef = useRef<HTMLInputElement>(null);
  const bgInputRef = useRef<HTMLInputElement>(null);
  const pendingAssetTargetRef = useRef<string | 'new'>('new');

  const activeTemplate = useMemo(
    () => templates.find((t) => t.id === activeTemplateId) || null,
    [templates, activeTemplateId]
  );

  const allocateFreshId = useCallback(async (prefixOverride?: string) => {
    setGeneratingId(true);
    try {
      const prefix = prefixOverride || 'GRV-INT';
      const res = await adminApi.getNextCertificateId(prefix);
      setCertId(res.certificate_id);
      return res.certificate_id;
    } catch {
      return null;
    } finally {
      setGeneratingId(false);
    }
  }, []);

  const loadTemplateIntoEditor = useCallback(
    (tpl: CertificateTemplateRecord, keepDraftId = false) => {
      const parsed = parseFieldConfiguration(tpl.field_configuration);
      setActiveTemplateId(tpl.id);
      setTplName(tpl.template_name);
      setTplCourseId(tpl.course_id || '');
      setTplPrefix(tpl.id_prefix || 'GRV-INT');
      setTplStatus(tpl.status);
      setFields(parsed);
      setHistory([]);
      setSelectedFieldId(
        parsed.find((f) => f.key === 'student_name')?.id || parsed[0]?.id || null
      );
      setIssuedCert(null);

      const matchedSpec = findCourseCertificateSpec({
        templateId: tpl.id,
        courseName: tpl.course_name,
      });
      if (matchedSpec && !keepDraftId) {
        setCourseName(matchedSpec.courseName);
      }
      if (!keepDraftId) {
        void allocateFreshId(tpl.id_prefix || matchedSpec?.idPrefix || 'GRV-INT');
      }
    },
    [allocateFreshId]
  );

  const fetchCatalog = useCallback(async () => {
    const [tplRes, crsRes] = await Promise.all([
      adminApi.listTemplates(),
      adminApi.listCourses().catch(() => ({ courses: [] })),
    ]);
    setTemplates(tplRes.templates);
    setCourses(crsRes.courses || []);
    return tplRes.templates;
  }, []);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetchCatalog()
      .then((list) => {
        if (cancelled || list.length === 0) return;
        const requestedId = initialTemplateId || initialDraft?.templateId;
        const target =
          (requestedId && list.find((t) => t.id === requestedId)) ||
          list.find((t) => t.id === MSME_AICTE_TEMPLATE_ID) ||
          list[0];
        if (target) {
          loadTemplateIntoEditor(target, Boolean(initialDraft?.certId));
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
  }, [fetchCatalog, initialDraft?.certId, initialDraft?.templateId, initialTemplateId, loadTemplateIntoEditor]);

  // History-aware field mutations
  const commitFields = useCallback((updater: (prev: TemplateFieldConfig[]) => TemplateFieldConfig[]) => {
    setFields((prev) => {
      const next = updater(prev);
      setHistory((h) => [...h.slice(-29), prev]);
      return next;
    });
  }, []);

  const updateField = useCallback((id: string, patch: Partial<TemplateFieldConfig>) => {
    setFields((prev) => prev.map((f) => (f.id === id ? { ...f, ...patch } : f)));
  }, []);

  const updateFieldByKey = useCallback((key: string, patch: Partial<TemplateFieldConfig>) => {
    setFields((prev) => prev.map((f) => (f.key === key ? { ...f, ...patch } : f)));
  }, []);

  const undo = useCallback(() => {
    setHistory((h) => {
      if (h.length === 0) return h;
      const previous = h[h.length - 1];
      setFields(previous);
      return h.slice(0, -1);
    });
  }, []);

  // Keyboard shortcuts: Ctrl/Cmd+Z for undo, arrows to nudge selected layer
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isEditingInput =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z' && !isEditingInput) {
        e.preventDefault();
        undo();
        return;
      }

      if (!selectedFieldId || isEditingInput) return;

      const step = e.shiftKey ? 10 : 1;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setFields((prev) =>
          prev.map((f) => (f.id === selectedFieldId ? { ...f, x: Math.max(0, f.x - step) } : f))
        );
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setFields((prev) =>
          prev.map((f) => (f.id === selectedFieldId ? { ...f, x: f.x + step } : f))
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setFields((prev) =>
          prev.map((f) => (f.id === selectedFieldId ? { ...f, y: Math.max(0, f.y - step) } : f))
        );
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setFields((prev) =>
          prev.map((f) => (f.id === selectedFieldId ? { ...f, y: f.y + step } : f))
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedFieldId, undo]);

  const handleTemplateSwitch = (nextId: string) => {
    const next = templates.find((t) => t.id === nextId);
    if (!next) return;
    setNotice(null);
    setError(null);
    loadTemplateIntoEditor(next, false);
    navigate(`/admin/editor/${encodeURIComponent(next.id)}`, { replace: true });
  };

  const isMsmeEdition = activeTemplateId === MSME_AICTE_TEMPLATE_ID;
  const isTrackEdition = COURSE_CERTIFICATE_SPECS.some(
    (s) => s.templateId === activeTemplateId
  );
  const hasMsmeEdition = templates.some((t) => t.id === MSME_AICTE_TEMPLATE_ID);

  const handleSwitchDesignEdition = (edition: 'track' | 'msme') => {
    setNotice(null);
    setError(null);
    if (edition === 'msme') {
      const msmeTpl = templates.find((t) => t.id === MSME_AICTE_TEMPLATE_ID);
      if (msmeTpl) {
        loadTemplateIntoEditor(msmeTpl, false);
        navigate(`/admin/editor/${encodeURIComponent(msmeTpl.id)}`, { replace: true });
      }
      return;
    }
    const matched =
      findCourseCertificateSpec({ courseName }) ||
      COURSE_CERTIFICATE_SPECS.find((s) => s.slug === 'full-stack-development') ||
      COURSE_CERTIFICATE_SPECS[0];
    const trackTpl = templates.find((t) => t.id === matched.templateId);
    if (trackTpl) {
      loadTemplateIntoEditor(trackTpl, false);
      navigate(`/admin/editor/${encodeURIComponent(trackTpl.id)}`, { replace: true });
    }
  };

  const handlePickCourseTrack = (spec: (typeof COURSE_CERTIFICATE_SPECS)[number]) => {
    setCourseName(spec.courseName);
    setIssuedCert(null);
    const isCourseSpecificTemplate = COURSE_CERTIFICATE_SPECS.some(
      (s) => s.templateId === activeTemplateId
    );
    if (isCourseSpecificTemplate && spec.templateId !== activeTemplateId) {
      const targetTpl = templates.find((t) => t.id === spec.templateId);
      if (targetTpl) {
        setNotice(null);
        setError(null);
        loadTemplateIntoEditor(targetTpl, false);
        navigate(`/admin/editor/${encodeURIComponent(targetTpl.id)}`, { replace: true });
        return;
      }
    }
    // Sync completion statement if the current template has a body_text layer
    const bodyLayer = fields.find((f) => f.key === 'body_text');
    if (bodyLayer) {
      updateField(bodyLayer.id, { templateText: spec.completionStatement });
    }
    void allocateFreshId(spec.idPrefix);
  };

  const addLayer = (kind: 'text' | 'multiline') => {
    const idx = fields.length + 1;
    const newField: TemplateFieldConfig = {
      id: `f_custom_${Date.now()}`,
      key: `custom_field_${idx}`,
      label: kind === 'multiline' ? `Paragraph ${idx}` : `Text Label ${idx}`,
      type: kind,
      x: 468,
      y: 668,
      width: kind === 'multiline' ? 560 : 380,
      height: kind === 'multiline' ? 96 : undefined,
      fontFamily: 'Inter',
      fontSize: 16,
      fontWeight: '500',
      fontStyle: 'normal',
      color: '#18181B',
      align: 'left',
      rotation: 0,
      uppercase: false,
      templateText:
        kind === 'multiline'
          ? 'Custom completion or achievement summary.'
          : 'Custom Text Label',
      visible: true,
    };
    commitFields((prev) => [...prev, newField]);
    setSelectedFieldId(newField.id);
  };

  const duplicateLayer = (field: TemplateFieldConfig) => {
    const clone: TemplateFieldConfig = {
      ...field,
      id: `f_copy_${Date.now()}`,
      key: `${field.key}_copy`,
      label: `${field.label} Copy`,
      x: Math.min(1100, field.x + 24),
      y: Math.min(840, field.y + 24),
    };
    commitFields((prev) => [...prev, clone]);
    setSelectedFieldId(clone.id);
  };

  const removeLayer = (id: string) => {
    commitFields((prev) => prev.filter((f) => f.id !== id));
    if (selectedFieldId === id) {
      setSelectedFieldId(null);
    }
  };

  const moveLayerOrder = (id: string, dir: -1 | 1) => {
    commitFields((prev) => {
      const idx = prev.findIndex((f) => f.id === id);
      if (idx === -1) return prev;
      const targetIdx = idx + dir;
      if (targetIdx < 0 || targetIdx >= prev.length) return prev;
      const copy = [...prev];
      const [item] = copy.splice(idx, 1);
      copy.splice(targetIdx, 0, item);
      return copy;
    });
  };

  const triggerAssetUpload = (target: string | 'new') => {
    pendingAssetTargetRef.current = target;
    assetInputRef.current?.click();
  };

  const handleAssetFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    const target = pendingAssetTargetRef.current;
    setUploadingAsset(target);
    setError(null);
    try {
      const [uploaded, dims] = await Promise.all([
        adminApi.uploadTemplateFile(file),
        detectTemplateFileDimensions(file),
      ]);

      if (target === 'new') {
        const aspect = dims.width > 0 && dims.height > 0 ? dims.width / dims.height : 1;
        const w = 140;
        const h = Math.max(36, Math.round(w / aspect));
        const newImgField: TemplateFieldConfig = {
          id: `f_img_${Date.now()}`,
          key: `custom_image_${fields.length + 1}`,
          label: file.name.replace(/\.[^.]+$/, '') || 'Custom Image',
          type: 'image',
          x: 780,
          y: 700,
          width: w,
          height: h,
          fontFamily: 'Inter',
          fontSize: 12,
          fontWeight: '400',
          fontStyle: 'normal',
          color: '#111111',
          align: 'center',
          rotation: 0,
          imageUrl: uploaded.url,
          opacity: 1,
          visible: true,
        };
        commitFields((prev) => [...prev, newImgField]);
        setSelectedFieldId(newImgField.id);
        setNotice('Uploaded image added to canvas. Save template to keep changes.');
      } else {
        updateField(target, { imageUrl: uploaded.url, visible: true });
        setNotice('Graphic asset swapped on canvas. Save template to persist.');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Asset upload failed');
    } finally {
      setUploadingAsset(null);
    }
  };

  const handleSwapBackground = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !activeTemplate) return;

    setUploadingAsset('background');
    setError(null);
    try {
      const [uploaded, dims] = await Promise.all([
        adminApi.uploadTemplateFile(file),
        detectTemplateFileDimensions(file),
      ]);
      const res = await adminApi.updateTemplate(activeTemplate.id, {
        file_type: uploaded.file_type,
        template_file_key: uploaded.key,
        template_file_url: uploaded.url,
        canvas_width: dims.width,
        canvas_height: dims.height,
        field_configuration: fields,
      });
      setTemplates((prev) => prev.map((t) => (t.id === res.template.id ? res.template : t)));
      setNotice('Template background replaced and saved.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to swap background');
    } finally {
      setUploadingAsset(null);
    }
  };

  const handleResetBuiltIn = () => {
    if (!activeTemplate) return;
    setError(null);
    if (activeTemplate.id === MSME_AICTE_TEMPLATE_ID) {
      commitFields(() => buildMsmeAicteTemplateFields());
      setNotice('Reset to default MSME & AICTE layout. Click Save Template to apply.');
      return;
    }
    if (activeTemplate.id === 'tpl_gravit_editorial') {
      commitFields(() => buildEditorialTemplateFields());
      setNotice('Reset to default editorial layout. Click Save Template to apply.');
      return;
    }
    const spec = findCourseCertificateSpec({ templateId: activeTemplate.id });
    if (spec) {
      commitFields(() => buildCourseTemplateFields(spec));
      setNotice(`Reset to default ${spec.courseName} layout. Click Save Template to apply.`);
      return;
    }
    setNotice('Reset is available for built-in GRAVIT templates.');
  };

  const handleSaveTemplate = async () => {
    if (!activeTemplate) return;
    setSaving(true);
    setError(null);
    setNotice(null);
    try {
      const res = await adminApi.updateTemplate(activeTemplate.id, {
        template_name: tplName.trim() || activeTemplate.template_name,
        course_id: tplCourseId || null,
        id_prefix: tplPrefix.trim().toUpperCase() || 'GRV-INT',
        status: tplStatus,
        field_configuration: fields,
      });
      await fetchCatalog();
      setNotice(`Saved "${res.template.template_name}" to D1.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save template');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveAsNewTemplate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTemplate || !newTplName.trim()) return;
    setCreatingTpl(true);
    setError(null);
    try {
      const res = await adminApi.createTemplate({
        template_name: newTplName.trim(),
        course_id: newTplCourseId || null,
        file_type: activeTemplate.file_type,
        template_file_key: activeTemplate.template_file_key,
        template_file_url: activeTemplate.template_file_url,
        canvas_width: activeTemplate.canvas_width,
        canvas_height: activeTemplate.canvas_height,
        field_configuration: fields,
        id_prefix: newTplPrefix.trim().toUpperCase() || 'GRV-INT',
        status: 'active',
      });
      setSaveAsOpen(false);
      setNewTplName('');
      await fetchCatalog();
      loadTemplateIntoEditor(res.template, true);
      navigate(`/admin/editor/${encodeURIComponent(res.template.id)}`, { replace: true });
      setNotice(`Created new template "${res.template.template_name}".`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save new template');
    } finally {
      setCreatingTpl(false);
    }
  };

  const effectiveId = (certId || `${tplPrefix || 'GRV-INT'}-2026-PREVIEW`)
    .trim()
    .toUpperCase();

  const previewPayload: CertificateRenderPayload = {
    certificate_id: effectiveId,
    student_name: studentName.trim() || 'Student Name',
    roll_number: rollNumber.trim().toUpperCase() || 'ROLL-NO',
    institution: institution.trim() || 'Institution Name',
    course_name: courseName.trim() || 'Course / Program',
    start_date: startDate.trim() || 'Start Date',
    end_date: endDate.trim() || 'Completion Date',
    issue_date: issueDate.trim() || formatCertificateDate(new Date()),
    grade: grade.trim() || 'Outstanding',
    verify_url: getOfficialVerifyUrl(effectiveId),
  };

  const activeCanvasTemplate = useMemo<CertificateTemplateRecord | null>(() => {
    if (!activeTemplate) return null;
    return {
      ...activeTemplate,
      field_configuration: JSON.stringify(fields),
    };
  }, [activeTemplate, fields]);

  const handleExport = async (format: 'pdf' | 'png') => {
    if (!activeCanvasTemplate) return;
    setExporting(format);
    setError(null);
    try {
      const { pdfBlob, pngBlob } = await generateCertificatePackage(
        activeCanvasTemplate,
        previewPayload
      );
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

  const handleIssueCertificate = async () => {
    if (!activeCanvasTemplate) return;
    if (!studentName.trim() || !rollNumber.trim() || !courseName.trim() || !certId.trim()) {
      setError('Enter Credential ID, Student Name, Roll Number, and Course Title before issuing.');
      setLeftTab('content');
      return;
    }

    setIssuing(true);
    setError(null);
    setNotice(null);
    try {
      const cleanPayload: CertificateRenderPayload = {
        ...previewPayload,
        certificate_id: effectiveId,
        verify_url: getOfficialVerifyUrl(effectiveId),
      };
      const { pdfBlob, pngBlob, qrBlob } = await generateCertificatePackage(
        activeCanvasTemplate,
        cleanPayload
      );
      const matchedCourse = courses.find(
        (c) => c.course_name.toLowerCase() === cleanPayload.course_name.toLowerCase()
      );
      const instField = fields.find((f) => f.key === 'institution');
      const rollField = fields.find((f) => f.key === 'roll_number');
      const res = await adminApi.issueCertificate(
        {
          certificate_id: cleanPayload.certificate_id,
          course_id: matchedCourse?.id || null,
          template_id: activeCanvasTemplate.id,
          student_name: cleanPayload.student_name,
          roll_number: cleanPayload.roll_number,
          institution: instField?.visible ? cleanPayload.institution : '',
          course_name: cleanPayload.course_name,
          grade: cleanPayload.grade,
          start_date: cleanPayload.start_date,
          end_date: cleanPayload.end_date,
          issue_date: cleanPayload.issue_date,
          show_roll_number: rollField ? rollField.visible : true,
          show_grade: true,
          allow_duplicate: true,
        },
        pdfBlob,
        qrBlob,
        pngBlob
      );
      setIssuedCert(res.certificate);
      setNotice(`Issued credential ${res.certificate.certificate_id}.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to issue certificate');
    } finally {
      setIssuing(false);
    }
  };

  // Convenience lookups for Branding & Content quick controls
  const selectedField = fields.find((f) => f.id === selectedFieldId) || null;
  const instField = fields.find((f) => f.key === 'institution');
  const bodyField = fields.find((f) => f.key === 'body_text');
  const sideKickerField = fields.find((f) => f.key === 'sidebar_kicker');
  const sideTitleField = fields.find((f) => f.key === 'sidebar_title');
  const brandLogoField = fields.find((f) => f.key === 'brand_logo');
  const brandMarkField = fields.find((f) => f.key === 'brand_mark');
  const brandNameField = fields.find((f) => f.key === 'brand_name');
  const certSubtitleField = fields.find((f) => f.key === 'certificate_subtitle');
  const msmeField = fields.find((f) => f.key === 'msme_logo');
  const aicteField = fields.find((f) => f.key === 'aicte_logo');
  const stampField = fields.find((f) => f.key === 'official_stamp');
  const sigField = fields.find((f) => f.key === 'founder_signature');
  const founderLabelField = fields.find((f) => f.key === 'signatory_title');
  const qrField = fields.find((f) => f.key === 'qr_code');
  const cidField = fields.find((f) => f.key === 'certificate_id');

  const inputCls =
    'w-full rounded-xl bg-background border border-border px-3 py-2 text-xs text-primary placeholder:text-muted/55 outline-none focus-visible:ring-2 focus-visible:ring-ember transition-shadow';

  if (loading) {
    return (
      <div className="rounded-[24px] bg-surface border border-border-subtle p-12 text-center text-sm text-secondary">
        Loading Certificate Studio Editor…
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Hidden file inputs for asset swapping & background upload */}
      <input
        ref={assetInputRef}
        type="file"
        accept=".png,.jpg,.jpeg,.svg,image/png,image/jpeg,image/svg+xml"
        onChange={handleAssetFileChange}
        className="hidden"
      />
      <input
        ref={bgInputRef}
        type="file"
        accept=".png,.jpg,.jpeg,.svg,.pdf,image/png,image/jpeg,image/svg+xml,application/pdf"
        onChange={handleSwapBackground}
        className="hidden"
      />

      {/* Studio Top Bar */}
      <div className="rounded-[22px] bg-surface border border-border-subtle p-3.5 sm:p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-2">
            <span className="h-8 w-8 rounded-xl bg-primary text-background flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4" />
            </span>
            <div>
              <h1 className="text-base sm:text-lg font-semibold tracking-[-0.025em] text-primary leading-tight">
                Certificate &amp; Template Studio
              </h1>
              <p className="font-mono text-[10.5px] text-muted">
                {activeTemplate
                  ? `${activeTemplate.canvas_width}×${activeTemplate.canvas_height}px · ${fields.length} layers`
                  : 'Select template'}
              </p>
            </div>
          </div>

          <select
            aria-label="Select template"
            value={activeTemplateId}
            onChange={(e) => handleTemplateSwitch(e.target.value)}
            className="rounded-full bg-background border border-border px-3.5 py-1.5 text-xs font-medium text-primary outline-none focus-visible:ring-2 focus-visible:ring-ember max-w-[290px]"
          >
            {templates.map((t) => (
              <option key={t.id} value={t.id}>
                {t.template_name}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => {
              setNewTplName(`${tplName} Copy`);
              setNewTplPrefix(tplPrefix);
              setNewTplCourseId(tplCourseId);
              setSaveAsOpen(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-background border border-border-subtle hover:border-border px-3 py-1.5 text-xs font-medium text-primary cursor-pointer"
          >
            <FilePlus2 className="w-3.5 h-3.5 text-secondary" />
            <span>Save as New Template</span>
          </button>

          {onOpenRegistry && (
            <button
              type="button"
              onClick={onOpenRegistry}
              className="text-xs font-medium text-secondary hover:text-primary px-2 cursor-pointer"
            >
              Registry &rarr;
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={history.length === 0}
            onClick={undo}
            title="Undo layout change (Ctrl+Z)"
            className="inline-flex items-center gap-1 rounded-full bg-background border border-border-subtle hover:border-border px-3 py-1.5 text-xs font-medium text-primary disabled:opacity-40 cursor-pointer"
          >
            <Undo2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Undo</span>
          </button>

          <button
            type="button"
            disabled={!activeCanvasTemplate || exporting !== null}
            onClick={() => void handleExport('png')}
            className="inline-flex items-center gap-1.5 rounded-full bg-background border border-border-subtle hover:border-border px-3 py-1.5 text-xs font-medium text-primary disabled:opacity-45 cursor-pointer"
          >
            <FileImage className="w-3.5 h-3.5 text-secondary" />
            <span>{exporting === 'png' ? '…' : 'PNG'}</span>
          </button>

          <button
            type="button"
            disabled={!activeCanvasTemplate || exporting !== null}
            onClick={() => void handleExport('pdf')}
            className="inline-flex items-center gap-1.5 rounded-full bg-background border border-border-subtle hover:border-border px-3 py-1.5 text-xs font-medium text-primary disabled:opacity-45 cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-secondary" />
            <span>{exporting === 'pdf' ? '…' : 'PDF'}</span>
          </button>

          <button
            type="button"
            disabled={saving || !activeTemplate}
            onClick={handleSaveTemplate}
            className="btn-pill-secondary !py-1.5 !px-4 !min-h-[34px] !text-xs font-medium disabled:opacity-45 cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>{saving ? 'Saving…' : 'Save Template'}</span>
          </button>

          <button
            type="button"
            disabled={issuing || !activeCanvasTemplate}
            onClick={handleIssueCertificate}
            className="btn-pill-primary !py-1.5 !px-4 !min-h-[34px] !text-xs font-medium disabled:opacity-45 cursor-pointer"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{issuing ? 'Issuing…' : 'Issue Certificate'}</span>
          </button>
        </div>
      </div>

      {/* Feedback Alerts */}
      {error && (
        <div
          role="alert"
          className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-xs text-red-600 dark:text-red-400 flex items-center gap-2"
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}
      {notice && (
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs text-emerald-700 dark:text-emerald-400 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 shrink-0" />
            <span>{notice}</span>
          </div>
          <button
            type="button"
            onClick={() => setNotice(null)}
            className="p-0.5 opacity-70 hover:opacity-100 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {issuedCert && (
        <div className="rounded-[20px] border border-emerald-500/30 bg-emerald-500/[0.07] p-4 flex flex-wrap items-center justify-between gap-3">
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
          </div>
        </div>
      )}

      {/* 3-Pane Studio Workspace */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
        {/* LEFT PANE: Content / Branding & Seals / Layers */}
        <aside className="xl:col-span-3 rounded-[22px] bg-surface border border-border-subtle overflow-hidden">
          <div
            role="tablist"
            aria-label="Editor sidebar panels"
            className="grid grid-cols-3 border-b border-border-subtle bg-background/50 p-1 gap-1"
          >
            {(
              [
                { id: 'content', label: 'Content' },
                { id: 'branding', label: 'Branding' },
                { id: 'layers', label: `Layers (${fields.length})` },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={leftTab === t.id}
                onClick={() => setLeftTab(t.id)}
                className={`rounded-xl py-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
                  leftTab === t.id
                    ? 'bg-primary text-background'
                    : 'text-secondary hover:text-primary'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="p-4 max-h-[78vh] overflow-y-auto space-y-4">
            {leftTab === 'content' && (
              <>
                {hasMsmeEdition && (
                  <div>
                    <span className="block text-[10.5px] font-mono uppercase tracking-wider text-muted mb-2">
                      Certificate Design
                    </span>
                    <div className="grid grid-cols-2 rounded-xl bg-background border border-border-subtle p-1 gap-1">
                      <button
                        type="button"
                        onClick={() => handleSwitchDesignEdition('track')}
                        className={`rounded-lg py-1.5 px-2 text-[11px] font-medium transition-colors cursor-pointer ${
                          isTrackEdition
                            ? 'bg-primary text-background'
                            : 'text-secondary hover:text-primary'
                        }`}
                      >
                        3D Track Icon
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSwitchDesignEdition('msme')}
                        className={`rounded-lg py-1.5 px-2 text-[11px] font-medium transition-colors cursor-pointer ${
                          isMsmeEdition
                            ? 'bg-primary text-background'
                            : 'text-secondary hover:text-primary'
                        }`}
                      >
                        MSME &amp; AICTE
                      </button>
                    </div>
                  </div>
                )}

                {/* Quick Track Fill */}
                <div>
                  <span className="block text-[10.5px] font-mono uppercase tracking-wider text-muted mb-2">
                    Track Quick-Fill
                  </span>
                  <div className="grid grid-cols-2 gap-1.5">
                    {COURSE_CERTIFICATE_SPECS.map((spec) => {
                      const active =
                        courseName.trim().toLowerCase() === spec.courseName.toLowerCase();
                      return (
                        <button
                          key={spec.slug}
                          type="button"
                          onClick={() => handlePickCourseTrack(spec)}
                          className={`flex items-center gap-1.5 rounded-xl border px-2 py-1.5 text-left text-[11px] font-medium transition-all cursor-pointer ${
                            active
                              ? 'bg-primary text-background border-primary'
                              : 'bg-background text-primary border-border-subtle hover:border-border'
                          }`}
                        >
                          <img
                            src={spec.iconUrl}
                            alt=""
                            className="h-4 w-4 shrink-0 object-contain"
                          />
                          <span className="truncate">{spec.shortLabel}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Credential ID */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label htmlFor="ed-cert-id" className="text-[11px] font-medium text-secondary">
                      Credential ID
                    </label>
                    <button
                      type="button"
                      disabled={generatingId}
                      onClick={() => void allocateFreshId(tplPrefix)}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-link hover:underline cursor-pointer disabled:opacity-50"
                    >
                      <RefreshCw className={`w-3 h-3 ${generatingId ? 'animate-spin' : ''}`} />
                      <span>New ID</span>
                    </button>
                  </div>
                  <input
                    id="ed-cert-id"
                    type="text"
                    value={certId}
                    onChange={(e) => {
                      setCertId(e.target.value.toUpperCase().replace(/[^A-Z0-9-]/g, ''));
                      setIssuedCert(null);
                    }}
                    className={`${inputCls} font-mono uppercase`}
                  />
                </div>

                {/* Student Name */}
                <div>
                  <label htmlFor="ed-student" className="block text-[11px] font-medium text-secondary mb-1">
                    Student Name
                  </label>
                  <input
                    id="ed-student"
                    type="text"
                    value={studentName}
                    onChange={(e) => {
                      setStudentName(e.target.value);
                      setIssuedCert(null);
                    }}
                    className={inputCls}
                  />
                </div>

                {/* Roll No */}
                <div>
                  <label htmlFor="ed-roll" className="block text-[11px] font-medium text-secondary mb-1">
                    Roll Number
                  </label>
                  <input
                    id="ed-roll"
                    type="text"
                    value={rollNumber}
                    onChange={(e) => {
                      setRollNumber(e.target.value.toUpperCase());
                      setIssuedCert(null);
                    }}
                    className={`${inputCls} font-mono uppercase`}
                  />
                </div>

                {/* Institution with Inline Visibility Toggle */}
                {instField && (
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label htmlFor="ed-inst" className="text-[11px] font-medium text-secondary">
                        College / University
                      </label>
                      <label className="inline-flex items-center gap-1.5 text-[11px] text-secondary cursor-pointer">
                        <input
                          type="checkbox"
                          checked={instField.visible}
                          onChange={(e) =>
                            updateField(instField.id, { visible: e.target.checked })
                          }
                          className="accent-ember"
                        />
                        <span>Show</span>
                      </label>
                    </div>
                    <input
                      id="ed-inst"
                      type="text"
                      disabled={!instField.visible}
                      value={institution}
                      onChange={(e) => {
                        setInstitution(e.target.value);
                        setIssuedCert(null);
                      }}
                      placeholder={
                        instField.visible ? 'e.g. Rayalaseema University' : 'Hidden on certificate'
                      }
                      className={`${inputCls} disabled:opacity-50`}
                    />
                  </div>
                )}

                {/* Course Title & Grade */}
                <div className="grid grid-cols-5 gap-2">
                  <div className="col-span-3">
                    <label htmlFor="ed-course" className="block text-[11px] font-medium text-secondary mb-1">
                      Course Title
                    </label>
                    <input
                      id="ed-course"
                      type="text"
                      value={courseName}
                      onChange={(e) => {
                        setCourseName(e.target.value);
                        setIssuedCert(null);
                      }}
                      className={inputCls}
                    />
                  </div>
                  <div className="col-span-2">
                    <label htmlFor="ed-grade" className="block text-[11px] font-medium text-secondary mb-1">
                      Grade
                    </label>
                    <input
                      id="ed-grade"
                      type="text"
                      value={grade}
                      onChange={(e) => {
                        setGrade(e.target.value);
                        setIssuedCert(null);
                      }}
                      className={inputCls}
                    />
                  </div>
                </div>

                {/* Dates */}
                <div className="grid grid-cols-2 gap-2">
                  <CertificateDateField
                    id="ed-start"
                    label="Start Date"
                    mode="start"
                    value={startDate}
                    onChange={(v) => {
                      setStartDate(v);
                      setIssuedCert(null);
                    }}
                  />
                  <CertificateDateField
                    id="ed-end"
                    label="End Date"
                    mode="end"
                    align="right"
                    referenceDate={startDate}
                    value={endDate}
                    onChange={(v) => {
                      setEndDate(v);
                      setIssuedCert(null);
                    }}
                  />
                </div>

                <CertificateDateField
                  id="ed-issue"
                  label="Issue Date"
                  mode="issue"
                  referenceDate={endDate}
                  value={issueDate}
                  onChange={(v) => {
                    setIssueDate(v);
                    setIssuedCert(null);
                  }}
                />

                {/* Completion Statement Quick Edit */}
                {bodyField && (
                  <div>
                    <label htmlFor="ed-body" className="block text-[11px] font-medium text-secondary mb-1">
                      Completion Statement
                    </label>
                    <textarea
                      id="ed-body"
                      rows={4}
                      value={bodyField.templateText ?? ''}
                      onChange={(e) =>
                        updateField(bodyField.id, { templateText: e.target.value })
                      }
                      className={`${inputCls} text-[11px]`}
                    />
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {['student_name', 'first_name', 'course_name'].map((tok) => (
                        <button
                          key={tok}
                          type="button"
                          onClick={() =>
                            updateField(bodyField.id, {
                              templateText: `${bodyField.templateText || ''}{{${tok}}}`,
                            })
                          }
                          className="rounded-full bg-background border border-border-subtle hover:border-border px-2 py-0.5 font-mono text-[10px] text-secondary cursor-pointer"
                        >
                          +{tok}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}

            {leftTab === 'branding' && (
              <div className="space-y-4">
                {/* Template Meta */}
                <div className="space-y-2.5 pb-3 border-b border-border-subtle">
                  <span className="block text-[10.5px] font-mono uppercase tracking-wider text-muted">
                    Template Metadata
                  </span>
                  <input
                    type="text"
                    value={tplName}
                    onChange={(e) => setTplName(e.target.value)}
                    placeholder="Template Name"
                    className={inputCls}
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={tplPrefix}
                      onChange={(e) => setTplPrefix(e.target.value.toUpperCase())}
                      placeholder="GRV-INT"
                      className={`${inputCls} font-mono uppercase`}
                    />
                    <select
                      value={tplStatus}
                      onChange={(e) => setTplStatus(e.target.value as 'active' | 'inactive')}
                      className={inputCls}
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>
                  <select
                    value={tplCourseId}
                    onChange={(e) => setTplCourseId(e.target.value)}
                    className={inputCls}
                  >
                    <option value="">Reusable (All Courses)</option>
                    {courses.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.course_name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Header & Sidebar Titles */}
                {(brandNameField || certSubtitleField || sideKickerField || sideTitleField) && (
                  <div className="space-y-2.5 pb-3 border-b border-border-subtle">
                    <span className="block text-[10.5px] font-mono uppercase tracking-wider text-muted">
                      Titles &amp; Sidebar
                    </span>
                    {brandNameField && (
                      <div>
                        <label className="block text-[11px] text-secondary mb-1">Brand Title</label>
                        <input
                          type="text"
                          value={brandNameField.templateText ?? ''}
                          onChange={(e) =>
                            updateField(brandNameField.id, { templateText: e.target.value })
                          }
                          className={inputCls}
                        />
                      </div>
                    )}
                    {certSubtitleField && (
                      <div>
                        <label className="block text-[11px] text-secondary mb-1">
                          Certificate Header
                        </label>
                        <input
                          type="text"
                          value={certSubtitleField.templateText ?? ''}
                          onChange={(e) =>
                            updateField(certSubtitleField.id, { templateText: e.target.value })
                          }
                          className={inputCls}
                        />
                      </div>
                    )}
                    {sideKickerField && (
                      <div>
                        <label className="block text-[11px] text-secondary mb-1">
                          Sidebar Kicker
                        </label>
                        <input
                          type="text"
                          value={sideKickerField.templateText ?? ''}
                          onChange={(e) =>
                            updateField(sideKickerField.id, { templateText: e.target.value })
                          }
                          className={inputCls}
                        />
                      </div>
                    )}
                    {sideTitleField && (
                      <div>
                        <label className="block text-[11px] text-secondary mb-1">
                          Sidebar Main Title
                        </label>
                        <input
                          type="text"
                          value={sideTitleField.templateText ?? ''}
                          onChange={(e) =>
                            updateField(sideTitleField.id, { templateText: e.target.value })
                          }
                          className={inputCls}
                        />
                      </div>
                    )}
                  </div>
                )}

                {/* Accreditation Logos, Stamp, Signature */}
                <div className="space-y-3 pb-3 border-b border-border-subtle">
                  <span className="block text-[10.5px] font-mono uppercase tracking-wider text-muted">
                    Logos, Stamp &amp; Signature
                  </span>

                  {[
                    { field: brandLogoField, title: 'GRAVIT Wordmark Logo', defKey: 'brand_logo' },
                    { field: msmeField, title: 'MSME Logo', defKey: 'msme_logo' },
                    { field: aicteField, title: 'AICTE Logo', defKey: 'aicte_logo' },
                    { field: stampField, title: 'GRAVIT Official Seal', defKey: 'official_stamp' },
                    { field: sigField, title: 'Founder Signature', defKey: 'founder_signature' },
                    { field: brandMarkField, title: 'Brand G Mark', defKey: 'brand_mark' },
                  ].map(
                    ({ field, title, defKey }) =>
                      field && (
                        <div
                          key={field.id}
                          className="rounded-xl bg-background border border-border-subtle p-2.5 space-y-2"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2 min-w-0">
                              {field.imageUrl && (
                                <img
                                  src={field.imageUrl}
                                  alt=""
                                  className="h-7 w-7 rounded bg-white border border-zinc-200 object-contain p-0.5 shrink-0"
                                />
                              )}
                              <span className="text-xs font-medium text-primary truncate">
                                {title}
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => updateField(field.id, { visible: !field.visible })}
                              className="p-1 text-secondary hover:text-primary cursor-pointer"
                              title={field.visible ? 'Hide' : 'Show'}
                            >
                              {field.visible ? (
                                <Eye className="w-3.5 h-3.5" />
                              ) : (
                                <EyeOff className="w-3.5 h-3.5 text-muted" />
                              )}
                            </button>
                          </div>

                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              disabled={uploadingAsset === field.id}
                              onClick={() => triggerAssetUpload(field.id)}
                              className="flex-1 inline-flex items-center justify-center gap-1 rounded-lg bg-surface hover:bg-surface-hover border border-border-subtle py-1 px-2 text-[11px] font-medium text-primary cursor-pointer"
                            >
                              <Upload className="w-3 h-3" />
                              <span>
                                {uploadingAsset === field.id ? 'Uploading…' : 'Replace'}
                              </span>
                            </button>
                            {DEFAULT_ASSETS[defKey] &&
                              field.imageUrl !== DEFAULT_ASSETS[defKey] && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateField(field.id, { imageUrl: DEFAULT_ASSETS[defKey] })
                                  }
                                  className="rounded-lg bg-surface hover:bg-surface-hover border border-border-subtle py-1 px-2 text-[11px] text-secondary cursor-pointer"
                                >
                                  Reset
                                </button>
                              )}
                          </div>
                        </div>
                      )
                  )}

                  {founderLabelField && (
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-[11px] text-secondary">Signatory Label</label>
                        <input
                          type="checkbox"
                          checked={founderLabelField.visible}
                          onChange={(e) =>
                            updateField(founderLabelField.id, { visible: e.target.checked })
                          }
                          className="accent-ember cursor-pointer"
                        />
                      </div>
                      <input
                        type="text"
                        value={founderLabelField.templateText ?? ''}
                        onChange={(e) =>
                          updateField(founderLabelField.id, { templateText: e.target.value })
                        }
                        className={inputCls}
                      />
                    </div>
                  )}
                </div>

                {/* QR & Background Swap */}
                <div className="space-y-2.5">
                  <span className="block text-[10.5px] font-mono uppercase tracking-wider text-muted">
                    QR &amp; Base Artwork
                  </span>
                  {qrField && (
                    <div className="flex flex-wrap gap-3 text-xs text-secondary">
                      <label className="inline-flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={qrField.visible}
                          onChange={(e) => updateField(qrField.id, { visible: e.target.checked })}
                          className="accent-ember"
                        />
                        <span>Show QR</span>
                      </label>
                      <label className="inline-flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={qrField.qrBorder !== false}
                          onChange={(e) =>
                            updateField(qrField.id, { qrBorder: e.target.checked })
                          }
                          className="accent-ember"
                        />
                        <span>QR Border Box</span>
                      </label>
                    </div>
                  )}
                  {cidField && (
                    <label className="inline-flex items-center gap-1.5 text-xs text-secondary cursor-pointer">
                      <input
                        type="checkbox"
                        checked={cidField.visible}
                        onChange={(e) => updateField(cidField.id, { visible: e.target.checked })}
                        className="accent-ember"
                      />
                      <span>Show Unique ID</span>
                    </label>
                  )}

                  <div className="pt-1 flex flex-col gap-2">
                    <button
                      type="button"
                      disabled={uploadingAsset === 'background'}
                      onClick={() => bgInputRef.current?.click()}
                      className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-background border border-border-subtle hover:border-border py-2 px-3 text-xs font-medium text-primary cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5 text-secondary" />
                      <span>
                        {uploadingAsset === 'background'
                          ? 'Uploading Background…'
                          : 'Swap Background (SVG/PNG/PDF)'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={handleResetBuiltIn}
                      className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-background border border-border-subtle hover:border-border py-2 px-3 text-xs font-medium text-secondary hover:text-primary cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset Default Layout</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {leftTab === 'layers' && (
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-1.5">
                  <button
                    type="button"
                    onClick={() => addLayer('text')}
                    className="inline-flex items-center justify-center gap-1 rounded-xl bg-background border border-border-subtle hover:border-border py-1.5 px-2 text-[11px] font-medium text-primary cursor-pointer"
                  >
                    <Type className="w-3 h-3" />
                    <span>+ Text</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => addLayer('multiline')}
                    className="inline-flex items-center justify-center gap-1 rounded-xl bg-background border border-border-subtle hover:border-border py-1.5 px-2 text-[11px] font-medium text-primary cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                    <span>+ Body</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => triggerAssetUpload('new')}
                    className="inline-flex items-center justify-center gap-1 rounded-xl bg-background border border-border-subtle hover:border-border py-1.5 px-2 text-[11px] font-medium text-primary cursor-pointer"
                  >
                    <ImagePlus className="w-3 h-3" />
                    <span>+ Image</span>
                  </button>
                </div>

                <div className="space-y-1">
                  {fields.map((field, index) => {
                    const selected = field.id === selectedFieldId;
                    return (
                      <div
                        key={field.id}
                        className={`flex items-center justify-between gap-1.5 rounded-xl px-2.5 py-1.5 text-xs transition-colors ${
                          selected
                            ? 'bg-primary text-background'
                            : 'bg-background text-primary hover:bg-surface-hover'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setSelectedFieldId(field.id)}
                          className="flex-1 text-left truncate font-medium cursor-pointer flex items-center gap-1.5 min-w-0"
                        >
                          <Layers className="w-3 h-3 opacity-60 shrink-0" />
                          <span className="truncate">{field.label}</span>
                        </button>

                        <div className="flex items-center gap-0.5 shrink-0">
                          <button
                            type="button"
                            disabled={index === 0}
                            onClick={() => moveLayerOrder(field.id, -1)}
                            title="Move backward"
                            className="p-1 opacity-70 hover:opacity-100 disabled:opacity-25 cursor-pointer"
                          >
                            <ArrowUp className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            disabled={index === fields.length - 1}
                            onClick={() => moveLayerOrder(field.id, 1)}
                            title="Move forward"
                            className="p-1 opacity-70 hover:opacity-100 disabled:opacity-25 cursor-pointer"
                          >
                            <ArrowDown className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => updateField(field.id, { visible: !field.visible })}
                            title={field.visible ? 'Hide' : 'Show'}
                            className="p-1 opacity-80 hover:opacity-100 cursor-pointer"
                          >
                            {field.visible ? (
                              <Eye className="w-3 h-3" />
                            ) : (
                              <EyeOff className="w-3 h-3" />
                            )}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* CENTER STAGE: Interactive Canvas */}
        <section className="xl:col-span-6 rounded-[22px] bg-surface border border-border-subtle p-3.5 sm:p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-muted">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowGuides((v) => !v)}
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 transition-colors cursor-pointer ${
                  showGuides
                    ? 'bg-primary text-background border-primary'
                    : 'bg-background text-secondary border-border-subtle'
                }`}
              >
                <Grid className="w-3 h-3" />
                <span>Guides</span>
              </button>

              {selectedField ? (
                <span className="truncate max-w-[260px] text-primary">
                  {selectedField.label} · x:{selectedField.x} y:{selectedField.y} w:
                  {selectedField.width}
                  {selectedField.height ? ` h:${selectedField.height}` : ''}
                </span>
              ) : (
                <span>Click any element to move, resize, or inspect</span>
              )}
            </div>

            <div className="inline-flex rounded-full bg-background border border-border-subtle p-0.5">
              {(['fit', '75', '100'] as const).map((z) => (
                <button
                  key={z}
                  type="button"
                  onClick={() => setZoomMode(z)}
                  className={`rounded-full px-2.5 py-0.5 text-[10.5px] uppercase cursor-pointer ${
                    zoomMode === z ? 'bg-primary text-background' : 'text-secondary hover:text-primary'
                  }`}
                >
                  {z === 'fit' ? 'Fit' : `${z}%`}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-auto rounded-xl bg-background/70 border border-border-subtle p-2 sm:p-3">
            <div
              style={{
                width:
                  zoomMode === '100'
                    ? `${activeTemplate?.canvas_width || 1200}px`
                    : zoomMode === '75'
                      ? `${Math.round((activeTemplate?.canvas_width || 1200) * 0.75)}px`
                      : '100%',
                margin: '0 auto',
              }}
            >
              {activeCanvasTemplate && (
                <CertificatePreviewCanvas
                  template={activeCanvasTemplate}
                  payload={previewPayload}
                  fieldsOverride={fields}
                  editable
                  showGuides={showGuides}
                  selectedFieldId={selectedFieldId}
                  onSelectField={setSelectedFieldId}
                  onUpdateField={updateField}
                />
              )}
            </div>
          </div>
        </section>

        {/* RIGHT PANE: Selected Layer Inspector */}
        <aside className="xl:col-span-3 rounded-[22px] bg-surface border border-border-subtle p-4 max-h-[82vh] overflow-y-auto space-y-3.5">
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-border-subtle">
            <h2 className="text-[11px] font-mono uppercase tracking-wider text-muted">
              Layer Inspector
            </h2>
            {selectedField && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => duplicateLayer(selectedField)}
                  title="Duplicate layer"
                  className="text-[11px] text-secondary hover:text-primary cursor-pointer"
                >
                  Duplicate
                </button>
                <button
                  type="button"
                  onClick={() => removeLayer(selectedField.id)}
                  title="Delete layer"
                  className="text-[11px] text-red-600 dark:text-red-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Delete</span>
                </button>
              </div>
            )}
          </div>

          {!selectedField ? (
            <div className="py-10 text-center space-y-2">
              <p className="text-xs text-secondary">
                Select any text, logo, stamp, signature, or QR layer on the canvas or in the Layers
                tab to inspect and edit its style.
              </p>
              <button
                type="button"
                onClick={() => updateFieldByKey('institution', { visible: !instField?.visible })}
                className="text-xs font-medium text-link hover:underline cursor-pointer"
              >
                {instField?.visible ? 'Hide Institution Field' : 'Show Institution Field'}
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <div>
                <label className="block text-[11px] font-medium text-secondary mb-1">
                  Layer Label
                </label>
                <input
                  type="text"
                  value={selectedField.label}
                  onChange={(e) => updateField(selectedField.id, { label: e.target.value })}
                  className={inputCls}
                />
              </div>

              {selectedField.type === 'image' ? (
                <div className="space-y-3">
                  <div className="rounded-xl bg-background border border-border-subtle p-3 flex items-center gap-3">
                    {selectedField.imageUrl && (
                      <img
                        src={selectedField.imageUrl}
                        alt={selectedField.label}
                        className="h-12 w-12 rounded-lg bg-white border border-zinc-200 object-contain p-1 shrink-0"
                      />
                    )}
                    <button
                      type="button"
                      disabled={uploadingAsset === selectedField.id}
                      onClick={() => triggerAssetUpload(selectedField.id)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-surface hover:bg-surface-hover border border-border-subtle py-2 px-3 text-xs font-medium text-primary cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>
                        {uploadingAsset === selectedField.id ? 'Uploading…' : 'Upload / Swap Image'}
                      </span>
                    </button>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-[11px] text-secondary mb-1">
                      <span>Opacity</span>
                      <span className="font-mono">
                        {Math.round((selectedField.opacity ?? 1) * 100)}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={10}
                      max={100}
                      value={Math.round((selectedField.opacity ?? 1) * 100)}
                      onChange={(e) =>
                        updateField(selectedField.id, {
                          opacity: Number(e.target.value) / 100,
                        })
                      }
                      className="w-full accent-ember cursor-pointer"
                    />
                  </div>
                </div>
              ) : (
                <div>
                  <label className="block text-[11px] font-medium text-secondary mb-1">
                    {selectedField.type === 'qr' ? 'Caption Below QR' : 'Text / Token Pattern'}
                  </label>
                  <textarea
                    rows={selectedField.type === 'multiline' ? 4 : 2}
                    value={selectedField.templateText ?? ''}
                    onChange={(e) =>
                      updateField(selectedField.id, { templateText: e.target.value })
                    }
                    className={`${inputCls} font-mono text-[11px]`}
                  />
                  {selectedField.type !== 'qr' && (
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {PRESET_TOKENS.map((tok) => (
                        <button
                          key={tok.key}
                          type="button"
                          onClick={() =>
                            updateField(selectedField.id, {
                              templateText: `${selectedField.templateText || ''}{{${tok.key}}}`,
                            })
                          }
                          className="rounded-full bg-background border border-border-subtle hover:border-border px-2 py-0.5 font-mono text-[10px] text-secondary cursor-pointer"
                        >
                          +{tok.key}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Geometry */}
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] text-secondary mb-1">X (px)</label>
                  <input
                    type="number"
                    value={selectedField.x}
                    onChange={(e) =>
                      updateField(selectedField.id, { x: Number(e.target.value) || 0 })
                    }
                    className={`${inputCls} font-mono`}
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-secondary mb-1">Y (px)</label>
                  <input
                    type="number"
                    value={selectedField.y}
                    onChange={(e) =>
                      updateField(selectedField.id, { y: Number(e.target.value) || 0 })
                    }
                    className={`${inputCls} font-mono`}
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-secondary mb-1">Width (px)</label>
                  <input
                    type="number"
                    value={selectedField.width}
                    onChange={(e) => {
                      const val = Math.max(20, Number(e.target.value) || 100);
                      updateField(
                        selectedField.id,
                        selectedField.type === 'qr' ? { width: val, height: val } : { width: val }
                      );
                    }}
                    className={`${inputCls} font-mono`}
                  />
                </div>
                {(selectedField.type === 'image' ||
                  selectedField.type === 'multiline' ||
                  selectedField.type === 'qr') && (
                  <div>
                    <label className="block text-[11px] text-secondary mb-1">Height (px)</label>
                    <input
                      type="number"
                      value={selectedField.height ?? selectedField.width}
                      onChange={(e) => {
                        const val = Math.max(20, Number(e.target.value) || 100);
                        updateField(
                          selectedField.id,
                          selectedField.type === 'qr'
                            ? { width: val, height: val }
                            : { height: val }
                        );
                      }}
                      className={`${inputCls} font-mono`}
                    />
                  </div>
                )}
              </div>

              {selectedField.type === 'qr' && (
                <label className="inline-flex items-center gap-2 text-xs text-secondary cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedField.qrBorder !== false}
                    onChange={(e) =>
                      updateField(selectedField.id, { qrBorder: e.target.checked })
                    }
                    className="accent-ember"
                  />
                  <span>Show Border Box</span>
                </label>
              )}

              {selectedField.type !== 'qr' && selectedField.type !== 'image' && (
                <>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] text-secondary mb-1">Font</label>
                      <select
                        value={selectedField.fontFamily}
                        onChange={(e) =>
                          updateField(selectedField.id, {
                            fontFamily: e.target.value as FieldFontFamily,
                          })
                        }
                        className={inputCls}
                      >
                        <option value="Inter">Inter (Sans)</option>
                        <option value="Instrument Serif">Instrument Serif</option>
                        <option value="Space Mono">Space Mono</option>
                        <option value="Helvetica">Helvetica</option>
                        <option value="Times-Roman">Times Serif</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] text-secondary mb-1">Size (px)</label>
                      <input
                        type="number"
                        min={8}
                        max={160}
                        value={selectedField.fontSize}
                        onChange={(e) =>
                          updateField(selectedField.id, {
                            fontSize: Number(e.target.value) || 16,
                          })
                        }
                        className={`${inputCls} font-mono`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-[11px] text-secondary mb-1">Weight</label>
                      <select
                        value={selectedField.fontWeight}
                        onChange={(e) =>
                          updateField(selectedField.id, {
                            fontWeight: e.target.value as TemplateFieldConfig['fontWeight'],
                          })
                        }
                        className={inputCls}
                      >
                        <option value="300">Light</option>
                        <option value="400">Regular</option>
                        <option value="500">Medium</option>
                        <option value="600">Semibold</option>
                        <option value="700">Bold</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] text-secondary mb-1">Align</label>
                      <select
                        value={selectedField.align}
                        onChange={(e) =>
                          updateField(selectedField.id, {
                            align: e.target.value as 'left' | 'center' | 'right',
                          })
                        }
                        className={inputCls}
                      >
                        <option value="left">Left</option>
                        <option value="center">Center</option>
                        <option value="right">Right</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] text-secondary mb-1">Color</label>
                      <input
                        type="color"
                        value={selectedField.color}
                        onChange={(e) =>
                          updateField(selectedField.id, { color: e.target.value })
                        }
                        className="h-8 w-full rounded-xl border border-border bg-background cursor-pointer"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] text-secondary mb-1">
                        Tracking (px)
                      </label>
                      <input
                        type="number"
                        step="0.2"
                        value={selectedField.letterSpacing ?? 0}
                        onChange={(e) =>
                          updateField(selectedField.id, {
                            letterSpacing: Number(e.target.value) || 0,
                          })
                        }
                        className={`${inputCls} font-mono`}
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-secondary mb-1">
                        Rotation (deg)
                      </label>
                      <input
                        type="number"
                        value={selectedField.rotation ?? 0}
                        onChange={(e) =>
                          updateField(selectedField.id, {
                            rotation: Number(e.target.value) || 0,
                          })
                        }
                        className={`${inputCls} font-mono`}
                      />
                    </div>
                  </div>

                  {selectedField.underline && (
                    <div>
                      <label className="block text-[11px] text-secondary mb-1">
                        Min Underline Width (px, 0 = auto)
                      </label>
                      <input
                        type="number"
                        min={0}
                        max={selectedField.width}
                        value={selectedField.underlineWidth ?? 0}
                        onChange={(e) =>
                          updateField(selectedField.id, {
                            underlineWidth: Number(e.target.value) || 0,
                          })
                        }
                        className={`${inputCls} font-mono`}
                      />
                    </div>
                  )}

                  <div className="flex flex-wrap gap-3 pt-1 text-xs text-secondary">
                    <label className="inline-flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedField.fontStyle === 'italic'}
                        onChange={(e) =>
                          updateField(selectedField.id, {
                            fontStyle: e.target.checked ? 'italic' : 'normal',
                          })
                        }
                        className="accent-ember"
                      />
                      <span>Italic</span>
                    </label>
                    <label className="inline-flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={Boolean(selectedField.underline)}
                        onChange={(e) =>
                          updateField(selectedField.id, { underline: e.target.checked })
                        }
                        className="accent-ember"
                      />
                      <span>Underline</span>
                    </label>
                    <label className="inline-flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={Boolean(selectedField.uppercase)}
                        onChange={(e) =>
                          updateField(selectedField.id, { uppercase: e.target.checked })
                        }
                        className="accent-ember"
                      />
                      <span>Uppercase</span>
                    </label>
                    <label className="inline-flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={(selectedField.rotation || 0) === -90}
                        onChange={(e) =>
                          updateField(selectedField.id, { rotation: e.target.checked ? -90 : 0 })
                        }
                        className="accent-ember"
                      />
                      <span>Vertical (-90°)</span>
                    </label>
                  </div>
                </>
              )}

              <div className="pt-2 border-t border-border-subtle flex items-center justify-between text-xs">
                <label className="inline-flex items-center gap-1.5 text-secondary cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedField.visible}
                    onChange={(e) =>
                      updateField(selectedField.id, { visible: e.target.checked })
                    }
                    className="accent-ember"
                  />
                  <span>Visible on Certificate</span>
                </label>
                <span className="font-mono text-[10px] text-muted">{selectedField.key}</span>
              </div>
            </div>
          )}
        </aside>
      </div>

      {/* Save As New Template Modal */}
      {saveAsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-[24px] bg-background border border-border p-6 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setSaveAsOpen(false)}
              aria-label="Close modal"
              className="absolute top-5 right-5 h-8 w-8 rounded-full bg-surface hover:bg-surface-hover flex items-center justify-center text-secondary hover:text-primary cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <h2 className="text-lg font-semibold tracking-[-0.02em] text-primary">
              Save as New Template
            </h2>
            <p className="text-xs text-secondary mt-1">
              Creates a reusable template certificate with your current design &amp; layers.
            </p>

            <form onSubmit={handleSaveAsNewTemplate} className="mt-4 space-y-3.5">
              <div>
                <label className="block text-xs font-medium text-secondary mb-1">
                  New Template Name *
                </label>
                <input
                  type="text"
                  required
                  value={newTplName}
                  onChange={(e) => setNewTplName(e.target.value)}
                  placeholder="e.g. GRAVIT UI/UX MSME Edition"
                  className={inputCls}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-secondary mb-1">
                    ID Prefix
                  </label>
                  <input
                    type="text"
                    value={newTplPrefix}
                    onChange={(e) => setNewTplPrefix(e.target.value.toUpperCase())}
                    placeholder="GRV-INT"
                    className={`${inputCls} font-mono uppercase`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-secondary mb-1">
                    Assign Course
                  </label>
                  <select
                    value={newTplCourseId}
                    onChange={(e) => setNewTplCourseId(e.target.value)}
                    className={inputCls}
                  >
                    <option value="">Reusable (Any Course)</option>
                    {courses.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.course_name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSaveAsOpen(false)}
                  className="btn-pill-secondary !py-2 !px-4 !min-h-[38px] !text-xs cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={creatingTpl}
                  className="btn-pill-primary !py-2 !px-5 !min-h-[38px] !text-xs disabled:opacity-50 cursor-pointer"
                >
                  {creatingTpl ? 'Creating…' : 'Create Template'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
