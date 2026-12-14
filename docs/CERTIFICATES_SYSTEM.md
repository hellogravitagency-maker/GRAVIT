# GRAVIT Digital Certificate Management System — Setup & Deployment

## Architecture Overview
- **Frontend**: React 19 + TypeScript + Tailwind CSS v4 (`@cloudflare/vite-plugin` + Vite 6)
- **Worker API**: Cloudflare Workers (`src/worker/index.ts`) using Hono v5 + Web Crypto PBKDF2-SHA256 authentication
- **Database**: Cloudflare D1 (`gravit-certificates-db`) with SQL migrations in `migrations/`
- **Storage**: Cloudflare Workers KV (`CERTS_KV` / `gravit_certificates_kv`) + D1 `asset_index` for uploaded PNG/JPG/SVG/PDF templates, finalized PDFs/PNGs, and QR PNGs (card-free Cloudflare Free tier alternative to R2)

---

## Local Development

1. Apply D1 migrations locally:
   ```bash
   npm run db:migrate:local
   ```

2. Copy `.dev.vars.example` to `.dev.vars` and set a strong secret:
   ```ini
   ADMIN_SESSION_SECRET=replace-with-a-random-64-char-hex-string
   ```

3. Start local Vite + Cloudflare Workers runtime (with local D1 & KV):
   ```bash
   npm run dev
   ```

4. Open `/admin` in your browser. On first boot (`admins` table empty), complete the **Initialize Admin Console** setup form to create the primary `super_admin` account.

---

## Production Cloudflare Deployment

1. Create the remote D1 database and Workers KV namespace:
   ```bash
   npx wrangler d1 create gravit-certificates-db
   npx wrangler kv namespace create gravit_certificates_kv
   ```
   Copy the returned `database_id` and KV `id` into `wrangler.jsonc`.

2. Apply remote D1 migrations:
   ```bash
   npm run db:migrate:remote
   ```

3. Set production secrets:
   ```bash
   npx wrangler secret put ADMIN_SESSION_SECRET
   ```
   *(Optional: set `ADMIN_BOOTSTRAP_EMAIL` and `ADMIN_BOOTSTRAP_PASSWORD` as secrets if you prefer automated first-run seeding instead of the `/admin` setup screen.)*

4. Build and deploy:
   ```bash
   npm run lint
   npm run deploy
   ```

5. Public QR Verification URLs resolve to:
   - `https://gravit.agency/verify/{certificate_id}`
   - `https://gravit.agency/verify?id={certificate_id}`
   - `https://gravit.agency/internships?id={certificate_id}`
