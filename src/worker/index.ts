import { Hono } from 'hono';
import type { HonoAppEnv, WorkerEnv } from './types';
import { authRoutes } from './auth';
import { adminRoutes } from './routes/admin';
import { publicRoutes } from './routes/public';

const app = new Hono<HonoAppEnv>();

app.use('/api/*', async (c, next) => {
  const start = Date.now();
  await next();
  console.log(
    JSON.stringify({
      message: 'api request',
      method: c.req.method,
      path: new URL(c.req.url).pathname,
      status: c.res.status,
      duration_ms: Date.now() - start,
    })
  );
});

app.get('/api/health', (c) => {
  return c.json({
    ok: true,
    service: 'gravit-certificates-worker',
    timestamp: new Date().toISOString(),
  });
});

app.route('/api/admin/auth', authRoutes);
app.route('/api/admin', adminRoutes);
app.route('/api', publicRoutes);

app.notFound((c) => {
  if (new URL(c.req.url).pathname.startsWith('/api/')) {
    return c.json({ error: 'API route not found' }, 404);
  }
  return c.text('Not found', 404);
});

app.onError((err, c) => {
  const message = err instanceof Error ? err.message : String(err);
  console.error(
    JSON.stringify({
      message: 'unhandled worker error',
      error: message,
      path: new URL(c.req.url).pathname,
    })
  );
  return c.json({ error: 'Internal server error' }, 500);
});

export default {
  fetch: app.fetch,
} satisfies ExportedHandler<WorkerEnv>;
