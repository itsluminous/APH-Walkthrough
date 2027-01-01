// Builder's shell: walls, floors, ceilings, openings, doors, windows, railings, pipes, plates,
// plus the interior designer's false ceiling. All from flat-data.js; nothing positioned by eye
// except pipes and drains, which the drawings do not dimension.
import * as THREE from 'three';
import { M } from '../coords.js';
import { V } from './kit.js';
import { ELECTRICAL } from '../../data/electrical.js';

const FLOOR = { master: 'floorWood', toilet9: 'bathTile', toilet11: 'bathTile', toilet14: 'bathTile', utility: 'stoneTile', balcony15: 'stoneTile', balcony3: 'stoneTile' };
const WALL = { living: 'wallCream', foyer: 'wallCream', passage: 'wallCream', toilet9: 'marbleTile', toilet11: 'marbleTile', toilet14: 'marbleTile' };
const SKIRT = { master: 'woodSkirt', utility: 'darkSkirt', balcony15: 'darkSkirt', balcony3: 'darkSkirt', toilet9: null, toilet11: null, toilet14: null };
export const DROP_Z = 109.5; // designer false ceiling underside, see meta.falseCeiling

export const world = (k) => k.frame(0, 0, 'S');
export const wbox = (k, mat, x0, x1, y0, y1, z0, z1, o) => world(k).box(mat, x0, x1, z0, z1, -y1, -y0, o);

const facingOf = (nx, ny) => (nx > 0 ? 'E' : nx < 0 ? 'W' : ny > 0 ? 'S' : 'N');
const HINGE = { S: { W: 'L', E: 'R' }, N: { E: 'L', W: 'R' }, E: { S: 'L', N: 'R' }, W: { N: 'L', S: 'R' } };

function edges(room) {
  const p = room.polygon;
  return p.map(([x0, y0], i) => {
    const [x1, y1] = p[(i + 1) % p.length], dx = Math.sign(x1 - x0), dy = Math.sign(y1 - y0);
    return { x0, y0, x1, y1, nx: -dy, ny: dx, horiz: y0 === y1, len: Math.abs(x1 - x0) + Math.abs(y1 - y0) };
  });
}
function opsOn(FLAT, room, e) {
  return FLAT.openings.filter((o) => o.rooms.includes(room.id) && (o.axis === 'x') === e.horiz
    && Math.abs((e.horiz ? o.y : o.x) - (e.horiz ? e.y0 : e.x0)) < 7.5
    && (e.horiz ? o.x : o.y) > Math.min(e.horiz ? e.x0 : e.y0, e.horiz ? e.x1 : e.y1) && (e.horiz ? o.x : o.y) < Math.max(e.horiz ? e.x0 : e.y0, e.horiz ? e.x1 : e.y1));
}
// frame whose u axis runs along the edge as seen from inside the room, origin at its left end
function edgeFrame(k, e) {
  const f = facingOf(e.nx, e.ny);
  const o = f === 'S' ? [Math.min(e.x0, e.x1), e.y0] : f === 'N' ? [Math.max(e.x0, e.x1), e.y0] : f === 'E' ? [e.x0, Math.max(e.y0, e.y1)] : [e.x0, Math.min(e.y0, e.y1)];
  const u = (x, y) => (f === 'S' ? x - o[0] : f === 'N' ? o[0] - x : f === 'E' ? o[1] - y : y - o[1]);
  return { F: k.frame(o[0], o[1], f), f, u };
}
const isRailEdge = (room, e) => room.id.startsWith('balcony') && e.nx > 0; // west side, open

export function buildShell(k, FLAT) {
  const H = FLAT.meta.ceilingHeight.value;
  k.layer = 'structure';
  for (const room of FLAT.rooms) {
    if (room.exterior) continue;
    k.room = room.id;
    const xs = room.polygon.map((p) => p[0]), ys = room.polygon.map((p) => p[1]);
    const X0 = Math.min(...xs), X1 = Math.max(...xs), Y0 = Math.min(...ys), Y1 = Math.max(...ys), w = (X1 - X0) * M, d = (Y1 - Y0) * M;
    const fuv = { uv: (a, b, p) => [p.x, -p.z] };
    k.lmPoly(FLOOR[room.id] || 'floorTile', V(X0 * M, 0, Y1 * M), V(1, 0, 0), V(0, 0, -1), w, d, room.polygon.map(([x, y]) => [(x - X0) * M, (Y1 - y) * M]), [], fuv);
    k.lmPoly('ceiling', V(X0 * M, H * M, Y0 * M), V(1, 0, 0), V(0, 0, 1), w, d, room.polygon.map(([x, y]) => [(x - X0) * M, (y - Y0) * M]));
    for (const e of edges(room)) {
      const { F, f, u } = edgeFrame(k, e);
      if (isRailEdge(room, e)) { rail(k, F, e.len, H); continue; }
      const ops = opsOn(FLAT, room, e).map((o) => { const c = u(o.x, o.y); return { o, a: Math.max(0, c - o.width / 2), b: Math.min(e.len, c + o.width / 2), z0: o.sill, z1: Math.min(H, o.sill + o.height) }; }).sort((p, q) => p.a - q.a);
      // split at full-height openings, notch at doors, holes for windows
      let start = 0; const segs = [];
      for (const q of ops.filter((q) => q.z0 === 0 && q.z1 >= H - 0.1)) { segs.push([start, q.a]); start = q.b; }
      segs.push([start, e.len]);
      for (const [a, b] of segs) {
        if (b - a < 0.2) continue;
        const inS = ops.filter((q) => q.a >= a - 0.05 && q.b <= b + 0.05 && q.z1 < H - 0.1), c = [];
        const doors = inS.filter((q) => q.z0 === 0);
        if (!doors.some((q) => q.a - a < 0.05)) c.push([0, 0]);
        for (const q of doors) { if (q.a - a > 0.05) c.push([q.a - a, 0]); c.push([Math.max(0, q.a - a), q.z1], [Math.min(b - a, q.b - a), q.z1]); if (b - q.b > 0.05) c.push([q.b - a, 0]); }
        if (!doors.some((q) => b - q.b < 0.05)) c.push([b - a, 0]);
        c.push([b - a, H], [0, H]);
        const sc = ([p, q]) => [p * M, q * M];
        const eU = F.p(1, 0, 0).sub(F.p(0, 0, 0)).normalize();
        k.lmPoly(WALL[room.id] || 'wallWhite', F.p(a, 0, 0), eU, V(0, 1, 0), (b - a) * M, H * M, c.map(sc),
          inS.filter((q) => q.z0 > 0).map((q) => [[q.a - a, q.z0], [q.b - a, q.z0], [q.b - a, q.z1], [q.a - a, q.z1]].map(sc)), { uv: (s, t) => [s + a * M, t] });
        // skirting between doors
        const sk = SKIRT[room.id] === undefined ? 'tileSkirt' : SKIRT[room.id];
        const tip = F.p(e.len + 0.2, 0, -0.2), jut = FLAT.helpers.pointInPoly(tip.x / M, tip.z / M, room.polygon); // the wall ends at a corner that points into the room: run the skirting round it
        if (sk) { let s0 = a; for (const q of [...doors, { a: b, b }]) { const fr = q.o && /door|sliding/.test(q.o.type) ? 2 : 0; if (q.a - fr - s0 > 0.5) F.box(sk, s0, q.a - fr + (!q.o && b > e.len - 0.1 && jut ? 0.4 : 0), -0.3, 4, -0.4, 0, { skip: 'KB', seg: 20 }); s0 = q.b + fr; } }
      }
    }
  }
  for (const o of FLAT.openings) opening(k, FLAT, o, H);
  for (const w of FLAT.walls) wallCollider(k, FLAT, w);
  fixtures(k, H); falseCeiling(k, FLAT, H); ceilingLamps(k, FLAT, H);
  for (const w of FLAT.walls) { k.room = 'caps'; k.layer = 'caps'; const v = w.y1 - w.y0 > w.x1 - w.x0, free = (x, y) => (FLAT.rooms.some((r) => !r.exterior && FLAT.helpers.pointInPoly(x, y, r.polygon)) ? 0 : 6), cx = (w.x0 + w.x1) / 2, cy = (w.y0 + w.y1) / 2;
    wbox(k, 'wenge', w.x0 - (v ? 0 : free(w.x0 - 4, cy)), w.x1 + (v ? 0 : free(w.x1 + 4, cy)), w.y0 - (v ? free(cx, w.y0 - 4) : 0), w.y1 + (v ? free(cx, w.y1 + 4) : 0), H + 0.2, H + 0.6, { seg: 99, r: 0 }); }
  k.layer = 'structure';
}

function rail(k, F, len, H) {
  F.box('wallWhite', 0, len, 0, 5, -0.2, 8.8, { skip: 'B' }); F.box('wallWhite', 0, len, H - 14, H, -0.2, 8.8, { skip: 'T' });
  F.box('rail', 0, len, 40.5, 42, 3.2, 5.2); F.box('rail', 0, len, 7.5, 8.5, 3.6, 4.8);
  for (let u = 2; u < len; u += 4) F.box('rail', u - 0.25, u + 0.25, 8.4, 40.6, 3.95, 4.45, { seg: 40, r: 0.02, skip: 'TB' });
  const a = F.p(0, 0, 0), b = F.p(len, 0, 9); k.collide(a.x / M, a.z / M, b.x / M, b.z / M);
}

function wallCollider(k, FLAT, w) {
  const vert = w.y1 - w.y0 > w.x1 - w.x0 || (w.rooms.length && Math.abs(w.x1 - w.x0 - w.thickness) < 0.01 && !(Math.abs(w.y1 - w.y0 - w.thickness) < 0.01));
  let segs = [vert ? [w.y0, w.y1] : [w.x0, w.x1]];
  for (const o of FLAT.openings) {
    if (o.sill > 0 || o.height < 70 || (o.axis === 'y') !== vert) continue;
    const c = vert ? o.x : o.y, along = vert ? o.y : o.x;
    if (c < (vert ? w.x0 : w.y0) - 1 || c > (vert ? w.x1 : w.y1) + 1) continue;
    const a = along - o.width / 2, b = along + o.width / 2;
    segs = segs.flatMap(([s, e]) => (b <= s || a >= e ? [[s, e]] : [[s, a], [b, e]].filter(([p, q]) => q - p > 0.1)));
  }
  for (const [s, e] of segs) vert ? k.collide(w.x0, s, w.x1, e) : k.collide(s, w.y0, e, w.y1);
}

function opening(k, FLAT, o, H) {
  const room = FLAT.rooms.find((r) => r.id === (o.swingInto || o.rooms[0])), other = FLAT.rooms.find((r) => r.id === o.rooms.find((q) => q !== room.id));
  k.room = room.id; k.layer = 'structure';
  const e = edges(room).find((q) => opsOn(FLAT, room, q).includes(o)); if (!e) throw new Error('no edge for ' + o.id);
  const { F, f, u } = edgeFrame(k, e), c = u(o.x, o.y), a = c - o.width / 2, b = c + o.width / 2, z0 = o.sill, z1 = Math.min(H, o.sill + o.height);
  const t = Math.abs((e.horiz ? o.y - e.y0 : o.x - e.x0)) * 2; // wall thickness here
  if (t < 0.1) return;
  const wm = o.type === 'opening' ? 'wallCream' : 'wallWhite', R = (p, Vv, U, m = wm, x) => k.lmRect(m, p, U, Vv, x);
  const P = (uu, z, d) => F.p(uu, z, d), vec = (p, q) => q.clone().sub(p);
  // reveals: left jamb (faces +u), right jamb, head (faces down), sill or floor strip (faces up)
  R(P(a, z0, 0), vec(P(a, z0, 0), P(a, z1, 0)), vec(P(a, z0, 0), P(a, z0, t)), wm);
  R(P(b, z0, 0), vec(P(b, z0, 0), P(b, z0, t)), vec(P(b, z0, 0), P(b, z1, 0)), wm);
  R(P(a, z1, 0), vec(P(a, z1, 0), P(b, z1, 0)), vec(P(a, z1, 0), P(a, z1, t)), z1 >= H - 0.1 ? 'ceiling' : wm);
  const fm = z0 > 0 ? wm : FLOOR[o.type === 'opening' ? 'living' : (other?.id ?? room.id)] || 'floorTile';
  R(P(a, z0, t), vec(P(a, z0, t), P(b, z0, t)), vec(P(a, z0, t), P(a, z0, 0)), fm, { uv: (s, q, p) => [p.x, -p.z] });
  if (o.type === 'window' || o.type === 'sliding') k.portals.push({ c: P((a + b) / 2, (z0 + z1) / 2, t / 2), u: vec(P(a, z0, 0), P(b, z0, 0)), v: vec(P(a, z0, 0), P(a, z1, 0)), n: P(0, 0, 0).sub(P(0, 0, 1)).normalize() });
  if (o.type === 'door') door(k, F, o, a, b, z1, t, HINGE[f][o.hinge]);
  else if (o.type === 'sliding' || o.type === 'window') window_(k, F, o, a, b, z0, z1, t);
  else if (o.type === 'shutter') cableShutter(F, a, b, z0, z1, t);
}

function door(k, F, o, a, b, z1, t, side) {
  const fr = 2.2, m = 'wenge';
  F.box(m, a, a + fr, 0, z1, -0.4, t + 0.4, { skip: 'B' }); F.box(m, b - fr, b, 0, z1, -0.4, t + 0.4, { skip: 'B' }); F.box(m, a + fr, b - fr, z1 - fr, z1, -0.4, t + 0.4);
  for (const d of [-0.7, t]) { F.box(m, a - 1.4, a + 0.6, 0, z1 + 1.4, d, d + 0.7, { skip: 'B' }); F.box(m, b - 0.6, b + 1.4, 0, z1 + 1.4, d, d + 0.7, { skip: 'B' }); F.box(m, a + 0.6, b - 0.6, z1 - 0.6, z1 + 1.4, d, d + 0.7); }
  const u0 = a + fr + 0.12, u1 = b - fr - 0.12, top = z1 - fr - 0.12, main = o.id === 'op_main_door';
  const part = F.hinge(u0, u1, 0.3, top, side, { open: !main, angle: 88, th: 1.5, label: main ? 'main door' : 'door', door: true }), P = { part };
  k.proxies[k.proxies.length - 1].door = true;
  F.box(m, u0, u1, 0.3, top, 0.25, 1.25, { ...P, seg: 20 });
  const st = 5.2, mid = 38; // stiles and rails standing proud of two recessed panels, both faces
  for (const d of [0, 1.25]) {
    F.box(m, u0, u0 + st, 0.3, top, d, d + 0.25, P); F.box(m, u1 - st, u1, 0.3, top, d, d + 0.25, P);
    for (const [zz0, zz1] of [[0.3, 7], [mid - 3.5, mid + 3.5], [top - 5.5, top]]) F.box(m, u0 + st, u1 - st, zz0, zz1, d, d + 0.25, { ...P, grain: 'h' });
  }
  const s = side === 'L' ? 1 : -1, hu = side === 'L' ? u1 - 2.4 : u0 + 2.4;
  for (const [d, q] of [[0, -1], [1.5, 1]]) {
    F.box('steel', hu - 0.8, hu + 0.8, mid - 4.5, mid + 4.5, d, d + q * 0.2, P); // back plate
    F.cyl('steel', hu, mid + 1.6, d + q * 1.1, 0.32, 1.9, 'z', P); F.box('steel', hu - s * 4.8, hu + s * 0.35, mid + 1.2, mid + 2, d + q * 1.7, d + q * 2.2, { ...P, r: 0.15 });
    F.box('steel', Math.min(u0, u1) + st + 1, u1 - st - 1, mid - 0.55, mid + 0.55, d, d + q * 0.09, P); // bright inlay strip
  }
  const p = F.p(a, 0, 0), q = F.p(b, 0, 1.5); k.collide(p.x / M, p.z / M, q.x / M, q.z / M, { part });
}

// solid white shutter in a white frame over a closed cable recess (utility_6, utility_7); the recess depth is assumed
function cableShutter(F, a, b, z0, z1, t) {
  const m = 'upvc', fr = 1.9, B = (u0, u1, p, q, d0, d1, x) => F.box(m, u0, u1, p, q, d0, d1, { seg: 24, ...x }), u0 = a + fr, u1 = b - fr, p = z0 + fr, q = z1 - fr, mid = (p + q) / 2 + 1.5;
  B(a - 0.1, u0, z0 - 0.1, z1 + 0.1, -0.3, 2.6); B(u1, b + 0.1, z0 - 0.1, z1 + 0.1, -0.3, 2.6); B(u0, u1, q, z1 + 0.1, -0.3, 2.6); B(u0, u1, z0 - 0.1, p, -0.3, 2.6);
  B(a, b, z0, z1, t - 0.7, t - 0.1);
  const part = F.hinge(u0, u1, p, q, 'R', { d: -0.1, th: 1.3, angle: 88, label: 'cable shutter' }), P = { part };
  B(u0 + 0.08, u1 - 0.08, p + 0.08, q - 0.08, 0, 1.2, P);
  B(u0 + 0.8, u0 + 1.7, mid - 0.4, mid + 1.6, -0.35, 0, { ...P, r: 0.15 }); B(u0 + 1, u0 + 1.5, mid + 0.4, mid + 0.9, -1.1, -0.3, P); B(u0 + 0.95, u0 + 1.55, mid - 2.6, mid + 1, -1.5, -1, { ...P, r: 0.22 });
}
function window_(k, F, o, a, b, z0, z1, t) {
  const m = 'upvc', fr = 1.8, c = t / 2, slider = o.type === 'sliding' && z0 === 0, vent = /vent/.test(o.id);
  const B = (u0, u1, zz0, zz1, d0, d1, x) => F.box(m, u0, u1, zz0, zz1, d0, d1, { seg: 24, ...x });
  B(a - 0.1, a + fr, z0, z1, c - 2, c + 2); B(b - fr, b + 0.1, z0, z1, c - 2, c + 2); B(a + fr, b - fr, z1 - fr, z1 + 0.1, c - 2, c + 2); B(a + fr, b - fr, z0, z0 + (slider ? 0.9 : fr), c - 2, c + 2);
  if (z0 > 0) { const over = vent ? 0.4 : 1; F.box('granite', a - 0, b + 0, z0, z0 + 0.7, -over, c - 2, { seg: 24 }); }
  const glass = (u0, u1, zz0, zz1, d, part = 0, mat = 'glass') => F.box(mat, u0, u1, zz0, zz1, d - 0.1, d + 0.1, { part, r: 0, seg: 99, skip: 'TBLR' });
  if (vent) { // glass louvres
    const n = Math.round((z1 - z0 - 4) / 3.6);
    for (let i = 0; i < n; i++) { const S = F.sub((a + b) / 2, z0 + 3.6 + i * 3.6, c, 0, -0.7); S.box('frosted', -(b - a) / 2 + fr, (b - a) / 2 - fr, -2, 2, -0.12, 0.12, { r: 0, seg: 99 }); }
    return;
  }
  const u0 = a + fr, u1 = b - fr, zz0 = z0 + (slider ? 0.9 : fr), zz1 = z1 - fr;
  const sash = (s0, s1, d, part) => {
    const w = slider ? 2.6 : 1.9, P = { part };
    B(s0, s0 + w, zz0, zz1, d - 0.7, d + 0.7, P); B(s1 - w, s1, zz0, zz1, d - 0.7, d + 0.7, P); B(s0 + w, s1 - w, zz0, zz0 + w, d - 0.7, d + 0.7, P); B(s0 + w, s1 - w, zz1 - w, zz1, d - 0.7, d + 0.7, P);
    glass(s0 + w, s1 - w, zz0 + w, zz1 - w, d, part);
  };
  const mid = (u0 + u1) / 2;
  sash(mid - 1.2, u1, c + 0.9, 0);
  const part = F.slide(u0, mid + 1.2, zz0, zz1, mid - u0 - 3, { along: 'u', d: c - 1.6, label: slider ? 'balcony door' : 'window' });
  sash(u0, mid + 1.2, c - 0.8, part);
  const hz = slider ? 40 : (zz0 + zz1) / 2; F.box(slider ? 'upvc' : 'steel', u0 + 0.8, u0 + 1.7, hz - 4, hz + 4, c - 2.6, c - 1.5, { part, r: 0.25 });
  if (slider) { const p = F.p(u0, 0, c - 1), q = F.p(mid, 0, c + 1); k.collide(p.x / M, p.z / M, q.x / M, q.z / M, { part }); const g = F.p(mid, 0, c - 1), h = F.p(u1, 0, c + 1); k.collide(g.x / M, g.z / M, h.x / M, h.z / M); }
}

// ---- designer false ceiling with LED cove (interior layer)
function roundedInset(poly, off, r) {
  const n = poly.length, ins = [], out = [];
  for (let i = 0; i < n; i++) {
    const [px, py] = poly[(i + n - 1) % n], [x, y] = poly[i], [qx, qy] = poly[(i + 1) % n];
    const d0 = [Math.sign(x - px), Math.sign(y - py)], d1 = [Math.sign(qx - x), Math.sign(qy - y)];
    ins.push({ p: [x + (-d0[1] - d1[1]) * off, y + (d0[0] + d1[0]) * off], d0, d1 });
  }
  for (const { p, d0, d1 } of ins) {
    const s = [p[0] - d0[0] * r, p[1] - d0[1] * r], c = [s[0] + d1[0] * r, s[1] + d1[1] * r];
    for (let j = 0; j <= 10; j++) { const a = j / 10 * Math.PI / 2; out.push([c[0] - d1[0] * r * Math.cos(a) + d0[0] * r * Math.sin(a), c[1] - d1[1] * r * Math.cos(a) + d0[1] * r * Math.sin(a)]); }
  }
  return out;
}
function falseCeiling(k, FLAT, H) {
  k.layer = 'builtin'; const Z = DROP_Z, W = world(k);
  for (const [id, off, r] of [['living', 10, 16], ['foyer', 10, 16]]) {
    k.room = id; const poly = FLAT.rooms.find((q) => q.id === id).polygon, xs = poly.map((p) => p[0]), ys = poly.map((p) => p[1]);
    const X0 = Math.min(...xs), Y0 = Math.min(...ys), X1 = Math.max(...xs), Y1 = Math.max(...ys), T = ([x, y]) => [(x - X0) * M, (y - Y0) * M], hole = roundedInset(poly, off, r);
    k.lmPoly('ceiling', V(X0 * M, Z * M, Y0 * M), V(1, 0, 0), V(0, 0, 1), (X1 - X0) * M, (Y1 - Y0) * M, poly.map(T), [hole.map(T)]);
    const strip = (mat, path, z0, z1, flip) => {
      const pos = [], nor = [], idx = [];
      for (let i = 0; i <= path.length; i++) {
        const a = path[(i + path.length - 1) % path.length], b = path[i % path.length], c = path[(i + 1) % path.length];
        let nx = -(c[1] - a[1]), ny = c[0] - a[0]; const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l;
        for (const z of [z0, z1]) { pos.push(b[0], z, b[1]); nor.push(nx, 0, ny); }
        if (i < path.length) { const q = i * 2; idx.push(q, q + 2, q + 3, q, q + 3, q + 1); }
      }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(idx); W.geom(mat, g);
    };
    const dense = hole.flatMap((p, i) => { const q = hole[(i + 1) % hole.length], n = Math.max(1, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / 14)); return Array.from({ length: n }, (_, j) => [p[0] + (q[0] - p[0]) * j / n, p[1] + (q[1] - p[1]) * j / n]); });
    strip('ceiling', dense, Z, Z + 2.2); strip('led', roundedInset(poly, off - 1.2, r + 1.2), Z + 2.2, H);
    // light sources for the bake: short strips standing on the cove lip, aimed at the slab
    for (let i = 0; i < dense.length; i += 3) { const a = dense[i], b = dense[(i + 3) % dense.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 4) continue; k.lights.push({ kind: 'cove', layer: 'builtin', p: V((a[0] + b[0]) / 2 * M, (Z + 3) * M, (a[1] + b[1]) / 2 * M), area: l * 1.2 * M * M, n: V(-(b[1] - a[1]) / l, 0.35, (b[0] - a[0]) / l).normalize(), col: [1, 0.78, 0.42], pow: 26 }); }
  }
  k.room = 'living';
  k.lmRect('ceiling', V(179.5 * M, Z * M, 349.3 * M), V(41.5 * M, 0, 0), V(0, (H - Z) * M, 0)); // edge towards the passage
  const down = [[80, 158], [130, 158], [190, 158], [250, 158], [317, 158], [317, 225], [317, 285], [317, 344], [250, 344], [184.5, 344], [184.5, 294.5], [130, 284.5], [80, 284.5], [80, 221]];
  for (const [x, y] of down) downlight(k, 'living', x, y, Z, 5.5);
  for (const x of [349, 404]) downlight(k, 'foyer', x, 182.4, H, 9);
}
function downlight(k, room, x, y, z, pow) {
  k.room = room; const W = world(k); W.cyl('upvc', x, z - 0.12, -y, 2.1, 0.24, 'y', { seg: 20 }); W.cyl('lamp', x, z - 0.26, -y, 1.5, 0.06, 'y', { seg: 18 });
  k.lights.push({ kind: 'down', layer: k.layer, p: V(x * M, (z - 0.5) * M, y * M), area: 0.006, n: V(0, -1, 0), col: [1, 0.86, 0.68], pow: pow * 34 });
}
function ceilingLamps(k, FLAT, H) {
  const L = [['living', 130, 221, 'bare', 1.5], ['living', 252, 250, 'bare', 1.5], ['foyer', 376, 182, 'bare', 0.9], ['kitchen', 372, 283, 'structure', 1.35], ['utility', 379, 384, 'structure', 0.75], ['passage', 200, 385, 'structure', 0.6],
    ['gbd', 160, 78, 'structure', 1.5], ['gbd', 335, 52, 'structure', 0.9], ['kids', 85, 358, 'structure', 1.5], ['master', 118, 480, 'structure', 1.6], ['master', 262, 520, 'structure', 0.9],
    ['toilet9', 298, 114, 'structure', 0.7], ['toilet11', 274, 385, 'structure', 0.7], ['toilet14', 266, 460, 'structure', 0.7], ['balcony3', 39, 221, 'structure', 0.4], ['balcony15', 39, 78, 'structure', 0.4]];
  for (const [room, x, y, layer, p] of L) {
    k.room = room; k.layer = layer; const W = world(k);
    W.cyl('upvc', x, H - 0.7, -y, 6.6, 1.4, 'y', { seg: 32 }); W.cyl('lamp', x, H - 1.45, -y, 6, 0.1, 'y', { seg: 32 });
    k.lights.push({ kind: 'lamp', layer, p: V(x * M, (H - 1.8) * M, y * M), area: 0.073, n: V(0, -1, 0), col: [1, 0.87, 0.72], pow: p * 42 });
  }
  k.layer = 'structure';
}

// ---- switches, sockets and outlets, module by module (see data/electrical.js)
function electrics(k) {
  const P = 0.984, flat = { skip: 'K', r: 0.05, seg: 99 };
  for (const e of ELECTRICAL) {
    k.room = e.room; k.layer = e.layer; const F = k.frame(e.x, e.y, e.facing), { z, w, h } = e, dot = (u, y, r, m = 'black', d = -0.43) => F.cyl(m, u, y, d, r, 0.06, 'z', { seg: 10 });
    if (e.round) { F.cyl('plate', 0, z, -0.2, 1.5, 0.4, 'z', { seg: 24 }); F.cyl('plateDark', 0, z, -0.41, 0.35, 0.04, 'z', { seg: 12 }); continue; }
    F.box('plateDark', -w / 2 - 0.07, w / 2 + 0.07, z - h / 2 - 0.07, z + h / 2 + 0.07, -0.08, 0, { skip: 'K', r: 0, seg: 99 });
    F.box('plate', -w / 2, w / 2, z - h / 2, z + h / 2, e.board ? -0.6 : -0.32, 0, { skip: 'K', r: 0.1, seg: 99 });
    if (e.board) { F.box('plate', -w / 2 + 0.8, w / 2 - 0.8, z - h / 2 + 0.8, z + h / 2 - 0.8, -0.85, -0.6, flat); F.box('plateDark', w / 2 - 2.2, w / 2 - 1.5, z - 0.9, z + 0.9, -0.95, -0.85, flat); continue; }
    let u = -e.mods.reduce((s, c) => s + (/[Skg]/.test(c) ? 2 : 1), 0) * P / 2;
    for (const c of e.mods) {
      const n = (/[Skg]/.test(c) ? 2 : 1) * P, a = u + 0.05, b = u + n - 0.05, m = u + n / 2; u += n;
      F.box('plate', a, b, z - 0.95, z + 0.95, c === 's' ? -0.5 : -0.4, -0.32, flat);
      if (c === 's') F.box('plateDark', a + 0.12, b - 0.12, z - 0.02, z + 0.02, -0.51, -0.5, { skip: 'K', r: 0, seg: 99 });
      else if (c === 'S') { dot(m, z + 0.42, 0.19); dot(m - 0.42, z - 0.36, 0.14); dot(m + 0.42, z - 0.36, 0.14); } // three round pins
      else if (c === 'k' || c === 'd') { F.cyl('plate', m, z, -0.6, c === 'k' ? 0.72 : 0.4, 0.4, 'z', { seg: 18 }); F.box('plateDark', m - 0.05, m + 0.05, z + 0.1, z + (c === 'k' ? 0.62 : 0.36), -0.83, -0.8, { r: 0, seg: 99 }); }
      else if (c === 't') { F.cyl('steel', m, z, -0.5, 0.3, 0.2, 'z', { seg: 12 }); dot(m, z, 0.12, 'black', -0.6); }
      else if (c === 'n') F.box('black', m - 0.27, m + 0.27, z - 0.2, z + 0.25, -0.42, -0.4, { r: 0, seg: 99 });
      else if (c === 'g') for (let i = -2; i <= 2; i++) F.box('black', a + 0.25, b - 0.25, z + i * 0.3 - 0.05, z + i * 0.3 + 0.05, -0.42, -0.4, { r: 0, seg: 99 });
    }
  }
  k.layer = 'structure';
}
// ---- pipes, vents, drains: small builder fixtures (positions by eye from the photos/renders)
function fixtures(k, H) {
  k.layer = 'structure';
  electrics(k);
  // orange fire line just under the slab, yellow gas line
  const pipe = (room, mat, r, pts) => { k.room = room; world(k).tube(mat, pts.map(([x, y, z]) => [x, z, -y]), r, { tension: 0.02, n: pts.length * 16 }); };
  pipe('foyer', 'fireOrange', 0.6, [[429, 155, 112.4], [429, 210, 112.4]]);
  pipe('kitchen', 'fireOrange', 0.6, [[332, 243, 111], [332, 347, 111]]);
  pipe('gbd', 'fireOrange', 0.6, [[105, 145, 109], [252, 145, 109]]);
  pipe('passage', 'fireOrange', 0.6, [[180, 418.6, 109], [220, 418.6, 109]]);
  pipe('kids', 'fireOrange', 0.6, [[60, 418.6, 112], [152, 418.6, 112]]);
  pipe('kitchen', 'gasYellow', 0.35, [[430, 346, 58.6], [430, 312, 58.6], [430, 311, 57.6], [430, 311, 42]]);
  pipe('utility', 'gasYellow', 0.35, [[430.2, 355, 90], [430.2, 412, 90]]);
  for (const [r, x, y] of [['toilet9', 340, 90], ['toilet11', 310, 412], ['toilet14', 312, 486], ['utility', 424, 395]]) { k.room = r; wbox(k, 'steel', x - 2.4, x + 2.4, y - 2.4, y + 2.4, 0, 0.12, { skip: 'B' }); }
  // tiled dado behind the counters
  k.room = 'kitchen';
  k.frame(431, 217.8, 'W').panel('dado', 0, 130.1, 33.4, 61.1, -0.18); k.frame(431, 217.8, 'S').panel('dado', -46.9, 0, 33.4, 61.1, -0.18);
  const s = k.frame(431, 347.9, 'N'); s.panel('dado', 0, 19, 33.4, 57, -0.18); s.panel('dado', 57, 63.8, 33.4, 57, -0.18); s.panel('dado', 19, 57, 33.4, 44.5, -0.18);
}
