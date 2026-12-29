// Interior-company joinery and loose furniture. Every size comes from flat-furniture.js, which
// carries the dimensions printed on the designer's sheets.
import * as THREE from 'three';
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';
import { M } from '../coords.js';
import { clamps, shutter, row, bays, drawer, carcass, cells, lip, bar } from './joinery.js';
import { world, wbox, DROP_Z } from './shell.js';
import { palm, tree, trailing, pampas, vaseFlowers, pot, spiky } from './plants.js';

import { layerOf } from '../../data/layers.js';

const NOCOL = new Set(['mirror', 'decal', 'wallPanel', 'light', 'rug', 'ac', 'curtain', 'art', 'archArt', 'decor', 'loft', 'wallUnit', 'shower', 'sink', 'glass']);

export function buildFurniture(k, FLAT) {
  k.flat = FLAT;
  for (const it of FLAT.furniture) {
    k.room = it.room; k.layer = layerOf(it); k.item = it;
    const fn = ITEM[it.id] || TYPE[it.type]; if (!fn) { console.warn('no builder for', it.id, it.type); continue; }
    fn(k.itemFrame(it), it, k);
    if (!NOCOL.has(it.type) && it.elevation < 60 && it.h > 8 && it.id !== 'liv_tv') k.collide(...it.bbox, { item: it.id });
  }
  k.item = null; k.layer = 'structure';
}

const FIVE = [15.2, 15.2, 15.2, 15.2, 15.2], KID = [12, { h: 38, rod: 1 }, { h: 6, drawer: 26.1, lock: 1 }, 9.9, 9.9];
const WBAR = [36, 48]; // 12" wardrobe handle
// list: [width, shutters, hinge side of a single shutter, cells top to bottom, handleless, no lock]
// o.corner: that end runs on into the corner (o.ext deep) and is open to the return; o.open: end of a return that opens into that corner; o.fill: strip up to the wall
const wardrobe = (list, o = {}) => (F, it) => {
  const W = it.w, D = it.d, H = it.h, sum = list.reduce((s, b) => s + b[0], 0), f = W / sum, pl = 3.9, x = o.ext ?? 21, cl = o.corner === 'L', cr = o.corner === 'R', ol = o.open === 'L', or = o.open === 'R', band = o.band ?? 24.3;
  F.box('wood', 0, W, 0, pl, 0.6, D, { skip: 'BK', grain: 'h' });
  const z0 = pl + 0.7, z1 = H - 0.7, div = []; let u = 0;
  list.forEach(([w0, n, side, cs, plain, nolock], i) => {
    const w = w0 * f, first = !i, last = i === list.length - 1, a = first ? (cl ? 0 : ol ? -0.8 : 0.7) : u + 0.35, b = last ? u + w - (cr ? 0 : or ? -0.8 : 0.7) : u + w - 0.35; if (!first) div.push(u);
    cells(F, a, b, z0, z1, D, cs);
    const S = { mat: 'cream', band: [band, 'wood'], bar: plain ? null : o.bar ?? WBAR, lock: nolock ? false : o.lock }; bays(F, [[w, n, side]], u, pl, H, S); u += w;
  });
  carcass(F, cl ? -x : ol ? -0.8 : 0, cr ? W + x : or ? W + 0.8 : W, pl, H, D, { div, inside: 'linenGrey', mat: 'cream', noL: ol, noR: or });
  if (cr) cells(F, W, W + x - 0.7, z0, z1, D, list[list.length - 1][3], { f: 0.8 }); if (cl) cells(F, 0.7 - x, 0, z0, z1, D, list[0][3], { f: 0.8 });
  if (o.fill) { const [a, b] = o.open === 'L' ? [W, W + o.fill] : [-o.fill, 0]; F.box('wood', a, b, 0, pl, 0.6, 1.4, { grain: 'h' }); F.box('wood', a, b, pl, band, 0, 0.75); F.box('cream', a, b, band, H, 0, 0.75); }
  if (o.side) { const v = o.side === 'L' ? -0.06 : W; F.box('wood', v, v + 0.06, 0, 114.4, 0, D, { r: 0 }); } // wood end panel towards the dresser, loft included
};
const loft = (list, o = {}) => (F, it) => {
  const W = it.w, D = it.d, z0 = it.elevation, z1 = z0 + it.h, sum = list.reduce((s, b) => s + b[0], 0), L = list.map(([w, n, s]) => [w * W / sum, n, s]), x = o.ext ?? 21, ol = o.open === 'L', or = o.open === 'R', mat = o.mat || 'cream';
  carcass(F, o.corner === 'L' ? -x : ol ? -0.8 : 0, o.corner === 'R' ? W + x : or ? W + 0.8 : W, z0, z1, D, { mat, inside: o.mat ? 'carcass' : 'linenGrey', noL: ol, noR: or });
  if (o.fill) F.box(mat, ...(ol ? [W, W + o.fill] : [-o.fill, 0]), z0, z1, 0, 0.75);
  bays(F, L, 0, z0, z1, { mat, knob: z0 + (o.kz ?? 2.2), knobMat: o.knobMat });
};
const machine = (F, it) => { const W = it.w, D = it.d, H = it.h; F.box('silver', 0.1, W - 0.1, 1, H - 1.1, 0, D, { r: 0.3 }); F.box('silver', 0, W, H - 1, H, -0.2, D, { r: 0.35 }); F.box('black', 0.8, W - 0.8, 0, 1, 0.8, D - 0.8); return { W, D, H }; };
const legs = (F, W, D, z, us) => { for (const u of us || [3, W - 3]) for (const d of [3, D - 3]) { F.cyl('black', u, z / 2, d, 0.8, z, 'y'); F.cyl('black', u, 0.4, d, 1.3, 0.8, 'y'); } };
// flat sheet with rectangular holes [u0, u1, d0, d1], left to right
function sheet(F, mat, u0, u1, z0, z1, d0, d1, holes, o = {}) {
  const q = { r: 0, seg: 6, nouvoff: true, ...o }; let u = u0;
  for (const [a, b, c, e] of holes) { F.box(mat, u, a, z0, z1, d0, d1, { ...q }); F.box(mat, a, b, z0, z1, d0, c, { ...q, skip: 'LR' }); F.box(mat, a, b, z0, z1, e, d1, { ...q, skip: 'LR' }); u = b; }
  F.box(mat, u, u1, z0, z1, d0, d1, q);
}
// real sink bowl: rounded walls that taper to a dished floor and a drain, with an outer shell underneath
function bowl(F, mat, [u0, u1, d0, d1], zt, dep, o = {}) {
  const R = o.r ?? 2, sl = o.slope ?? 0.9, fl = o.flange ?? 0.7, du = (u0 + u1) / 2, dd = o.drain ?? (d0 + d1) / 2, K = 5, S = 4;
  const ring = (i, r) => { const a = u0 + i, b = u1 - i, c = d0 + i, e = d1 - i, p = [], arc = (cx, cy, t) => { for (let j = 0; j <= K; j++) { const q = t + j / K * Math.PI / 2; p.push([cx + r * Math.cos(q), cy + r * Math.sin(q)]); } }, run = (to) => { const f = p[p.length - 1]; for (let j = 1; j < S; j++) p.push([f[0] + (to[0] - f[0]) * j / S, f[1] + (to[1] - f[1]) * j / S]); };
    arc(b - r, e - r, 0); run([a + r, e]); arc(a + r, e - r, Math.PI / 2); run([a, c + r]); arc(a + r, c + r, Math.PI); run([b - r, c]); arc(b - r, c + r, 1.5 * Math.PI); run([b, e - r]); return p; };
  const loft = (rings, m, up, x) => { const n = rings[0].pts.length, pos = [], idx = []; for (const g of rings) for (const [u, d] of g.pts) pos.push(u, g.z, -d); for (let j = 0; j < rings.length - 1; j++) for (let i = 0; i < n; i++) { const a = j * n + i, b = j * n + (i + 1) % n, c = a + n, e = b + n; if (up) idx.push(a, b, e, a, e, c); else idx.push(a, e, b, a, c, e); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); F.geom(m, g, x); };
  const zb = zt - dep, base = ring(sl + 2.4, Math.max(0.4, R - 0.6)), disc = base.map(([u, d]) => { const l = Math.hypot(u - du, d - dd) || 1; return [du + (u - du) / l * 1.5, dd + (d - dd) / l * 1.5]; });
  const mid = base.map(([u, d], i) => [(u + disc[i][0]) / 2, (d + disc[i][1]) / 2]);
  loft([{ pts: ring(-fl, 0.3), z: zt }, { pts: ring(-0.05, R), z: zt }, { pts: ring(0.05, R), z: zt - 0.12 }, { pts: ring(0.14, R), z: zt - 0.6 }, { pts: ring(sl * 0.5, R), z: zt - dep * 0.45 }, { pts: ring(sl, R), z: zb + 1.5 }, { pts: ring(sl + 0.35, R), z: zb + 0.65 }, { pts: ring(sl + 1.1, R), z: zb + 0.25 }, { pts: base, z: zb + 0.14 }, { pts: mid, z: zb + 0.06 }, { pts: disc, z: zb }], mat, true, {});
  loft([{ pts: ring(-0.35, R), z: zt - 0.1 }, { pts: ring(sl * 0.5 - 0.35, R), z: zt - dep * 0.45 }, { pts: ring(sl - 0.3, R), z: zb + 1.2 }, { pts: ring(sl + 0.9, R), z: zb - 0.2 }, { pts: disc, z: zb - 0.4 }], mat, false, { inner: true });
  F.cyl('steel', du, zb + 0.02, dd, 1.6, 0.12, 'y', { seg: 20 }); F.cyl('darkSteel', du, zb + 0.1, dd, 1.1, 0.04, 'y', { seg: 16 }); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; F.cyl('black', du + 0.62 * Math.cos(a), zb + 0.13, dd + 0.62 * Math.sin(a), 0.16, 0.03, 'y', { seg: 6 }); }
  if (o.overflow) { F.cyl('steel', du, zt - 1.7, d1 - 0.3, 0.5, 0.16, 'z', { seg: 14 }); F.cyl('black', du, zt - 1.7, d1 - 0.4, 0.26, 0.04, 'z', { seg: 10 }); }
  if (o.wall) { const x = { inner: true }; F.cyl('steel', du, zb - 2, dd, 0.75, 3.6, 'y', x); F.cyl('steel', du, zb - 5, dd, 1.3, 2.6, 'y', x); F.cyl('steel', du, zb - 4.6, (dd + o.wall) / 2, 0.6, o.wall - dd, 'z', x); } // waste and bottle trap
}
// footprint of another item in this item's own frame
const localRect = (it, b) => { const [x0, y0, x1, y1] = it.bbox, [a, c, e, g] = b, f = it.facing; return f === 'S' ? [a - x0, e - x0, y1 - g, y1 - c] : f === 'N' ? [x1 - e, x1 - a, c - y0, g - y0] : f === 'E' ? [y1 - g, y1 - c, x1 - e, x1 - a] : [c - y0, g - y0, a - x0, e - x0]; };
// stone counter cut out for the sink below it. The builder's own counter on steel brackets stands in when the interior is off
function sinkCounter(F, it, k, sinkId, z0, z1, d0, inset = 0, bare = true) {
  const s = k.flat.furniture.find((q) => q.id === sinkId), h = localRect(it, s.bbox).map((v, i) => v + (i % 2 ? -inset : inset)), W = it.w, D = it.d, put = () => sheet(F, 'granite', 0, W, z0, z1, d0, D, [h]);
  put(); if (!bare) return; const l = k.layer; k.layer = 'bare'; put();
  for (const u of [3, W - 3]) { F.box('steel', u - 0.6, u + 0.6, z0 - 1.2, z0, 1.5, D, {}); F.box('steel', u - 0.6, u + 0.6, z0 - 11, z0 - 1.2, D - 0.5, D, {}); F.tube('steel', [[u, z0 - 1.3, 5], [u, z0 - 10, D - 0.6]], 0.35, { n: 1, seg: 6 }); }
  k.collide(...it.bbox, { item: it.id }); k.layer = l;
}
const slab = (F, mat, u0, u1, z0, z1, d0, d1) => F.box(mat, u0, u1, z0, z1, d0, d1, { r: 0.12, seg: 10 });

function shape(pts) { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); return s; }
function rrect(u0, u1, z0, z1, r, n = 8) { // [tl,tr,br,bl] radii
  const R = Array.isArray(r) ? r : [r, r, r, r], p = [], c = (cx, cy, rr, a0) => { for (let i = 0; i <= n; i++) { const a = a0 + i / n * Math.PI / 2; p.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)]); } };
  c(u1 - R[1], z1 - R[1], R[1], 0); c(u0 + R[0], z1 - R[0], R[0], Math.PI / 2); c(u0 + R[3], z0 + R[3], R[3], Math.PI); c(u1 - R[2], z0 + R[2], R[2], 1.5 * Math.PI); return p;
}
// extruded outline on the front plane, thickness t behind d
function plate(F, mat, pts, d, t, o = {}) { const s = shape(pts); if (o.hole) s.holes.push(new THREE.Path(o.hole.map(([x, y]) => new THREE.Vector2(x, y)))); const g = new THREE.ExtrudeGeometry(s, { depth: t, bevelEnabled: !!o.bevel, bevelSize: o.bevel || 0, bevelThickness: o.bevel || 0, bevelSegments: 2, curveSegments: 12 }); g.translate(0, 0, -d - t); F.geom(mat, g, { uvs: M, ...o }); }
// outline in plan (u, d) raised between two heights
function planSlab(F, mat, pts, z0, z1, o = {}) { const g = new THREE.ExtrudeGeometry(shape(pts.map(([u, d]) => [u, d])), { depth: z1 - z0, bevelEnabled: true, bevelSize: 0.12, bevelThickness: 0.12, bevelSegments: 2 }); g.rotateX(-Math.PI / 2); g.translate(0, z0, 0); F.geom(mat, toCreasedNormals(g, 0.7), { uvs: M, ...o }); }

// fronts: [width, 'x' | 'blind' | 'cylinder', hinge side]. Cylinder bay: no floor or shelf, the plinth piece rides on its shutter
function kitchenBase(fronts, o = {}) {
  return (F, it) => {
    const W = it.w, D = it.d, H = it.h, cyl = fronts[fronts.length - 1][1] === 'cylinder' ? fronts[fronts.length - 1][0] : 0, C = W - cyl, div = [];
    F.box('kcream', 0, C, 0, 3.9, 1.6, D, { skip: 'BK' }); F.box('copper', 0, W, H - 1.2, H - 0.1, 0.05, 0.8, { r: 0.05 });
    let u = 0; for (const [w, kind, side] of fronts) {
      if (u && u < C && !o.clear) div.push(u);
      if (kind !== 'blind') { const p = shutter(F, u, u + w, 3.9, H - 1.3, side, { mat: 'kcream' }); if (kind === 'cylinder') F.box('kcream', u + 0.05, u + w - 0.05, 0.3, 3.8, 1.6, 2.35, { part: p }); }
      u += w;
    }
    carcass(F, 0, C, 3.9, H, D, { shelves: o.clear ? [] : [17.5], div, noT: o.clear });
    if (cyl) { F.box('carcass', C, W, H - 2, H - 1.3, 0.8, D, { inner: true }); F.box('carcass', C, W, 0, H - 2, D - 0.4, D, { inner: true, skip: 'K' }); F.box('carcass', C - 0.02, C + 0.02, 0, 4, 1.7, D - 0.4, { inner: true, r: 0 }); }
    if (o.clear) for (const [x, z] of [[10, 18], [17, 18], [13.5, 15.6]]) F.cyl(z > 16 ? 'steel' : 'upvc', x, z, D - 1.4, 0.8, 2, 'z', { inner: true }); // water points and waste
  };
}
const glassUnit = (F, u0, u1, z0, z1, D, side) => { carcass(F, u0, u1, z0, z1, D, { mat: 'ivory', shelves: [z0 + 11.9], closed: false }); shutter(F, u0, u1, z0, z1, side, { glass: true }); };
const shelfBox = (F, it) => { const z = it.elevation, W = it.w; carcass(F, 0, W, z, z + it.h, it.d, { mat: 'wood', d0: 0, closed: false }); };
const vanity = (split, frontLeft, low, band = 3) => (F, it, k) => { // stone top on a wood rail, shutters + open wood bay, on legs; low = clear height under the shelves
  const W = it.w, D = it.d, H = it.h, z = 4, t = H - 1.6, [o0, o1] = split;
  legs(F, W, D, z, [3, W / 2, W - 3]); sinkCounter(F, it, k, it.id.replace('vanity', 'basin'), t, H, -0.6);
  const zt = t - band; F.box('wood', 0.3, W - 0.3, zt, t, 0, 0.75, { grain: 'h', innerF: 'K' }); for (const u of [0.3, W - 1]) F.box('wood', u, u + 0.7, zt, t, 0.75, D, { inner: true, grain: 'h' });
  if (o1 > o0) carcass(F, o0, o1, z, zt, D, { mat: 'wood', d0: 0.2, closed: false, shelves: [z + 0.7 + low] });
  const [a, b] = frontLeft; carcass(F, a, b, z, zt, D, { noT: true }); for (const u of [a + 0.7, b - 6.7]) F.box('carcass', u, u + 6, z + 0.7 + low, z + 1.4 + low, D - 18.2, D - 0.4, { inner: true }); const m = (a + b) / 2;
  shutter(F, a, m, z, zt, 'L', {}); const p = shutter(F, m, b, z, zt, 'R', {});
  F.box('plateDark', m - 0.05, m + 1.2, zt - 8, zt - 0.3, -0.05, 0.05, { part: p, r: 0.02 });
};
function basin(F, it) { const W = it.w, D = it.d, z = it.elevation + it.h - 0.1; bowl(F, 'ceramic', [0, W, 0, D], z - 1.6, it.h - 1.8, { r: 1.7, slope: 1.3, flange: 0.9, drain: D * 0.62, overflow: true, wall: D + 4.4 }); tap(F, W / 2, z, D + 2); } // under-counter basin, as in the model flat
function tap(F, u, z, d) { // single-lever mixer
  F.cyl('steel', u, z + 0.12, d, 1.05, 0.24, 'y', { seg: 24 }); F.cyl('steel', u, z + 2.4, d, 0.82, 4.6, 'y', { r2: 0.74, seg: 24 }); const S = F.sub(u, z + 3.6, d, 0, 0.16); S.box('steel', -0.55, 0.55, -0.35, 0.4, -5, 0.3, { r: 0.16 }); S.cyl('darkSteel', 0, -0.42, -4.4, 0.36, 0.2, 'y', { seg: 14 });
  F.cyl('steel', u, z + 4.95, d, 0.8, 0.6, 'y', { r2: 0.62, seg: 24 }); F.sub(u, z + 5.3, d, 0, 0.22).box('steel', -0.42, 0.42, -0.12, 0.16, -3.4, 0.5, { r: 0.08 });
}
function gooseneck(F, u, z, d) { F.cyl('steel', u, z + 0.6, d, 0.9, 1.2, 'y'); F.tube('steel', [[u, z, d], [u, z + 8, d], [u, z + 11.4, d - 1.6], [u, z + 12, d - 4], [u, z + 10.6, d - 6.4], [u, z + 9, d - 6.8]], 0.42, { n: 30 }); F.box('steel', u + 0.6, u + 2.6, z + 2, z + 2.5, d - 0.25, d + 0.25, { r: 0.12 }); }
function steelSink(F, W, D, z, bowls, dep) { // pressed steel sheet with a raised rim and deep bowls
  sheet(F, 'steel', 0, W, z, z + 0.14, 0, D, bowls, { seg: 8 }); for (const [a, b, c, e] of [[0, W, 0, 0.35], [0, W, D - 0.35, D], [0, 0.35, 0.35, D - 0.35], [W - 0.35, W, 0.35, D - 0.35]]) F.box('steel', a, b, z + 0.1, z + 0.26, c, e, { r: 0.06 });
  bowls.forEach((b) => bowl(F, 'steel', b, z + 0.06, dep, { r: 2, slope: 0.5, flange: 0.5, wall: D + 3 }));
}

const plainMirror = (F, it, k) => { const W = it.w, z = it.elevation, H = it.h; F.box('steel', 0, W, z, z + H, -0.25, it.d, { skip: 'K' }); F.box('mirror', 0.4, W - 0.4, z + 0.4, z + H - 0.4, -0.3, -0.2, { r: 0, seg: 99, skip: 'KTBLR' }); k.mirrors.push({ F, u0: 0.4, u1: W - 0.4, z0: z + 0.4, z1: z + H - 0.4, d: -0.32, room: it.room, layer: it.layer }); };
const dressMirror = (F, it, k) => { const W = it.w, z = it.elevation, H = it.h, R = [4, 4, 0.2, 0.2]; plate(F, 'creamMatt', rrect(0, W, z, z + H, R), 0, it.d, { hole: rrect(1.5, W - 1.5, z + 1.5, z + H - 1.5, [2.8, 2.8, 0.2, 0.2]) }); plate(F, 'mirror', rrect(1.5, W - 1.5, z + 1.5, z + H - 1.5, [2.8, 2.8, 0.2, 0.2]), 0.3, 0.1); k.mirrors.push({ F, outline: rrect(1.5, W - 1.5, z + 1.5, z + H - 1.5, [2.8, 2.8, 0.2, 0.2]), d: 0.28, room: it.room, layer: it.layer }); };
const dresser = (F, it) => { const W = it.w, D = it.d, H = it.h, z = 16.4; F.box('wood', 0, W, 0, 3.9, 0.6, D, { skip: 'B', grain: 'h' }); carcass(F, 0, W, 3.9, H - 0.7, D, { mat: 'wood', inside: 'linenBeige' }); F.box('wood', 0, W, H - 0.7, H, 0, D, { grain: 'h' }); drawer(F, 0, W, 3.9, z, D, { mat: 'wood', lip: true, inside: 'linenBeige' }); drawer(F, 0, W, z, H - 0.8, D, { mat: 'wood', inside: 'linenBeige' }); }; // one slot serves both drawers
function ac(F, it) { const W = it.w, z = it.elevation, H = it.h, D = it.d; const prof = [[0.3, z + 1.2], [0, z + 3.4], [0, z + H - 1.6], [0.7, z + H], [D, z + H], [D, z], [2.6, z]]; const g = new THREE.ExtrudeGeometry(shape(prof.map(([d, zz]) => [d, zz])), { depth: W, bevelEnabled: true, bevelSize: 0.25, bevelThickness: 0.25, bevelSegments: 3 }); g.rotateY(Math.PI / 2); F.geom('acWhite', g); F.box('plateDark', 1.5, W - 1.5, z + 0.5, z + 1.1, 0.9, 2.6, { r: 0 }); F.box('plateDark', 0.6, W - 0.6, z + 3.2, z + 3.28, -0.3, -0.2, { r: 0 }); }

const TYPE = {
  ac,
  wc(F, it) { // floor-standing pan in front of the ledge
    const u = it.w / 2, D = it.d; const oval = (r, sx, sz, cz) => (t) => [u + sx * r * Math.cos(t), cz + sz * r * Math.sin(t)];
    const rings = [[0, 0.62, 0.74, 12.8], [1.4, 0.6, 0.72, 12.8], [5, 0.6, 0.72, 12.6], [9.5, 0.76, 0.86, 12.1], [13.5, 0.98, 1, 11.2], [15, 1, 1, 11]], n = 28, pos = [], idx = [];
    rings.forEach(([z, a, b, c]) => { for (let i = 0; i <= n; i++) { const t = i / n * Math.PI * 2; pos.push(u + 7.2 * a * Math.cos(t), z, -(c + 10 * b * Math.sin(t))); } });
    for (let j = 0; j < rings.length - 1; j++) for (let i = 0; i < n; i++) { const q = j * (n + 1) + i; idx.push(q, q + 1, q + n + 2, q, q + n + 2, q + n + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); F.geom('ceramic', g);
    F.box('ceramic', u - 6.6, u + 6.6, 7, 15, 18, D + 0.1, { r: 1 });
    const lid = Array.from({ length: 40 }, (_, i) => { const t = i / 40 * Math.PI * 2, s = Math.sin(t); return [u + 7.4 * Math.cos(t) * (s > 0 ? 1 : 1), 11 + 10.2 * (s > 0 ? Math.min(s, 0.82) : s)]; });
    planSlab(F, 'ceramic', lid, 15.2, 15.7); planSlab(F, 'ceramic', lid.map(([a, b]) => [u + (a - u) * 0.98, 11 + (b - 11) * 0.98]), 15.95, 16.7);
  },
  ledge(F, it, k) { const W = it.w, H = it.h, D = it.d; F.panel('marbleTile', 0, W, 0, H - 1, 0); const s = (u, a, b) => { const p = F.p(u, 0, a), U = F.p(u, 0, b).sub(p); k.lmRect('marbleTile', p, U, F.p(u, H - 1, a).sub(p)); }; s(0, D, 0); s(W, 0, D); slab(F, 'granite', -0.3, W + 0.3, H - 1, H, -0.4, D); const u = W / 2; F.box('steel', u - 3.2, u + 3.2, 33.5, 38, -0.35, 0, { r: 0.1 }); F.box('plate', u - 2.6, u - 0.1, 34.1, 37.4, -0.5, -0.3); F.box('plate', u + 0.1, u + 2.6, 34.1, 37.4, -0.5, -0.3); const j = W - 4; F.box('steel', j - 0.8, j + 0.8, 24, 26.6, -1.4, 0, { r: 0.2 }); F.cyl('steel', j, 27.6, -1.6, 0.5, 4, 'y'); F.tube('steel', [[j, 25.6, -1.6], [j - 0.8, 17, -2.4], [j - 1.8, 11, -1.8], [j - 2.4, 17, -1.2], [j - 1.2, 24, -1]], 0.24, { n: 30 }); },
  glass(F, it, k) { // fixed pane beside the cistern ledge, sliding door hung from a steel rail (model-flat photo 11)
    const W = it.w, H = it.h, n = it.details.door === 'N', lap = 1.5, mid = n ? W * 0.52 : W * 0.48, [f0, f1] = n ? [mid - lap, W] : [0, mid + lap], [s0, s1] = n ? [0.4, mid + lap] : [mid - lap, W - 0.4], pane = (a, b, d, x) => F.box('glass', a, b, 0.6, H - 1, d, d + 0.35, { r: 0, seg: 99, ...x }), edge = (u, d, x) => F.box('frosted', u - 0.18, u + 0.18, 0.6, H - 1, d - 0.05, d + 0.4, { r: 0, ...x });
    F.cyl('steel', W / 2, H, 0.9, 0.5, W, 'x', { seg: 16 }); for (const u of [0.35, W - 0.35]) F.cyl('steel', u, H, 0.9, 1, 0.7, 'x', { seg: 16 }); F.box('steel', f0, f1, 0, 0.6, 0.1, 0.65, {});
    pane(f0, f1, 0.2); edge(n ? f0 : f1, 0.2); for (const z of [14, H - 14]) { const w = n ? W : 0; F.box('steel', Math.min(w, n ? w - 1.6 : 1.6), Math.max(w, n ? w - 1.6 : 1.6), z - 0.9, z + 0.9, 0.05, 0.7, {}); } for (const u of [f0 + 5, f1 - 5]) F.box('steel', u - 0.5, u + 0.5, H - 3, H + 0.2, 0, 0.6, {});
    const part = F.slide(s0, s1, 0.6, H, (n ? 1 : -1) * (s1 - s0 - 3.4), { along: 'u', d: 1.4, th: 0.5, label: 'shower door' }), P = { part }; k.proxies[k.proxies.length - 1].door = true; pane(s0, s1, 1.4, P); edge(s0 + 0.18, 1.4, P); edge(s1 - 0.18, 1.4, P);
    for (const u of [s0 + 5, s1 - 5]) { F.box('steel', u - 0.55, u + 0.55, H - 3.4, H + 0.9, 1.35, 1.85, P); F.cyl('steel', u, H + 0.75, 1.1, 0.75, 0.5, 'z', { part, seg: 18 }); }
    const hu = n ? s0 + 3 : s1 - 3; for (const d of [-0.5, 2.6]) F.box('steel', hu - 0.35, hu + 0.35, 34, 44, d + (d < 0 ? 0.2 : 0), d + (d < 0 ? 0.75 : 0.5), { part, r: 0.15 }); for (const z of [35, 43]) F.cyl('steel', hu, z, 1.4, 0.25, 2.8, 'z', { part, seg: 10 });
    const box = (a, b, x) => { const p = F.p(a, 0, 0), q = F.p(b, 0, 1.6); k.collide(p.x / M, p.z / M, q.x / M, q.z / M, { item: it.id, ...x }); }; box(f0, f1); box(s0, s1, { part });
  },
  curtain(F, it) { // drapes at both ends, sheer between
    const W = it.w, z0 = it.elevation, H = it.h, D = it.d, y = z0 + H; F.cyl('darkSteel', W / 2, y + 0.4, D / 2, 0.5, W, 'x');
    const drape = (mat, u0, u1, amp, wl, d) => { const n = Math.round((u1 - u0) / wl * 10), m = 7, pos = [], nor = [], uv = [], idx = []; for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) { const u = u0 + (u1 - u0) * i / n, ph = u / wl * Math.PI * 2, wob = Math.sin(u * 0.13 + j * 0.35) * 0.35, a = amp * (0.75 + 0.35 * j / m); const dd = d + a * Math.sin(ph) + wob, sl = a * Math.cos(ph) * Math.PI * 2 / wl, l = Math.hypot(1, sl); pos.push(u, z0 + H * (1 - j / m), -dd); nor.push(sl / l, 0, 1 / l); uv.push(u * M * 1.6, j * 0.4); if (i < n && j < m) { const q = j * (n + 1) + i; idx.push(q, q + n + 1, q + 1, q + 1, q + n + 1, q + n + 2); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); F.geom(mat, g); };
    drape('drape', 0, 19, 1.35, 3.6, D / 2 - 1.2); drape('drape', W - 19, W, 1.35, 3.6, D / 2 - 1.2); drape('sheer', 14, W - 14, 0.8, 4.4, D / 2 + 1.4);
  },
  appliance() {}, light(F, it) { const u = it.w / 2, z = it.elevation + it.h / 2; F.cyl('upvc', u, z, -0.9, 3.4, 2, 'z', { seg: 32 }); F.cyl('lamp', u, z, -1.95, 3, 0.12, 'z', { seg: 32 }); },
};
const showerSet = (u0) => (F, it, k) => { // rain head, hand shower and mixer on the item's back wall
  const u = u0 ?? it.w / 2, d = it.d; F.cyl('steel', u, 60, d - 2, 0.42, 48, 'y'); F.tube('steel', [[u, 83, d - 2], [u, 86, d - 3], [u, 86.6, d - 8], [u, 86, d - 13], [u, 84.5, d - 13.6]], 0.42, { n: 24 }); F.cyl('steel', u, 84, d - 13.6, 4.6, 0.5, 'y', { seg: 32 });
  F.cyl('steel', u, 37, d - 2.2, 1.1, 9, 'x'); for (const s of [-5, 5]) F.cyl('steel', u + s, 37, d - 2.2, 1.35, 1.8, 'x'); F.cyl('steel', u + 1.8, 68, d - 3.4, 0.5, 7, 'y'); F.cyl('steel', u + 1.8, 72, d - 4.6, 1.9, 0.7, 'z', { seg: 20 });
  F.tube('steel', [[u + 1.8, 65, d - 3.2], [u + 4.6, 48, d - 3], [u + 5, 30, d - 3], [u + 2.6, 24, d - 3], [u + 0.6, 30, d - 3]], 0.3, { n: 40 }); F.cyl('steel', u + 6, 20, d - 1.4, 0.6, 2.4, 'z');
};
const plug = (x, y, z, f) => [x, y, z, f];

// ---- sofa: cushions swept along a curved L
function sweep(k, mat, path, prof, o = {}) { // path [x,y] plan; prof [r,z], r = distance to the left of travel
  const n = path.length, m = prof.length, pos = [], idx = [], cr = prof.reduce((s, p) => s + p[0], 0) / m, cz = prof.reduce((s, p) => s + p[1], 0) / m;
  let len = 0; const L = path.map((p, i) => (len += i ? Math.hypot(p[0] - path[i - 1][0], p[1] - path[i - 1][1]) : 0)), uv = [];
  let pl = 0; const Pl = prof.map((p, i) => (pl += i ? Math.hypot(p[0] - prof[i - 1][0], p[1] - prof[i - 1][1]) : 0));
  for (let i = 0; i < n; i++) {
    const a = path[Math.max(0, i - 1)], b = path[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = (b[1] - a[1]) / l, ny = -(b[0] - a[0]) / l;
    const e = Math.min(L[i], len - L[i]), R = o.end ?? 2, s = e >= R ? 1 : 1 - (1 - Math.sqrt(1 - (1 - e / R) ** 2)) * (o.pinch ?? 0.22);
    for (let j = 0; j <= m; j++) { const p = prof[j % m], r = cr + (p[0] - cr) * s, z = cz + (p[1] - cz) * s; pos.push(path[i][0] + nx * r, z, path[i][1] + ny * r); uv.push(L[i] * M, Pl[j % m] * M); if (i < n - 1 && j < m) { const q = i * (m + 1) + j; idx.push(q, q + 1, q + m + 2, q, q + m + 2, q + m + 1); } }
  }
  for (const i of [0, n - 1]) { const c = pos.length / 3; let x = 0, z = 0, y = 0; for (let j = 0; j < m; j++) { const q = (i * (m + 1) + j) * 3; x += pos[q]; z += pos[q + 1]; y += pos[q + 2]; } pos.push(x / m, z / m, y / m); uv.push(0, 0); for (let j = 0; j < m; j++) { const q = i * (m + 1) + j; if (i) idx.push(c, q, q + 1); else idx.push(c, q + 1, q); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  // make sure it faces outwards
  const P = g.attributes.position, N = g.attributes.normal; let s = 0; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const q = i * (m + 1) + j, c = i * (m + 1); let cx = 0, cy = 0, czz = 0; for (let t = 0; t < m; t++) { cx += P.getX(c + t) / m; cy += P.getY(c + t) / m; czz += P.getZ(c + t) / m; } s += (P.getX(q) - cx) * N.getX(q) + (P.getY(q) - cy) * N.getY(q) + (P.getZ(q) - czz) * N.getZ(q); }
  if (s < 0) { const I = g.index.array; for (let i = 0; i < I.length; i += 3) { const t = I[i]; I[i] = I[i + 1]; I[i + 1] = t; } for (let i = 0; i < N.array.length; i++) N.array[i] *= -1; }
  world(k).geom(mat, g);
}
const rprof = (r0, r1, z0, z1, rad) => rrect(r0, r1, z0, z1, rad, 5);
function sofa(F, it, k) {
  // back line runs along the N wall, round the NW corner, then south along the W side
  const x1 = 190, x0 = 95, y0 = 154, y1 = 222, R = 44, back = []; const push = (x, y) => back.push([x, y]);
  for (let x = x1; x > x0 + R; x -= 3) push(x, y0); for (let i = 0; i <= 14; i++) { const a = i / 14 * Math.PI / 2; push(x0 + R - R * Math.sin(a), y0 + R - R * Math.cos(a)); } for (let y = y0 + R + 3; y <= y1; y += 3) push(x0, y);
  const cut = (a, b) => { const L = [0]; for (let i = 1; i < back.length; i++) L.push(L[i - 1] + Math.hypot(back[i][0] - back[i - 1][0], back[i][1] - back[i - 1][1])); const T = L[L.length - 1], at = (s) => { let i = 1; while (i < L.length - 1 && L[i] < s) i++; const t = (s - L[i - 1]) / (L[i] - L[i - 1]); return [back[i - 1][0] + (back[i][0] - back[i - 1][0]) * t, back[i - 1][1] + (back[i][1] - back[i - 1][1]) * t]; }; const n = Math.max(8, Math.round((b - a) * T / 2.4)), out = []; for (let i = 0; i <= n; i++) { let t = i / n; t = t < 0.12 ? t * t / 0.12 : t > 0.88 ? 1 - (1 - t) ** 2 / 0.12 : t; out.push(at((a + (b - a) * t) * T)); } return out; };
  const sgn = 1; // seat lies to the room side of the back line
  const pr = (a, b, z0, z1, r) => rprof(Math.min(sgn * a, sgn * b), Math.max(sgn * a, sgn * b), z0, z1, r);
  sweep(k, 'sofa', cut(0.02, 0.98), pr(1, 34, 2.4, 10.5, 1.2), { end: 1, pinch: 0.05 }); // plinth
  sweep(k, 'sofa', cut(0.02, 0.98), pr(0, 8, 9, 30, 3), { end: 1, pinch: 0.05 }); // back frame
  const c = [0.065, 0.265, 0.44, 0.62, 0.78, 0.935];
  for (let i = 0; i < 5; i++) { sweep(k, 'sofa', cut(c[i] + 0.001, c[i + 1] - 0.001), pr(8, 35, 10.5, 18, 2.6), { end: 2.2, pinch: 0.12 }); sweep(k, 'sofa', cut(c[i] + 0.002, c[i + 1] - 0.002), pr(5.5, 13, 17.4, 33.5, 3.2), { end: 3, pinch: 0.22 }); }
  const arm = (x, y, f) => { const A = k.frame(x, y, f); A.soft('sofa', -3.5, 3.5, 2.4, 20, 0, 35, 1.4); A.cyl('sofa', 0, 20.6, 17.4, 4.5, 34.4, 'z', { seg: 24 }); A.cyl('sofa', 0, 20.6, -0.1, 3.6, 0.9, 'z', { seg: 24 }); };
  arm(188.5, 189, 'S'); arm(130, 222, 'E');
  const cu = (x, y, z, ry, m, s = 16, rx = -0.35) => k.frame(x, y, 'S').sub(0, z, 0, ry, rx).soft(m, -s / 2, s / 2, -s / 2, s / 2, -2.2, 2.2, 1.6, { puffz: 2.2, n: 8 });
  cu(174, 171, 25.4, -0.2, 'cushion'); cu(158, 171, 25.4, 0.12, 'linen', 15); cu(118, 174, 25.4, 0.8, 'cushion'); cu(113, 205, 25.4, 1.5, 'linen', 15);
  for (const [x, y] of [[184, 158], [184, 184], [99, 214], [126, 214], [104, 166]]) wbox(k, 'woodDark', x - 1, x + 1, y - 1, y + 1, 0, 2.6);
}
const ITEM = {
  // ---------------- foyer
  foy_bench(F, it) { const W = it.w, D = it.d, H = it.h; F.box('wood', 0, W, 0, 3.9, 0.5, D, { skip: 'BK', grain: 'h' }); carcass(F, 0, W, 3.9, H - 3, D, {}); row(F, 0, W, 3.9, H - 3, 2, { lip: H - 3.8, lip2: 4.6 }); F.box('wood', 0, W, H - 3, H - 2.2, -0.2, D, { grain: 'h' }); F.soft('tan', 0.3, W - 0.3, H - 2.2, H, 0, D - 0.3, 0.9, { n: 6, puff: 0.35 }); },
  foy_shoerack(F, it) {
    const W = it.w, D = it.d, H = it.h; F.box('wood', 0, W, 0, 3.9, 0.5, D, { skip: 'BK', grain: 'h' }); F.box('wood', 0, W, H - 1, H, -0.3, D, { grain: 'h' });
    carcass(F, 0, W, 3.9, H - 1, D, { div: [W / 2], shelves: [10.2, 16.5, 22.8, 28.6] }); for (const i of [0, 1]) { const u = i * W / 2; drawer(F, u, u + W / 2, H - 7, H - 1, D, { mat: 'wood', grain: 'h' }); const m = u + W / 4; shutter(F, u, m, 3.9, H - 7, 'L', { lip: H - 7.8, lip2: 4.6 }); shutter(F, m, u + W / 2, 3.9, H - 7, 'R', { lip: H - 7.8, lip2: 4.6 }); }
  },
  foy_tallunit(F, it) { // N-facing tall unit, front in line with the shoe rack; the box is 15.0 deep, the rest is closed up to the pooja unit
    const W = it.w, D = it.d, H = it.h, B = 15; F.box('cream', W, W + 0.06, 0, H, 0.8, D, { r: 0 }); /* living side: one plain panel from the shutter to the pooja unit, down to the floor (living_dining_8) */ F.box('wood', 0, W, 0, 3.9, 0.8, D, { skip: 'BK', grain: 'h' }); carcass(F, 0, W, 3.9, H, B, { mat: 'cream', inside: 'carcass', shelves: [36.6, 58.8] }); F.box('cream', 0, W, 3.9, H, B, D, { skip: 'FK' }); shutter(F, 0, W, 3.9, H, 'R', {}); // hinged on the living room side, opens from the shoe rack side
  },
  foy_mirror(F, it, k) { const u = it.w / 2, z = it.elevation + it.h / 2, R = it.w / 2; const g = new THREE.TorusGeometry(9.6, 1.7, 10, 48); F.geom('terracotta', g, { at: [u, z, -0.3] }); for (const [r, t] of [[8, 0.35], [11.4, 0.3]]) F.geom('gold', new THREE.TorusGeometry(r, t, 6, 48), { at: [u, z, -0.8] }); for (let i = 0; i < 72; i++) { const a = i / 72 * Math.PI * 2, l = i % 2 ? R : R - 1.6, S = F.sub(u, z, -0.2, 0, 0, a); S.box('gold', 11, l, -0.12, 0.12, -0.15, 0.15, { r: 0, seg: 30 }); } const c = Array.from({ length: 40 }, (_, i) => [u + 8 * Math.cos(i / 40 * 6.28319), z + 8 * Math.sin(i / 40 * 6.28319)]); plate(F, 'mirror', c, 0, 0.1); k.mirrors.push({ F, outline: c, d: -0.02, room: it.room, layer: it.layer }); },
  foy_texturepaint(F, it) { const Z = DROP_Z, z0 = 21, W = it.w, pts = [[0, z0]]; const w = (t) => 17 + 11 * Math.sin(t * 6.6 + 4.9) * (0.6 + 0.6 * t) - 4 * (1 - t); for (let i = 0; i <= 40; i++) { const t = i / 40; pts.push([Math.max(4, Math.min(W, w(t))), z0 + t * (Z - z0)]); } pts.push([0, Z]); organic(F, 'terracotta', pts); },
  foy_decor(F, it, k) { const W = k.frame(0, 0, 'S'); spiky(k, 386, 205, 36, 13, 'black', 'leafDark'); W.cyl('black', 377, 37.6, -205, 1.5, 3.2, 'y'); for (const a of [-0.25, 0, 0.3]) W.sub(377, 39, -205, 0, 0, a).cyl('stem', 0, 3, 0, 0.09, 6.5, 'y', { seg: 5 }); },
  // ---------------- living
  liv_tvwallpaper(F, it) { F.panel('wallpaper', 0, it.w, it.elevation, DROP_Z, 0); },
  liv_tvconsole(F, it) { // floating console, rounded at the passage end (left when facing it)
    const W = it.w, D = it.d, zb = it.elevation, T = zb + it.h, R = 9, body = [[W, 0.8], [W, D], [0, D], [0, R]]; for (let i = 1; i <= 10; i++) { const a = i / 10 * Math.PI / 2; body.push([R - R * Math.cos(a), R - (R - 0.8) * Math.sin(a)]); }
    const cap = body.map(([u, d]) => [u, d]); planSlab(F, 'coffee', [[R, 0.8], ...cap.filter(([u]) => u <= R + 0.01), [R, D]].filter((p, i, A) => !i || Math.hypot(p[0] - A[i - 1][0], p[1] - A[i - 1][1]) > 0.05), zb + 0.1, T - 1.3);
    carcass(F, R, W, zb, T - 1.2, D, { mat: 'coffee', inside: 'linenBeige', div: [R + (W - R) / 4, R + (W - R) / 2, R + (W - R) * 3 / 4] });
    const top = [[W, -0.4], [W, D], [-0.3, D], [-0.3, R]]; for (let i = 1; i <= 10; i++) { const a = i / 10 * Math.PI / 2; top.push([R - (R + 0.3) * Math.cos(a), R - (R + 0.4) * Math.sin(a)]); } planSlab(F, 'wood', top, T - 1.2, T);
    const w = (W - R) / 4; for (let i = 0; i < 4; i++) { // outer two are drawers, middle two drop down and have a clear glass centre
      const u = R + i * w, glass = i === 1 || i === 2, z1 = T - 1.3, out = rrect(u + 2.6, u + w - 2.6, zb + 1.8, T - 4, 2), inn = rrect(u + 3.1, u + w - 3.1, zb + 2.3, T - 4.5, 1.6);
      const part = glass ? F.flap(u, u + w, zb, z1, { label: 'flap' }) : drawer(F, u, u + w, zb, z1, D - 0.6, { mat: 'coffee', inside: 'linenBeige' });
      if (glass) { plate(F, 'coffee', rrect(u + 0.06, u + w - 0.06, zb + 0.05, z1 - 0.05, 0.05, 1), 0, 0.75, { part, innerF: 'K', hole: inn }); F.geom('panelGlass', new THREE.ShapeGeometry(shape(inn)), { at: [0, 0, -0.08], part }); const back = new THREE.ShapeGeometry(shape(inn)); back.rotateY(Math.PI); back.translate(2 * u + w, 0, 0); F.geom('panelGlass', back, { at: [0, 0, 0.12], part }); }
      plate(F, 'coffee', out, -0.25, 0.25, { part, hole: inn }); lip(F, u + w / 2, T - 2.2, part, 5);
    } },
  liv_displaycolumn(F, it, k) { const z = it.elevation, H = it.h, W = it.w, D = it.d; carcass(F, 0, W, z, z + H, D, { mat: 'wood', d0: 0.5, closed: false, shelves: [1, 2, 3, 4].map((i) => z + i * (H / 5)) }); const door = F.hinge(0, W, z, z + H, 'L', { label: 'glass door', th: 0.4 }); F.box('glass', 0.08, W - 0.08, z + 0.1, z + H - 0.1, 0, 0.3, { part: door, r: 0, seg: 99 }); for (const c of [0.95, H * 0.335, H * 0.66, H - 0.95]) F.box('clamp', 0.75, 1.9, z + c - 0.83, z + c + 0.83, -0.12, 0.42, { part: door }); /* sizes from the interior team's corrected view */ F.box('led', 0.75, 1.1, z + 1, z + H - 1, D - 1, D - 0.5, { r: 0 }); for (let i = 0; i < 5; i++) k.lights.push({ kind: 'cove', layer: 'builtin', p: F.p(1.3, z + (i + 0.5) * H / 5, D - 0.9), area: 0.004, n: F.p(1, 0, -0.5).sub(F.p(0, 0, 0)).normalize(), col: [1, 0.74, 0.4], pow: 90 }); },
  liv_shelf_upper: (F, it) => F.box('wood', 0, it.w, it.elevation, it.elevation + it.h, 0, it.d, { grain: 'h' }), liv_shelf_lower: (F, it) => F.box('wood', 0, it.w, it.elevation, it.elevation + it.h, 0, it.d, { grain: 'h' }),
  liv_tv(F, it) { const z = it.elevation, W = it.w, H = it.h; F.box('black', 0, W, z, z + H, 0.2, it.d, { r: 0.15 }); F.box('blackGlass', 0.35, W - 0.35, z + 0.5, z + H - 0.35, 0.12, 0.22, { r: 0, skip: 'K' }); },
  liv_archwall(F, it) { const W = it.w, H = it.h, r = W * 0.44, p = [[0, 4], [W, 4]], c = rrect(0, W, 4, H, [r, r, 0.01, 0.01], 14).slice(0, 30); organic(F, 'terracotta', [...c, [0, 4], [W, 4]]); F.cyl('upvc', W / 2, H - 3, -0.6, 2.6, 1.2, 'z', { seg: 28 }); },
  liv_archart(F, it) { const W = it.w, z = it.elevation, H = it.h; let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let u = 1; u < W - 1; u += 1.25) { const e = 1 - Math.abs(u / W * 2 - 1) * 0.6, h = (0.35 + 0.65 * r()) * H * e, c = z + H / 2 + (r() - 0.5) * 3; F.box(r() > 0.25 ? 'gold' : 'black', u - 0.45, u + 0.45, c - h / 2, c + h / 2, -0.6 - r(), 0.4, { r: 0.05 }); } F.box('gold', 0, W, z + H / 2 - 0.25, z + H / 2 + 0.25, 0, 0.6); },
  liv_sofaart(F, it) { const W = it.w, z = it.elevation, H = it.h; F.box('black', 0, W, z, z + H, 0, it.d - 0.1, { skip: 'K' }); F.box('painting', 1, W - 1, z + 1, z + H - 1, -0.06, 0.1, { r: 0, uvfit: true, skip: 'KLRTB' }); },
  liv_sofa_body: sofa, liv_sofa_chaise() {},
  liv_rug: (F, it) => F.box('rug', 0, it.w, 0.02, it.h, 0, it.d, { uvfit: true, r: 0.1, seg: 8 }),
  liv_coffee1: (F, it) => coffee(F, it), liv_coffee2: (F, it) => coffee(F, it),
  liv_plant_sofa: (F, it, k) => { pot(k, it.x, it.y, 0, 7.5, 14, 'black'); palm(k, it.x, it.y, 13, 52, 30); },
  liv_plant_arch: (F, it, k) => { pot(k, it.x, it.y, 0, 6.5, 13, 'concrete'); tree(k, it.x, it.y, 12, 48, 15); },
  liv_decor(F, it, k) {
    const W = world(k), cx = 172.5, cy = 283.2, step = 66.2 / 5, z = (i) => 20 + i * step + 0.75; // display column, bottom to top
    W.lathe('ceramic', [[0, 0], [2.9, 0.1], [3.3, 2], [2.9, 4.4], [1.6, 5.6], [0, 6]], cx, z(0), -cy); W.ball('ceramic', cx - 1.6, z(0) + 6.4, -cy, 1.8); for (const a of [-0.5, 0.35]) W.sub(cx - 1.8 + a, z(0) + 7.4, -cy, 0, 0, a * 0.5).ball('ceramic', 0, 2, 0, 0.62, { s: [1, 3.2, 0.7] }); W.ball('ceramic', cx + 2.7, z(0) + 2, -cy, 0.9);
    for (const [dx, h] of [[-2.8, 4.2], [0.4, 3.6], [3.2, 3.9]]) { W.lathe('wood', [[0, 0], [1.2, 0], [1.4, 2.2], [0, 2.2]], cx + dx, z(1), -cy); spiky(k, cx + dx, cy, z(1) + 1.8, h, null, 'leaf', 9); }
    W.lathe('ceramic', [[0, 0], [2, 0], [2.6, 1.8], [2.4, 3.4], [1.5, 4.2], [1.7, 4.7], [0, 4.7]], cx, z(2), -cy); spiky(k, cx, cy, z(2) + 4.4, 6.5, null, 'leafDark', 14);
    W.lathe('ceramic', [[0, 0], [1.9, 0], [2.5, 2], [2, 4.2], [1.2, 5.2], [1.4, 5.8], [0, 5.8]], cx, z(4), -cy); vaseFlowers(k, cx, cy, z(4) + 5.6, 5);
    trailing(k, 92, 285.5, 80.5); W.lathe('black', [[0, 0], [2.7, 0], [2.7, 6], [2.2, 6.2], [0, 6.2]], 82, 20, -282.5); pampas(k, 82, 282.5, 25.6, 18);
  },
  liv_pooja(F, it, k) {
    const W = it.w, D = it.d, H = it.h; F.box('wood', 0, 0.75, 0, H, 0, D); F.box('wood', W - 0.75, W, 0, H, 0, D); F.box('wood', 0.75, W - 0.75, H - 0.75, H, 0, D, { grain: 'h' }); F.box('wood', 0.75, W - 0.75, 24.3, 25.6, 0.05, D, { grain: 'h' }); F.box('carcass', 0.75, W - 0.75, 0, H - 0.75, D - 0.5, D, {}); F.box('wood', 0.75, W - 0.75, 0, 3.9, D - 0.8, D - 0.5, { grain: 'h' });
    for (const [w, i] of [[30.6, 0], [24.6, 1], [18.6, 2]]) F.box('wood', (W - w) / 2, (W + w) / 2, H + i * 2.4, H + (i + 1) * 2.4, 0.4 + i * 1.6, D - i * 1.6, { grain: 'h' });
    drawer(F, 0.8, W - 0.8, 25.7, 34.2, D, { lip: true }); F.box('carcass', 0.75, W - 0.75, 34.3, 36.6, 0.6, D - 0.5, {});
    for (const s of [0, 1]) for (const z of [52, 67.5]) { const a = s ? W - 7.8 : 0.75; F.box('carcass', a, a + 7, z, z + 0.7, D - 7, D - 0.5, {}); }
    F.box('carcass', 0.76, 0.95, 36.6, H - 0.8, 1, D - 0.5, { r: 0 }); F.box('carcass', W - 0.95, W - 0.76, 36.6, H - 0.8, 1, D - 0.5, { r: 0 });
    F.box('carcass', 0.8, W - 0.8, H - 3.2, H - 0.8, 0.2, 2.4); const p = F.roll(0.9, W - 0.9, 36.8, H - 3.1, { d: 0.5, label: 'blind' }); F.box('blind', 1, W - 1, 36.8, H - 3.1, 0.6, 0.75, { part: p, uvfit: true, r: 0 });
    for (const u of [8, W - 8]) { F.cyl('lamp', u, H - 0.85, 8, 1, 0.1, 'y'); k.lights.push({ kind: 'down', layer: 'builtin', p: F.p(u, H - 1.2, 8), area: 0.003, n: new THREE.Vector3(0, -1, 0), col: [1, 0.82, 0.6], pow: 60 }); }
    { // two-shutter cabinet that the sit-out bench slides over
      const C = F.sub(0, 0, 2.6), a = (W - 24) / 2, b = W - a, d = D - 3.2; C.box('wood', a, b, 0, 3.9, 0.3, d, { grain: 'h' }); carcass(C, a, b, 3.9, 21, d, { shelves: [12.5], div: [W / 2] }); shutter(C, a, W / 2, 3.9, 21, 'L', { lip: 20.2 }); shutter(C, W / 2, b, 3.9, 21, 'R', { lip: 20.2 }); }
  },
  liv_stool_outer: (F, it) => stool(F, it),
  din_breakfast_top(F, it, k) { // notched round the stub wall, rounded free end; plan coordinates
    const p = [[312, 349.3], [312, 293]], R = 9.05; for (let i = 0; i <= 14; i++) { const a = Math.PI + i / 14 * Math.PI; p.push([321.05 + R * Math.cos(a), 293 + R * Math.sin(a)]); } p.push([330.1, 325.2], [321.9, 325.2], [321.9, 349.3]);
    planSlab(world(k), 'granite', p.map(([x, y]) => [x, -y]).reverse(), 32, 33.5); const C = world(k); C.box('clamp', 314.5, 319.5, 30.2, 32, -349.2, -348.9); C.box('clamp', 314.5, 319.5, 31.75, 32, -349.2, -345); // wall clamp under the far end
  },
  din_breakfast_post(F, it) { F.cyl('black', it.w / 2, it.h / 2, it.d / 2, 1.2, it.h, 'y', { seg: 20 }); F.cyl('black', it.w / 2, 0.2, it.d / 2, 3, 0.4, 'y', { seg: 24 }); F.cyl('clamp', it.w / 2, it.h - 0.2, it.d / 2, 3, 0.4, 'y', { seg: 24 }); F.cyl('clamp', it.w / 2, it.h - 1, it.d / 2, 1.5, 1.4, 'y', { seg: 24 }); },
  din_vase(F, it, k) { const W = world(k), x = 317, y = 340; W.lathe('frosted', [[0, 0], [1.6, 0], [2, 3], [1.3, 6.4], [1.5, 7.2]], x, 33.5, -y); spiky(k, x, y, 38, 10, null, 'leafDark', 16); },
  // ---------------- kitchen
  kit_counter_hob: (F, it) => slab(F, 'granite', 0, it.w, 32, 33.4, -0.2, it.d), kit_counter_sink: (F, it, k) => sinkCounter(F, it, k, 'kit_sink', 32, 33.4, 0, 0.7), kit_counter_fridgewall: (F, it) => slab(F, 'granite', 0, it.w, 32, 33.4, 0, it.d),
  kit_base_left: kitchenBase([[22, 'blind'], [12.8, 'x', 'R'], [18, 'cylinder', 'L']]), kit_base_right: kitchenBase([[19.8, 'x', 'R']]), kit_sink_base: kitchenBase([[20.3, 'x', 'L'], [20.3, 'x', 'R']], { clear: true }),
  kit_base_fridgewall(F, it, k) { kitchenBase([[11.65, 'x', 'L'], [11.65, 'x', 'R']])(F, it); F.box('kcream', 23.35, 25, 3.9, 31.9, 0, 0.75); F.box('kcream', 23.3, 26.4, 0, 3.9, 1.6, 3); wbox(k, 'kcream', 406.9, 409, 322.5, 326.1, 3.9, 31.9); wbox(k, 'kcream', 408.6, 410, 322.4, 327, 0, 3.9); },
  kit_drawers_hob(F, it) { const W = it.w, D = it.d, H = it.h; F.box('kcream', 0, W, 0, 3.9, 1.6, D, { skip: 'BK' }); carcass(F, 0, W, 3.9, H, D, {}); let z = 3.9; for (const h of [16.1, 6, 6]) { drawer(F, 0, W, z, z + h, D, { mat: 'kcream', profile: true }); z += h; } },
  kit_sink(F, it) { const W = it.w, D = it.d; steelSink(F, W, D, 33.4, [[W - 24.6, W - 13.6, 1.4, D - 1.8], [W - 12.6, W - 1.6, 1.4, D - 1.8]], 7.4); for (let u = 1.4; u < W - 25.6; u += 1.1) F.box('steel', u, u + 0.45, 33.5, 33.66, 2, D - 2.4, { r: 0.05 }); gooseneck(F, W - 13.1, 33.4, D + 1.3); },
  kit_hob(F, it) { const W = it.w, D = it.d, z = 33.4; F.box('blackGlass', -4.75, W + 4.75, z, z + 0.3, 0, D, { r: 0.08 }); for (const [u, d, r] of [[1.5, 5.5, 1.9], [1.5, 13.5, 1.4], [W - 1.5, 5.5, 1.4], [W - 1.5, 13.5, 1.9]]) { F.cyl('darkSteel', u, z + 0.6, d, r, 0.6, 'y', { seg: 20 }); F.cyl('black', u, z + 1, d, r * 0.72, 0.4, 'y', { seg: 20 }); for (let i = 0; i < 4; i++) { const S = F.sub(u, z + 1.4, d, i * Math.PI / 2 + 0.4); S.box('black', 0.9, 3.4, -0.15, 0.15, -0.18, 0.18, { r: 0.04 }); } } for (let i = 0; i < 5; i++) F.cyl('steel', W / 2 - 5 + i * 2.5, z + 0.7, 1.3, 0.6, 0.8, 'y'); },
  kit_chimney(F, it) { const W = it.w, u = W / 2, D = it.d; F.box('steel', u - 6, u + 6, 80, 85, D - 10, D, { skip: 'KT' }); const S = F.sub(u, 72, D - 8.5, 0, -0.42); S.box('blackGlass', -15.5, 15.5, -10, 11, -1.2, 0.2, { r: 0.1 }); S.box('darkSteel', -15, 15, -9.4, 9, 0.2, 5, { r: 0.1 }); F.box('darkSteel', u - 15, u + 15, 62.4, 65, 3.5, D - 0.2, {}); },
  kit_overhead_left(F, it) { const W = it.w, D = it.d, z = it.elevation, t = z + it.h, g = W - 14.9; carcass(F, 0, g, z, t, D, { shelves: [z + 11.7], div: [22.7] }); F.box('ivory', 0.02, 12.6, z, t, 0.05, 0.75); shutter(F, 12.7, 22.7, z, t, 'L', { mat: 'ivory', ext: 1 }); shutter(F, 22.7, g, z, t, 'R', { mat: 'ivory', ext: 1 }); glassUnit(F, g, W, z, t, D, 'L'); },
  kit_overhead_right(F, it) { const W = it.w, D = it.d, z = it.elevation, t = z + it.h; glassUnit(F, 0, 15, z, t, D, 'R'); carcass(F, 15, W, z, t, D, {}); F.box('black', 16.2, 30, z + 2.2, z + 21.2, 2.4, D - 0.6, { r: 0.6, inner: true }); F.box('blackGlass', 17, 29.2, z + 12.6, z + 20.6, 2.3, 2.5, { r: 0, inner: true }); F.box('darkSteel', 22.4, 23.8, z + 7.5, z + 14, 1.6, 2.4, { inner: true }); F.box('blackGlass', 19, 27.2, z + 4, z + 12, 2.3, 2.5, { r: 0, inner: true }); row(F, 15, W, z, t, 2, { mat: 'ivory', ext: 1 }); },
  kit_overhead_fridgewall(F, it) { const W = it.w, D = it.d, z = it.elevation, t = z + it.h; carcass(F, 0, W, z, t, D, { shelves: [z + 11.7], div: [19.9] }); bays(F, [[19.9, 1, 'L'], [W - 19.9, 1, 'R']], 0, z, t, { mat: 'ivory', ext: 1 }); },
  kit_shelfbox_left: shelfBox, kit_shelfbox_right: shelfBox, kit_dado_hob() {}, kit_dado_sink() {},
  kit_loft_hob: loft([[2, 2], [2, 2], [2, 2], [1, 1, 'R']], { mat: 'ivory' }), kit_loft_fridgewall: loft([[1, 2], [1, 2], [1, 2]], { mat: 'ivory' }),
  kit_tallunit(F, it) { const W = it.w, D = it.d, H = it.h; F.box('kcream', 0, W, 0, 3.9, 1.2, D, { skip: 'BK' }); carcass(F, 0, W, 3.9, 32, D, { shelves: [17.9] }); row(F, 0, W, 3.9, 31.1, 2, { mat: 'kcream' }); F.box('copper', 0, W, 31.2, 32, 0.1, 0.8); carcass(F, 0, W, 32, 48.3, D, { closed: false, d0: 0, mat: 'kcream' }); F.box('copper', 0, W, 48.3, 49.1, 0.1, 0.8); carcass(F, 0, W, 48.3, H, D, { shelves: [66.5] }); row(F, 0, W, 49.2, H, 2, { mat: 'kcream' }); },
  kit_microwave(F, it) { const W = it.w, z = 33.3, H = 11.8; F.box('black', 0, W, z, z + H, 0.3, it.d, { r: 0.2 }); F.box('blackGlass', 0.8, W * 0.7, z + 1, z + H - 1, 0.1, 0.4, { r: 0.05 }); F.box('darkSteel', W * 0.74, W - 0.7, z + 1, z + H - 1, 0.15, 0.4, {}); F.cyl('steel', W * 0.86, z + 3, 0, 1, 0.5, 'z'); F.box('steel', W * 0.7 - 0.5, W * 0.7, z + 2, z + H - 2, -0.7, 0, { r: 0.15 }); },
  kit_fridge(F, it) { const W = it.w, D = it.d, H = it.h; F.box('darkSteel', 0, W, 1.5, H, 2.6, D, { r: 0.4 }); for (const [a, b] of [[2, 44.6], [45.2, H]]) { const p = F.hinge(0, W, a, b, 'L', { label: 'fridge', th: 2.5 }); F.box('darkSteel', 0, W, a, b, 0, 2.5, { part: p, r: 0.35, innerF: 'K' }); } F.box('black', 1, W - 1, 44.6, 45.2, 0.6, 2.6, { r: 0 }); F.box('black', 0.5, W - 0.5, 0, 2, 1.4, D - 1, {}); F.box('steel', W / 2 - 2.4, W / 2 + 2.4, 46.4, 47.2, -0.04, 0.1, { r: 0 }); },
  // ---------------- utility
  utl_sinkbase(F, it) { const W = it.w; legs(F, W, it.d, 4); carcass(F, 0, W, 4, it.h, it.d, { noT: true }); row(F, 0, W, 4, it.h, 2, { mat: 'ivory', knob: it.h - 2.5 }); },
  utl_counter(F, it, k) { sinkCounter(F, it, k, 'utl_sink', 32, 33.2, 0, 0.7, false); F.box('granite', it.w - 0.8, it.w, 33.2, 36.4, 0, it.d); }, utl_sink(F, it) { steelSink(F, it.w, it.d, 33.2, [[1.3, it.w - 1.3, 1.2, it.d - 1.4]], 7); gooseneck(F, it.w / 2, 33.2, it.d + 1.5); },
  utl_wm_platform(F, it) { // wood top over the machine that lifts for loading, with a drop panel at each side
    const W = it.w, D = it.d, z = it.elevation, t = z + it.h; F.box('wood', W - 0.75, W, z, t - 0.8, 0, D); F.box('wood', 0, 0.75, z, t - 0.8, 0, D);
    const part = F._part({ type: 'hinge', pivot: F.p(0, t, D - 0.4), axis: F.p(1, 0, 0).sub(F.p(0, 0, 0)).normalize(), amount: -1.5, open0: 0, label: 'lid' }, 0, W, t - 0.8, t, 0, D - 0.4); F.box('wood', 0.03, W - 0.03, t - 0.4, t, 0, D - 0.4, { part, grain: 'h' }); F.box('carcass', 0.05, W - 0.05, t - 0.78, t - 0.42, 0.05, D - 0.45, { part, innerF: 'B' });
  },
  utl_wm(F, it) { const W = it.w, D = it.d, H = it.h + 4; F.soft('darkSteel', 0, W, 1.2, H, 0, D, 2, { n: 6 }); F.box('blackGlass', 2, W - 2, H - 0.1, H + 0.5, 2.5, D - 5.5, { r: 0.2 }); F.box('black', 2, W - 2, H - 0.2, H + 1.4, D - 5, D - 1, { r: 0.4 }); F.box('black', 1, W - 1, 0, 1.4, 1, D - 1); },
  utl_counter_new(F, it, k) { // one flat top from wall to wall, with an upstand along the walls
    const W = it.w, D = it.d, t = 33.2; sinkCounter(F, it, k, 'utl_sink_new', 32, t, 0, 0.7, false); F.box('granite', 0, W, t, t + 4, D - 0.7, D); F.box('granite', 0, 0.7, t, t + 4, 0, D - 0.7); F.box('granite', W - 0.7, W, t, t + 4, 0, D - 0.7);
  },
  utl_sink_new(F, it) { // u runs north to south; the draining rack sits over the end next to the kitchen wall
    const W = it.w, D = it.d; steelSink(F, W, D, 33.2, [[1.3, W - 1.3, 1.2, D - 1.4]], 7); gooseneck(F, W / 2, 33.2, D + 2.4);
    for (let u = -2.6; u < 8.6; u += 0.85) F.cyl('steel', u, 33.62, D / 2, 0.13, D + 0.6, 'z', { seg: 8 }); for (const d of [0.3, D - 0.3]) F.cyl('steel', 3, 33.62, d, 0.16, 11.6, 'x', { seg: 8 });
  },
  utl_wm_new(F, it) { const { W, D, H } = machine(F, it); F.box('blackGlass', W * 0.42, W * 0.7, H - 4.6, H - 1.6, -0.12, 0, { r: 0.05 }); F.cyl('steel', W * 0.3, H - 3.1, -0.4, 1.1, 0.8, 'z', { seg: 24 }); F.box('plateDark', 1.4, W * 0.22, H - 4.4, H - 1.8, -0.06, 0, { r: 0.03 });
    F.geom('darkSteel', new THREE.TorusGeometry(7.1, 1, 12, 48), { at: [W / 2, H * 0.47, -0.3] }); F.cyl('blackGlass', W / 2, H * 0.47, -0.25, 6.5, 0.6, 'z', { seg: 40 }); F.box('darkSteel', W / 2 + 6.4, W / 2 + 7.8, H * 0.47 - 1.6, H * 0.47 + 1.6, -1.6, -0.9, { r: 0.2 }); },
  utl_dw_new(F, it) { const { W, H } = machine(F, it); F.box('blackGlass', W * 0.3, W * 0.7, H - 4.2, H - 2, -0.12, 0, { r: 0.05 }); F.box('darkSteel', 0.3, W - 0.3, H - 5.7, H - 5.5, -0.03, 0.05, { r: 0 }); F.box('darkSteel', W * 0.3, W * 0.7, H - 7.6, H - 6.2, -0.1, 0.05, { r: 0.05 }); },
  pas_pipebox(F, it, k) { // painted and lit exactly like the passage walls, so it reads as part of the wall
    const W = it.w, z = it.elevation, D = it.d, o = F.p(0, z, D); F.panel('wallCream', 0, W, z, z + it.h, 0); k.lmRect('wallCream', o, F.p(W, z, D).sub(o), F.p(0, z, 0).sub(o));
  },
  utl_wallcab_end(F, it) { const z = it.elevation; carcass(F, 0, it.w, z, z + it.h, it.d, { div: [22.45], shelves: [[z + 11, 0.7, 22.1], [z + 6.7, 22.8, it.w - 0.7]] }); row(F, 0, it.w, z, z + it.h, 2, { mat: 'ivory', ext: 1 }); },
  utl_gasmeter(F, it) { const z = it.elevation, W = it.w, D = it.d; F.box('meter', 0.4, W - 0.4, z + 0.2, z + it.h - 1, 1, D - 1, { r: 0.6 }); F.box('blackGlass', 2, W - 2, z + 4.4, z + 6, 0.9, 1.1, { r: 0 }); F.box('gasYellow', 1.6, W - 1.6, z + 1.4, z + 3.4, 0.92, 1.1, { r: 0 }); for (const u of [2.4, W - 2.4]) F.cyl('gasYellow', u, z + it.h, D / 2, 0.4, 2.6, 'y'); F.tube('gasYellow', [[2.4, z + it.h + 1, D / 2], [2.4, 88, D / 2], [2.4, 90, D - 0.5]], 0.35, { n: 20 }); },
  // ---------------- bathrooms
  cb_vanity: (F, it, k) => vanity([0, 0], [0.3, it.w - 0.3], 11)(F, it, k),
  gb_vanity: (F, it, k) => vanity([0.3, 27.6], [27.6, it.w - 0.3], 13)(F, it, k), // u: south -> north
  mb_vanity: vanity([39.6, 63.7], [0.3, 39.6], 11.1, 3.5), cb_basin: basin, gb_basin: basin, mb_basin: basin,
  cb_mirror: plainMirror, gb_mirror: plainMirror, mb_mirror: plainMirror,
  cb_shower: (F, it, k) => showerSet(12)(k.frame(299, 372, 'S'), { w: 24, d: 16.7 }), gb_shower: (F, it, k) => showerSet(16)(k.frame(351, 131, 'N'), { w: 32, d: 16 }), mb_shower: (F, it, k) => showerSet(20)(k.frame(283, 442.7, 'S'), { w: 40, d: 16 }),
  // ---------------- bedrooms
  // clear heights from guest_bedroom_9/10, master_bedroom_9/10 and kids_bedroom_5, top to bottom
  gbd_wardrobe: wardrobe([[39, 2, '', [12, { h: 38, rod: 1 }, 14.6, { drawer: 36.3 }]], [39, 2, '', [12, { h: 38, rod: 1 }, 14.6, { drawer: 36.3 }]], [19, 1, 'R', [12, { h: 51, rod: 1 }, 14.3]], [38.6, 2, '', [12, { h: 46.4, split: [[15, 15, 15], [15, 15, 15]] }, 18.9]], [19.7, 1, 'L', FIVE, true]], { side: 'L', corner: 'R' }),
  gbd_return: wardrobe([[22, 1, 'R', FIVE, false, true], [19.7, 1, 'R', FIVE]], { open: 'L', fill: 2.8 }),
  gbd_loft: loft([[39, 2], [39, 2], [19, 1, 'R'], [38.6, 2], [19.7, 1, 'R']], { corner: 'R', ext: 21.35 }), gbd_return_loft: loft([[1, 2]], { open: 'L', fill: 3.5 }), gbd_dresser: dresser, gbd_mirror: dressMirror,
  mas_wardrobe: wardrobe([[19.5, 1, 'R', FIVE, true], [39.1, 2, '', [12, { h: 38, rod: 1 }, 15.6, { drawer: 35.9 }]], [18.8, 1, 'R', [12, { h: 38, rod: 1 }, { h: 6.2, drawer: 15.4, lock: 1 }, 9.9, 9.9]]], { side: 'R', corner: 'L' }),
  mas_return: wardrobe([[20.4, 1, 'L', [12, { h: 51, rod: 1 }, 14.3]], [19.2, 1, 'L', FIVE, false, true]], { open: 'R', fill: 2.1 }),
  mas_loft: loft([[19.5, 1, 'L'], [39.1, 2], [18.8, 1, 'R']], { corner: 'L', ext: 21.35 }), mas_return_loft: loft([[1, 2]], { open: 'R', fill: 2.8 }), mas_dresser: dresser, mas_mirror: dressMirror,
  kid_wardrobe: wardrobe([[1, 2, '', KID], [1, 2, '', KID]], { band: 32.2, bar: [37, 49], lock: false }), kid_loft: loft([[1, 2], [1, 2], [1, 2], [1, 2]]),
  kid_side_panel(F, it) { F.box('wood', 0, it.w, it.elevation, it.elevation + it.h, 0, it.d, { r: 0, skip: 'K' }); },
  kid_nook_table(F, it) { const W = it.w, D = it.d, z = it.elevation, t = z + it.h; const R = 4, p = [[W, 0], [W, D], [0, D], [0, R]]; for (let i = 1; i <= 8; i++) { const a = i / 8 * Math.PI / 2; p.push([R - R * Math.cos(a), R - R * Math.sin(a)]); } planSlab(F, 'wood', p, t - 1, t); carcass(F, R, W, z, t - 1, D, { mat: 'wood', inside: 'linenBeige' }); planSlab(F, 'wood', [[R, 0.4], [R, D], [0.2, D], ...p.slice(3).map(([a, b]) => [a + 0.2, b + 0.2])], z, t - 1.1); drawer(F, R, R + (W - R) / 2, z, t - 1.05, D * 0.8, { mat: 'wood', grain: 'h', inside: 'linenBeige' }); drawer(F, R + (W - R) / 2, W, z, t - 1.05, D * 0.8, { mat: 'wood', grain: 'h', inside: 'linenBeige' }); },
  kid_nook_backlight(F, it, k) { const W = it.w; F.panel('wallWhite', 0, W, it.elevation, it.elevation + it.h, 0); F.box('led', 0.5, W - 0.5, it.elevation + it.h - 0.5, it.elevation + it.h - 0.1, -2.4, -1.6, { r: 0 }); k.lights.push({ kind: 'cove', layer: 'builtin', p: F.p(W / 2, it.elevation + it.h - 0.8, -2), area: 0.02, n: new THREE.Vector3(0, -1, 0), col: [1, 0.78, 0.42], pow: 95 }); },
  kid_overhead(F, it) { const W = it.w, D = it.d, z = it.elevation, t = z + it.h, a = 9.8, round = (u0, u1, b, side) => { const part = F.hinge(u0, u1, b, t, side, { label: 'shutter' }); plate(F, 'cream', rrect(u0 + 0.06, u1 - 0.06, b - 0.2, t - 0.05, [0.05, 0.05, 1.4, 1.4]), 0, 0.75, { part, innerF: 'K' }); clamps(F, u0, u1, b, t, side, part); }; carcass(F, 0, a, z, t, D - 1.1, { mat: 'cream', inside: 'linenBeige', shelves: [z + 14] }); /* the door frame runs behind this bay */ round(0, a, z, 'L'); carcass(F, a, W, z, z + 10.4, D, { mat: 'wood', d0: 0, closed: false }); carcass(F, a, W, z + 10.4, t, D, { mat: 'cream', inside: 'linenBeige' }); round(a, (a + W) / 2, z + 10.6, 'L'); round((a + W) / 2, W, z + 10.6, 'R'); },
  kid_laptop(F, it) { const z = 32.85; F.box('darkSteel', 0, 14, z, z + 0.6, 0, 9.6, { r: 0.1 }); F.box('black', 0.8, 13.2, z + 0.58, z + 0.63, 3.6, 8.6, { r: 0 }); const S = F.sub(7, z + 0.6, 9.4, 0, -0.28); S.box('black', -7, 7, 0, 9, -0.05, 0.3, { r: 0.08 }); S.box('laptopScreen', -6.7, 6.7, 0.4, 8.7, -0.08, 0, { r: 0, uvfit: true, skip: 'KLRTB' }); },
  mas_bed: (F, it) => bed(F, it, 'wood'), gbd_bed: (F, it) => bed(F, it, 'wood'), kid_bed: (F, it) => bed(F, it, 'wood'),
};
function bed(F, it, wood) { const W = it.w, D = it.d; F.box(wood, 0, W, 3, 11, 0, D - 3, { grain: 'h' }); F.box('black', 4, W - 4, 0, 3, 4, D - 6); F.soft('linen', 1, W - 1, 11, 21, 0.8, D - 3.2, 2.6, { n: 14, puff: 0.6 }); F.soft('greyFabric', 0, W, 6, 46, D - 3.4, D - 0.1, 1.5, { n: 8 }); F.soft('greyFabric', 0.2, W - 0.2, 13, 22.4, 0.1, 24, 2.2, { n: 10 }); F.soft('linen', 0.5, W - 0.5, 14, 22, 23, 52, 2.4, { n: 12, puff: 0.5 }); for (const u of [4, W / 2 + 2]) { F.sub(u + W / 4 - 3, 25.6, D - 14, 0, -1.05).soft('linen', -14, 14, -9, 9, -3, 3, 2.6, { puffz: 1.6, n: 10 }); } F.sub(W / 2, 27, D - 22, 0, -0.95).soft('cushion', -10, 10, -6, 6, -2, 2, 1.6, { puffz: 1.6 }); }
function coffee(F, it) { const r = it.w / 2, u = r, d = it.d / 2, H = it.h; const g = new THREE.CylinderGeometry(r, r, 0.9, 48, 1); F.geom('marble', g, { at: [u, H - 0.45, d], uvs: 0.8 }); F.geom('wood', new THREE.TorusGeometry(r * 0.86, 0.35, 6, 36).rotateX(Math.PI / 2), { at: [u, H - 1.1, d] }); for (let i = 0; i < 3; i++) { const a = i * 2.094 + 0.5, x = r * 0.72; F.tube('wood', [[u + x * Math.cos(a), H - 1, d + x * Math.sin(a)], [u + x * 0.92 * Math.cos(a), 0.6, d + x * 0.92 * Math.sin(a)]], 0.55, { n: 4 }); F.tube('wood', [[u + x * 0.92 * Math.cos(a), 0.7, d + x * 0.92 * Math.sin(a)], [u, 0.7, d]], 0.45, { n: 4 }); } }
function stool(F, it) { // open in the middle, so only its wood answers to the pointer and the cabinet behind stays reachable
  const W = it.w, D = it.d, H = it.h, boxes = [[0, W, H - 2.4, H, 0, D], [0, 2.2, 0, H - 2.4, 0, D], [W - 2.2, W, 0, H - 2.4, 0, D]], part = F.slide(0, W, 0, H, 24, { label: 'sit-out bench', th: D, boxes });
  boxes.forEach((b, i) => F.box('wood', ...b, { part, ...(i ? {} : { grain: 'h' }) }));
}
// painted outline on a wall, lightmapped
function organic(F, mat, pts) { const us = pts.map((p) => p[0]), zs = pts.map((p) => p[1]), u0 = Math.min(...us), z0 = Math.min(...zs), w = Math.max(...us) - u0, h = Math.max(...zs) - z0, o = F.p(u0, z0, 0.02), eU = F.p(u0 + 1, z0, 0.02).sub(o).normalize(); F.k.lmPoly(mat, o, eU, new THREE.Vector3(0, 1, 0), w * M, h * M, pts.map(([u, z]) => [(u - u0) * M, (z - z0) * M])); }
