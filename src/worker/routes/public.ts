import { Hono } from 'hono';
import type { HonoAppEnv } from '../types';
import { checkRateLimit, generateUuid } from '../crypto';
import { getAsset, hasAsset } from '../storage';

export const publicRoutes = new Hono<HonoAppEnv>();

interface PublicCertificateRow {
  certificate_id: string;
  student_name: string;
  roll_number: string;
  institution: string;
  course_name: string;
  grade: string;
  start_date: string;
  end_date: string;
  issue_date: string;
  pdf_key: string | null;
  show_roll_number: number;
  show_grade: number;
  status: 'active' | 'revoked';
}

async function logVerification(
  db: D1Database,
  certificateId: string,
  lookupQuery: string,
  resultStatus: 'VERIFIED' | 'REVOKED' | 'NOT_FOUND',
  source: string,
  userAgent: string | null
) {
  try {
    await db
      .prepare(
        'INSERT INTO verification_logs (id, certificate_id, lookup_query, result_status, verification_source, user_agent) VALUES (?, ?, ?, ?, ?, ?)'
      )
      .bind(
        generateUuid(),
        certificateId,
        lookupQuery,
        resultStatus,
        source,
        userAgent ? userAgent.slice(0, 200) : null
      )
      .run();
  } catch (err) {
    console.error(
      JSON.stringify({
        message: 'failed to write verification log',
        error: err instanceof Error ? err.message : String(err),
      })
    );
  }
}

publicRoutes.get('/verify/:certificate_id', async (c) => {
  const ip = c.req.header('CF-Connecting-IP') || 'local';
  const allowed = await checkRateLimit(c.env.DB, `verify:${ip}`, 90, 60);
  if (!allowed) {
    return c.json({ error: 'Too many verification requests. Please wait a minute.' }, 429);
  }

  const rawId = decodeURIComponent(c.req.param('certificate_id') || '').trim().toUpperCase();
  if (!rawId || rawId.length > 80) {
    return c.json({ status: 'NOT_FOUND', query: rawId }, 404);
  }

  const source = c.req.query('source') === 'qr' ? 'qr' : 'web';
  const userAgent = c.req.header('User-Agent') || null;

  const row = await c.env.DB.prepare(
    `SELECT certificate_id, student_name, roll_number, institution, course_name,
            grade, start_date, end_date, issue_date, pdf_key,
            show_roll_number, show_grade, status
     FROM certificates
     WHERE certificate_id = ?`
  )
    .bind(rawId)
    .first<PublicCertificateRow>();

  if (!row) {
    c.executionCtx.waitUntil(
      logVerification(c.env.DB, rawId, rawId, 'NOT_FOUND', source, userAgent)
    );
    return c.json({
      status: 'NOT_FOUND',
      query: rawId,
    });
  }

  if (row.status === 'revoked') {
    c.executionCtx.waitUntil(
      logVerification(c.env.DB, row.certificate_id, rawId, 'REVOKED', source, userAgent)
    );
    return c.json({
      status: 'REVOKED',
      query: rawId,
      certificate: {
        certificate_id: row.certificate_id,
        student_name: row.student_name,
        course_name: row.course_name,
        issue_date: row.issue_date,
        issuing_organization: 'GRAVIT',
      },
    });
  }

  c.executionCtx.waitUntil(
    logVerification(c.env.DB, row.certificate_id, rawId, 'VERIFIED', source, userAgent)
  );

  const [pdfAvailable, pngAvailable] = await Promise.all([
    row.pdf_key ? hasAsset(c.env, row.pdf_key) : Promise.resolve(false),
    hasAsset(c.env, `certificates/${row.certificate_id}.png`),
  ]);

  const encodedId = encodeURIComponent(row.certificate_id);

  return c.json({
    status: 'VERIFIED',
    query: rawId,
    certificate: {
      certificate_id: row.certificate_id,
      student_name: row.student_name,
      institution: row.institution || undefined,
      course_name: row.course_name,
      start_date: row.start_date,
      end_date: row.end_date,
      issue_date: row.issue_date,
      issuing_organization: 'GRAVIT',
      roll_number: row.show_roll_number === 1 ? row.roll_number : undefined,
      grade: row.show_grade === 1 ? row.grade : undefined,
      pdf_download_url: pdfAvailable
        ? `/api/public/certificates/${encodedId}/pdf`
        : undefined,
      pdf_view_url: pdfAvailable
        ? `/api/public/certificates/${encodedId}/pdf?view=1`
        : undefined,
      image_url: pngAvailable
        ? `/api/public/certificates/${encodedId}/png`
        : undefined,
      png_download_url: pngAvailable
        ? `/api/public/certificates/${encodedId}/png?download=1`
        : undefined,
    },
  });
});

publicRoutes.get('/public/certificates/:certificate_id/pdf', async (c) => {
  const certId = decodeURIComponent(c.req.param('certificate_id') || '').trim().toUpperCase();
  const row = await c.env.DB.prepare(
    'SELECT certificate_id, pdf_key, status FROM certificates WHERE certificate_id = ?'
  )
    .bind(certId)
    .first<{ certificate_id: string; pdf_key: string | null; status: string }>();

  if (!row || !row.pdf_key) {
    return c.json({ error: 'Certificate PDF not found' }, 404);
  }
  if (row.status !== 'active') {
    return c.json({ error: 'Certificate has been revoked' }, 403);
  }

  const obj = await getAsset(c.env, row.pdf_key);
  if (!obj) {
    return c.json({ error: 'PDF object not found in storage' }, 404);
  }

  const inline = c.req.query('view') === '1';
  const headers = new Headers();
  headers.set('Content-Type', 'application/pdf');
  headers.set(
    'Content-Disposition',
    `${inline ? 'inline' : 'attachment'}; filename="${row.certificate_id}.pdf"`
  );
  headers.set('Cache-Control', 'private, max-age=120');

  return new Response(obj.body, { headers });
});

publicRoutes.get('/public/certificates/:certificate_id/png', async (c) => {
  const certId = decodeURIComponent(c.req.param('certificate_id') || '').trim().toUpperCase();
  const row = await c.env.DB.prepare(
    'SELECT certificate_id, status FROM certificates WHERE certificate_id = ?'
  )
    .bind(certId)
    .first<{ certificate_id: string; status: string }>();

  if (!row) {
    return c.json({ error: 'Certificate not found' }, 404);
  }
  if (row.status !== 'active') {
    return c.json({ error: 'Certificate has been revoked' }, 403);
  }

  const obj = await getAsset(c.env, `certificates/${row.certificate_id}.png`);
  if (!obj) {
    return c.json({ error: 'Certificate image not found in storage' }, 404);
  }

  const download = c.req.query('download') === '1';
  const headers = new Headers();
  headers.set('Content-Type', 'image/png');
  headers.set(
    'Content-Disposition',
    `${download ? 'attachment' : 'inline'}; filename="${row.certificate_id}.png"`
  );
  headers.set('Cache-Control', 'private, max-age=120');

  return new Response(obj.body, { headers });
});
