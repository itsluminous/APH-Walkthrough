// node tools/shots.mjs outDir ['{"night":true}'] [view ...]   view = room id or name:x,y,lx,ly,pitch or top
import { createServer } from 'vite'; import { chromium } from 'playwright'; import fs from 'node:fs'; import path from 'node:path';
const [out, st = '{}', ...views] = process.argv.slice(2), root = path.resolve(import.meta.dirname, '..'); fs.mkdirSync(out, { recursive: true });
const srv = await createServer({ root, configFile: false, logLevel: 'error', server: { host: '127.0.0.1', port: 5198, hmr: false, watch: null } }); await srv.listen();
const b = await chromium.launch({ headless: true, args: ['--use-angle=metal', '--ignore-gpu-blocklist', '--enable-gpu'] }); let bad = 0;
try {
  const pg = await b.newPage({ viewport: { width: 1280, height: 760 } }); pg.on('console', (m) => { if (['error', 'warning'].includes(m.type())) { bad++; console.log(m.type(), m.text().slice(0, 1800)); } }); pg.on('pageerror', (e) => { bad++; console.log('ERR', e.stack?.slice(0, 900)); });
  await pg.goto(`http://127.0.0.1:${srv.config.server.port}/tools/view.html#${encodeURIComponent(st)}`); await pg.waitForFunction('window.ready', null, { timeout: 120000 });
  for (const v of views) { const [n, a] = v.split(':'); await pg.evaluate(([n, a, st]) => { const w = window.w; if (n === 'top') { w.setOverview(true); w.cam.fov = 9.6; w.cam.updateProjectionMatrix(); w.player.apply = () => {}; w.cam.position.set(223 * .0254, 92, 286 * .0254); w.cam.rotation.set(-Math.PI / 2, 0, 0); } else if (a) w.player.place(...a.split(',').map(Number)); else w.goto(n); if (st.open) { w.t.fill(1); w.goal.fill(1); w.t.forEach((_, i) => w.setPart(i)); } }, [n, a, JSON.parse(st)]); await pg.waitForTimeout(250); if (JSON.parse(st).dimensions) { await pg.evaluate(() => { w.notes.update(w.state); w.notes.setRoom(w.room); w.measure(); }); await pg.waitForTimeout(60); } await pg.screenshot({ path: `${out}/${n}.jpg`, type: 'jpeg', quality: 88 }); }
  console.log(JSON.stringify(await pg.evaluate(() => ({ calls: w.renderer.info.render.calls, tris: w.renderer.info.render.triangles, ema: w.ema }))), 'problems', bad);
} finally { await b.close(); await srv.close(); }
