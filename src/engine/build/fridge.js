// The fridge and what is in it. The client buys the fridge, so its inside and the food are illustrative.
// Food shares one material: each colour is a column of the `food` texture, read from bottom to top.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { FOOD } from './food.js';
const COL = Object.keys(FOOD), V = (x, y, z) => new THREE.Vector3(x, y, z), rng = (s) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;

function kitchenware(F, base = {}) {
  const O = { inner: true, ...base };
  // geometry in local inches, coloured along its own height, then turned and placed with its centre/base at (u,z,d)
  const put = (c, g, u, z, d, rot) => { g.computeBoundingBox(); const { min, max } = g.boundingBox, P = g.attributes.position, U = new Float32Array(P.count * 2), x = (COL.indexOf(c) + 0.5) / COL.length; if (x < 0) throw new Error('food ' + c); for (let i = 0; i < P.count; i++) { U[i * 2] = x; U[i * 2 + 1] = 0.02 + 0.96 * (P.getY(i) - min.y) / (max.y - min.y || 1); } g.setAttribute('uv', new THREE.BufferAttribute(U, 2)); if (rot) g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...rot))); F.geom('food', g, { ...O, at: [u, z, d] }); };
  const turn = (c, prof, u, z, d, rot, seg = 16) => put(c, new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r, y)), seg), u, z, d, rot);
  const K = {
    put, turn,
    block: (c, u0, u1, z0, z1, d0, d1, r = 0.15) => put(c, new RoundedBoxGeometry(u1 - u0, z1 - z0, d1 - d0, 2, r), (u0 + u1) / 2, (z0 + z1) / 2, (d0 + d1) / 2),
    ball: (c, u, z, d, r, s = [1, 1, 1], rot, seg = 14) => { const g = new THREE.SphereGeometry(r, seg, Math.round(seg * 0.7)); g.scale(...s); put(c, g, u, z, d, rot); },
    apple: (c, u, z, d, r = 1.45, rot = [0.15, 0, 0.2]) => { turn(c, [[0, -0.8], [0.35, -0.92], [0.68, -0.74], [0.93, -0.2], [1, 0.2], [0.86, 0.66], [0.5, 0.88], [0.2, 0.82], [0, 0.62]].map(([a, b]) => [a * r, b * r]), u, z + r * 0.92, d, rot, 18); turn('stalk', [[0.07, 0], [0.05, 0.7]], u - 0.12, z + r * 1.6, d, rot, 5); },
    orange: (u, z, d, r = 1.45) => K.ball('orange', u, z + r * 0.95, d, r, [1, 0.95, 1], [0.3, 0, 0.4], 16),
    tomato: (u, z, d, r = 1.2) => { K.ball('tomato', u, z + r * 0.84, d, r, [1, 0.84, 1]); turn('stalk', [[0, 0.1], [0.5, 0.02], [0.06, 0.12], [0.06, 0.4]], u, z + r * 1.62, d, null, 5); },
    lemon: (u, z, d, a = 0.4) => turn('lemon', [[0, -1.5], [0.25, -1.32], [0.8, -0.8], [1, 0], [0.8, 0.8], [0.25, 1.32], [0, 1.5]], u, z + 1, d, [Math.PI / 2, 0, a], 12),
    carrot: (u, z, d, L, a) => { turn('carrot', [[0, 0], [0.2, 0.3], [0.45, L * 0.4], [0.68, L * 0.93], [0.4, L]], u, z + 0.65, d, [-Math.PI / 2, 0, a], 10); },
    cucumber: (u, z, d, L, a) => turn('cucumber', [[0, 0], [0.5, 0.2], [0.8, 1], [0.85, L / 2], [0.8, L - 1], [0.5, L - 0.2], [0, L]], u, z + 0.85, d, [-Math.PI / 2, 0, a], 12),
    bananas: (u, z, d, n = 5) => { for (let i = 0; i < n; i++) { const w = (i - (n - 1) / 2), pts = []; for (let j = 0; j <= 8; j++) { const t = j / 8, a = -1.05 + 2.1 * t; pts.push(V((0.35 + t * 0.95) * w * 1.05, 3.9 - 3.4 * Math.cos(a), 3.6 * Math.sin(a))); }
      const c = new THREE.CatmullRomCurve3(pts), g = new THREE.TubeGeometry(c, 14, 0.68, 7), P = g.attributes.position, v = V(0, 0, 0), q = V(0, 0, 0); for (let k = 0; k < P.count; k++) { const t = Math.floor(k / 8) / 14; c.getPointAt(t, q); v.fromBufferAttribute(P, k).sub(q).multiplyScalar(0.22 + 0.78 * Math.min(1, Math.min(t, 1 - t) * 6)).add(q); P.setXYZ(k, v.x, v.y, v.z); } g.rotateY(0.9); put('banana', g, u, z, d); } },
    grapes: (c, u, z, d, n = 34, seed = 5) => { const r = rng(seed); for (let i = 0; i < n; i++) { const t = r(), a = r() * 6.283, q = (1 - t * 0.75) * 1.75 * Math.sqrt(r()); K.ball(c, u + t * 5 - 2.5, z + 0.5 + Math.abs(Math.sin(a)) * q * 1.1, d + Math.cos(a) * q, 0.52, [1, 1, 1], null, 8); } turn('stalk', [[0.09, 0], [0.07, 1.6]], u - 2.4, z + 1.8, d, [0, 0, 0.9], 5); },
    cabbage: (u, z, d, r) => { for (let i = 0; i < 7; i++) { const g = new THREE.SphereGeometry(r * (0.9 + i * 0.022), 14, 10, 0, 3.6, 0.15, 2.1), P = g.attributes.position; for (let k = 0; k < P.count; k++) { const x = P.getX(k), y = P.getY(k), w = P.getZ(k), f = 1 + 0.05 * Math.sin(9 * Math.atan2(w, x) + i) * (0.5 + y / r / 2); P.setXYZ(k, x * f, y * f, w * f); } g.computeVertexNormals(); put('cabbage', g, u, z + r * 0.93, d, [0.3 * Math.sin(i * 2.4), i * 2.4, 0.3 * Math.cos(i * 2.4)]); } K.ball('cabbage', u, z + r * 0.9, d, r * 0.88); },
    broccoli: (u, z, d) => { const r = rng(9); turn('stem', [[0.8, 0], [0.65, 1.4], [1.3, 2.6]], u, z, d, null, 9); for (let i = 0; i < 26; i++) { const a = i * 2.4, q = Math.sqrt(i / 26); K.ball('broccoli', u + Math.cos(a) * q * 2, z + 3.4 - q * q * 1.1, d + Math.sin(a) * q * 2, 0.62 + r() * 0.25, [1, 0.85, 1], null, 7); } },
    melon: (u, z, d, r) => { const g = new THREE.SphereGeometry(r, 26, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2); put('melonRind', g, u, z + r * 0.99, d, [0.75, 0, 0]); // cut half, its face tipped to the front
      const f = [[0, 1, 'melonFlesh'], [0.86, 1, 'melonPith']], n = [0.75, 0, 0], at = (x, y, e) => V(x, e, y).applyEuler(new THREE.Euler(...n)); for (const [a, b, c] of f) { const h = a ? new THREE.RingGeometry(r * a, r * b, 28) : new THREE.CircleGeometry(r * 0.88, 28); h.rotateX(-Math.PI / 2); h.translate(0, a ? 0.03 : 0.02, 0); put(c, h, u, z + r * 0.99, d, n); }
      const s = rng(3); for (let i = 0; i < 22; i++) { const a = i * 2.4, q = r * (0.3 + 0.42 * s()), p = at(Math.cos(a) * q, Math.sin(a) * q, 0.05); K.ball('seed', u + p.x, z + r * 0.99 + p.y, d - p.z, 0.13, [1, 0.6, 1.5], n, 5); } },
    bottle: (c, u, z, d, r, h, cap = 'capBlue') => { turn(c, [[0, 0], [r * 0.9, 0], [r, 0.25], [r, h * 0.66], [r * 0.92, h * 0.74], [r * 0.42, h * 0.89], [r * 0.4, h * 0.93]], u, z, d, null, 18); turn(cap, [[r * 0.46, 0], [r * 0.46, h * 0.08], [0, h * 0.08]], u, z + h * 0.92, d, null, 14); },
    jar: (c, u, z, d, r, h, lid = 'lidGold') => { turn(c, [[0, 0], [r * 0.94, 0], [r, 0.2], [r, h * 0.78], [r * 0.88, h * 0.86]], u, z, d, null, 18); turn(lid, [[r * 0.92, 0], [r * 0.92, h * 0.15], [r * 0.85, h * 0.17], [0, h * 0.17]], u, z + h * 0.84, d, null, 18); },
    carton: (c, u0, u1, z, h, d0, d1) => { K.block(c, u0, u1, z, z + h * 0.8, d0, d1, 0.06); const w = u1 - u0, e = d1 - d0, g = new THREE.CylinderGeometry(0.08, Math.SQRT1_2, 1, 4, 1); g.rotateY(Math.PI / 4); const P = g.attributes.position; for (let i = 0; i < P.count; i++) if (P.getY(i) > 0) P.setX(i, Math.sign(P.getX(i)) * 0.5); g.scale(w, h * 0.16, e); g.computeVertexNormals(); put('white', g, (u0 + u1) / 2, z + h * 0.88, (d0 + d1) / 2); K.block('white', u0, u1, z + h * 0.94, z + h, (d0 + d1) / 2 - 0.08, (d0 + d1) / 2 + 0.08, 0.02); },
    tub: (c, lid, u0, u1, z0, z1, d0, d1) => { K.block(c, u0 + 0.12, u1 - 0.12, z0, z1 - 0.5, d0 + 0.12, d1 - 0.12, 0.3); K.block(lid, u0, u1, z1 - 0.55, z1, d0, d1, 0.2); },
    dabba: (u, z, d, r, h) => { F.lathe('steel', [[0, 0], [r - 0.1, 0], [r, 0.15], [r, h * 0.76], [r + 0.08, h * 0.77], [r + 0.08, h * 0.94], [r - 0.15, h], [0.5, h * 1.0], [0.4, h * 1.09], [0, h * 1.1]], u, z, d, { ...O, seg: 24 }); },
    egg: (u, z, d) => K.ball('egg', u, z + 1, d, 0.86, [1, 1.28, 1], null, 10),
  };
  return K;
}

export function fridge(F, it) {
  const W = it.w, D = it.d, H = it.h, S = 0.3, T = 1.6, f = 2.7, k = D - T, MID = [43.6, 46.4], I = { inner: true, r: 0.05, seg: 5 }, steelO = { r: 0.12 };
  // outer skin, then the white liner: fridge below, freezer above
  F.box('darkSteel', 0, S, 1.5, H, 2.6, D, steelO); F.box('darkSteel', W - S, W, 1.5, H, 2.6, D, steelO); F.box('darkSteel', S, W - S, H - S, H, 2.6, D, steelO); F.box('darkSteel', S, W - S, 1.5, 1.9, 2.6, D, steelO); F.box('darkSteel', S, W - S, 1.9, H - S, D - S, D, { r: 0 });
  for (const [a, b] of [[S, T], [W - T, W - S]]) F.box('upvc', a, b, 1.9, H - S, f, D - S, I);
  for (const [a, b] of [[1.9, 3.8], MID, [H - T, H - S]]) F.box('upvc', T, W - T, a, b, f, D - S, I);
  F.box('upvc', T, W - T, 3.8, H - T, k, D - S, I);
  F.box('black', 0.12, W - 0.12, 44.4, 45.4, 2.52, 2.69, { r: 0 }); F.box('black', 1, W - 1, 44.62, 45.18, 1.9, 2.52, { r: 0 }); F.box('black', 0.5, W - 0.5, 0, 2, 1.4, D - 1, {});
  F.box('lamp', W / 2 - 5, W / 2 + 5, MID[0] - 0.35, MID[0] - 0.02, 8, 9.4, { inner: true, r: 0.05 }); F.box('lamp', W / 2 - 4, W / 2 + 4, H - T - 0.35, H - T - 0.02, 8, 9.2, { inner: true, r: 0.05 });
  for (let i = 0; i < 6; i++) F.box('plateDark', W / 2 - 4, W / 2 + 4, 36.4 + i * 0.5, 36.6 + i * 0.5, k - 0.06, k, { inner: true, r: 0 }); // cold air vent
  const shelf = (z) => { F.box('panelGlass', T + 0.1, W - T - 0.1, z - 0.25, z, 8.2, k, { inner: true, r: 0 }); F.box('upvc', T + 0.05, W - T - 0.05, z - 0.55, z + 0.12, 7.6, 8.3, I); for (const [a, b] of [[T, T + 0.5], [W - T - 0.5, W - T]]) F.box('upvc', a, b, z - 0.75, z - 0.27, 8.3, k, I); };
  const Z = [14.2, 22.8, 32], X = kitchenware(F); Z.forEach(shelf); shelf(57);
  // vegetable and fruit drawers
  for (const [a, b] of [[T + 0.2, W / 2 - 0.1], [W / 2 + 0.1, W - T - 0.2]]) {
    F.box('panelGlass', a, b, 4.1, 12.4, 8, 8.2, { inner: true, r: 0 }); F.box('upvc', a, b, 12.2, 13.3, 7.6, 8.4, I); F.box('upvc', a, b, 3.9, 4.4, 7.8, 8.4, I);
    F.box('panelGlass', a, a + 0.15, 4.1, 12.6, 8.2, k - 0.5, { inner: true, r: 0 }); F.box('panelGlass', b - 0.15, b, 4.1, 12.6, 8.2, k - 0.5, { inner: true, r: 0 }); F.box('upvc', a + 0.2, b - 0.2, 3.85, 4.1, 8.4, k - 0.5, I);
  }
  const lo = 4.15; // fruit on the left, vegetables on the right
  [[3.7, 10.4], [6.7, 10.1], [9.8, 10.5], [12.3, 10.2], [4, 13.6], [7.4, 13.4], [10.8, 13.7], [4.2, 17], [7.8, 17], [11.4, 17]].forEach(([u, d], i) => (i % 3 === 1 ? X.orange(u, lo, d) : X.apple(i % 4 === 3 ? 'appleGreen' : 'apple', u, lo, d)));
  [[5.2, 11.8], [8.4, 11.8], [11.4, 12], [5.8, 15.2], [9.2, 15.2]].forEach(([u, d], i) => (i % 2 ? X.apple('apple', u, lo + 2.3, d) : X.orange(u, lo + 2.3, d))); X.apple('appleGreen', 7, lo + 4.4, 13.4);
  X.broccoli(17, lo, 11.6); X.cabbage(22.6, lo, 13.4, 2.9); [15.6, 17.1, 18.6].forEach((u, i) => X.carrot(u, lo + (i % 2) * 0.5, 14.8 + i * 0.3, 7, 0.06 * (i - 1))); [[20.4, 10], [23, 9.6], [25, 10.2]].forEach(([u, d]) => X.tomato(u, lo, d, 1.15)); [20.4, 22.4, 24.2].forEach((u, i) => X.cucumber(u, lo, 17.2, 7.6, 0.05 * (i - 1)));
  // first shelf: fruit bowl, watermelon, grapes
  { const z = Z[0] + 0.02; F.lathe('ceramic', [[0, 0.25], [1.6, 0], [1.7, 0.3], [3.3, 1.2], [4.5, 2.7], [4.62, 2.7], [4.6, 2.86], [4.4, 2.8], [3.1, 1.45], [0, 0.6]], 7, z, 14, { inner: true, seg: 32 });
    X.apple('apple', 5, z + 1.5, 12.4); X.orange(8.2, z + 1.4, 12); X.apple('appleGreen', 9.4, z + 1.6, 14.8); X.orange(5, z + 1.6, 15.6); X.apple('apple', 7.4, z + 2.7, 14.2, 1.4); X.lemon(7, z + 1.5, 16.8);
    X.melon(17.2, z, 15.6, 3.6); X.grapes('grape', 22.8, z, 11.6); X.grapes('grapeGreen', 23, z, 16.4, 26, 8); }
  // second shelf: bananas, steel dabbas, tubs, curd
  { const z = Z[1] + 0.02; X.dabba(5.4, z, 13.4, 3, 4.4); X.dabba(5.4, z + 4.5, 13.4, 2.4, 2.6); X.bananas(14, z, 14.4); X.tub('tubGreen', 'lidGreen', 19.4, 25.8, z, z + 3.1, 10.4, 17.6); X.tub('tubRed', 'lidBlue', 19.8, 25.4, z + 3.15, z + 5.7, 10.8, 17); X.jar('curd', 9.8, z, 21.4, 2, 4, 'lidBlue'); X.tub('tubGreen', 'lidRed', 13, 19, z, z + 3.6, 19.4, 25.6); }
  // top shelf: cartons, bottles, jars, cake box
  { const z = Z[2] + 0.02; X.carton('milk', 2.6, 6, z, 9.4, 11, 14.4); X.carton('juice', 6.6, 10, z, 9.4, 11.4, 14.8); X.bottle('water', 4.4, z, 18.6, 1.6, 10); X.bottle('water', 8.2, z, 19, 1.6, 10); X.jar('jam', 12.4, z, 12, 1.5, 4.2); X.jar('honey', 15.8, z, 12.4, 1.5, 4.8); X.jar('pickle', 14.2, z, 16.6, 1.8, 5.6, 'lidRed'); X.block('cheese', 18.2, 22.4, z, z + 1.6, 10.6, 13.6); X.block('butter', 18.6, 22, z + 1.62, z + 2.9, 11, 13.2); X.block('white', 18.4, 25.8, z, z + 4.4, 15.4, 23, 0.1); X.jar('curd', 24.6, z, 12, 1.6, 3.6, 'lidGreen'); }
  // freezer
  { const z = MID[1] + 0.02, y = 57.02; X.tub('iceCreamA', 'lidRed', 2.6, 9.4, z, z + 4.6, 10.4, 16.6); X.tub('iceCreamB', 'white', 2.8, 9.2, z + 4.65, z + 8.6, 10.6, 16.4); X.block('peas', 11, 17.6, z, z + 1.9, 10.6, 19, 0.7); X.block('corn', 11.2, 17.4, z + 1.8, z + 3.6, 11, 18.8, 0.7); X.block('frozenBox', 19, 25.6, z, z + 2, 10.2, 19, 0.08); X.block('peasBox', 19.2, 25.4, z + 2.02, z + 4, 10.4, 18.8, 0.08); X.block('frozenBox', 19.1, 25.3, z + 4.02, z + 5.9, 10.3, 18.6, 0.08);
    for (const e of [0, 1.7]) { F.box('plate', 3, 13, y + e, y + e + 0.3, 10, 14.6, { inner: true, r: 0.05 }); for (let i = 0; i < 7; i++) for (let j = 0; j < 3; j++) F.box('frosted', 3.3 + i * 1.38, 4.5 + i * 1.38, y + e + 0.3, y + e + 1.5, 10.25 + j * 1.45, 11.5 + j * 1.45, { inner: true, r: 0.12 }); }
    X.tub('tubRed', 'lidBlue', 15.4, 22, y, y + 3.4, 10.4, 17); X.tub('tubGreen', 'lidGreen', 15.6, 21.8, y + 3.45, y + 6.2, 10.6, 16.8); X.block('peas', 3.4, 12.6, y, y + 2.4, 16.6, 24, 0.8); }
  // doors: steel outside, white liner with a gasket and racks inside
  for (const [a, b, racks] of [[2, 44.6, [[5.4, 4.2], [20.4, 3.4], [32.6, 3]]], [45.2, H, [[49, 3.4], [59.4, 3]]]]) {
    const part = F.hinge(0, W, a, b, 'L', { label: 'fridge', th: 2.5 }), P = { part, ...I }, Y = kitchenware(F, { part }), top = b > 50;
    F.box('darkSteel', 0, W, a, b, 0, 2.2, { part, r: 0.35, innerF: 'K' }); F.box('plateDark', 0.7, W - 0.7, a + 0.7, b - 0.7, 2.2, 2.5, { ...P, r: 0 }); F.box('upvc', 1.9, W - 1.9, a + 2, b - 2, 2.2, 3.1, P);
    for (const [u0, u1] of [[1.95, 2.5], [W - 2.5, W - 1.95]]) F.box('upvc', u0, u1, a + 2.4, b - 2.4, 3.1, 6.9, P);
    for (const [z, h] of racks) { F.box('upvc', 2.5, W - 2.5, z - 0.3, z, 3.1, 6.9, P); F.box('panelGlass', 2.5, W - 2.5, z, z + h, 6.72, 6.88, { part, inner: true, r: 0 }); F.box('upvc', 2.5, W - 2.5, z + h - 0.35, z + h, 6.66, 6.94, P); }
    if (top) { F.box('steel', W / 2 - 2.4, W / 2 + 2.4, 46.4, 47.2, -0.04, 0.1, { part, r: 0 }); Y.block('frozenBox', 4, 10, 49, 55.4, 3.5, 5.4, 0.08); Y.block('peasBox', 11, 17, 49, 54.6, 3.6, 5.6, 0.08); Y.jar('jam', 20.4, 49, 4.9, 1.5, 4.4); Y.block('corn', 4.4, 11, 59.4, 64, 3.6, 5.4, 0.6); Y.block('butter', 13, 16.4, 59.4, 61.4, 3.7, 6.2); Y.block('cheese', 17.4, 22.6, 59.4, 62.2, 3.7, 6.2); continue; }
    const [z0, z1, z2] = racks.map((r) => r[0]);
    Y.bottle('water', 4.5, z0, 4.9, 1.55, 11.8); Y.bottle('water', 8, z0, 4.9, 1.55, 11.8); Y.bottle('cola', 11.5, z0, 4.9, 1.55, 11.6, 'lidRed'); Y.bottle('orangeDrink', 15, z0, 4.9, 1.55, 11.2, 'lidGreen'); Y.carton('milk', 17.4, 20.4, z0, 9.4, 3.4, 6.4); Y.carton('juice', 21, 24, z0, 9.4, 3.4, 6.4);
    Y.bottle('ketchup', 4.4, z1, 4.8, 1.3, 8.4, 'white'); Y.bottle('mustard', 7.4, z1, 4.8, 1.2, 7.8, 'lidRed'); Y.jar('pickle', 11, z1, 4.9, 1.6, 5.2, 'lidGold'); Y.jar('jam', 14.6, z1, 4.9, 1.5, 4.6); Y.jar('honey', 18, z1, 4.9, 1.5, 5); Y.bottle('sauceGreen', 21.4, z1, 4.8, 1.2, 8, 'white');
    F.box('upvc', 2.9, 18.6, z2, z2 + 0.5, 3.4, 6.5, P); for (let i = 0; i < 8; i++) for (const d of [4.15, 5.8]) if (i < 6 || d > 5) Y.egg(4 + i * 1.92, z2 + 0.25, d); Y.lemon(20.6, z2, 4.9, 0.2); Y.lemon(23, z2, 4.8, 1);
  }
}
