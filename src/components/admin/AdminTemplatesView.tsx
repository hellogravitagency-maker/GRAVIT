import React, { useEffect, useState } from 'react';
import {
  Check,
  Edit3,
  Eye,
  EyeOff,
  FileUp,
  Layers,
  Plus,
  Save,
  SlidersHorizontal,
  Trash2,
  X,
} from 'lucide-react';
import Badge from '../ui/Badge';
import {
  MSME_AICTE_TEMPLATE_ID,
  findCourseCertificateSpec,
} from '../../config/courseCertificates';
import { adminApi } from '../../lib/adminApi';
import {
  DEFAULT_CUSTOM_TEMPLATE_FIELDS,
  parseFieldConfiguration,
  type CertificateRenderPayload,
  type CertificateTemplateRecord,
  type CourseRecord,
  type FieldFontFamily,
  type TemplateFieldConfig,
} from '../../lib/certificateTypes';
import { detectTemplateFileDimensions } from '../../lib/certificatePdf';
import CertificatePreviewCanvas from './CertificatePreviewCanvas';

interface AdminTemplatesViewProps {
  onOpenFullEditor?: (templateId: string) => void;
}

function buildTemplateSamplePayload(tpl: CertificateTemplateRecord): CertificateRenderPayload {
  const spec = findCourseCertificateSpec({ templateId: tpl.id, courseName: tpl.course_name });
  const prefix = tpl.id_prefix || spec?.idPrefix || 'GRV-INT';
  const isMsme = tpl.id === MSME_AICTE_TEMPLATE_ID;
  const certId = `${isMsme ? 'GRV-UXD' : prefix}-2026-${isMsme ? 'LVQMD4' : 'A8K92X'}`;
  return {
    certificate_id: certId,
    student_name: isMsme ? 'Mr. Pothula Saketh Ram' : 'Saketh',
    roll_number: isMsme ? '23RU1A0579' : '24RU5A0504',
    institution: 'Rayalaseema University',
    course_name: spec?.courseName || tpl.course_name || (isMsme ? 'UI/UX Design' : 'Full Stack Development'),
    start_date: isMsme ? 'July 24, 2026' : 'June 15, 2026',
    end_date: isMsme ? 'September 24, 2026' : 'August 30, 2026',
    issue_date: 'September 25, 2026',
    grade: 'Outstanding',
    verify_url: `https://gravit.agency/verify/${certId}`,
  };
}

const FIELD_PRESET_TOKENS = [
  { label: 'Student Name', key: 'student_name' },
  { label: 'Roll Number', key: 'roll_number' },
  { label: 'College / University', key: 'institution' },
  { label: 'Course Name', key: 'course_name' },
  { label: 'Start Date', key: 'start_date' },
  { label: 'End Date', key: 'end_date' },
  { label: 'Issue Date', key: 'issue_date' },
  { label: 'Grade', key: 'grade' },
  { label: 'Certificate ID', key: 'certificate_id' },
];

export default function AdminTemplatesView({ onOpenFullEditor }: AdminTemplatesViewProps) {
  const [templates, setTemplates] = useState<CertificateTemplateRecord[]>([]);
  const [courses, setCourses] = useState<CourseRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  // Visual Editor State
  const [editingTemplate, setEditingTemplate] = useState<CertificateTemplateRecord | null>(null);
  const [editorName, setEditorName] = useState('');
  const [editorCourseId, setEditorCourseId] = useState<string>('');
  const [editorPrefix, setEditorPrefix] = useState('GRV-INT');
  const [editorStatus, setEditorStatus] = useState<'active' | 'inactive'>('active');
  const [editorFields, setEditorFields] = useState<TemplateFieldConfig[]>([]);
  const [selectedFieldId, setSelectedFieldId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  // Upload New Template Modal
  const [uploadOpen, setUploadOpen] = useState(false);
  const [uploadName, setUploadName] = useState('');
  const [uploadCourseId, setUploadCourseId] = useState('');
  const [uploadPrefix, setUploadPrefix] = useState('GRV-INT');
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const [tplRes, crsRes] = await Promise.all([
        adminApi.listTemplates(),
        adminApi.listCourses(),
      ]);
      setTemplates(tplRes.templates);
      setCourses(crsRes.courses);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load templates');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadData();
  }, []);

  const openEditor = (tpl: CertificateTemplateRecord) => {
    const parsed = parseFieldConfiguration(tpl.field_configuration);
    setEditingTemplate(tpl);
    setEditorName(tpl.template_name);
    setEditorCourseId(tpl.course_id || '');
    setEditorPrefix(tpl.id_prefix || 'GRV-INT');
    setEditorStatus(tpl.status);
    setEditorFields(parsed);
    setSelectedFieldId(parsed[0]?.id ?? null);
    setError(null);
    setNotice(null);
  };

  const updateField = (id: string, patch: Partial<TemplateFieldConfig>) => {
    setEditorFields((prev) => prev.map((f) => (f.id === id ? { ...f, ...patch } : f)));
  };

  const addCustomField = () => {
    const idx = editorFields.length + 1;
    const newField: TemplateFieldConfig = {
      id: `f_custom_${Date.now()}`,
      key: `custom_field_${idx}`,
      label: `Custom Field ${idx}`,
      type: 'text',
      x: 468,
      y: 660,
      width: 420,
      fontFamily: 'Inter',
      fontSize: 16,
      fontWeight: '500',
      fontStyle: 'normal',
      color: '#111111',
      align: 'left',
      rotation: 0,
      uppercase: false,
      templateText: 'Authorized Signature / Note',
      visible: true,
    };
    setEditorFields((prev) => [...prev, newField]);
    setSelectedFieldId(newField.id);
  };

  const removeField = (id: string) => {
    setEditorFields((prev) => prev.filter((f) => f.id !== id));
    if (selectedFieldId === id) {
      setSelectedFieldId(null);
    }
  };

  const handleSaveEditor = async () => {
    if (!editingTemplate) return;
    setSaving(true);
    setError(null);
    try {
      const res = await adminApi.updateTemplate(editingTemplate.id, {
        template_name: editorName,
        course_id: editorCourseId || null,
        id_prefix: editorPrefix.toUpperCase(),
        status: editorStatus,
        field_configuration: editorFields,
      });
      setEditingTemplate(res.template);
      setNotice('Template configuration saved.');
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save template');
    } finally {
      setSaving(false);
    }
  };

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadFile) {
      setError('Select a PNG, JPG, SVG, or PDF certificate design file.');
      return;
    }

    setUploading(true);
    setError(null);
    try {
      const dims = await detectTemplateFileDimensions(uploadFile);
      const uploaded = await adminApi.uploadTemplateFile(uploadFile);

      const sx = dims.width / 1200;
      const sy = dims.height / 900;
      const scaledFields = DEFAULT_CUSTOM_TEMPLATE_FIELDS.map((f) => ({
        ...f,
        x: Math.round(f.x * sx),
        y: Math.round(f.y * sy),
        width: Math.round(f.width * sx),
        height: f.height ? Math.round(f.height * sy) : undefined,
        fontSize: Math.max(10, Math.round(f.fontSize * sy)),
      }));

      const created = await adminApi.createTemplate({
        template_name: uploadName.trim() || uploadFile.name.replace(/\.[^.]+$/, ''),
        course_id: uploadCourseId || null,
        file_type: uploaded.file_type,
        template_file_key: uploaded.key,
        template_file_url: uploaded.url,
        canvas_width: dims.width,
        canvas_height: dims.height,
        field_configuration: scaledFields,
        id_prefix: uploadPrefix.trim().toUpperCase() || 'GRV-INT',
        status: 'active',
      });

      setUploadOpen(false);
      setUploadFile(null);
      setUploadName('');
      setUploadCourseId('');
      await loadData();
      openEditor(created.template);
      setNotice('Uploaded template stored in Cloudflare KV. Drag fields to match your layout and save.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Template upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleToggleStatus = async (tpl: CertificateTemplateRecord) => {
    try {
      const nextStatus = tpl.status === 'active' ? 'inactive' : 'active';
      await adminApi.updateTemplate(tpl.id, { status: nextStatus });
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update status');
    }
  };

  const handleDeleteTemplate = async (tpl: CertificateTemplateRecord) => {
    try {
      await adminApi.deleteTemplate(tpl.id);
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to remove template');
    }
  };

  const selectedField = editorFields.find((f) => f.id === selectedFieldId) || null;
  const inputCls =
    'w-full rounded-xl bg-background border border-border px-3 py-2 text-xs text-primary outline-none focus-visible:ring-2 focus-visible:ring-ember';

  // ── Visual Drag-and-Drop Editor View ────────────────────────────────────
  if (editingTemplate) {
    return (
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <button
              type="button"
              onClick={() => setEditingTemplate(null)}
              className="text-xs font-medium text-secondary hover:text-primary mb-1.5 cursor-pointer"
            >
              &larr; Back to Templates
            </button>
            <h1 className="text-xl sm:text-2xl font-semibold tracking-[-0.025em] text-primary">
              {editorName}
            </h1>
            <p className="font-mono text-[11px] text-muted mt-0.5">
              {editingTemplate.canvas_width}×{editingTemplate.canvas_height}px ·{' '}
              {editingTemplate.file_type.toUpperCase()} · Drag fields on canvas to reposition
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            {onOpenFullEditor && (
              <button
                type="button"
                onClick={() => onOpenFullEditor(editingTemplate.id)}
                className="btn-pill-secondary !py-2 !px-4 !min-h-[38px] !text-xs cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Open Full Editor</span>
              </button>
            )}
            <button
              type="button"
              onClick={addCustomField}
              className="btn-pill-secondary !py-2 !px-4 !min-h-[38px] !text-xs cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Custom Field</span>
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={handleSaveEditor}
              className="btn-pill-primary !py-2 !px-5 !min-h-[38px] !text-xs disabled:opacity-50 cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{saving ? 'Saving…' : 'Save Configuration'}</span>
            </button>
          </div>
        </div>

        {error && (
          <div className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-xs text-red-600 dark:text-red-400">
            {error}
          </div>
        )}
        {notice && (
          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs text-emerald-700 dark:text-emerald-400 flex items-center gap-2">
            <Check className="w-3.5 h-3.5" />
            <span>{notice}</span>
          </div>
        )}

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
          {/* Interactive Drag-and-Drop Canvas */}
          <div className="xl:col-span-8 rounded-[24px] bg-surface border border-border-subtle p-4 sm:p-5">
            <CertificatePreviewCanvas
              template={editingTemplate}
              payload={buildTemplateSamplePayload(editingTemplate)}
              fieldsOverride={editorFields}
              editable
              selectedFieldId={selectedFieldId}
              onSelectField={setSelectedFieldId}
              onUpdateField={updateField}
            />
          </div>

          {/* Right Inspector Sidebar */}
          <div className="xl:col-span-4 space-y-4">
            {/* Template Metadata */}
            <div className="rounded-[20px] bg-surface border border-border-subtle p-4 space-y-3">
              <h2 className="text-[11px] font-mono uppercase tracking-wider text-muted">
                Template Settings
              </h2>
              <div>
                <label className="block text-[11px] font-medium text-secondary mb-1">
                  Template Name
                </label>
                <input
                  type="text"
                  value={editorName}
                  onChange={(e) => setEditorName(e.target.value)}
                  className={inputCls}
                />
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11px] font-medium text-secondary mb-1">
                    ID Prefix
                  </label>
                  <input
                    type="text"
                    value={editorPrefix}
                    onChange={(e) => setEditorPrefix(e.target.value.toUpperCase())}
                    className={`${inputCls} font-mono uppercase`}
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-secondary mb-1">
                    Status
                  </label>
                  <select
                    value={editorStatus}
                    onChange={(e) => setEditorStatus(e.target.value as 'active' | 'inactive')}
                    className={inputCls}
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-medium text-secondary mb-1">
                  Assigned Course
                </label>
                <select
                  value={editorCourseId}
                  onChange={(e) => setEditorCourseId(e.target.value)}
                  className={inputCls}
                >
                  <option value="">Global / Reusable across courses</option>
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.course_name} ({c.course_code})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Dynamic Fields Layer List */}
            <div className="rounded-[20px] bg-surface border border-border-subtle p-4">
              <h2 className="text-[11px] font-mono uppercase tracking-wider text-muted mb-3">
                Dynamic Fields ({editorFields.length})
              </h2>
              <div className="max-h-48 overflow-y-auto space-y-1 pr-1">
                {editorFields.map((field) => {
                  const selected = field.id === selectedFieldId;
                  return (
                    <div
                      key={field.id}
                      className={`flex items-center justify-between gap-2 rounded-xl px-3 py-1.5 text-xs transition-colors ${
                        selected
                          ? 'bg-primary text-background'
                          : 'bg-background text-primary hover:bg-surface-hover'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedFieldId(field.id)}
                        className="flex-1 text-left truncate font-medium cursor-pointer"
                      >
                        {field.label}
                      </button>
                      <button
                        type="button"
                        onClick={() => updateField(field.id, { visible: !field.visible })}
                        title={field.visible ? 'Hide field' : 'Show field'}
                        className={`p-1 cursor-pointer ${
                          selected ? 'text-background/80 hover:text-background' : 'text-muted hover:text-primary'
                        }`}
                      >
                        {field.visible ? (
                          <Eye className="w-3.5 h-3.5" />
                        ) : (
                          <EyeOff className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Selected Field Inspector */}
            {selectedField && (
              <div className="rounded-[20px] bg-surface border border-border-subtle p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-[11px] font-mono uppercase tracking-wider text-muted">
                    Field Inspector
                  </h2>
                  <button
                    type="button"
                    onClick={() => removeField(selectedField.id)}
                    className="text-xs text-red-600 dark:text-red-400 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Remove</span>
                  </button>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-secondary mb-1">
                    Label
                  </label>
                  <input
                    type="text"
                    value={selectedField.label}
                    onChange={(e) => updateField(selectedField.id, { label: e.target.value })}
                    className={inputCls}
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-secondary mb-1">
                    {selectedField.type === 'qr' ? 'Caption Below QR' : 'Text / Token Pattern'}
                  </label>
                  <textarea
                    rows={selectedField.type === 'multiline' ? 3 : 2}
                    value={selectedField.templateText ?? ''}
                    onChange={(e) =>
                      updateField(selectedField.id, { templateText: e.target.value })
                    }
                    className={`${inputCls} font-mono text-[11px]`}
                  />
                  {selectedField.type !== 'qr' && selectedField.type !== 'image' && (
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {FIELD_PRESET_TOKENS.slice(0, 5).map((tok) => (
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

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-[11px] text-secondary mb-1">X (px)</label>
                    <input
                      type="number"
                      value={selectedField.x}
                      onChange={(e) =>
                        updateField(selectedField.id, { x: Number(e.target.value) || 0 })
                      }
                      className={`${inputCls} font-mono !px-2.5 !py-1.5`}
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
                      className={`${inputCls} font-mono !px-2.5 !py-1.5`}
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-secondary mb-1">Width</label>
                    <input
                      type="number"
                      value={selectedField.width}
                      onChange={(e) => {
                        const val = Math.max(40, Number(e.target.value) || 100);
                        updateField(
                          selectedField.id,
                          selectedField.type === 'qr' ? { width: val, height: val } : { width: val }
                        );
                      }}
                      className={`${inputCls} font-mono !px-2.5 !py-1.5`}
                    />
                  </div>
                </div>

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
                          max={140}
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
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ── Template Library Grid ───────────────────────────────────────────────
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl sm:text-2xl font-semibold tracking-[-0.03em] text-primary">
          Templates
        </h1>

        <button
          type="button"
          onClick={() => setUploadOpen(true)}
          className="btn-pill-primary !py-2 !px-4 !min-h-[36px] !text-xs font-medium cursor-pointer"
        >
          <FileUp className="w-3.5 h-3.5" />
          <span>Upload Template</span>
        </button>
      </div>

      {error && (
        <div className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-600 dark:text-red-400">
          {error}
        </div>
      )}

      {loading ? (
        <div className="rounded-[24px] bg-surface border border-border-subtle p-10 text-center text-sm text-secondary">
          Loading templates…
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {templates.map((tpl) => {
            const spec = findCourseCertificateSpec({
              templateId: tpl.id,
              courseName: tpl.course_name,
            });
            return (
              <article
                key={tpl.id}
                className="rounded-[24px] bg-surface border border-border-subtle overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="p-3 bg-background/50 border-b border-border-subtle">
                    <CertificatePreviewCanvas
                      template={tpl}
                      payload={buildTemplateSamplePayload(tpl)}
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="font-mono text-[11px] uppercase px-2.5 py-0.5 rounded-full bg-background border border-border-subtle text-secondary">
                        {tpl.file_type} · {tpl.canvas_width}×{tpl.canvas_height}
                      </span>
                      <Badge variant={tpl.status === 'active' ? 'live' : 'default'} dot>
                        {tpl.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2.5">
                      {spec && (
                        <img
                          src={spec.iconUrl}
                          alt=""
                          className="h-7 w-7 shrink-0 object-contain"
                        />
                      )}
                      <div className="min-w-0">
                        <h2 className="text-base font-semibold tracking-[-0.02em] text-primary truncate">
                          {tpl.template_name}
                        </h2>
                        <p className="font-mono text-[11px] text-muted mt-0.5">
                          Prefix {tpl.id_prefix}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-5 pb-5 flex items-center gap-2">
                  {onOpenFullEditor ? (
                    <button
                      type="button"
                      onClick={() => onOpenFullEditor(tpl.id)}
                      className="btn-pill-primary flex-1 !py-2 !min-h-[38px] !text-xs font-medium cursor-pointer"
                    >
                      <SlidersHorizontal className="w-3.5 h-3.5" />
                      <span>Open Editor</span>
                    </button>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => openEditor(tpl)}
                    className={`${onOpenFullEditor ? 'btn-pill-secondary' : 'btn-pill-primary flex-1'} !py-2 !px-3.5 !min-h-[38px] !text-xs font-medium cursor-pointer`}
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>{onOpenFullEditor ? 'Quick Fields' : 'Edit Fields'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleToggleStatus(tpl)}
                    title={tpl.status === 'active' ? 'Deactivate' : 'Activate'}
                    className="rounded-full bg-background border border-border-subtle p-2.5 text-secondary hover:text-primary hover:border-border cursor-pointer"
                  >
                    <Layers className="w-4 h-4" />
                  </button>
                  {tpl.id !== 'tpl_gravit_editorial' &&
                    tpl.id !== MSME_AICTE_TEMPLATE_ID &&
                    !spec && (
                    <button
                      type="button"
                      onClick={() => handleDeleteTemplate(tpl)}
                      title="Delete / deactivate"
                      className="rounded-full bg-background border border-red-500/30 p-2.5 text-red-600 dark:text-red-400 hover:bg-red-500/10 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Upload Modal */}
      {uploadOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-[24px] bg-background border border-border p-6 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setUploadOpen(false)}
              aria-label="Close upload modal"
              className="absolute top-5 right-5 h-8 w-8 rounded-full bg-surface hover:bg-surface-hover flex items-center justify-center text-secondary hover:text-primary cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <h2 className="text-lg font-semibold tracking-[-0.02em] text-primary">
              Upload Template
            </h2>
            <p className="text-xs text-secondary mt-1">
              Supports PNG, JPG, SVG, or PDF files.
            </p>

            <form onSubmit={handleUploadSubmit} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-medium text-secondary mb-1.5">
                  Template Name *
                </label>
                <input
                  type="text"
                  required
                  value={uploadName}
                  onChange={(e) => setUploadName(e.target.value)}
                  placeholder="e.g. Python Track Certificate 2026"
                  className={inputCls}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-secondary mb-1.5">
                    Assign to Course
                  </label>
                  <select
                    value={uploadCourseId}
                    onChange={(e) => setUploadCourseId(e.target.value)}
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
                <div>
                  <label className="block text-xs font-medium text-secondary mb-1.5">
                    ID Prefix
                  </label>
                  <input
                    type="text"
                    value={uploadPrefix}
                    onChange={(e) => setUploadPrefix(e.target.value.toUpperCase())}
                    placeholder="GRV-INT"
                    className={`${inputCls} font-mono uppercase`}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-secondary mb-1.5">
                  Template File (PNG / JPG / PDF / SVG) *
                </label>
                <input
                  type="file"
                  required
                  accept=".png,.jpg,.jpeg,.pdf,.svg,image/png,image/jpeg,application/pdf,image/svg+xml"
                  onChange={(e) => setUploadFile(e.target.files?.[0] || null)}
                  className="w-full rounded-xl border border-dashed border-border p-3 text-xs bg-surface text-secondary cursor-pointer"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setUploadOpen(false)}
                  className="btn-pill-secondary !py-2 !px-4 !min-h-[38px] !text-xs cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={uploading}
                  className="btn-pill-primary !py-2 !px-5 !min-h-[38px] !text-xs disabled:opacity-50 cursor-pointer"
                >
                  {uploading ? 'Uploading…' : 'Upload & Edit Fields'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
