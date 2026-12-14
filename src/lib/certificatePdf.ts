import QRCode from 'qrcode';
import type {
  CertificateRenderPayload,
  CertificateTemplateRecord,
  FieldFontFamily,
  TemplateFieldConfig,
} from './certificateTypes';
import { parseFieldConfiguration } from './certificateTypes';

let pdfjsLoaded: Promise<typeof import('pdfjs-dist')> | null = null;
async function getPdfJs() {
  if (!pdfjsLoaded) {
    pdfjsLoaded = Promise.all([
      import('pdfjs-dist'),
      import('pdfjs-dist/build/pdf.worker.min.mjs?url'),
    ]).then(([pdfjsLib, workerMod]) => {
      pdfjsLib.GlobalWorkerOptions.workerSrc = workerMod.default;
      return pdfjsLib;
    });
  }
  return pdfjsLoaded;
}

export const CERTIFICATE_FONT_CSS_MAP: Record<FieldFontFamily, string> = {
  Inter: '"Inter", system-ui, sans-serif',
  'Instrument Serif': '"Instrument Serif", Georgia, "Times New Roman", serif',
  'Space Mono': '"Space Mono", ui-monospace, monospace',
  Helvetica: '"Inter", "Helvetica Neue", Helvetica, Arial, sans-serif',
  'Times-Roman': '"Instrument Serif", "Times New Roman", Times, serif',
};

let measureCtxCache: CanvasRenderingContext2D | null = null;

function getMeasureContext(): CanvasRenderingContext2D | null {
  if (typeof document === 'undefined') return null;
  if (!measureCtxCache) {
    const c = document.createElement('canvas');
    measureCtxCache = c.getContext('2d');
  }
  return measureCtxCache;
}

/**
 * Scales down single-line text fields (including underlined names, vertical sidebar titles,
 * and duration + grade badges) when they would overflow field.width, preventing collisions.
 */
export function computeFittedFontSize(
  text: string,
  field: TemplateFieldConfig,
  ctxOverride?: CanvasRenderingContext2D
): number {
  const baseSize = Math.max(8, field.fontSize || 16);
  if (!text.trim() || field.type !== 'text' || field.width <= 40) {
    return baseSize;
  }
  const ctx = ctxOverride || getMeasureContext();
  if (!ctx) return baseSize;

  const cssFamily = CERTIFICATE_FONT_CSS_MAP[field.fontFamily] || CERTIFICATE_FONT_CSS_MAP.Inter;
  const fontStyle = field.fontStyle === 'italic' ? 'italic' : 'normal';
  const fontWeight = field.fontWeight || '400';

  ctx.save();
  ctx.font = `${fontStyle} ${fontWeight} ${baseSize}px ${cssFamily}`;
  const durationParts = splitDurationAndGrade(field, text);
  const measured = durationParts
    ? ctx.measureText(durationParts.prefix).width +
      ctx.measureText(durationParts.gradeBadge).width +
      24
    : ctx.measureText(text).width + (field.underline ? 8 : 0);
  ctx.restore();

  const available = Math.max(32, field.width - 2);
  if (measured > available) {
    const minFloor = field.underline ? 18 : 11;
    return Math.max(minFloor, Math.floor(baseSize * (available / measured)));
  }
  return baseSize;
}

/**
 * Scales down multiline text slightly only when wrapped lines exceed field.height,
 * preventing completion statements from overlapping adjacent fields below.
 */
export function computeFittedMultilineFontSize(
  text: string,
  field: TemplateFieldConfig,
  ctxOverride?: CanvasRenderingContext2D
): number {
  const baseSize = Math.max(8, field.fontSize || 16);
  if (!text.trim() || field.type !== 'multiline' || !field.height || field.height <= 24) {
    return baseSize;
  }
  const ctx = ctxOverride || getMeasureContext();
  if (!ctx) return baseSize;

  const cssFamily = CERTIFICATE_FONT_CSS_MAP[field.fontFamily] || CERTIFICATE_FONT_CSS_MAP.Inter;
  const fontStyle = field.fontStyle === 'italic' ? 'italic' : 'normal';
  const fontWeight = field.fontWeight || '400';
  const maxWidth = Math.max(40, field.width);

  let size = baseSize;
  ctx.save();
  while (size > 12) {
    ctx.font = `${fontStyle} ${fontWeight} ${size}px ${cssFamily}`;
    const lines = wrapCanvasLines(ctx, text, maxWidth);
    const totalHeight = size * 0.16 + lines.length * (size * 1.44);
    if (totalHeight <= field.height) break;
    size -= 1;
  }
  ctx.restore();
  return size;
}

/**
 * Splits "Duration: ... • Grade: Outstanding" so the Grade segment can render
 * inside the reference soft-gray pill badge.
 */
export function splitDurationAndGrade(
  field: TemplateFieldConfig,
  text: string
): { prefix: string; gradeBadge: string } | null {
  if (field.key !== 'duration_grade' || field.type !== 'text') return null;
  const match = text.match(/^(.*?\s*[•·|]\s*)(Grade:\s*.+)$/i);
  if (!match) return null;
  return {
    prefix: match[1],
    gradeBadge: match[2].trim(),
  };
}

export function resolveFieldText(
  field: TemplateFieldConfig,
  payload: CertificateRenderPayload
): string {
  const rawTemplate = field.templateText ?? '';
  const nameTokens = payload.student_name.trim().split(/\s+/).filter(Boolean);
  const firstName =
    nameTokens.find((t) => !/^(mr|mrs|ms|miss|mx|dr|prof|shri|smt|kumari)\.?$/i.test(t)) ||
    nameTokens[0] ||
    payload.student_name;

  const replacements: Record<string, string> = {
    student_name: payload.student_name,
    first_name: firstName,
    roll_number: payload.roll_number,
    institution: payload.institution,
    course_name: payload.course_name,
    start_date: payload.start_date,
    end_date: payload.end_date,
    issue_date: payload.issue_date,
    grade: payload.grade,
    certificate_id: payload.certificate_id,
    ...(payload.custom_values || {}),
  };

  let out = rawTemplate.replace(/\{\{\s*([a-zA-Z0-9_.-]+)\s*\}\}/g, (_, key: string) => {
    const cleanKey = key.replace(/^custom\./, '');
    return replacements[cleanKey] ?? replacements[key] ?? '';
  });

  if (!rawTemplate && field.key !== 'qr_code') {
    out = replacements[field.key] ?? '';
  }

  if (field.uppercase) {
    out = out.toUpperCase();
  }
  return out;
}

const qrAssetCache = new Map<
  string,
  { qrDataUrl: string; qrBlob: Blob; qrBytes: Uint8Array }
>();

export async function generateQrAssets(verifyUrl: string): Promise<{
  qrDataUrl: string;
  qrBlob: Blob;
  qrBytes: Uint8Array;
}> {
  const cached = qrAssetCache.get(verifyUrl);
  if (cached) return cached;

  const qrDataUrl = await QRCode.toDataURL(verifyUrl, {
    width: 640,
    margin: 1,
    errorCorrectionLevel: 'M',
    color: {
      dark: '#111111',
      light: '#FFFFFF',
    },
  });

  const res = await fetch(qrDataUrl);
  const qrBlob = await res.blob();
  const qrBytes = new Uint8Array(await qrBlob.arrayBuffer());
  const entry = { qrDataUrl, qrBlob, qrBytes };
  if (qrAssetCache.size > 40) {
    qrAssetCache.clear();
  }
  qrAssetCache.set(verifyUrl, entry);
  return entry;
}

export async function renderPdfUrlToDataUrl(
  source: string | ArrayBuffer
): Promise<{ dataUrl: string; width: number; height: number }> {
  const pdfjsLib = await getPdfJs();
  let data: ArrayBuffer;
  if (typeof source === 'string') {
    const res = await fetch(source, { credentials: 'include' });
    if (!res.ok) throw new Error(`Failed to fetch PDF (${res.status})`);
    data = await res.arrayBuffer();
  } else {
    data = source;
  }

  const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(data) });
  const pdf = await loadingTask.promise;
  const page = await pdf.getPage(1);

  const baseViewport = page.getViewport({ scale: 1 });
  const targetWidth = Math.max(1600, Math.min(3000, baseViewport.width * 2.5));
  const scale = targetWidth / baseViewport.width;
  const viewport = page.getViewport({ scale });

  const canvas = document.createElement('canvas');
  canvas.width = Math.round(viewport.width);
  canvas.height = Math.round(viewport.height);
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable');

  await page.render({ canvasContext: ctx, viewport }).promise;
  return {
    dataUrl: canvas.toDataURL('image/png'),
    width: Math.round(baseViewport.width),
    height: Math.round(baseViewport.height),
  };
}

function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Failed to load image asset'));
    img.src = src;
  });
}

async function ensureFontsLoaded(fields: TemplateFieldConfig[]): Promise<void> {
  if (typeof document === 'undefined' || !('fonts' in document)) return;

  const loads: Array<Promise<FontFace[]>> = [];
  for (const field of fields) {
    if (!field.visible || field.type === 'qr') continue;
    const family = CERTIFICATE_FONT_CSS_MAP[field.fontFamily] || CERTIFICATE_FONT_CSS_MAP.Inter;
    const style = field.fontStyle || 'normal';
    const weight = field.fontWeight || '400';
    const size = Math.max(12, field.fontSize || 16);
    loads.push(document.fonts.load(`${style} ${weight} ${size}px ${family}`));
  }
  loads.push(document.fonts.load('500 12px "Inter", system-ui, sans-serif'));
  await Promise.allSettled(loads);
  await document.fonts.ready;
}

function wrapCanvasLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const paragraphs = text.split(/\r?\n/);
  const lines: string[] = [];

  for (const para of paragraphs) {
    const words = para.split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      lines.push('');
      continue;
    }
    let current = words[0];
    for (let i = 1; i < words.length; i++) {
      const candidate = `${current} ${words[i]}`;
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        lines.push(current);
        current = words[i];
      }
    }
    lines.push(current);
  }
  return lines;
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

async function drawTemplateBackground(
  ctx: CanvasRenderingContext2D,
  template: CertificateTemplateRecord,
  targetWidth: number,
  targetHeight: number
): Promise<void> {
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, targetWidth, targetHeight);

  if (template.file_type === 'pdf') {
    const rendered = await renderPdfUrlToDataUrl(template.template_file_url);
    const img = await loadImageElement(rendered.dataUrl);
    ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
    return;
  }

  const res = await fetch(template.template_file_url, { credentials: 'include' });
  if (!res.ok) {
    throw new Error(`Failed to fetch certificate template (${res.status})`);
  }

  if (template.file_type === 'svg') {
    const svgText = await res.text();
    const dataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgText)}`;
    const img = await loadImageElement(dataUrl);
    ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
    return;
  }

  const blob = await res.blob();
  const objUrl = URL.createObjectURL(blob);
  try {
    const img = await loadImageElement(objUrl);
    ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
  } finally {
    URL.revokeObjectURL(objUrl);
  }
}

export async function renderCertificateToCanvas(
  template: CertificateTemplateRecord,
  payload: CertificateRenderPayload,
  qrDataUrl: string
): Promise<HTMLCanvasElement> {
  const fields = parseFieldConfiguration(template.field_configuration);
  await ensureFontsLoaded(fields);

  // Render at high-DPI 2.5x scale (capped at 3600px wide) so fonts and SVG artwork match 1:1
  const renderScale = Math.min(2.5, Math.max(1.5, 3000 / template.canvas_width));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(template.canvas_width * renderScale);
  canvas.height = Math.round(template.canvas_height * renderScale);

  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable');

  await drawTemplateBackground(ctx, template, canvas.width, canvas.height);

  const qrImg = await loadImageElement(qrDataUrl);

  ctx.save();
  ctx.scale(renderScale, renderScale);

  for (const field of fields) {
    if (!field.visible) continue;

    if (field.type === 'qr') {
      const boxW = field.width;
      const boxH = field.height ?? field.width;
      const pad = Math.max(4, Math.round(boxW * 0.075));

      ctx.save();
      drawRoundedRectPath(ctx, field.x, field.y, boxW, boxH, 8);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.lineWidth = 1;
      ctx.strokeStyle = '#D4D4D8';
      ctx.stroke();

      ctx.drawImage(qrImg, field.x + pad, field.y + pad, boxW - pad * 2, boxH - pad * 2);

      if (field.templateText !== '') {
        const caption = field.templateText || 'Scan to Verify';
        const capSize = field.fontSize || 12;
        ctx.font = `500 ${capSize}px ${CERTIFICATE_FONT_CSS_MAP.Inter}`;
        ctx.fillStyle = field.color || '#52525B';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillText(caption, field.x + boxW / 2, field.y + boxH + 6);
      }
      ctx.restore();
      continue;
    }

    const displayText = resolveFieldText(field, payload);
    if (!displayText.trim()) continue;

    const cssFamily = CERTIFICATE_FONT_CSS_MAP[field.fontFamily] || CERTIFICATE_FONT_CSS_MAP.Inter;
    const fontStyle = field.fontStyle === 'italic' ? 'italic' : 'normal';
    const fontWeight = field.fontWeight || '400';
    const fontSize =
      field.type === 'multiline'
        ? computeFittedMultilineFontSize(displayText, field, ctx)
        : computeFittedFontSize(displayText, field, ctx);

    ctx.save();
    ctx.translate(field.x, field.y);
    if (field.rotation) {
      ctx.rotate((field.rotation * Math.PI) / 180);
    }

    ctx.font = `${fontStyle} ${fontWeight} ${fontSize}px ${cssFamily}`;
    ctx.fillStyle = field.color || '#111111';
    ctx.textBaseline = 'top';
    ctx.textAlign = field.align;

    const lineHeight =
      field.type === 'multiline'
        ? fontSize * 1.44
        : field.underline
          ? fontSize * 1.08
          : fontSize * 1.15;
    const topOffset = field.type === 'multiline' ? fontSize * 0.16 : fontSize * 0.06;

    const durationParts = splitDurationAndGrade(field, displayText);
    if (durationParts) {
      const prefixWidth = ctx.measureText(durationParts.prefix).width;
      const badgeTextWidth = ctx.measureText(durationParts.gradeBadge).width;
      const pillPadX = 11;
      const pillW = badgeTextWidth + pillPadX * 2;
      const pillH = fontSize + 10;
      const totalWidth = prefixWidth + 2 + pillW;

      const startX =
        field.align === 'center'
          ? (field.width - totalWidth) / 2
          : field.align === 'right'
            ? field.width - totalWidth
            : 0;

      ctx.textAlign = 'left';
      ctx.fillText(durationParts.prefix, startX, topOffset);

      const pillX = startX + prefixWidth + 2;
      const pillY = topOffset - 4;
      drawRoundedRectPath(ctx, pillX, pillY, pillW, pillH, 6);
      ctx.fillStyle = '#E8E8E8';
      ctx.fill();

      ctx.fillStyle = field.color || '#111111';
      ctx.fillText(durationParts.gradeBadge, pillX + pillPadX, topOffset);
      ctx.restore();
      continue;
    }

    const drawX =
      field.align === 'center' ? field.width / 2 : field.align === 'right' ? field.width : 0;

    const lines =
      field.type === 'multiline'
        ? wrapCanvasLines(ctx, displayText, Math.max(40, field.width))
        : [displayText];

    lines.forEach((line, index) => {
      ctx.fillText(line, drawX, topOffset + index * lineHeight);
    });

    if (field.underline && displayText.trim()) {
      const maxLineWidth = Math.max(...lines.map((l) => ctx.measureText(l).width), 0);
      const ulWidth = Math.min(field.width, maxLineWidth + 8);
      const ulX =
        field.align === 'center'
          ? (field.width - ulWidth) / 2
          : field.align === 'right'
            ? field.width - ulWidth
            : 0;
      const ulY = topOffset + lines.length * lineHeight + 3;
      ctx.fillRect(ulX, ulY, ulWidth, 2.5);
    }

    ctx.restore();
  }

  ctx.restore();
  return canvas;
}

export async function generateCertificatePackage(
  template: CertificateTemplateRecord,
  payload: CertificateRenderPayload
): Promise<{
  pdfBlob: Blob;
  pngBlob: Blob;
  qrBlob: Blob;
  qrDataUrl: string;
}> {
  const { qrDataUrl, qrBlob } = await generateQrAssets(payload.verify_url);
  const canvas = await renderCertificateToCanvas(template, payload, qrDataUrl);

  const pngBlob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error('Failed to encode certificate PNG'))),
      'image/png'
    );
  });

  const pngBytes = new Uint8Array(await pngBlob.arrayBuffer());
  const { PDFDocument } = await import('pdf-lib');
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([template.canvas_width, template.canvas_height]);
  const embeddedPng = await pdfDoc.embedPng(pngBytes);
  page.drawImage(embeddedPng, {
    x: 0,
    y: 0,
    width: template.canvas_width,
    height: template.canvas_height,
  });

  pdfDoc.setTitle(`GRAVIT Certificate — ${payload.student_name} (${payload.certificate_id})`);
  pdfDoc.setCreator('GRAVIT Digital Certificate System');
  pdfDoc.setProducer('GRAVIT · https://gravit.agency');

  const pdfBytes = await pdfDoc.save();
  const pdfBlob = new Blob([pdfBytes.buffer as ArrayBuffer], { type: 'application/pdf' });

  return { pdfBlob, pngBlob, qrBlob, qrDataUrl };
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
