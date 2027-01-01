// npm run bake [-- spp] [-- only=day-11]  : bakes public/assets/light/*.lm in headless Chromium (GPU).
import { createServer } from 'vite'; import { chromium } from 'playwright'; import fs from 'node:fs'; import path from 'node:path';
const root = path.resolve(import.meta.dirname, '../..'), args = process.argv.slice(2), spp = +(args.find((a) => /^\d+$/.test(a)) || 768), only = args.find((a) => a.startsWith('only='))?.slice(5).split(',');
const srv = await createServer({ root, configFile: false, logLevel: 'error', server: { host: '127.0.0.1', port: 5199, hmr: false, watch: null } }); await srv.listen();
const b = await chromium.launch({ headless: true, args: ['--use-angle=metal', '--ignore-gpu-blocklist', '--enable-gpu'] });
try {
  const pg = await b.newPage(); pg.on('console', (m) => m.type() !== 'debug' && console.log('[page]', m.text().slice(0, 1500))); pg.on('pageerror', (e) => console.log('[error]', e.message)); pg.setDefaultTimeout(0);
  await pg.route('**/@vite/client', (r) => r.fulfill({ contentType: 'text/javascript', body: 'export const createHotContext = () => ({ accept() {}, dispose() {}, prune() {}, on() {} }), updateStyle = () => {}, removeStyle = () => {}, injectQuery = (u) => u;' })); // no live reload: a dropped socket would restart the page in the middle of a bake
  await pg.goto(`http://127.0.0.1:${srv.config.server.port}/tools/bake/bake.html`); await pg.waitForFunction('window.ready');
  for (const night of [false, true]) for (const interior of [true, false]) for (const furniture of [true, false]) for (const proposed of interior ? [true, false] : [false]) { const name = `${night ? 'night' : 'day'}-${+interior}${+furniture}${proposed ? 'p' : ''}`; if (only && !only.includes(name)) continue; const r = await pg.evaluate(([v, s]) => window.bakeVariant(v, s), [{ night, interior, furniture, proposed }, spp]); fs.writeFileSync(path.join(root, 'public/assets/light', name + '.lm'), Buffer.from(r.b64, 'base64')); console.log(name, JSON.stringify(r.info)); }
} finally { await b.close(); await srv.close(); }
