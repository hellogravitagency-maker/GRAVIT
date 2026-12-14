import React, { useEffect, useRef, useState } from 'react';
import { QrCode } from 'lucide-react';
import type {
  CertificateRenderPayload,
  CertificateTemplateRecord,
  TemplateFieldConfig,
} from '../../lib/certificateTypes';
import { parseFieldConfiguration } from '../../lib/certificateTypes';
import {
  CERTIFICATE_FONT_CSS_MAP,
  computeFittedFontSize,
  computeFittedMultilineFontSize,
  generateQrAssets,
  renderPdfUrlToDataUrl,
  resolveFieldText,
  splitDurationAndGrade,
} from '../../lib/certificatePdf';

interface CertificatePreviewCanvasProps {
  template: CertificateTemplateRecord;
  payload: CertificateRenderPayload;
  fieldsOverride?: TemplateFieldConfig[];
  editable?: boolean;
  selectedFieldId?: string | null;
  onSelectField?: (id: string) => void;
  onUpdateField?: (id: string, patch: Partial<TemplateFieldConfig>) => void;
  className?: string;
}

const FONT_CSS_MAP = CERTIFICATE_FONT_CSS_MAP;

export default function CertificatePreviewCanvas({
  template,
  payload,
  fieldsOverride,
  editable = false,
  selectedFieldId = null,
  onSelectField,
  onUpdateField,
  className = '',
}: CertificatePreviewCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [bgPreviewUrl, setBgPreviewUrl] = useState<string>(template.template_file_url);
  const [qrUrl, setQrUrl] = useState<string>('');
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [, setFontsReadyTick] = useState(0);

  const dragOriginRef = useRef<{
    id: string;
    startClientX: number;
    startClientY: number;
    startX: number;
    startY: number;
  } | null>(null);

  const fields = fieldsOverride ?? parseFieldConfiguration(template.field_configuration);

  // Maintain responsive visual scale relative to template native dimensions
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0) {
        setScale(rect.width / template.canvas_width);
      }
    };

    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(el);
    return () => ro.disconnect();
  }, [template.canvas_width]);

  // Convert PDF templates to crisp preview PNG data URL; use direct URL for SVG/PNG/JPG
  useEffect(() => {
    let cancelled = false;
    if (template.file_type === 'pdf') {
      renderPdfUrlToDataUrl(template.template_file_url)
        .then((res) => {
          if (!cancelled) setBgPreviewUrl(res.dataUrl);
        })
        .catch(() => {
          if (!cancelled) setBgPreviewUrl('');
        });
    } else {
      setBgPreviewUrl(template.template_file_url);
    }
    return () => {
      cancelled = true;
    };
  }, [template.file_type, template.template_file_url]);

  // Trigger a clean re-measure once Google Fonts (Instrument Serif / Inter) finish loading
  useEffect(() => {
    let cancelled = false;
    if (typeof document !== 'undefined' && 'fonts' in document) {
      document.fonts.ready
        .then(() => {
          if (!cancelled) setFontsReadyTick((v) => v + 1);
        })
        .catch(() => {});
    }
    return () => {
      cancelled = true;
    };
  }, []);

  // Live QR preview reflecting payload.verify_url
  useEffect(() => {
    let cancelled = false;
    if (!payload.verify_url) return;
    generateQrAssets(payload.verify_url)
      .then((res) => {
        if (!cancelled) setQrUrl(res.qrDataUrl);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [payload.verify_url]);

  // Pointer drag-and-drop handlers when editable=true
  useEffect(() => {
    if (!editable) return;

    const onPointerMove = (e: PointerEvent) => {
      const origin = dragOriginRef.current;
      if (!origin || !onUpdateField) return;
      const dx = (e.clientX - origin.startClientX) / (scale || 1);
      const dy = (e.clientY - origin.startClientY) / (scale || 1);

      const nextX = Math.max(
        0,
        Math.min(template.canvas_width - 20, Math.round(origin.startX + dx))
      );
      const nextY = Math.max(
        0,
        Math.min(template.canvas_height - 20, Math.round(origin.startY + dy))
      );
      onUpdateField(origin.id, { x: nextX, y: nextY });
    };

    const onPointerUp = () => {
      dragOriginRef.current = null;
      setDraggingId(null);
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
    };
  }, [editable, onUpdateField, scale, template.canvas_height, template.canvas_width]);

  return (
    <div
      ref={containerRef}
      style={{
        aspectRatio: `${template.canvas_width} / ${template.canvas_height}`,
      }}
      className={`relative w-full overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm select-none ${className}`}
    >
      {/* Scaled fixed-coordinate stage matching template.canvas_width x template.canvas_height */}
      <div
        style={{
          width: template.canvas_width,
          height: template.canvas_height,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
        className="relative bg-white"
      >
        {bgPreviewUrl && (
          <img
            src={bgPreviewUrl}
            alt={template.template_name}
            loading={editable ? 'eager' : 'lazy'}
            decoding="async"
            draggable={false}
            className="absolute inset-0 h-full w-full object-fill pointer-events-none"
          />
        )}

        {/* Center alignment guide while dragging */}
        {editable && draggingId && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-blue-500/40"
          />
        )}

        {fields.map((field) => {
          if (!field.visible) return null;
          const isSelected = editable && selectedFieldId === field.id;

          if (field.type === 'qr') {
            const qrHeight = field.height ?? field.width;
            return (
              <div
                key={field.id}
                onPointerDown={(e) => {
                  if (!editable) return;
                  e.stopPropagation();
                  onSelectField?.(field.id);
                  dragOriginRef.current = {
                    id: field.id,
                    startClientX: e.clientX,
                    startClientY: e.clientY,
                    startX: field.x,
                    startY: field.y,
                  };
                  setDraggingId(field.id);
                }}
                style={{
                  left: field.x,
                  top: field.y,
                  width: field.width,
                }}
                className={`absolute flex flex-col items-center ${
                  editable
                    ? `cursor-move rounded-lg ${
                        isSelected
                          ? 'ring-2 ring-blue-600 bg-blue-500/5'
                          : 'hover:ring-1 hover:ring-blue-400'
                      }`
                    : ''
                }`}
              >
                <div
                  style={{
                    width: field.width,
                    height: qrHeight,
                    padding: Math.max(4, Math.round(field.width * 0.075)),
                  }}
                  className="bg-white border border-zinc-300 rounded-lg flex items-center justify-center shadow-2xs"
                >
                  {qrUrl ? (
                    <img
                      src={qrUrl}
                      alt="Verification QR"
                      draggable={false}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <QrCode className="w-10 h-10 text-zinc-400" />
                  )}
                </div>
                {field.templateText !== '' && (
                  <span
                    style={{
                      fontFamily: FONT_CSS_MAP.Inter,
                      fontSize: field.fontSize || 12,
                      color: field.color || '#52525B',
                    }}
                    className="mt-1.5 font-medium whitespace-nowrap"
                  >
                    {field.templateText || 'Scan to Verify'}
                  </span>
                )}
              </div>
            );
          }

          const displayText = resolveFieldText(field, payload);
          const rotation = field.rotation || 0;
          const textForMeasure = displayText || (editable ? `[${field.label}]` : '');
          const effectiveFontSize =
            field.type === 'multiline'
              ? computeFittedMultilineFontSize(textForMeasure, field)
              : computeFittedFontSize(textForMeasure, field);
          const durationParts = splitDurationAndGrade(field, displayText);

          return (
            <div
              key={field.id}
              onPointerDown={(e) => {
                if (!editable) return;
                e.stopPropagation();
                onSelectField?.(field.id);
                dragOriginRef.current = {
                  id: field.id,
                  startClientX: e.clientX,
                  startClientY: e.clientY,
                  startX: field.x,
                  startY: field.y,
                };
                setDraggingId(field.id);
              }}
              style={{
                left: field.x,
                top: field.y,
                width: field.width,
                transform: rotation ? `rotate(${rotation}deg)` : undefined,
                transformOrigin: '0 0',
                fontFamily: FONT_CSS_MAP[field.fontFamily] || FONT_CSS_MAP.Inter,
                fontSize: effectiveFontSize,
                fontWeight: field.fontWeight,
                fontStyle: field.fontStyle,
                color: field.color,
                textAlign: field.align,
                lineHeight:
                  field.type === 'multiline' ? 1.44 : field.underline ? 1.08 : 1.15,
              }}
              className={`absolute ${
                editable
                  ? `cursor-move rounded px-1 -mx-1 ${
                      isSelected
                        ? 'ring-2 ring-blue-600 bg-blue-500/5'
                        : 'hover:ring-1 hover:ring-blue-400'
                    }`
                  : ''
              }`}
            >
              {durationParts ? (
                <div className="whitespace-nowrap">
                  <span className="whitespace-pre">{durationParts.prefix}</span>
                  <span
                    style={{ backgroundColor: '#E8E8E8' }}
                    className="inline-block rounded-[6px] px-[11px] py-[3px] leading-none"
                  >
                    {durationParts.gradeBadge}
                  </span>
                </div>
              ) : (
                <div
                  style={
                    field.underline
                      ? {
                          display: 'inline-block',
                          maxWidth: '100%',
                          paddingLeft: field.align === 'center' ? 4 : field.align === 'right' ? 8 : 0,
                          paddingRight: textForMeasure.trim()
                            ? field.align === 'center'
                              ? 4
                              : field.align === 'left'
                                ? 8
                                : 0
                            : 0,
                        }
                      : undefined
                  }
                >
                  <div
                    className={
                      field.type === 'multiline' ? 'whitespace-pre-wrap' : 'whitespace-nowrap'
                    }
                  >
                    {textForMeasure}
                  </div>
                  {field.underline && textForMeasure.trim() && (
                    <div
                      style={{ backgroundColor: field.color || '#111111' }}
                      className="mt-1 h-[2.5px] w-full"
                    />
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
