// Measurements and room names drawn in the 3D view.
// Whole room: walls, ceiling, openings and the big pieces. Close by: width, height and depth of every piece in view.
import * as THREE from 'three';
import { layerOn, layerOf } from '../data/layers.js';
import { M } from './coords.js';
import { fmt } from '../data/units.js';
import { ELECTRICAL } from '../data/electrical.js';

const NEAR = 60, PX = 23, WALL = 'rgba(24,22,20,.86)', TONE = { W: 'rgba(150,62,28,.95)', H: 'rgba(33,84,120,.95)', D: 'rgba(58,98,52,.95)', E: 'rgba(24,22,20,.86)' };
function label(text, bg, fg = '#fff') {
  const c = document.createElement('canvas'), x = c.getContext('2d'), f = '600 40px system-ui,sans-serif'; x.font = f; const w = Math.ceil(x.measureText(text).width) + 36; c.width = w; c.height = 60; x.font = f; x.fillStyle = bg; x.beginPath(); x.roundRect(0, 0, w, 60, 14); x.fill(); x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, w / 2, 32);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return { map: t, ratio: w / 60 };
}
function sprite(text, o = {}) { const { map, ratio } = label(text, o.bg || WALL, o.fg), s = new THREE.Sprite(new THREE.SpriteMaterial({ map, toneMapped: false, transparent: true })), h = o.h || 0.105; s.scale.set(h * ratio, h, 1); s.renderOrder = 20; return s; }
const size = (it) => ({ w: it.dims?.w ?? it.w, d: it.dims?.d ?? it.d, h: it.dims?.h ?? it.h });

export function makeNotes(scene, FLAT) {
  const V = (x, y, z) => new THREE.Vector3(x * M, z * M, y * M), H = FLAT.meta.ceilingHeight.value, line = new THREE.LineBasicMaterial({ color: 0xd8552b, toneMapped: false });
  const group = new THREE.Group(), dims = new THREE.Group(), names = new THREE.Group(), close = new THREE.Group(); group.add(dims, names, close); scene.add(group); let key = '', nkey = false, here = null, unit = 'ftin', on = false;
  const by = new Map(), big = new Map(), at = (id) => { let g = by.get(id); if (!g) { by.set(id, g = new THREE.Group()); g.visible = id === here; dims.add(g); } return g; };
  const seg = (out, ...p) => out.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(p), line));
  const dim = (a, b, off, z, len, out, o) => { const A = V(a[0] + off[0], a[1] + off[1], z), B = V(b[0] + off[0], b[1] + off[1], z), T = V(off[0], off[1], 0).normalize().multiplyScalar(0.05); seg(out, A, B, A.clone().add(T), A.clone().sub(T), B.clone().add(T), B.clone().sub(T)); const s = sprite(fmt(len, unit), o); s.position.copy(A).add(B).multiplyScalar(0.5); out.add(s); };
  const clear = (g) => { g.traverse((o) => { o.geometry?.dispose(); if (o.isSprite) { o.material.map.dispose(); o.material.dispose(); } }); g.clear(); };
  const front = (it, e = 1.5) => { const [x0, y0, x1, y1] = it.bbox; return { S: [[x0, y1 + e], [x1, y1 + e]], N: [[x0, y0 - e], [x1, y0 - e]], E: [[x1 + e, y0], [x1 + e, y1]], W: [[x0 - e, y0], [x0 - e, y1]] }[it.facing] || [[x0, y1 + e], [x1, y1 + e]]; };
  function build(s) {
    clear(dims); by.clear(); big.clear(); if (!s.dimensions) return;
    for (const r of FLAT.rooms) { if (r.exterior) continue; const g = at(r.id), p = r.polygon; p.forEach((a, i) => { const b = p[(i + 1) % p.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 20) return; dim(a, b, [-Math.sign(b[1] - a[1]) * 5, Math.sign(b[0] - a[0]) * 5], 100, l, g); }); const c = [p[0][0] + 8, p[0][1] + 8]; seg(g, V(...c, 0.5), V(...c, H - 0.5)); const q = sprite(fmt(H, unit)); q.position.copy(V(...c, 66)); g.add(q); }
    const keep = (id, room) => { const g = new THREE.Group(); at(room).add(g); big.set(id, [...(big.get(id) || []), g]); return g; };
    for (const o of FLAT.openings) for (const id of o.rooms) { if (id === 'outside') continue; const h = o.width / 2 - 2, a = o.axis === 'x' ? [o.x - h, o.y] : [o.x, o.y - h], b = o.axis === 'x' ? [o.x + h, o.y] : [o.x, o.y + h], t = o.sill + o.height - 7; dim(a, b, [0, 0], t > 100 ? 92 : t, o.width, keep(o.id, id)); }
    for (const it of FLAT.furniture) {
      const flat = /^(counter|table)$/.test(it.type), show = it.layer !== 'structure' && layerOn(layerOf(it), s); if (!show || it.w < 13 || it.d < 5 || (it.h < 7 && !flat) || /^(curtain|decor|rug|plant|sink|ac|art|archArt|wallPanel|decal)$/.test(it.type)) continue;
      const g = keep(it.id, it.room), q = size(it), [a, b] = front(it, 2); dim(a, b, [0, 0], it.elevation + it.h * 0.5, q.w, g, { bg: TONE.W, h: 0.075 }); if (it.h < 7) continue; seg(g, V(...a, it.elevation), V(...a, it.elevation + it.h)); const l = sprite(fmt(q.h, unit), { bg: TONE.H, h: 0.075 }); l.position.copy(V(...a, it.elevation + it.h * 0.72)); g.add(l);
    }
  }
  function buildNames() { for (const r of FLAT.rooms) { if (r.exterior) continue; const p = r.polygon, mid = (i) => (Math.min(...p.map((q) => q[i])) + Math.max(...p.map((q) => q[i]))) / 2, s = sprite(r.name.split(' (')[0], { bg: 'rgba(250,247,242,.94)', fg: '#2a2622', h: 0.1 }); s.position.copy(V(mid(0), mid(1), 82)); names.add(s); } }

  // ---- things that can be measured up close
  const box = (x0, y0, z0, x1, y1, z1) => new THREE.Box3(V(x0, y0, z0), V(x1, y1, z1)), pad = (a, b, m) => (b - a < m ? [(a + b - m) / 2, (a + b + m) / 2] : [a, b]);
  const things = [
    ...FLAT.furniture.filter((it) => it.id !== 'liv_decor').map((it) => { const [x0, y0, x1, y1] = it.bbox, X = pad(x0, x1, 1.2), Y = pad(y0, y1, 1.2), Z = pad(it.elevation, it.elevation + it.h, 1.6); return { kind: 'item', id: it.id, it, room: it.room, layer: layerOf(it), rect: it.bbox, box: box(X[0], Y[0], Z[0], X[1], Y[1], Z[1]), quiet: /^(wallPanel|decal|light)$/.test(it.type) }; }),
    ...FLAT.openings.map((o) => { const h = o.width / 2, r = o.axis === 'x' ? [o.x - h, o.y - 2.5, o.x + h, o.y + 2.5] : [o.x - 2.5, o.y - h, o.x + 2.5, o.y + h]; return { kind: 'opening', id: o.id, it: o, room: null, rooms: o.rooms, layer: 'structure', rect: r, box: box(r[0], r[1], o.sill, r[2], r[3], o.sill + o.height) }; }),
    ...ELECTRICAL.map((e) => { const h = e.w / 2, side = /[NS]/.test(e.facing), r = side ? [e.x - h, e.y - 1, e.x + h, e.y + 1] : [e.x - 1, e.y - h, e.x + 1, e.y + h]; return { kind: 'point', id: e.id, it: e, room: e.room, layer: e.layer, rect: r, box: box(r[0], r[1], e.z - e.h / 2, r[2], r[3], e.z + e.h / 2) }; }),
  ];
  // lines to draw for one thing, chosen for where the viewer stands: [axis letter, end, end, text]
  function lines(t, x, y, eye) {
    const it = t.it, out = [];
    if (t.kind === 'point') { out.push(['E', V(it.x, it.y, 0.5), V(it.x, it.y, it.z - it.h / 2), `${fmt(it.z, unit)} up`]); return out; }
    if (t.kind === 'opening') { const [x0, y0, x1, y1] = t.rect, a = it.axis === 'x' ? [x0 + 1.5, it.y] : [it.x, y0 + 1.5], b = it.axis === 'x' ? [x1 - 1.5, it.y] : [it.x, y1 - 1.5]; const zt = Math.max(it.sill + 4, Math.min(it.sill + it.height - 4, eye + 8)); out.push(['W', V(...a, zt), V(...b, zt), `W ${fmt(it.width, unit)}`]); if (it.height < H - 3) out.push(['H', V(...a, it.sill), V(...a, it.sill + it.height), `H ${fmt(it.height, unit)}`]); if (it.sill > 1) out.push(['E', V(...b, 0.5), V(...b, it.sill), `${fmt(it.sill, unit)} to sill`]); return out; }
    const q = size(it), [x0, y0, x1, y1] = it.bbox, z0 = it.elevation, z1 = z0 + it.h, [a, b] = front(it), ns = /[NS]/.test(it.facing), back = { S: y0, N: y1, E: x0, W: x1 }[it.facing] ?? y0, e = 1.5;
    const zw = z1 <= eye - 6 ? z1 : z0 >= eye + 6 ? z0 : Math.max(z0 + it.h * 0.12, Math.min(z1 - it.h * 0.12, eye - 10)); // edge on view, or across the front when it is taller than the viewer
    const lo = ns ? x0 : y0, hi = ns ? x1 : y1, me = ns ? x : y, useHi = me > (lo + hi) / 2, s = useHi ? b : a, far = useHi ? a : b; // depth on the side nearer the viewer, height on the other
    out.push(['W', V(...a, zw), V(...b, zw), `W ${fmt(q.w, unit)}`]); if (q.h >= 0.4) { out.push(['H', V(...far, z0), V(...far, z1), `H ${fmt(q.h, unit)}`]); }
    if (q.d >= 0.4) { const u = (ns ? s[0] : s[1]) + (useHi ? e : -e) * (me < lo || me > hi ? 1 : 0), f = ns ? s[1] : s[0]; out.push(['D', ns ? V(u, f, zw) : V(f, u, zw), ns ? V(u, back, zw) : V(back, u, zw), `D ${fmt(q.d, unit)}`]); }
    return out;
  }
  const MAXL = 400, buf = new Float32Array(MAXL * 6), geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(buf, 3)); const strokes = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: 0xff6a2b, toneMapped: false, depthTest: false, transparent: true })); strokes.frustumCulled = false; strokes.renderOrder = 24; close.add(strokes);
  const tex = new Map(), pool = []; const get = (i) => pool[i] ??= (() => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ toneMapped: false, depthTest: false, transparent: true, sizeAttenuation: false })); s.renderOrder = 26; close.add(s); return s; })();
  const ray = new THREE.Ray(), v = new THREE.Vector3(), q = new THREE.Vector3(); let shown = [];
  function hide() { close.visible = false; shown = []; for (const gs of big.values()) for (const g of gs) g.visible = true; }
  function near(c) {
    if (!on) { hide(); return null; } const { cam, x, y } = c, eye = cam.position.y / M, live = things.filter((t) => c.on(t.layer)); ray.origin.copy(cam.position); cam.getWorldDirection(ray.direction);
    // what the middle of the view rests on
    let aim = null, ad = 7; for (const t of live) { if (t.box.containsPoint(ray.origin) || (t.kind === 'opening' && /^open/.test(t.it.type))) continue; const h = ray.intersectBox(t.box, v); if (!h) continue; const d = v.distanceTo(ray.origin) - (t.kind === 'point' || t.it.type === 'sink' ? 0.06 : 0); if (d < ad && c.clear(v.clone().addScaledVector(ray.direction, -0.05))) { ad = d; aim = t; } }
    const dist = (t) => Math.hypot(Math.max(t.rect[0] - x, 0, x - t.rect[2]), Math.max(t.rect[1] - y, 0, y - t.rect[3])), cand = [];
    for (const t of live) {
      if (t.quiet && t !== aim) continue; const d = dist(t); if (d > (t.kind === 'item' ? NEAR : 44) && !(t === aim && ad < 4.6)) continue; t.box.getCenter(v); q.copy(v).sub(cam.position); const l = q.length(), ang = t.box.containsPoint(cam.position) ? 0.6 : Math.acos(Math.max(-1, Math.min(1, q.dot(ray.direction) / l))); if (t !== aim && ang > 1.25) continue;
      if (t.kind === 'opening' ? !t.rooms.includes(c.room) : t.room !== c.room && t !== aim && !(t.it.spansOpening && c.clear(v)) && !c.clear(v)) continue; cand.push([t === aim ? -9 : d / NEAR + ang * 0.9 + (t.kind === 'point' || t.it.type === 'post' ? 0.5 : t.kind === 'opening' ? 0.3 : 0), t]);
    }
    cand.sort((a, b) => a[0] - b[0]); const taken = [], put = [], hw = c.w / 2, hh = c.h / 2; shown = []; let n = 0;
    for (const [, t] of cand) {
      if (shown.length >= c.max) break; const L = lines(t, x, y, eye), got = [];
      for (const [k, A, B, text] of L) {
        const id = k + text; let T = tex.get(id); if (!T) tex.set(id, T = label(text, TONE[k])); const w = PX * T.ratio, spots = []; for (const f of [0.5, 0.38, 0.62, 0.26, 0.74, 0.14, 0.86, 0.04, 0.96]) { v.copy(A).lerp(B, f); q.copy(v).applyMatrix4(cam.matrixWorldInverse); if (q.z > -0.12) continue; q.copy(v).project(cam); const X = q.x * hw, Y = q.y * hh; if (Math.abs(X) > hw - w / 2 - 4 || Y > hh - 74 || Y < -hh + 18) continue; spots.push([X, Y, v.clone()]); }
        const s = spots.find(([X, Y]) => [...taken, ...got.map((g) => g.r)].every((r) => Math.abs(r[0] - X) > (r[2] + w) / 2 + 3 || Math.abs(r[1] - Y) > PX + 3)); if (s) got.push({ r: [s[0], s[1], w], p: s[2], T, A, B });
      }
      if (!got.length) continue; shown.push({ id: t.id, axes: L.map((l) => l[0]), labels: got.length }); taken.push(...got.map((g) => g.r)); put.push(...got);
    }
    const unitPx = 2 * Math.tan(cam.fov * Math.PI / 360) / c.h; put.forEach((g, i) => { const s = get(i); if (s.material.map !== g.T.map) { const first = !s.material.map; s.material.map = g.T.map; if (first) s.material.needsUpdate = true; } s.visible = true; s.position.copy(g.p); s.scale.set(PX * g.T.ratio * unitPx, PX * unitPx, 1);
      if (n < MAXL - 3) { const T = q.copy(g.B).sub(g.A).cross(v.copy(cam.position).sub(g.A)).normalize().multiplyScalar(0.022); for (const [a, b] of [[g.A, g.B], [g.A.clone().add(T), g.A.clone().sub(T)], [g.B.clone().add(T), g.B.clone().sub(T)]]) { a.toArray(buf, n * 6); b.toArray(buf, n * 6 + 3); n++; } } });
    for (let i = put.length; i < pool.length; i++) pool[i].visible = false; geo.setDrawRange(0, n * 2); geo.attributes.position.needsUpdate = true; close.visible = true; const ids = new Set(shown.map((s) => s.id)); for (const t of live) for (const g of big.get(t.id) || []) g.visible = !ids.has(t.id) && (t.kind === 'opening' || dist(t) > 100); return aim; // far pieces keep their plain labels, close ones get the full set
  }
  return {
    group, near, get shown() { return shown; }, setRoom(id) { here = id; for (const [k, g] of by) g.visible = k === id; },
    update(s) { const k = [s.dimensions, s.unit, s.interior, s.furniture, s.proposed].join(); on = !!s.dimensions; if (k !== key) { key = k; if (unit !== s.unit) { for (const t of tex.values()) t.map.dispose(); tex.clear(); } unit = s.unit; build(s); if (!on) hide(); } if (s.labels && !nkey) { nkey = true; buildNames(); } names.visible = !!s.labels; },
  };
}
// text for the size card: { name, size, place, inside, source }
export function describe(t, unit) {
  const it = t.it, f = (v) => fmt(v, unit), src = { measured: 'Measured by the designer', brochure: 'From the builder’s brochure', derived: 'Worked out from other measurements' };
  if (t.kind === 'point') return { name: it.name, size: `Centre ${f(it.z)} above the floor`, source: it.source === 'reference' ? 'From the reference flat, not in the designer’s drawings' : 'Position read off the designer’s drawings' };
  if (t.kind === 'opening') return { name: { door: 'Door', sliding: 'Sliding door', window: 'Window', shutter: 'Cable shutter', ventilator: 'Ventilator', opening: 'Opening', open: 'Opening' }[it.type] || 'Opening', size: `W ${f(it.width)} × H ${f(it.height)}`, place: it.sill > 1 ? `Sill ${f(it.sill)} above the floor` : '', source: src[it.provenance] || 'Estimated' };
  const q = size(it), top = it.elevation + it.h, p = [['W', q.w], ['D', q.d], ['H', q.h]].filter(([, n]) => n >= 0.4).map(([k, n]) => `${k} ${f(n)}`).join(' × ');
  return { name: it.name.replace(/\s*\([^)]*\)/g, ''), size: p, place: it.elevation > 1 ? `Bottom ${f(it.elevation)}, top ${f(top)} above the floor` : '', inside: (it.interiorDims || []).map((d) => `${d.label.replace(/\s*\([^)]*\)/g, '')}: ${[['W', d.w], ['D', d.d], ['H', d.h]].filter(([, n]) => n).map(([k, n]) => `${k} ${f(n)}`).join(' × ')}`), source: src[it.provenance] || 'Estimated' };
}
