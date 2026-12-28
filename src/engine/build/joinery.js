// Cabinet-making helpers, in the item's local frame (inches, front plane at d = 0).
const G = 0.05;
export function bar(F, u, z0, z1, part, mat = 'copper', lock = true) {
  F.box(mat, u - 0.3, u + 0.3, z0, z1, -1.25, -0.8, { part, r: 0.14 });
  for (const z of [z0 + 1, z1 - 1]) F.box(mat, u - 0.22, u + 0.22, z - 0.25, z + 0.25, -0.85, 0, { part, r: 0.04 });
  if (lock) F.cyl('black', u, z0 - 1.6, -0.04, 0.38, 0.12, 'z', { part, seg: 12 });
}
export const knob = (F, u, z, part, mat = 'copper') => (mat === 'black' ? F.box('black', u - 0.5, u + 0.5, z - 0.5, z + 0.5, -0.9, 0, { part, r: 0.1 }) : F.cyl(mat, u, z, -0.45, 0.62, 0.9, 'z', { part, r2: 0.5, seg: 16 }));
export const lip = (F, u, z, part, w = 5, up = 1) => { F.box('carcass', u - w / 2, u + w / 2, z - 0.55, z + 0.55, -0.14, 0.02, { part, r: 0.06 }); F.box('plateDark', u - w / 2 + 0.3, u + w / 2 - 0.3, z - 0.3 * up, z - 0.05, -0.16, -0.13, { part, r: 0 }); };

// hinged shutter. side = hinge side seen from the front
export function shutter(F, u0, u1, z0, z1, side, o = {}) {
  if (o.ext) z0 -= 0.2; // 5 mm finger pull below the box instead of a handle
  const part = F.hinge(u0, u1, z0, z1, side, { label: o.label || 'shutter', angle: o.angle }), P = { part, innerF: 'K' };
  const a = u0 + G, b = u1 - G, m = o.mat || 'cream';
  if (o.glass) { const w = 1.1; F.box('black', a, a + w, z0 + G, z1 - G, 0, 0.75, P); F.box('black', b - w, b, z0 + G, z1 - G, 0, 0.75, P); F.box('black', a + w, b - w, z0 + G, z0 + G + w, 0, 0.75, P); F.box('black', a + w, b - w, z1 - G - w, z1 - G, 0, 0.75, P); F.box('smoke', a + w, b - w, z0 + w, z1 - w, 0.3, 0.45, { part, r: 0, seg: 99, skip: 'LRTB' }); }
  else if (o.band) { F.box(o.band[1], a, b, z0 + G, o.band[0], 0, 0.75, P); F.box(m, a, b, o.band[0], z1 - G, 0, 0.75, P); }
  else F.box(m, a, b, z0 + G, z1 - G, 0, 0.75, P);
  const free = side === 'L' ? b : a, s = side === 'L' ? -1 : 1;
  if (o.bar) bar(F, free + s * 1.3, o.bar[0], o.bar[1], part, o.barMat, o.lock !== false);
  if (o.knob) knob(F, free + s * 1.6, o.knob, part, o.knobMat);
  if (o.lip) lip(F, free + s * 3, o.lip, part, 5, o.lipUp);
  return part;
}
// n equal shutters, hinged as pairs from the left
export function row(F, u0, u1, z0, z1, n, o = {}) { const w = (u1 - u0) / n; for (let i = 0; i < n; i++) shutter(F, u0 + i * w, u0 + (i + 1) * w, z0, z1, i % 2 && !(o.lastAlone && i === n - 1) ? 'R' : i === n - 1 && n % 2 ? (o.lastSide || 'R') : 'L', o); }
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
// open-front box: outer skin + lined inside
export function carcass(F, u0, u1, z0, z1, D, o = {}) {
  const t = 0.7, m = o.mat || 'carcass', im = o.inside || m, d0 = o.d0 ?? 0.8, inner = o.closed !== false, I = { inner, r: 0.03, seg: 12 };
  F.box(m, u0, u0 + t, z0, z1, d0, D, { innerF: inner ? 'RF' : '', r: 0.04 }); F.box(m, u1 - t, u1, z0, z1, d0, D, { innerF: inner ? 'LF' : '', r: 0.04 });
  F.box(m, u0 + t, u1 - t, z1 - t, z1, d0, D, { innerF: inner ? 'BF' : '', r: 0.04 }); F.box(m, u0 + t, u1 - t, z0, z0 + t, d0, D, { innerF: inner ? 'TF' : '', r: 0.04 });
  F.box(im, u0 + t, u1 - t, z0 + t, z1 - t, D - 0.4, D, { ...I, skip: 'K' });
  for (const s of o.shelves || []) { const [z, a = u0 + t, b = u1 - t] = Array.isArray(s) ? s : [s]; F.box(o.shelfMat || im, a, b, z, z + t, d0 + 0.6, D - 0.4, I); }
  for (const [u, a = z0 + t, b = z1 - t] of (o.div || []).map((q) => (Array.isArray(q) ? q : [q]))) F.box(im, u - t / 2, u + t / 2, a, b, d0 + 0.2, D - 0.4, I);
  if (o.rods) for (const [a, b, z] of o.rods) F.cyl('steel', (a + b) / 2, z, D / 2, 0.45, b - a, 'x', { inner, seg: 10 });
}
