// Capture tall phone + desktop screenshots via raw CDP (Node 24 global WebSocket).
// Usage (from project root, dev server on :3001):
//   chrome --headless=new --remote-debugging-port=9223 --user-data-dir=<tmp> about:blank
//   node scripts/capture-mockups.mjs public/assets/mockups [slug ...]
// Slugs match src/config/mockups.ts.
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const require = createRequire(path.join(process.cwd(), 'package.json'));
const sharp = require('sharp');

const OUT = process.argv[2];
fs.mkdirSync(OUT, { recursive: true });

const TARGETS = [
  ['little-stars', 'https://little-stars-academy.pages.dev/'],
  ['ssv-school', 'https://ssvemhs.pages.dev/'],
  ['wonderkids', 'https://wonderkids-67h.pages.dev/'],
  ['utsha', 'http://localhost:3001/concepts/retail-ecommerce'],
  ['velora', 'http://localhost:3001/concepts/hotel'],
  ['realestate', 'http://localhost:3001/concepts/real-estate'],
  ['saas', 'http://localhost:3001/concepts/saas-dashboard'],
  ['healthcare', 'http://localhost:3001/concepts/healthcare'],
  ['furniture', 'http://localhost:3001/concepts/furniture'],
];
const VIEWS = {
  phone: { width: 390, height: 844, mobile: true, maxH: 3400, outW: 390 },
  desktop: { width: 1280, height: 800, mobile: false, maxH: 2600, outW: 960 },
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function session(url) {
  const t = await (await fetch(`http://127.0.0.1:9223/json/new?about:blank`, { method: 'PUT' })).json();
  const ws = new WebSocket(t.webSocketDebuggerUrl);
  await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
  let id = 0; const pending = new Map();
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pending.has(d.id)) { pending.get(d.id)(d); pending.delete(d.id); } };
  const send = (method, params = {}) => new Promise((res) => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
  return { send, close: async () => { ws.close(); await fetch(`http://127.0.0.1:9223/json/close/${t.id}`); } };
}

const only = process.argv.slice(3);
for (const [slug, url] of TARGETS.filter(([s]) => !only.length || only.includes(s))) {
  for (const [view, v] of Object.entries(VIEWS)) {
    const s = await session();
    try {
      await s.send('Page.enable');
      await s.send('Emulation.setDeviceMetricsOverride', { width: v.width, height: v.height, deviceScaleFactor: 1, mobile: v.mobile });
      if (v.mobile) await s.send('Emulation.setUserAgentOverride', { userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0 Mobile Safari/537.36' });
      await s.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }, { name: 'prefers-color-scheme', value: 'light' }] });
      await s.send('Page.navigate', { url });
      // Wait (max 14s) until the app has rendered past one screen
      for (let k = 0; k < 28; k++) {
        await sleep(500);
        const h = await s.send('Runtime.evaluate', { expression: 'document.documentElement.scrollHeight', returnByValue: true });
        if (k >= 6 && h.result.result.value > v.height * 1.5) break;
      }
      // Walk the page so lazy images and scroll reveals fire, then return to top
      const { result } = await s.send('Runtime.evaluate', { expression: 'document.documentElement.scrollHeight', returnByValue: true }).then((r) => r.result);
      const total = Math.min(result.value || v.height, v.maxH);
      for (let y = 0; y < total; y += Math.round(v.height * 0.7)) {
        await s.send('Runtime.evaluate', { expression: `window.scrollTo(0, ${y})` });
        await sleep(350);
      }
      await s.send('Runtime.evaluate', { expression: 'window.scrollTo(0,0)' });
      await sleep(900);
      const shot = await s.send('Page.captureScreenshot', {
        format: 'png', captureBeyondViewport: true,
        clip: { x: 0, y: 0, width: v.width, height: total, scale: 1 },
      });
      const buf = Buffer.from(shot.result.data, 'base64');
      const out = path.join(OUT, `${slug}-${view}.webp`);
      const info = await sharp(buf).resize({ width: v.outW }).webp({ quality: 68 }).toFile(out);
      console.log(out, `${info.width}x${info.height}`, Math.round(info.size / 1024) + 'KB');
    } catch (e) {
      console.log('FAIL', slug, view, e.message);
    } finally {
      await s.close();
    }
  }
}
process.exit(0);
