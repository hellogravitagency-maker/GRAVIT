import { Hono } from 'hono';
import { z } from 'zod';
import type { HonoAppEnv } from '../types';
import { requireAdmin, writeAuditLog } from '../auth';
import { buildCertificateId, generateUuid } from '../crypto';
import { deleteAsset, getAsset, putAsset } from '../storage';
import {
  COURSE_CERTIFICATE_SPECS,
  MSME_AICTE_TEMPLATE_ID,
  buildCourseTemplateFields,
  buildEditorialTemplateFields,
  buildMsmeAicteTemplateFields,
} from '../../config/courseCertificates';

export const adminRoutes = new Hono<HonoAppEnv>();

// Guard every admin endpoint behind valid authenticated session
adminRoutes.use('*', requireAdmin());

// ── Dashboard Stats ──────────────────────────────────────────────────────
adminRoutes.get('/stats', async (c) => {
  const [
    totalCerts,
    activeCerts,
    revokedCerts,
    totalStudents,
    totalTemplates,
    totalCourses,
    totalVerifications,
    recentCertificates,
    recentStudents,
    recentVerifications,
    courseStats,
  ] = await Promise.all([
    c.env.DB.prepare('SELECT COUNT(*) as c FROM certificates').first<{ c: number }>(),
    c.env.DB.prepare("SELECT COUNT(*) as c FROM certificates WHERE status = 'active'").first<{ c: number }>(),
    c.env.DB.prepare("SELECT COUNT(*) as c FROM certificates WHERE status = 'revoked'").first<{ c: number }>(),
    c.env.DB.prepare('SELECT COUNT(*) as c FROM students').first<{ c: number }>(),
    c.env.DB.prepare("SELECT COUNT(*) as c FROM certificate_templates WHERE status = 'active'").first<{ c: number }>(),
    c.env.DB.prepare("SELECT COUNT(*) as c FROM courses WHERE status = 'active'").first<{ c: number }>(),
    c.env.DB.prepare('SELECT COUNT(*) as c FROM verification_logs').first<{ c: number }>(),
    c.env.DB.prepare(
      'SELECT id, certificate_id, student_name, roll_number, course_name, issue_date, status, created_at FROM certificates ORDER BY created_at DESC LIMIT 6'
    ).all(),
    c.env.DB.prepare(
      `SELECT s.id, s.full_name, s.roll_number, s.email, s.institution, s.created_at,
              c.course_name as enrolled_course_name
       FROM students s
       LEFT JOIN courses c ON c.id = s.enrolled_course_id
       ORDER BY s.created_at DESC LIMIT 6`
    ).all(),
    c.env.DB.prepare(
      'SELECT id, certificate_id, lookup_query, result_status, verification_source, verified_at FROM verification_logs ORDER BY verified_at DESC LIMIT 8'
    ).all(),
    c.env.DB.prepare(
      `SELECT c.id, c.course_name, c.course_code,
              COUNT(cert.id) as certificate_count
       FROM courses c
       LEFT JOIN certificates cert ON cert.course_id = c.id
       GROUP BY c.id
       ORDER BY certificate_count DESC, c.created_at DESC`
    ).all(),
  ]);

  return c.json({
    stats: {
      totalCertificates: Number(totalCerts?.c ?? 0),
      activeCertificates: Number(activeCerts?.c ?? 0),
      revokedCertificates: Number(revokedCerts?.c ?? 0),
      totalStudents: Number(totalStudents?.c ?? 0),
      totalTemplates: Number(totalTemplates?.c ?? 0),
      totalCourses: Number(totalCourses?.c ?? 0),
      totalVerifications: Number(totalVerifications?.c ?? 0),
    },
    recentCertificates: recentCertificates.results,
    recentStudents: recentStudents.results,
    recentVerifications: recentVerifications.results,
    courseBreakdown: courseStats.results,
  });
});

// ── KV Asset Streaming (Protected Admin) ─────────────────────────────────
adminRoutes.get('/assets/*', async (c) => {
  const prefix = '/api/admin/assets/';
  const path = new URL(c.req.url).pathname;
  const key = decodeURIComponent(path.startsWith(prefix) ? path.slice(prefix.length) : '');
  if (!key) {
    return c.json({ error: 'Asset key missing' }, 400);
  }

  const obj = await getAsset(c.env, key);
  if (!obj) {
    return c.json({ error: 'Asset not found' }, 404);
  }

  return new Response(obj.body, {
    headers: {
      'Content-Type': obj.contentType,
      'Cache-Control': 'private, max-age=3600',
    },
  });
});

// ── Certificate Templates Management ─────────────────────────────────────
const templateSchema = z.object({
  template_name: z.string().trim().min(2, 'Template name required'),
  course_id: z.string().nullable().optional(),
  file_type: z.enum(['svg', 'png', 'jpg', 'pdf']),
  template_file_key: z.string().nullable().optional(),
  template_file_url: z.string().min(1),
  canvas_width: z.number().int().min(200).max(6000).default(1200),
  canvas_height: z.number().int().min(200).max(6000).default(900),
  field_configuration: z.array(z.record(z.string(), z.unknown())),
  id_prefix: z.string().trim().min(2).max(20).default('GRV-INT'),
  status: z.enum(['active', 'inactive']).default('active'),
});

function isLegacyBuiltinLayout(raw: string | null | undefined): boolean {
  if (!raw) return false;
  const isV1 =
    raw.includes('"x":240') &&
    raw.includes('"y":760') &&
    raw.includes('"fontSize":64');
  const isV2 =
    raw.includes('"x":213') &&
    raw.includes('"y":810') &&
    raw.includes('"fontSize":88');
  const isV3 =
    raw.includes('"y":398') &&
    raw.includes('"y":444') &&
    raw.includes('"y":500');
  const isPreSignatureV4 =
    !raw.includes('"f_stamp"') &&
    raw.includes('"f_vcourse"') &&
    raw.includes('"x":1004') &&
    raw.includes('"y":716');
  return isV1 || isV2 || isV3 || isPreSignatureV4;
}

async function ensureCourseTemplatesSeeded(db: D1Database): Promise<void> {
  const { results: existingBuiltins } = await db
    .prepare(
      "SELECT id, field_configuration FROM certificate_templates WHERE id = 'tpl_gravit_editorial' OR id LIKE 'tpl_%'"
    )
    .all<{ id: string; field_configuration: string }>();

  const existingById = new Map<string, string>();
  for (const r of existingBuiltins || []) {
    existingById.set(r.id, r.field_configuration);
  }

  const statements: D1PreparedStatement[] = [];

  const editorialCfg = existingById.get('tpl_gravit_editorial');
  if (
    editorialCfg &&
    (isLegacyBuiltinLayout(editorialCfg) ||
      editorialCfg.includes('"templateText":"{{institution}}"'))
  ) {
    statements.push(
      db
        .prepare(
          "UPDATE certificate_templates SET field_configuration = ?, updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE id = 'tpl_gravit_editorial'"
        )
        .bind(JSON.stringify(buildEditorialTemplateFields()))
    );
  }

  const msmeCfg = existingById.get(MSME_AICTE_TEMPLATE_ID);
  if (!msmeCfg) {
    statements.push(
      db
        .prepare(
          `INSERT OR IGNORE INTO certificate_templates (
            id, template_name, course_id, file_type, template_file_key, template_file_url,
            canvas_width, canvas_height, field_configuration, id_prefix, status
          ) VALUES (?, ?, NULL, 'svg', NULL, '/templates/gravit-msme-aicte.svg', 1200, 900, ?, 'GRV-INT', 'active')`
        )
        .bind(
          MSME_AICTE_TEMPLATE_ID,
          'GRAVIT Official Internship (MSME · AICTE)',
          JSON.stringify(buildMsmeAicteTemplateFields())
        )
    );
  } else if (
    msmeCfg.includes('"f_brand_mark"') ||
    (msmeCfg.includes('"y":396') && msmeCfg.includes('"y":444')) ||
    msmeCfg.includes('"templateText":"{{institution}}"')
  ) {
    statements.push(
      db
        .prepare(
          "UPDATE certificate_templates SET field_configuration = ?, updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE id = ?"
        )
        .bind(JSON.stringify(buildMsmeAicteTemplateFields()), MSME_AICTE_TEMPLATE_ID)
    );
  }

  for (const spec of COURSE_CERTIFICATE_SPECS) {
    const existingCfg = existingById.get(spec.templateId);
    if (!existingCfg) {
      statements.push(
        db
          .prepare(
            `INSERT OR IGNORE INTO certificate_templates (
              id, template_name, course_id, file_type, template_file_key, template_file_url,
              canvas_width, canvas_height, field_configuration, id_prefix, status
            ) VALUES (?, ?, ?, 'svg', NULL, ?, 1200, 900, ?, ?, 'active')`
          )
          .bind(
            spec.templateId,
            spec.templateName,
            spec.courseId,
            spec.templateFileUrl,
            JSON.stringify(buildCourseTemplateFields(spec)),
            spec.idPrefix
          )
      );
      statements.push(
        db
          .prepare(
            `INSERT OR IGNORE INTO courses (
              id, course_code, course_name, slug, description, duration, template_id, status
            ) VALUES (?, ?, ?, ?, '', ?, ?, 'active')`
          )
          .bind(
            spec.courseId,
            spec.courseCode,
            spec.courseName,
            spec.slug,
            spec.duration,
            spec.templateId
          )
      );
    } else if (
      isLegacyBuiltinLayout(existingCfg) ||
      !existingCfg.includes('"f_msme_logo"') ||
      (existingCfg.includes('"f_msme_logo"') &&
        existingCfg.includes('"x":653') &&
        existingCfg.includes('"y":716')) ||
      existingCfg.includes('"templateText":"{{institution}}"')
    ) {
      statements.push(
        db
          .prepare(
            "UPDATE certificate_templates SET field_configuration = ?, updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE id = ?"
          )
          .bind(JSON.stringify(buildCourseTemplateFields(spec)), spec.templateId)
      );
    }
  }

  if (statements.length > 0) {
    await db.batch(statements);
  }
}

adminRoutes.get('/templates', async (c) => {
  await ensureCourseTemplatesSeeded(c.env.DB);
  const { results } = await c.env.DB.prepare(
    `SELECT t.*, c.course_name
     FROM certificate_templates t
     LEFT JOIN courses c ON c.id = t.course_id
     ORDER BY CASE WHEN t.id = 'tpl_gravit_editorial' THEN 1 ELSE 0 END, t.created_at ASC`
  ).all();
  return c.json({ templates: results });
});

adminRoutes.post('/templates/upload', async (c) => {
  const admin = c.get('admin');
  const form = await c.req.formData().catch(() => null);
  const file = form?.get('file');
  if (!(file instanceof File)) {
    return c.json({ error: 'Template file is required' }, 400);
  }
  if (file.size > 15 * 1024 * 1024) {
    return c.json({ error: 'Template file exceeds 15 MB limit' }, 400);
  }

  const ext = (file.name.split('.').pop() || '').toLowerCase();
  const mime = file.type.toLowerCase();

  let fileType: 'png' | 'jpg' | 'pdf' | 'svg' | null = null;
  if (ext === 'png' || mime === 'image/png') fileType = 'png';
  else if (ext === 'jpg' || ext === 'jpeg' || mime === 'image/jpeg') fileType = 'jpg';
  else if (ext === 'pdf' || mime === 'application/pdf') fileType = 'pdf';
  else if (ext === 'svg' || mime === 'image/svg+xml') fileType = 'svg';

  if (!fileType) {
    return c.json({ error: 'Only PNG, JPG, SVG, and PDF templates are supported' }, 400);
  }

  const bytes = await file.arrayBuffer();
  const header = new Uint8Array(bytes.slice(0, 8));
  if (fileType === 'png' && !(header[0] === 0x89 && header[1] === 0x50)) {
    return c.json({ error: 'Invalid PNG file signature' }, 400);
  }
  if (fileType === 'jpg' && !(header[0] === 0xff && header[1] === 0xd8)) {
    return c.json({ error: 'Invalid JPG file signature' }, 400);
  }
  if (
    fileType === 'pdf' &&
    !(header[0] === 0x25 && header[1] === 0x50 && header[2] === 0x44 && header[3] === 0x46)
  ) {
    return c.json({ error: 'Invalid PDF file signature' }, 400);
  }

  const id = generateUuid();
  const key = `templates/${id}.${fileType}`;
  const contentType =
    fileType === 'pdf'
      ? 'application/pdf'
      : fileType === 'png'
        ? 'image/png'
        : fileType === 'jpg'
          ? 'image/jpeg'
          : 'image/svg+xml';

  await putAsset(c.env, key, bytes, contentType);

  c.executionCtx.waitUntil(
    writeAuditLog(c.env.DB, admin.id, admin.email, 'template_file_uploaded', 'template_file', key, {
      file_name: file.name,
      file_type: fileType,
      size: file.size,
    })
  );

  return c.json({
    key,
    url: `/api/admin/assets/${key}`,
    file_type: fileType,
  });
});

adminRoutes.post('/templates', async (c) => {
  const admin = c.get('admin');
  const body = await c.req.json().catch(() => null);
  const parsed = templateSchema.safeParse(body);
  if (!parsed.success) {
    return c.json({ error: parsed.error.issues[0]?.message || 'Invalid template data' }, 400);
  }

  const id = `tpl_${generateUuid().slice(0, 12)}`;
  const d = parsed.data;
  await c.env.DB.prepare(
    `INSERT INTO certificate_templates
     (id, template_name, course_id, file_type, template_file_key, template_file_url,
      canvas_width, canvas_height, field_configuration, id_prefix, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  )
    .bind(
      id,
      d.template_name,
      d.course_id || null,
      d.file_type,
      d.template_file_key || null,
      d.template_file_url,
      d.canvas_width,
      d.canvas_height,
      JSON.stringify(d.field_configuration),
      d.id_prefix.toUpperCase(),
      d.status
    )
    .run();

  if (d.course_id) {
    await c.env.DB.prepare("UPDATE courses SET template_id = ?, updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE id = ?")
      .bind(id, d.course_id)
      .run();
  }

  c.executionCtx.waitUntil(
    writeAuditLog(c.env.DB, admin.id, admin.email, 'template_created', 'certificate_template', id, {
      template_name: d.template_name,
      file_type: d.file_type,
    })
  );

  const created = await c.env.DB.prepare('SELECT * FROM certificate_templates WHERE id = ?')
    .bind(id)
    .first();
  return c.json({ template: created }, 201);
});

adminRoutes.patch('/templates/:id', async (c) => {
  const admin = c.get('admin');
  const id = c.req.param('id');
  const existing = await c.env.DB.prepare('SELECT * FROM certificate_templates WHERE id = ?')
    .bind(id)
    .first();
  if (!existing) {
    return c.json({ error: 'Template not found' }, 404);
  }

  const body = await c.req.json().catch(() => null);
  const partialSchema = templateSchema.partial();
  const parsed = partialSchema.safeParse(body);
  if (!parsed.success) {
    return c.json({ error: parsed.error.issues[0]?.message || 'Invalid template update' }, 400);
  }

  const d = parsed.data;
  await c.env.DB.prepare(
    `UPDATE certificate_templates SET
      template_name = COALESCE(?, template_name),
      course_id = CASE WHEN ? THEN ? ELSE course_id END,
      file_type = COALESCE(?, file_type),
      template_file_key = CASE WHEN ? THEN ? ELSE template_file_key END,
      template_file_url = COALESCE(?, template_file_url),
      canvas_width = COALESCE(?, canvas_width),
      canvas_height = COALESCE(?, canvas_height),
      field_configuration = COALESCE(?, field_configuration),
      id_prefix = COALESCE(?, id_prefix),
      status = COALESCE(?, status),
      updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
     WHERE id = ?`
  )
    .bind(
      d.template_name ?? null,
      d.course_id !== undefined ? 1 : 0,
      d.course_id ?? null,
      d.file_type ?? null,
      d.template_file_key !== undefined ? 1 : 0,
      d.template_file_key ?? null,
      d.template_file_url ?? null,
      d.canvas_width ?? null,
      d.canvas_height ?? null,
      d.field_configuration ? JSON.stringify(d.field_configuration) : null,
      d.id_prefix ? d.id_prefix.toUpperCase() : null,
      d.status ?? null,
      id
    )
    .run();

  if (d.course_id) {
    await c.env.DB.prepare("UPDATE courses SET template_id = ?, updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE id = ?")
      .bind(id, d.course_id)
      .run();
  }

  c.executionCtx.waitUntil(
    writeAuditLog(c.env.DB, admin.id, admin.email, 'template_updated', 'certificate_template', id, {
      fields_count: d.field_configuration?.length,
      status: d.status,
    })
  );

  const updated = await c.env.DB.prepare('SELECT * FROM certificate_templates WHERE id = ?')
    .bind(id)
    .first();
  return c.json({ template: updated });
});

adminRoutes.delete('/templates/:id', async (c) => {
  const admin = c.get('admin');
  const id = c.req.param('id');
  const used = await c.env.DB.prepare('SELECT COUNT(*) as c FROM certificates WHERE template_id = ?')
    .bind(id)
    .first<{ c: number }>();
  if (Number(used?.c ?? 0) > 0) {
    await c.env.DB.prepare("UPDATE certificate_templates SET status = 'inactive', updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE id = ?")
      .bind(id)
      .run();
    c.executionCtx.waitUntil(
      writeAuditLog(c.env.DB, admin.id, admin.email, 'template_deactivated', 'certificate_template', id)
    );
    return c.json({ deactivated: true });
  }

  await c.env.DB.prepare('DELETE FROM certificate_templates WHERE id = ?').bind(id).run();
  c.executionCtx.waitUntil(
    writeAuditLog(c.env.DB, admin.id, admin.email, 'template_deleted', 'certificate_template', id)
  );
  return c.json({ deleted: true });
});

// ── Courses Management ───────────────────────────────────────────────────
const courseSchema = z.object({
  course_code: z.string().trim().min(2).max(24),
  course_name: z.string().trim().min(2).max(160),
  slug: z.string().trim().min(2).max(80).optional(),
  description: z.string().trim().max(1000).default(''),
  duration: z.string().trim().min(1).max(60).default('6 Weeks'),
  template_id: z.string().nullable().optional(),
  status: z.enum(['active', 'inactive']).default('active'),
});

function toSlug(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || `course-${Date.now()}`;
}

adminRoutes.get('/courses', async (c) => {
  await ensureCourseTemplatesSeeded(c.env.DB);
  const { results } = await c.env.DB.prepare(
    `SELECT c.*, t.template_name,
            COUNT(cert.id) as certificate_count
     FROM courses c
     LEFT JOIN certificate_templates t ON t.id = c.template_id
     LEFT JOIN certificates cert ON cert.course_id = c.id
     GROUP BY c.id
     ORDER BY c.created_at DESC`
  ).all();
  return c.json({ courses: results });
});

adminRoutes.post('/courses', async (c) => {
  const admin = c.get('admin');
  const body = await c.req.json().catch(() => null);
  const parsed = courseSchema.safeParse(body);
  if (!parsed.success) {
    return c.json({ error: parsed.error.issues[0]?.message || 'Invalid course details' }, 400);
  }

  const d = parsed.data;
  const id = `crs_${generateUuid().slice(0, 12)}`;
  const code = d.course_code.toUpperCase();
  const slug = d.slug ? toSlug(d.slug) : toSlug(d.course_name);

  const dup = await c.env.DB.prepare(
    'SELECT id FROM courses WHERE course_code = ? OR slug = ?'
  )
    .bind(code, slug)
    .first();
  if (dup) {
    return c.json({ error: 'Course code or slug already exists' }, 409);
  }

  await c.env.DB.prepare(
    `INSERT INTO courses (id, course_code, course_name, slug, description, duration, template_id, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
  )
    .bind(id, code, d.course_name, slug, d.description, d.duration, d.template_id || null, d.status)
    .run();

  c.executionCtx.waitUntil(
    writeAuditLog(c.env.DB, admin.id, admin.email, 'course_created', 'course', id, {
      course_code: code,
      course_name: d.course_name,
    })
  );

  const created = await c.env.DB.prepare('SELECT * FROM courses WHERE id = ?').bind(id).first();
  return c.json({ course: created }, 201);
});

adminRoutes.patch('/courses/:id', async (c) => {
  const admin = c.get('admin');
  const id = c.req.param('id');
  const existing = await c.env.DB.prepare('SELECT * FROM courses WHERE id = ?').bind(id).first();
  if (!existing) {
    return c.json({ error: 'Course not found' }, 404);
  }

  const body = await c.req.json().catch(() => null);
  const parsed = courseSchema.partial().safeParse(body);
  if (!parsed.success) {
    return c.json({ error: parsed.error.issues[0]?.message || 'Invalid course update' }, 400);
  }

  const d = parsed.data;
  await c.env.DB.prepare(
    `UPDATE courses SET
      course_code = COALESCE(?, course_code),
      course_name = COALESCE(?, course_name),
      description = COALESCE(?, description),
      duration = COALESCE(?, duration),
      template_id = CASE WHEN ? THEN ? ELSE template_id END,
      status = COALESCE(?, status),
      updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
     WHERE id = ?`
  )
    .bind(
      d.course_code ? d.course_code.toUpperCase() : null,
      d.course_name ?? null,
      d.description ?? null,
      d.duration ?? null,
      d.template_id !== undefined ? 1 : 0,
      d.template_id ?? null,
      d.status ?? null,
      id
    )
    .run();

  c.executionCtx.waitUntil(
    writeAuditLog(c.env.DB, admin.id, admin.email, 'course_updated', 'course', id, d)
  );

  const updated = await c.env.DB.prepare('SELECT * FROM courses WHERE id = ?').bind(id).first();
  return c.json({ course: updated });
});

adminRoutes.delete('/courses/:id', async (c) => {
  const admin = c.get('admin');
  const id = c.req.param('id');
  const used = await c.env.DB.prepare('SELECT COUNT(*) as c FROM certificates WHERE course_id = ?')
    .bind(id)
    .first<{ c: number }>();
  if (Number(used?.c ?? 0) > 0) {
    await c.env.DB.prepare("UPDATE courses SET status = 'inactive', updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE id = ?")
      .bind(id)
      .run();
    return c.json({ deactivated: true });
  }
  await c.env.DB.prepare('DELETE FROM courses WHERE id = ?').bind(id).run();
  c.executionCtx.waitUntil(
    writeAuditLog(c.env.DB, admin.id, admin.email, 'course_deleted', 'course', id)
  );
  return c.json({ deleted: true });
});

// ── Students Management ──────────────────────────────────────────────────
const studentSchema = z.object({
  full_name: z.string().trim().min(2, 'Full name required'),
  roll_number: z.string().trim().min(2, 'Roll number required'),
  email: z.string().trim().email('Valid email required'),
  phone: z.string().trim().optional().nullable(),
  institution: z.string().trim().optional().nullable(),
  enrolled_course_id: z.string().optional().nullable(),
  start_date: z.string().trim().optional().nullable(),
  end_date: z.string().trim().optional().nullable(),
});

adminRoutes.get('/students', async (c) => {
  const search = (c.req.query('q') || '').trim();
  const courseId = (c.req.query('course_id') || '').trim();
  const page = Math.max(1, Number(c.req.query('page') || 1));
  const limit = Math.min(100, Math.max(1, Number(c.req.query('limit') || 25)));
  const offset = (page - 1) * limit;

  const where: string[] = [];
  const params: unknown[] = [];
  if (search) {
    where.push('(s.full_name LIKE ? OR s.roll_number LIKE ? OR s.email LIKE ? OR s.institution LIKE ?)');
    const like = `%${search}%`;
    params.push(like, like, like, like);
  }
  if (courseId) {
    where.push('s.enrolled_course_id = ?');
    params.push(courseId);
  }

  const whereClause = where.length > 0 ? `WHERE ${where.join(' AND ')}` : '';

  const totalRow = await c.env.DB.prepare(`SELECT COUNT(*) as c FROM students s ${whereClause}`)
    .bind(...params)
    .first<{ c: number }>();

  const { results } = await c.env.DB.prepare(
    `SELECT s.*, c.course_name as enrolled_course_name,
            COUNT(cert.id) as certificate_count
     FROM students s
     LEFT JOIN courses c ON c.id = s.enrolled_course_id
     LEFT JOIN certificates cert ON cert.student_id = s.id
     ${whereClause}
     GROUP BY s.id
     ORDER BY s.created_at DESC
     LIMIT ? OFFSET ?`
  )
    .bind(...params, limit, offset)
    .all();

  return c.json({
    students: results,
    pagination: {
      page,
      limit,
      total: Number(totalRow?.c ?? 0),
    },
  });
});

adminRoutes.get('/students/:id', async (c) => {
  const id = c.req.param('id');
  const student = await c.env.DB.prepare(
    `SELECT s.*, c.course_name as enrolled_course_name
     FROM students s
     LEFT JOIN courses c ON c.id = s.enrolled_course_id
     WHERE s.id = ?`
  )
    .bind(id)
    .first();
  if (!student) {
    return c.json({ error: 'Student not found' }, 404);
  }

  const { results: certificates } = await c.env.DB.prepare(
    'SELECT * FROM certificates WHERE student_id = ? ORDER BY created_at DESC'
  )
    .bind(id)
    .all();

  return c.json({ student, certificates });
});

adminRoutes.post('/students', async (c) => {
  const admin = c.get('admin');
  const body = await c.req.json().catch(() => null);
  const parsed = studentSchema.safeParse(body);
  if (!parsed.success) {
    return c.json({ error: parsed.error.issues[0]?.message || 'Invalid student record' }, 400);
  }

  const d = parsed.data;
  const roll = d.roll_number.toUpperCase();
  const email = d.email.toLowerCase();

  const existing = await c.env.DB.prepare(
    'SELECT id, roll_number, email FROM students WHERE roll_number = ? OR email = ?'
  )
    .bind(roll, email)
    .first<{ id: string; roll_number: string; email: string }>();

  if (existing) {
    return c.json(
      { error: `Duplicate student exists (${existing.roll_number} / ${existing.email})` },
      409
    );
  }

  const id = `std_${generateUuid().slice(0, 12)}`;
  await c.env.DB.prepare(
    `INSERT INTO students (id, full_name, roll_number, email, phone, institution, enrolled_course_id, start_date, end_date)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
  )
    .bind(
      id,
      d.full_name,
      roll,
      email,
      d.phone || null,
      d.institution || null,
      d.enrolled_course_id || null,
      d.start_date || null,
      d.end_date || null
    )
    .run();

  c.executionCtx.waitUntil(
    writeAuditLog(c.env.DB, admin.id, admin.email, 'student_created', 'student', id, {
      roll_number: roll,
      full_name: d.full_name,
    })
  );

  const created = await c.env.DB.prepare('SELECT * FROM students WHERE id = ?').bind(id).first();
  return c.json({ student: created }, 201);
});

adminRoutes.patch('/students/:id', async (c) => {
  const admin = c.get('admin');
  const id = c.req.param('id');
  const existing = await c.env.DB.prepare('SELECT * FROM students WHERE id = ?').bind(id).first();
  if (!existing) {
    return c.json({ error: 'Student not found' }, 404);
  }

  const body = await c.req.json().catch(() => null);
  const parsed = studentSchema.partial().safeParse(body);
  if (!parsed.success) {
    return c.json({ error: parsed.error.issues[0]?.message || 'Invalid student update' }, 400);
  }

  const d = parsed.data;
  if (d.roll_number || d.email) {
    const dup = await c.env.DB.prepare(
      'SELECT id FROM students WHERE (roll_number = ? OR email = ?) AND id != ?'
    )
      .bind(
        d.roll_number ? d.roll_number.toUpperCase() : '',
        d.email ? d.email.toLowerCase() : '',
        id
      )
      .first();
    if (dup) {
      return c.json({ error: 'Another student already uses that roll number or email' }, 409);
    }
  }

  await c.env.DB.prepare(
    `UPDATE students SET
      full_name = COALESCE(?, full_name),
      roll_number = COALESCE(?, roll_number),
      email = COALESCE(?, email),
      phone = CASE WHEN ? THEN ? ELSE phone END,
      institution = CASE WHEN ? THEN ? ELSE institution END,
      enrolled_course_id = CASE WHEN ? THEN ? ELSE enrolled_course_id END,
      start_date = CASE WHEN ? THEN ? ELSE start_date END,
      end_date = CASE WHEN ? THEN ? ELSE end_date END,
      updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
     WHERE id = ?`
  )
    .bind(
      d.full_name ?? null,
      d.roll_number ? d.roll_number.toUpperCase() : null,
      d.email ? d.email.toLowerCase() : null,
      d.phone !== undefined ? 1 : 0,
      d.phone ?? null,
      d.institution !== undefined ? 1 : 0,
      d.institution ?? null,
      d.enrolled_course_id !== undefined ? 1 : 0,
      d.enrolled_course_id ?? null,
      d.start_date !== undefined ? 1 : 0,
      d.start_date ?? null,
      d.end_date !== undefined ? 1 : 0,
      d.end_date ?? null,
      id
    )
    .run();

  c.executionCtx.waitUntil(
    writeAuditLog(c.env.DB, admin.id, admin.email, 'student_updated', 'student', id)
  );

  const updated = await c.env.DB.prepare('SELECT * FROM students WHERE id = ?').bind(id).first();
  return c.json({ student: updated });
});

const bulkImportSchema = z.object({
  default_course_id: z.string().optional().nullable(),
  rows: z.array(studentSchema).min(1).max(500),
});

adminRoutes.post('/students/import', async (c) => {
  const admin = c.get('admin');
  const body = await c.req.json().catch(() => null);
  const parsed = bulkImportSchema.safeParse(body);
  if (!parsed.success) {
    return c.json({ error: parsed.error.issues[0]?.message || 'Invalid import payload' }, 400);
  }

  let imported = 0;
  let skipped = 0;
  const duplicates: string[] = [];
  const createdIds: string[] = [];

  for (const row of parsed.data.rows) {
    const roll = row.roll_number.toUpperCase();
    const email = row.email.toLowerCase();
    const dup = await c.env.DB.prepare(
      'SELECT id FROM students WHERE roll_number = ? OR email = ?'
    )
      .bind(roll, email)
      .first();

    if (dup) {
      skipped += 1;
      duplicates.push(`${roll} (${email})`);
      continue;
    }

    const id = `std_${generateUuid().slice(0, 12)}`;
    await c.env.DB.prepare(
      `INSERT INTO students (id, full_name, roll_number, email, phone, institution, enrolled_course_id, start_date, end_date)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(
        id,
        row.full_name,
        roll,
        email,
        row.phone || null,
        row.institution || null,
        row.enrolled_course_id || parsed.data.default_course_id || null,
        row.start_date || null,
        row.end_date || null
      )
      .run();

    imported += 1;
    createdIds.push(id);
  }

  c.executionCtx.waitUntil(
    writeAuditLog(c.env.DB, admin.id, admin.email, 'students_bulk_imported', 'student', 'batch', {
      imported,
      skipped,
    })
  );

  return c.json({ imported, skipped, duplicates, createdIds });
});

// ── Certificate Generation & Management ──────────────────────────────────
async function allocateUniqueCertificateId(db: D1Database, prefix = 'GRV-INT'): Promise<string> {
  const year = new Date().getUTCFullYear();
  for (let attempt = 0; attempt < 8; attempt++) {
    const candidate = buildCertificateId(prefix, year);
    const exists = await db
      .prepare('SELECT id FROM certificates WHERE certificate_id = ?')
      .bind(candidate)
      .first();
    if (!exists) return candidate;
  }
  throw new Error('Could not allocate unique certificate ID');
}

adminRoutes.get('/certificates/next-id', async (c) => {
  const prefix = (c.req.query('prefix') || 'GRV-INT').trim().toUpperCase();
  const certificate_id = await allocateUniqueCertificateId(c.env.DB, prefix);
  return c.json({
    certificate_id,
    verify_url: `${c.env.PUBLIC_BASE_URL}/verify/${certificate_id}`,
  });
});

adminRoutes.get('/certificates', async (c) => {
  const q = (c.req.query('q') || '').trim();
  const courseId = (c.req.query('course_id') || '').trim();
  const status = (c.req.query('status') || '').trim();
  const design = (c.req.query('design') || '').trim().toLowerCase();
  const issueDate = (c.req.query('issue_date') || '').trim();
  const page = Math.max(1, Number(c.req.query('page') || 1));
  const limit = Math.min(100, Math.max(1, Number(c.req.query('limit') || 20)));
  const offset = (page - 1) * limit;

  const baseWhere: string[] = [];
  const baseParams: unknown[] = [];

  if (q) {
    baseWhere.push('(cert.certificate_id LIKE ? OR cert.student_name LIKE ? OR cert.roll_number LIKE ?)');
    const like = `%${q}%`;
    baseParams.push(like, like, like);
  }
  if (courseId) {
    baseWhere.push('cert.course_id = ?');
    baseParams.push(courseId);
  }
  if (status === 'active' || status === 'revoked') {
    baseWhere.push('cert.status = ?');
    baseParams.push(status);
  }
  if (issueDate) {
    baseWhere.push('cert.issue_date = ?');
    baseParams.push(issueDate);
  }

  const trackIds = COURSE_CERTIFICATE_SPECS.map((s) => s.templateId);
  const trackUrls = COURSE_CERTIFICATE_SPECS.map((s) => s.templateFileUrl.toLowerCase());
  const msmeCondition =
    "(cert.template_id = ? OR LOWER(COALESCE(tpl.template_file_url, '')) LIKE '%gravit-msme-aicte%')";
  const trackCondition = `(cert.template_id IN (${trackIds.map(() => '?').join(', ')}) OR LOWER(COALESCE(tpl.template_file_url, '')) IN (${trackUrls.map(() => '?').join(', ')}))`;

  const baseWhereClause = baseWhere.length > 0 ? `WHERE ${baseWhere.join(' AND ')}` : '';
  const countsRow = await c.env.DB.prepare(
    `SELECT
       COUNT(*) as all_count,
       SUM(CASE WHEN ${trackCondition} THEN 1 ELSE 0 END) as track_count,
       SUM(CASE WHEN ${msmeCondition} THEN 1 ELSE 0 END) as msme_count
     FROM certificates cert
     LEFT JOIN certificate_templates tpl ON tpl.id = cert.template_id
     ${baseWhereClause}`
  )
    .bind(...trackIds, ...trackUrls, MSME_AICTE_TEMPLATE_ID, ...baseParams)
    .first<{ all_count: number; track_count: number | null; msme_count: number | null }>();

  const where = [...baseWhere];
  const params = [...baseParams];
  if (design === 'msme') {
    where.push(msmeCondition);
    params.push(MSME_AICTE_TEMPLATE_ID);
  } else if (design === 'track') {
    where.push(trackCondition);
    params.push(...trackIds, ...trackUrls);
  }

  const whereClause = where.length > 0 ? `WHERE ${where.join(' AND ')}` : '';
  const totalRow = await c.env.DB.prepare(
    `SELECT COUNT(*) as c
     FROM certificates cert
     LEFT JOIN certificate_templates tpl ON tpl.id = cert.template_id
     ${whereClause}`
  )
    .bind(...params)
    .first<{ c: number }>();

  const { results } = await c.env.DB.prepare(
    `SELECT cert.*, tpl.template_name, tpl.template_file_url, a.name as issued_by_name
     FROM certificates cert
     LEFT JOIN certificate_templates tpl ON tpl.id = cert.template_id
     LEFT JOIN admins a ON a.id = cert.issued_by
     ${whereClause}
     ORDER BY cert.created_at DESC
     LIMIT ? OFFSET ?`
  )
    .bind(...params, limit, offset)
    .all();

  return c.json({
    certificates: results,
    pagination: {
      page,
      limit,
      total: Number(totalRow?.c ?? 0),
    },
    designCounts: {
      all: Number(countsRow?.all_count ?? 0),
      track: Number(countsRow?.track_count ?? 0),
      msme: Number(countsRow?.msme_count ?? 0),
    },
  });
});

const issueMetaSchema = z.object({
  certificate_id: z.string().trim().min(6).max(60),
  student_id: z.string().trim().optional().nullable(),
  course_id: z.string().trim().optional().nullable(),
  template_id: z.string().trim().min(1),
  student_name: z.string().trim().min(2, 'Student name is required'),
  roll_number: z.string().trim().min(1, 'Roll number is required'),
  institution: z.string().trim().default(''),
  course_name: z.string().trim().min(2, 'Course name is required'),
  grade: z.string().trim().default('Outstanding'),
  start_date: z.string().trim().min(1, 'Start date is required'),
  end_date: z.string().trim().min(1, 'Completion date is required'),
  issue_date: z.string().trim().min(1, 'Issue date is required'),
  show_roll_number: z.boolean().default(true),
  show_grade: z.boolean().default(true),
  custom_values: z.record(z.string(), z.string()).default({}),
  allow_duplicate: z.boolean().default(true),
  reissued_from_id: z.string().nullable().optional(),
});

async function resolveOrCreateCourseId(
  db: D1Database,
  courseId: string | null | undefined,
  courseName: string,
  templateId: string
): Promise<string> {
  if (courseId) {
    const existing = await db.prepare('SELECT id FROM courses WHERE id = ?').bind(courseId).first<{ id: string }>();
    if (existing) return existing.id;
  }

  const byName = await db
    .prepare('SELECT id FROM courses WHERE LOWER(course_name) = LOWER(?) LIMIT 1')
    .bind(courseName.trim())
    .first<{ id: string }>();
  if (byName) return byName.id;

  const newId = `crs_${generateUuid().slice(0, 12)}`;
  const shortTag = generateUuid().slice(0, 4).toUpperCase();
  const baseCode = toSlug(courseName).replace(/-/g, '').slice(0, 8).toUpperCase() || 'PROG';
  const courseCode = `GRV-${baseCode}-${shortTag}`;
  const slug = `${toSlug(courseName)}-${shortTag.toLowerCase()}`;

  await db
    .prepare(
      `INSERT INTO courses (id, course_code, course_name, slug, description, duration, template_id, status)
       VALUES (?, ?, ?, ?, '', '6 Weeks', ?, 'active')`
    )
    .bind(newId, courseCode, courseName.trim(), slug, templateId)
    .run();

  return newId;
}

async function resolveOrCreateStudentId(
  db: D1Database,
  studentId: string | null | undefined,
  data: {
    student_name: string;
    roll_number: string;
    institution: string;
    course_id: string;
    start_date: string;
    end_date: string;
  }
): Promise<string> {
  if (studentId) {
    const existing = await db.prepare('SELECT id FROM students WHERE id = ?').bind(studentId).first<{ id: string }>();
    if (existing) return existing.id;
  }

  const normalizedRoll = data.roll_number.trim().toUpperCase();
  const byRoll = await db
    .prepare('SELECT id FROM students WHERE roll_number = ? LIMIT 1')
    .bind(normalizedRoll)
    .first<{ id: string }>();
  if (byRoll) {
    await db
      .prepare(
        `UPDATE students
         SET full_name = ?,
             institution = COALESCE(NULLIF(?, ''), institution),
             enrolled_course_id = COALESCE(enrolled_course_id, ?),
             updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
         WHERE id = ?`
      )
      .bind(data.student_name.trim(), data.institution.trim(), data.course_id, byRoll.id)
      .run();
    return byRoll.id;
  }

  const newId = `std_${generateUuid().slice(0, 12)}`;
  const rollSlug = toSlug(normalizedRoll).slice(0, 24) || 'student';
  const syntheticEmail = `${rollSlug}-${generateUuid().slice(0, 6)}@student.gravit.local`;

  await db
    .prepare(
      `INSERT INTO students (id, full_name, roll_number, email, institution, enrolled_course_id, start_date, end_date)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .bind(
      newId,
      data.student_name.trim(),
      normalizedRoll,
      syntheticEmail,
      data.institution.trim() || null,
      data.course_id,
      data.start_date,
      data.end_date
    )
    .run();

  return newId;
}

adminRoutes.post('/certificates', async (c) => {
  const admin = c.get('admin');
  const form = await c.req.formData().catch(() => null);
  const rawMeta = form?.get('meta');
  const pdfFile = form?.get('pdf');
  const qrFile = form?.get('qr');
  const pngFile = form?.get('png');

  if (typeof rawMeta !== 'string') {
    return c.json({ error: 'Certificate metadata payload is required' }, 400);
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(rawMeta);
  } catch {
    return c.json({ error: 'Malformed certificate metadata JSON' }, 400);
  }

  const parsed = issueMetaSchema.safeParse(parsedJson);
  if (!parsed.success) {
    return c.json({ error: parsed.error.issues[0]?.message || 'Invalid certificate metadata' }, 400);
  }

  const m = parsed.data;
  const certCode = m.certificate_id.toUpperCase();

  // Enforce unique certificate ID
  const dupId = await c.env.DB.prepare('SELECT id FROM certificates WHERE certificate_id = ?')
    .bind(certCode)
    .first();
  if (dupId) {
    return c.json({ error: `Certificate ID ${certCode} already exists` }, 409);
  }

  if (!(pdfFile instanceof File) || !(qrFile instanceof File)) {
    return c.json({ error: 'Both rendered PDF and QR PNG files are required' }, 400);
  }

  await ensureCourseTemplatesSeeded(c.env.DB);

  const resolvedCourseId = await resolveOrCreateCourseId(
    c.env.DB,
    m.course_id,
    m.course_name,
    m.template_id
  );
  const resolvedStudentId = await resolveOrCreateStudentId(c.env.DB, m.student_id, {
    student_name: m.student_name,
    roll_number: m.roll_number,
    institution: m.institution,
    course_id: resolvedCourseId,
    start_date: m.start_date,
    end_date: m.end_date,
  });

  // Duplicate issuance protection per (student, course) only when explicitly requested
  if (!m.allow_duplicate && !m.reissued_from_id) {
    const existingActive = await c.env.DB.prepare(
      "SELECT certificate_id FROM certificates WHERE student_id = ? AND course_id = ? AND status = 'active'"
    )
      .bind(resolvedStudentId, resolvedCourseId)
      .first<{ certificate_id: string }>();
    if (existingActive) {
      return c.json(
        {
          error: `Student already holds an active certificate (${existingActive.certificate_id}) for this course.`,
        },
        409
      );
    }
  }

  const recordId = `crt_${generateUuid().slice(0, 12)}`;
  const pdfKey = `certificates/${certCode}.pdf`;
  const pngKey = `certificates/${certCode}.png`;
  const qrKey = `qrcodes/${certCode}.png`;

  const uploads: Array<Promise<unknown>> = [
    putAsset(c.env, pdfKey, await pdfFile.arrayBuffer(), 'application/pdf'),
    putAsset(c.env, qrKey, await qrFile.arrayBuffer(), 'image/png'),
  ];
  if (pngFile instanceof File) {
    uploads.push(putAsset(c.env, pngKey, await pngFile.arrayBuffer(), 'image/png'));
  }
  await Promise.all(uploads);

  const pdfUrl = `/api/admin/certificates/${recordId}/pdf`;
  const qrUrl = `/api/admin/certificates/${recordId}/qr`;

  try {
    await c.env.DB.prepare(
      `INSERT INTO certificates (
        id, certificate_id, student_id, course_id, template_id,
        student_name, roll_number, institution, course_name, grade,
        start_date, end_date, issue_date, pdf_key, pdf_url, qr_key, qr_url,
        show_roll_number, show_grade, custom_values_json, status, reissued_from_id, issued_by
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'active', ?, ?)`
    )
      .bind(
        recordId,
        certCode,
        resolvedStudentId,
        resolvedCourseId,
        m.template_id,
        m.student_name,
        m.roll_number.toUpperCase(),
        m.institution,
        m.course_name,
        m.grade,
        m.start_date,
        m.end_date,
        m.issue_date,
        pdfKey,
        pdfUrl,
        qrKey,
        qrUrl,
        m.show_roll_number ? 1 : 0,
        m.show_grade ? 1 : 0,
        JSON.stringify(m.custom_values),
        m.reissued_from_id || null,
        admin.id
      )
      .run();

    if (m.reissued_from_id) {
      await c.env.DB.prepare(
        `UPDATE certificates
         SET status = 'revoked',
             revoked_reason = ?,
             updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
         WHERE id = ? AND status = 'active'`
      )
        .bind(`Superseded by reissued certificate ${certCode}`, m.reissued_from_id)
        .run();
    }
  } catch (dbErr) {
    c.executionCtx.waitUntil(
      Promise.all([
        deleteAsset(c.env, pdfKey),
        deleteAsset(c.env, qrKey),
        ...(pngFile instanceof File ? [deleteAsset(c.env, pngKey)] : []),
      ])
    );
    throw dbErr;
  }

  c.executionCtx.waitUntil(
    writeAuditLog(
      c.env.DB,
      admin.id,
      admin.email,
      m.reissued_from_id ? 'certificate_reissued' : 'certificate_issued',
      'certificate',
      recordId,
      {
        certificate_id: certCode,
        student_id: resolvedStudentId,
        course_id: resolvedCourseId,
        reissued_from_id: m.reissued_from_id || undefined,
      }
    )
  );

  const created = await c.env.DB.prepare('SELECT * FROM certificates WHERE id = ?')
    .bind(recordId)
    .first();
  return c.json({ certificate: created }, 201);
});

adminRoutes.post('/certificates/:id/revoke', async (c) => {
  const admin = c.get('admin');
  const id = c.req.param('id');
  const body = await c.req.json<{ reason?: string }>().catch(() => null);
  const reason =
    typeof body?.reason === 'string' && body.reason.trim().length > 0
      ? body.reason.trim()
      : 'Revoked by administrator';

  const existing = await c.env.DB.prepare('SELECT certificate_id FROM certificates WHERE id = ?')
    .bind(id)
    .first<{ certificate_id: string }>();
  if (!existing) {
    return c.json({ error: 'Certificate not found' }, 404);
  }

  await c.env.DB.prepare(
    "UPDATE certificates SET status = 'revoked', revoked_reason = ?, updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE id = ?"
  )
    .bind(reason, id)
    .run();

  c.executionCtx.waitUntil(
    writeAuditLog(c.env.DB, admin.id, admin.email, 'certificate_revoked', 'certificate', id, {
      certificate_id: existing.certificate_id,
      reason,
    })
  );

  return c.json({ status: 'revoked', reason });
});

adminRoutes.post('/certificates/:id/restore', requireAdmin(['super_admin', 'admin']), async (c) => {
  const admin = c.get('admin');
  const id = c.req.param('id');
  const existing = await c.env.DB.prepare('SELECT certificate_id FROM certificates WHERE id = ?')
    .bind(id)
    .first<{ certificate_id: string }>();
  if (!existing) {
    return c.json({ error: 'Certificate not found' }, 404);
  }

  await c.env.DB.prepare(
    "UPDATE certificates SET status = 'active', revoked_reason = NULL, updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE id = ?"
  )
    .bind(id)
    .run();

  c.executionCtx.waitUntil(
    writeAuditLog(c.env.DB, admin.id, admin.email, 'certificate_restored', 'certificate', id, {
      certificate_id: existing.certificate_id,
    })
  );

  return c.json({ status: 'active' });
});

adminRoutes.get('/certificates/:id/pdf', async (c) => {
  const id = c.req.param('id');
  const row = await c.env.DB.prepare(
    'SELECT certificate_id, pdf_key FROM certificates WHERE id = ? OR certificate_id = ?'
  )
    .bind(id, id.toUpperCase())
    .first<{ certificate_id: string; pdf_key: string | null }>();

  if (!row || !row.pdf_key) {
    return c.json({ error: 'PDF not found' }, 404);
  }

  const obj = await getAsset(c.env, row.pdf_key);
  if (!obj) {
    return c.json({ error: 'PDF object missing from storage' }, 404);
  }

  const inline = c.req.query('view') === '1';
  return new Response(obj.body, {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `${inline ? 'inline' : 'attachment'}; filename="${row.certificate_id}.pdf"`,
      'Cache-Control': 'private, max-age=300',
    },
  });
});

adminRoutes.get('/certificates/:id/png', async (c) => {
  const id = c.req.param('id');
  const row = await c.env.DB.prepare(
    'SELECT certificate_id FROM certificates WHERE id = ? OR certificate_id = ?'
  )
    .bind(id, id.toUpperCase())
    .first<{ certificate_id: string }>();

  if (!row) {
    return c.json({ error: 'Certificate not found' }, 404);
  }

  const obj = await getAsset(c.env, `certificates/${row.certificate_id}.png`);
  if (!obj) {
    return c.json({ error: 'PNG not available for this certificate' }, 404);
  }

  const inline = c.req.query('view') === '1';
  return new Response(obj.body, {
    headers: {
      'Content-Type': 'image/png',
      'Content-Disposition': `${inline ? 'inline' : 'attachment'}; filename="${row.certificate_id}.png"`,
      'Cache-Control': 'private, max-age=300',
    },
  });
});

adminRoutes.get('/certificates/:id/qr', async (c) => {
  const id = c.req.param('id');
  const row = await c.env.DB.prepare(
    'SELECT certificate_id, qr_key FROM certificates WHERE id = ? OR certificate_id = ?'
  )
    .bind(id, id.toUpperCase())
    .first<{ certificate_id: string; qr_key: string | null }>();

  if (!row || !row.qr_key) {
    return c.json({ error: 'QR image not found' }, 404);
  }

  const obj = await getAsset(c.env, row.qr_key);
  if (!obj) {
    return c.json({ error: 'QR object missing from storage' }, 404);
  }

  return new Response(obj.body, {
    headers: {
      'Content-Type': 'image/png',
      'Content-Disposition': `attachment; filename="${row.certificate_id}-qr.png"`,
      'Cache-Control': 'private, max-age=3600',
    },
  });
});

// ── Verification & Audit Logs ────────────────────────────────────────────
adminRoutes.get('/logs', async (c) => {
  const type = c.req.query('type') || 'all';
  const [verifications, audits] = await Promise.all([
    type === 'audit'
      ? Promise.resolve({ results: [] })
      : c.env.DB.prepare(
          'SELECT * FROM verification_logs ORDER BY verified_at DESC LIMIT 100'
        ).all(),
    type === 'verification'
      ? Promise.resolve({ results: [] })
      : c.env.DB.prepare('SELECT * FROM audit_logs ORDER BY created_at DESC LIMIT 100').all(),
  ]);

  return c.json({
    verification_logs: verifications.results,
    audit_logs: audits.results,
  });
});
