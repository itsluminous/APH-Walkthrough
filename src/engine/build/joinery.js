// Cabinet-making helpers, in the item's local frame (inches, front plane at d = 0).
const G = 0.05;
export function bar(F, u, z0, z1, part, mat = 'copper', lock = true) {
  F.box(mat, u - 0.3, u + 0.3, z0, z1, -1.25, -0.8, { part, r: 0.14 });
  for (const z of [z0 + 1, z1 - 1]) F.box(mat, u - 0.22, u + 0.22, z - 0.25, z + 0.25, -0.85, 0, { part, r: 0.04 });
  if (lock) F.cyl('black', u, z0 - 1.6, -0.04, 0.38, 0.12, 'z', { part, seg: 12 });
}
export const knob = (F, u, z, part, mat = 'copper') => (mat === 'black' ? F.box('black', u - 0.5, u + 0.5, z - 0.5, z + 0.5, -0.9, 0, { part, r: 0.1 }) : F.cyl(mat, u, z, -0.45, 0.62, 0.9, 'z', { part, r2: 0.5, seg: 16 }));
export const lip = (F, u, z, part, w = 5, up = 1) => { F.box('carcass', u - w / 2, u + w / 2, z - 0.55, z + 0.55, -0.14, 0.02, { part, r: 0.06 }); F.box('plateDark', u - w / 2 + 0.3, u + w / 2 - 0.3, z - 0.3 * up, z - 0.05, -0.16, -0.13, { part, r: 0 }); };

// matte grey hinge clamps on the back of a shutter, along its hinge side
export function clamps(F, u0, u1, z0, z1, side, part) {
  const h = z1 - z0, n = h > 60 ? 4 : h > 36 ? 3 : 2, e = Math.min(4, h * 0.18), s = side === 'L' ? 1 : -1, u = side === 'L' ? u0 : u1, P = { part, inner: true, r: 0.06 };
  for (let i = 0; i < n; i++) { const z = z0 + e + (h - 2 * e) * i / (n - 1); F.box('clamp', u + s * 0.85, u + s * 2.3, z - 0.95, z + 0.95, 0.74, 0.92, P); F.box('clamp', u + s * 0.8, u + s * 2, z - 0.32, z + 0.32, 0.9, 1.5, P); }
}

// hinged shutter. side = hinge side seen from the front
export function shutter(F, u0, u1, z0, z1, side, o = {}) {
  if (o.ext) z0 -= 0.2; // 5 mm finger pull below the box instead of a handle
  const part = F.hinge(u0, u1, z0, z1, side, { label: o.label || 'shutter', angle: o.angle }), P = { part, innerF: 'K' };
  const a = u0 + G, b = u1 - G, m = o.mat || 'cream';
  if (o.glass) { const w = 1.1; F.box('black', a, a + w, z0 + G, z1 - G, 0, 0.75, P); F.box('black', b - w, b, z0 + G, z1 - G, 0, 0.75, P); F.box('black', a + w, b - w, z0 + G, z0 + G + w, 0, 0.75, P); F.box('black', a + w, b - w, z1 - G - w, z1 - G, 0, 0.75, P); F.box('smoke', a + w, b - w, z0 + w, z1 - w, 0.3, 0.45, { part, r: 0, seg: 99, skip: 'LRTB' }); }
  else if (o.band) { F.box(o.band[1], a, b, z0 + G, o.band[0], 0, 0.75, P); F.box(m, a, b, o.band[0], z1 - G, 0, 0.75, P); }
  else F.box(m, a, b, z0 + G, z1 - G, 0, 0.75, P);
  clamps(F, u0, u1, z0, z1, side, part);
  const free = side === 'L' ? b : a, s = side === 'L' ? -1 : 1;
  if (o.bar) bar(F, free + s * 1.3, o.bar[0], o.bar[1], part, o.barMat, o.lock !== false);
  if (o.knob) knob(F, free + s * 1.6, o.knob, part, o.knobMat);
  if (o.lip) for (const z of [o.lip, o.lip2]) if (z) lip(F, free + s * 1.35, z, part, 2.6, z === o.lip2 ? -1 : 1); // cut handle shared by the pair, across the meeting line
  return part;
}
// n equal shutters, hinged as pairs from the left
export function row(F, u0, u1, z0, z1, n, o = {}) { const w = (u1 - u0) / n; for (let i = 0; i < n; i++) shutter(F, u0 + i * w, u0 + (i + 1) * w, z0, z1, i % 2 && !(o.lastAlone && i === n - 1) ? 'R' : i === n - 1 && n % 2 ? (o.lastSide || 'R') : 'L', o.bar ? { ...o, lock: o.lock !== false && i % 2 === 1 } : o); } // one lock per pair, on the right shutter
export function bays(F, list, u0, z0, z1, o) { let u = u0; for (const [w, n, side] of list) { if (n === 1) shutter(F, u, u + w, z0, z1, side || 'R', o); else row(F, u, u + w, z0, z1, n, o); u += w; } }

export function drawer(F, u0, u1, z0, z1, depth, o = {}) {
  const part = F.slide(u0, u1, z0, z1, depth * 0.72, { label: 'drawer' }), P = { part }, I = { part, inner: true, r: 0.03 }, m = o.mat || 'cream';
  F.box(m, u0 + G, u1 - G, z0 + G, z1 - G, 0, 0.75, { part, innerF: 'K', grain: o.grain });
  const a = u0 + 0.9, b = u1 - 0.9, zb = z0 + 0.8, zt = z1 - 1.2, d = depth - 1.5;
  if (!o.shallow) { const q = o.inside || 'carcass'; F.box(q, a, a + 0.5, zb, zt, 0.75, d, I); F.box(q, b - 0.5, b, zb, zt, 0.75, d, I); F.box(q, a, b, zb, zb + 0.4, 0.75, d, I); F.box(q, a, b, zb, zt, d - 0.5, d, I); }
  if (o.lip) lip(F, (u0 + u1) / 2, z1 - 0.7, part, 5);
  if (o.profile) F.box('copper', u0 + G, u1 - G, z1 - 0.75, z1 - G, -0.18, 0.02, P);
  return part;
}
// open-front box: outer skin + lined inside. noL / noR leave that end open (L-shaped corner units), noT the top (sinks)
export function carcass(F, u0, u1, z0, z1, D, o = {}) {
  const t = 0.7, m = o.mat || 'carcass', im = o.inside || m, d0 = o.d0 ?? 0.8, inner = o.closed !== false, sg = Math.max(3, Math.min(12, (u1 - u0) / 3)), e = im !== m ? 0.06 : 0, I = { inner, r: 0.03, seg: sg }, a0 = o.noL ? u0 : u0 + t, b0 = o.noR ? u1 : u1 - t;
  if (!o.noL) F.box(m, u0, u0 + t, z0, z1, d0, D, { innerF: inner ? 'RF' : '', r: 0.04 }); if (!o.noR) F.box(m, u1 - t, u1, z0, z1, d0, D, { innerF: inner ? 'LF' : '', r: 0.04 });
  if (!o.noT) F.box(m, a0, b0, z1 - t, z1, d0, D, { innerF: inner ? 'BF' : '', r: 0.04 }); F.box(m, a0, b0, z0, z0 + t, d0, D, { innerF: inner ? 'TF' : '', r: 0.04 });
  if (im !== m) { const l = 0.05, L = { inner, r: 0, seg: 12 }, f = d0 + 0.12, k = D - 0.4; // laminate on every inside face, plain edge band at the front
    if (!o.noL) F.box(im, a0, a0 + l, z0 + t, z1 - t, f, k, { ...L, skip: 'LKTB' }); if (!o.noR) F.box(im, b0 - l, b0, z0 + t, z1 - t, f, k, { ...L, skip: 'RKTB' });
    F.box(im, a0, b0, z1 - t - l, z1 - t, f, k, { ...L, skip: 'TKLR' }); F.box(im, a0, b0, z0 + t, z0 + t + l, f, k, { ...L, skip: 'BKLR' }); }
  F.box(im, a0 + e, b0 - e, z0 + t + e, z1 - t - e, D - 0.4, D, { ...I, skip: 'K' }); // just clear of the lining, or its corners sit inside it and catch no light
  for (const s of o.shelves || []) { const [z, a = a0, b = b0] = Array.isArray(s) ? s : [s]; F.box(o.shelfMat || im, a + e, b - e, z, z + t, d0 + 0.6, D - 0.4, I); }
  for (const [u, a = z0 + t, b = z1 - t] of (o.div || []).map((q) => (Array.isArray(q) ? q : [q]))) F.box(im, u - t / 2, u + t / 2, a, b, d0 + 0.2, D - 0.4, I);
}
// fills one bay from the top down with the clear heights printed in the drawings.
// cell: number | { h, rod } | { h, drawer: front width, lock } | { h, split: [cells, cells] }; the last cell takes what is left
export function cells(F, a, b, z0, z1, D, list, o = {}) {
  const t = 0.7, m = o.mat || 'linenGrey', I = { inner: true, r: 0.03, seg: Math.max(3, Math.min(12, (b - a) / 3)) }, f = 1.4; let z = z1; a += 0.06; b -= 0.06;
  list.forEach((c, i) => {
    const q = typeof c === 'number' ? { h: c } : c, last = i === list.length - 1, lo = last ? z0 : z - q.h;
    if (!last) F.box(m, a, b, lo - t, lo, o.f ?? f, D - 0.4, I);
    if (q.rod) F.cyl('steel', (a + b) / 2, z - 2.6, D / 2, 0.45, b - a, 'x', { inner: true, seg: 10 }), [a + 0.15, b - 0.15].forEach((u) => F.cyl('clamp', u, z - 2.6, D / 2, 0.85, 0.3, 'x', { inner: true, seg: 14 }));
    if (q.split) { const u = (a + b) / 2; F.box(m, u - t / 2, u + t / 2, lo, z, f, D - 0.4, I); cells(F, a, u - t / 2, lo, z, D, q.split[0], o); cells(F, u + t / 2, b, lo, z, D, q.split[1], o); }
    if (q.drawer) insetDrawer(F, a, b, lo, z, D, q, m);
    z = lo - t;
  });
}
function insetDrawer(F, a, b, z0, z1, D, q, m) { // drawer behind the shutters, between two packing strips
  const s = Math.max(0.1, (b - a - q.drawer) / 2), u0 = a + s, u1 = b - s, zt = z1 - (q.lock ? 0.15 : 0.9), f = 1.4, I = { inner: true, r: 0.03 };
  F.box(m, a, u0 - 0.06, z0, z1, f + 0.1, D - 0.4, I); F.box(m, u1 + 0.06, b, z0, z1, f + 0.1, D - 0.4, I);
  const part = F.slide(u0, u1, z0, zt, 14, { label: 'drawer', d: f }), Q = { ...I, part }, u = (u0 + u1) / 2;
  F.box(m, u0, u1, z0 + 0.1, zt, f, f + 0.7, Q); for (const [x, y] of [[u0, u0 + 0.5], [u1 - 0.5, u1]]) F.box(m, x, y, z0 + 0.3, zt - 0.8, f + 0.7, D - 2, Q);
  F.box(m, u0, u1, z0 + 0.3, z0 + 0.7, f + 0.7, D - 2, Q); F.box(m, u0, u1, z0 + 0.3, zt - 0.8, D - 2.5, D - 2, Q);
  if (q.lock) { F.box('black', u - 1.9, u + 1.9, (z0 + zt) / 2 - 0.9, (z0 + zt) / 2 + 0.1, f - 0.6, f, { ...Q, r: 0.12 }); F.cyl('black', u, (z0 + zt) / 2 + 1.2, f - 0.05, 0.4, 0.14, 'z', { inner: true, part, seg: 12 }); }
  else F.box('plateDark', u - 3, u + 3, zt - 1.1, zt + 0.02, f - 0.03, f + 0.3, { ...Q, r: 0 }); // hand slot in the top edge
}
