import { Hono, type MiddlewareHandler } from 'hono';
import { deleteCookie, getCookie, setCookie } from 'hono/cookie';
import { z } from 'zod';
import type { AdminRole, AdminUser, HonoAppEnv, WorkerEnv } from './types';
import {
  checkRateLimit,
  generateSessionToken,
  generateUuid,
  hashPassword,
  sha256Hex,
  verifyPassword,
} from './crypto';

const SESSION_COOKIE_NAME = 'gravit_admin_session';
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

const loginSchema = z.object({
  email: z.string().trim().email('Valid email required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

const setupSchema = z.object({
  name: z.string().trim().min(2, 'Name is required'),
  email: z.string().trim().email('Valid email required'),
  password: z.string().min(8, 'Use at least 8 characters for admin password'),
});

const createAdminSchema = z.object({
  name: z.string().trim().min(2),
  email: z.string().trim().email(),
  password: z.string().min(8),
  role: z.enum(['super_admin', 'admin', 'issuer']).default('admin'),
});

async function writeAuditLog(
  db: D1Database,
  adminId: string | null,
  adminEmail: string | null,
  action: string,
  entityType: string,
  entityId: string,
  metadata: Record<string, unknown> = {}
) {
  await db
    .prepare(
      'INSERT INTO audit_logs (id, admin_id, admin_email, action, entity_type, entity_id, metadata_json) VALUES (?, ?, ?, ?, ?, ?, ?)'
    )
    .bind(
      generateUuid(),
      adminId,
      adminEmail,
      action,
      entityType,
      entityId,
      JSON.stringify(metadata)
    )
    .run();
}

async function getAdminCount(db: D1Database): Promise<number> {
  const row = await db.prepare('SELECT COUNT(*) as total FROM admins').first<{ total: number }>();
  return Number(row?.total ?? 0);
}

async function ensureEnvBootstrapAdmin(env: WorkerEnv): Promise<void> {
  if (!env.ADMIN_BOOTSTRAP_EMAIL || !env.ADMIN_BOOTSTRAP_PASSWORD) return;
  const count = await getAdminCount(env.DB);
  if (count > 0) return;

  const passwordHash = await hashPassword(env.ADMIN_BOOTSTRAP_PASSWORD);
  const adminId = generateUuid();
  await env.DB.prepare(
    'INSERT OR IGNORE INTO admins (id, name, email, password_hash, role, active) VALUES (?, ?, ?, ?, ?, 1)'
  )
    .bind(
      adminId,
      env.ADMIN_BOOTSTRAP_NAME || 'GRAVIT Administrator',
      env.ADMIN_BOOTSTRAP_EMAIL.trim().toLowerCase(),
      passwordHash,
      'super_admin'
    )
    .run();
}

async function createSession(
  env: WorkerEnv,
  adminId: string
): Promise<{ token: string; expiresAt: string }> {
  const rawToken = generateSessionToken();
  const pepper = env.ADMIN_SESSION_SECRET || 'gravit-dev-session-pepper';
  const tokenHash = await sha256Hex(`${rawToken}:${pepper}`);
  const expiresAt = new Date(Date.now() + SESSION_TTL_SECONDS * 1000).toISOString();

  await env.DB.prepare(
    'INSERT INTO admin_sessions (id, admin_id, token_hash, expires_at) VALUES (?, ?, ?, ?)'
  )
    .bind(generateUuid(), adminId, tokenHash, expiresAt)
    .run();

  return { token: rawToken, expiresAt };
}

async function resolveSessionAdmin(env: WorkerEnv, rawToken: string | undefined): Promise<AdminUser | null> {
  if (!rawToken) return null;
  const pepper = env.ADMIN_SESSION_SECRET || 'gravit-dev-session-pepper';
  const tokenHash = await sha256Hex(`${rawToken}:${pepper}`);
  const nowIso = new Date().toISOString();

  const row = await env.DB.prepare(
    `SELECT a.id, a.name, a.email, a.role, a.active, a.created_at, s.expires_at
     FROM admin_sessions s
     JOIN admins a ON a.id = s.admin_id
     WHERE s.token_hash = ?`
  )
    .bind(tokenHash)
    .first<AdminUser & { expires_at: string }>();

  if (!row || row.active !== 1 || row.expires_at <= nowIso) {
    return null;
  }

  return {
    id: row.id,
    name: row.name,
    email: row.email,
    role: row.role,
    active: row.active,
    created_at: row.created_at,
  };
}

function setSessionCookie(c: Parameters<typeof setCookie>[0], token: string) {
  const isHttps = new URL(c.req.url).protocol === 'https:';
  setCookie(c, SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: isHttps,
    sameSite: 'Lax',
    path: '/',
    maxAge: SESSION_TTL_SECONDS,
  });
}

export function requireAdmin(allowedRoles?: AdminRole[]): MiddlewareHandler<HonoAppEnv> {
  return async (c, next) => {
    const token = getCookie(c, SESSION_COOKIE_NAME);
    const admin = await resolveSessionAdmin(c.env, token);
    if (!admin) {
      return c.json({ error: 'Authentication required' }, 401);
    }
    if (allowedRoles && !allowedRoles.includes(admin.role)) {
      return c.json({ error: 'Insufficient permissions' }, 403);
    }
    c.set('admin', admin);
    await next();
  };
}

export const authRoutes = new Hono<HonoAppEnv>();

authRoutes.get('/status', async (c) => {
  await ensureEnvBootstrapAdmin(c.env);
  const count = await getAdminCount(c.env.DB);
  const token = getCookie(c, SESSION_COOKIE_NAME);
  const admin = await resolveSessionAdmin(c.env, token);
  return c.json({
    authenticated: Boolean(admin),
    needsSetup: count === 0,
    admin,
  });
});

authRoutes.post('/setup', async (c) => {
  await ensureEnvBootstrapAdmin(c.env);
  const count = await getAdminCount(c.env.DB);
  if (count > 0) {
    return c.json({ error: 'Administrator already initialized' }, 403);
  }

  const body = await c.req.json().catch(() => null);
  const parsed = setupSchema.safeParse(body);
  if (!parsed.success) {
    return c.json({ error: parsed.error.issues[0]?.message || 'Invalid input' }, 400);
  }

  const adminId = generateUuid();
  const email = parsed.data.email.toLowerCase();
  const passwordHash = await hashPassword(parsed.data.password);

  await c.env.DB.prepare(
    'INSERT INTO admins (id, name, email, password_hash, role, active) VALUES (?, ?, ?, ?, ?, 1)'
  )
    .bind(adminId, parsed.data.name, email, passwordHash, 'super_admin')
    .run();

  const { token } = await createSession(c.env, adminId);
  setSessionCookie(c, token);

  c.executionCtx.waitUntil(
    writeAuditLog(c.env.DB, adminId, email, 'admin_bootstrap_setup', 'admin', adminId, {
      role: 'super_admin',
    })
  );

  return c.json({
    admin: {
      id: adminId,
      name: parsed.data.name,
      email,
      role: 'super_admin',
    },
  });
});

authRoutes.post('/login', async (c) => {
  await ensureEnvBootstrapAdmin(c.env);
  const ip = c.req.header('CF-Connecting-IP') || 'local';
  const allowed = await checkRateLimit(c.env.DB, `login:${ip}`, 15, 300);
  if (!allowed) {
    return c.json({ error: 'Too many login attempts. Try again in 5 minutes.' }, 429);
  }

  const body = await c.req.json().catch(() => null);
  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return c.json({ error: parsed.error.issues[0]?.message || 'Invalid credentials' }, 400);
  }

  const email = parsed.data.email.toLowerCase();
  const row = await c.env.DB.prepare(
    'SELECT id, name, email, password_hash, role, active, created_at FROM admins WHERE email = ?'
  )
    .bind(email)
    .first<AdminUser & { password_hash: string }>();

  if (!row || row.active !== 1) {
    return c.json({ error: 'Invalid email or password' }, 401);
  }

  const valid = await verifyPassword(parsed.data.password, row.password_hash);
  if (!valid) {
    return c.json({ error: 'Invalid email or password' }, 401);
  }

  const { token } = await createSession(c.env, row.id);
  setSessionCookie(c, token);

  c.executionCtx.waitUntil(
    writeAuditLog(c.env.DB, row.id, row.email, 'admin_login', 'admin', row.id)
  );

  return c.json({
    admin: {
      id: row.id,
      name: row.name,
      email: row.email,
      role: row.role,
    },
  });
});

authRoutes.post('/logout', async (c) => {
  const token = getCookie(c, SESSION_COOKIE_NAME);
  if (token) {
    const pepper = c.env.ADMIN_SESSION_SECRET || 'gravit-dev-session-pepper';
    const tokenHash = await sha256Hex(`${token}:${pepper}`);
    const admin = await resolveSessionAdmin(c.env, token);
    await c.env.DB.prepare('DELETE FROM admin_sessions WHERE token_hash = ?').bind(tokenHash).run();
    if (admin) {
      c.executionCtx.waitUntil(
        writeAuditLog(c.env.DB, admin.id, admin.email, 'admin_logout', 'admin', admin.id)
      );
    }
  }
  deleteCookie(c, SESSION_COOKIE_NAME, { path: '/' });
  return c.json({ ok: true });
});

authRoutes.get('/users', requireAdmin(['super_admin']), async (c) => {
  const { results } = await c.env.DB.prepare(
    'SELECT id, name, email, role, active, created_at FROM admins ORDER BY created_at DESC'
  ).all<AdminUser>();
  return c.json({ admins: results });
});

authRoutes.post('/users', requireAdmin(['super_admin']), async (c) => {
  const actor = c.get('admin');
  const body = await c.req.json().catch(() => null);
  const parsed = createAdminSchema.safeParse(body);
  if (!parsed.success) {
    return c.json({ error: parsed.error.issues[0]?.message || 'Invalid admin details' }, 400);
  }

  const email = parsed.data.email.toLowerCase();
  const existing = await c.env.DB.prepare('SELECT id FROM admins WHERE email = ?')
    .bind(email)
    .first();
  if (existing) {
    return c.json({ error: 'An administrator with this email already exists' }, 409);
  }

  const id = generateUuid();
  const hash = await hashPassword(parsed.data.password);
  await c.env.DB.prepare(
    'INSERT INTO admins (id, name, email, password_hash, role, active) VALUES (?, ?, ?, ?, ?, 1)'
  )
    .bind(id, parsed.data.name, email, hash, parsed.data.role)
    .run();

  c.executionCtx.waitUntil(
    writeAuditLog(c.env.DB, actor.id, actor.email, 'admin_created', 'admin', id, {
      email,
      role: parsed.data.role,
    })
  );

  return c.json({ id, name: parsed.data.name, email, role: parsed.data.role }, 201);
});

export { writeAuditLog };
