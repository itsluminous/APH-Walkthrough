// Geometry kit: collects everything into per-room / per-layer / per-material buckets.
// Two lighting paths: 'lm' surfaces (walls, floors, ceilings, panels) get a lightmap chart,
// 'vx' geometry (joinery, furniture) gets baked light per vertex. Moving parts carry a part index.
import * as THREE from 'three';
import { M } from '../coords.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const hash = (a, b, c) => { const s = Math.sin(a * 12.9898 + b * 78.233 + c * 37.719) * 43758.5453; return s - Math.floor(s); };
export const LM_TEXEL = 0.05; // metres per lightmap texel
export const ROT = { S: 0, E: Math.PI / 2, N: Math.PI, W: -Math.PI / 2 };

export class Kit {
  constructor() {
    this.buckets = new Map(); this.charts = []; this.parts = [null]; this.proxies = []; this.items = new Map();
    this.colliders = []; this.lights = []; this.portals = []; this.mirrors = [];
    this.room = 'living'; this.layer = 'structure'; this.item = null;
  }
  bucket(mat, kind) {
    const key = `${this.room}|${this.layer}|${mat}|${kind}`;
    let b = this.buckets.get(key);
    if (!b) this.buckets.set(key, b = { key, room: this.room, layer: this.layer, mat, kind, pos: [], nor: [], uv: [], uv1: [], part: [], inner: [], idx: [], chartOf: [] });
    return b;
  }
  // rectangle p0 + s*U + t*V (scene metres); normal = U x V
  lmRect(mat, p0, U, Vv, o = {}) {
    const b = this.bucket(mat, 'lm'), w = U.length(), h = Vv.length();
    if (w < 1e-3 || h < 1e-3) return;
    const n = U.clone().cross(Vv).normalize(), base = b.pos.length / 3, eU = U.clone().divideScalar(w), eV = Vv.clone().divideScalar(h);
    const ch = this.chart(p0, eU, eV, w, h, n, o);
    for (const [s, t] of [[0, 0], [1, 0], [1, 1], [0, 1]]) {
      const p = p0.clone().addScaledVector(U, s).addScaledVector(Vv, t);
      this.vert(b, p, n, o.uv ? o.uv(s * w, t * h, p) : [s * w, t * h], o); b.uv1.push(s, t); b.chartOf.push(ch);
    }
    b.idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
  }
  // planar polygon with holes; pts are [a,b] metres in the (eU,eV) frame at p0, all >= 0 and <= w,h
  lmPoly(mat, p0, eU, eV, w, h, contour, holes = [], o = {}) {
    const b = this.bucket(mat, 'lm'), n = eU.clone().cross(eV).normalize();
    const c = contour.map(([a, d]) => new THREE.Vector2(a, d)), hs = holes.map((q) => q.map(([a, d]) => new THREE.Vector2(a, d)));
    if (THREE.ShapeUtils.area(c) < 0) c.reverse();
    hs.forEach((q) => { if (THREE.ShapeUtils.area(q) > 0) q.reverse(); });
    const tris = THREE.ShapeUtils.triangulateShape(c, hs), all = [...c, ...hs.flat()], base = b.pos.length / 3;
    const ch = this.chart(p0, eU, eV, w, h, n, o);
    this.charts[ch].rings = [c, ...hs].map((q) => q.map((v) => [v.x, v.y])); // the chart is the bounding box: the baker must skip what lies outside the shape
    for (const q of all) {
      const p = p0.clone().addScaledVector(eU, q.x).addScaledVector(eV, q.y);
      this.vert(b, p, n, o.uv ? o.uv(q.x, q.y, p) : [q.x, q.y], o); b.uv1.push(q.x / w, q.y / h); b.chartOf.push(ch);
    }
    for (const t of tris) b.idx.push(base + t[0], base + t[1], base + t[2]);
  }
  chart(p0, eU, eV, w, h, n, o) {
    const cw = Math.max(2, Math.ceil(w / LM_TEXEL) + 1), chh = Math.max(2, Math.ceil(h / LM_TEXEL) + 1);
    this.charts.push({ p0: p0.clone(), eU: eU.clone(), eV: eV.clone(), w, h, n: n.clone(), cw, ch: chh, layer: this.layer });
    return this.charts.length - 1;
  }
  vert(b, p, n, uv, o) {
    b.pos.push(p.x, p.y, p.z); b.nor.push(n.x, n.y, n.z); b.uv.push(uv[0], uv[1]); b.part.push(o.part || 0); b.inner.push(o.inner ? 1 : 0);
  }
  packCharts() {
    const W = 1024, order = this.charts.map((c, i) => i).sort((a, b) => this.charts[b].ch - this.charts[a].ch);
    let x = 0, y = 0, rowH = 0;
    for (const i of order) {
      const c = this.charts[i];
      if (x + c.cw > W) { x = 0; y += rowH; rowH = 0; }
      c.x = x; c.y = y; x += c.cw; rowH = Math.max(rowH, c.ch);
    }
    this.atlas = { w: W, h: y + rowH };
    for (const b of this.buckets.values()) {
      for (let i = 0; i < b.chartOf.length; i++) {
        const c = this.charts[b.chartOf[i]];
        b.uv1[i * 2] = (c.x + 0.5 + b.uv1[i * 2] * (c.cw - 1)) / this.atlas.w;
        b.uv1[i * 2 + 1] = (c.y + 0.5 + b.uv1[i * 2 + 1] * (c.ch - 1)) / this.atlas.h;
      }
    }
  }
  collide(x0, y0, x1, y1, o = {}) { this.colliders.push({ x0: Math.min(x0, x1), y0: Math.min(y0, y1), x1: Math.max(x0, x1), y1: Math.max(y0, y1), layer: this.layer, ...o }); }
  // Frame for something at plan (x,y) whose front faces `facing`; origin = its front-left corner on the floor.
  frame(x, y, facing) { return new Frame(this, new THREE.Matrix4().makeRotationY(ROT[facing]).setPosition(x * M, 0, y * M)); }
  itemFrame(it) {
    const [x0, y0, x1, y1] = it.bbox, f = it.facing;
    const o = f === 'S' ? [x0, y1] : f === 'N' ? [x1, y0] : f === 'E' ? [x1, y1] : [x0, y0];
    return this.frame(o[0], o[1], f);
  }
}

// Local inches: u = left->right seen from the front, z = up from the floor, d = depth behind the front plane.
export class Frame {
  constructor(kit, m) { this.k = kit; this.m = m; this.nm = new THREE.Matrix3().setFromMatrix4(m); }
  p(u, z, d) { return V(u * M, z * M, -d * M).applyMatrix4(this.m); }
  sub(u, z, d, ry = 0, rx = 0, rz = 0) {
    const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')).setPosition(u * M, z * M, -d * M);
    return new Frame(this.k, this.m.clone().multiply(m));
  }
  box(mat, u0, u1, z0, z1, d0, d1, o = {}) {
    const lo = [Math.min(u0, u1), Math.min(z0, z1), -Math.max(d0, d1)], hi = [Math.max(u0, u1), Math.max(z0, z1), -Math.min(d0, d1)];
    const size = hi.map((v, i) => v - lo[i]); if (Math.min(...size) <= 0) return;
    const r = Math.min(o.r ?? 0.07, Math.min(...size) * 0.3), seg = o.seg ?? 14, b = this.k.bucket(mat, 'vx');
    const h0 = hash(lo[0] + this.m.elements[12] * 9, lo[1], lo[2] + this.m.elements[14] * 7), off = o.nouvoff ? [0, 0] : [h0 * 3, hash(h0, 1, 2) * 3];
    const t = V(0, 0, 0), nn = V(0, 0, 0), corner = {};
    const skip = o.skip || '';
    for (const [ax, sg, name] of [[0, 1, 'R'], [0, -1, 'L'], [1, 1, 'T'], [1, -1, 'B'], [2, 1, 'F'], [2, -1, 'K']]) {
      const a1 = ax === 0 ? 2 : 0, a2 = ax === 1 ? 2 : 1, hidden = skip.includes(name);
      const n1 = Math.max(1, Math.ceil(size[a1] / seg)), n2 = Math.max(1, Math.ceil(size[a2] / seg)), base = b.pos.length / 3;
      if (hidden) continue;
      const oo = o.innerF?.includes(name) ? { ...o, inner: true } : o; const N = [0, 0, 0]; N[ax] = sg; nn.set(...N).applyMatrix3(this.nm).normalize();
      for (let j = 0; j <= n2; j++) for (let i = 0; i <= n1; i++) {
        const c = [0, 0, 0]; c[ax] = sg > 0 ? hi[ax] : lo[ax];
        c[a1] = lo[a1] + r + (size[a1] - 2 * r) * i / n1; c[a2] = lo[a2] + r + (size[a2] - 2 * r) * j / n2;
        t.set(c[0] * M, c[1] * M, c[2] * M).applyMatrix4(this.m);
        let uv = [c[a1] * M, c[a2] * M]; if (o.grain === 'h') uv = [uv[1], uv[0]]; if (o.uvfit) uv = [(c[a1] - lo[a1]) / size[a1], (c[a2] - lo[a2]) / size[a2]];
        this.k.vert(b, t, nn, o.uvfit ? uv : [uv[0] + off[0], uv[1] + off[1]], oo);
      }
      const W = n1 + 1;
      const ccw = ax === 0 ? sg < 0 : ax === 1 ? sg < 0 : sg > 0;
      for (let j = 0; j < n2; j++) for (let i = 0; i < n1; i++) {
        const q = base + j * W + i; if (ccw) b.idx.push(q, q + 1, q + W + 1, q, q + W + 1, q + W); else b.idx.push(q, q + W + 1, q + 1, q, q + W, q + W + 1);
      }
      corner[name] = { base, n1, n2, W, a1, a2 };
    }
    if (r > 0.02) this._chamfer(b, corner);
  }
  _chamfer(b, c) {
    const edge = (f, side) => { const q = c[f]; if (!q) return null; const { base, n1, n2, W } = q; return side === 'a0' ? [base, base + n2 * W] : side === 'a1' ? [base + n1, base + n2 * W + n1] : side === 'b0' ? [base, base + n1] : [base + n2 * W, base + n2 * W + n1]; };
    const quad = (A, B) => { if (!A || !B) return; const p = (i) => V(b.pos[i * 3], b.pos[i * 3 + 1], b.pos[i * 3 + 2]), n = V(b.nor[A[0] * 3] + b.nor[B[0] * 3], b.nor[A[0] * 3 + 1] + b.nor[B[0] * 3 + 1], b.nor[A[0] * 3 + 2] + b.nor[B[0] * 3 + 2]);
      const a = p(A[0]), g = p(A[1]).sub(a).cross(p(B[0]).sub(a)); if (g.dot(n) > 0) b.idx.push(A[0], A[1], B[1], A[0], B[1], B[0]); else b.idx.push(A[0], B[1], A[1], A[0], B[0], B[1]); };
    // F/K: a1=x,a2=y | R/L: a1=z,a2=y | T/B: a1=x,a2=z
    quad(edge('F', 'a1'), edge('R', 'a1')); quad(edge('F', 'a0'), edge('L', 'a1')); quad(edge('K', 'a1'), edge('R', 'a0')); quad(edge('K', 'a0'), edge('L', 'a0'));
    quad(edge('F', 'b1'), edge('T', 'b1')); quad(edge('F', 'b0'), edge('B', 'b1')); quad(edge('K', 'b1'), edge('T', 'b0')); quad(edge('K', 'b0'), edge('B', 'b0'));
    quad(edge('R', 'b1'), edge('T', 'a1')); quad(edge('R', 'b0'), edge('B', 'a1')); quad(edge('L', 'b1'), edge('T', 'a0')); quad(edge('L', 'b0'), edge('B', 'a0'));
  }
  // lightmapped flat panel on the front plane at depth d
  panel(mat, u0, u1, z0, z1, d, o = {}) { const p = this.p(u0, z0, d); this.k.lmRect(mat, p, this.p(u1, z0, d).sub(p), this.p(u0, z1, d).sub(p), o); }
  // any three.js geometry authored in local inches (x=u, y=z, z=-d)
  geom(mat, g, o = {}) {
    if (o.at) g.translate(o.at[0], o.at[1], -o.at[2]);
    if (!g.index) { const n = g.attributes.position.count; g.setIndex([...Array(n).keys()]); }
    const b = this.k.bucket(mat, 'vx'), base = b.pos.length / 3, P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv, us = o.uvs ?? 1;
    const p = V(0, 0, 0), n = V(0, 0, 0);
    for (let i = 0; i < P.count; i++) {
      p.fromBufferAttribute(P, i).multiplyScalar(M).applyMatrix4(this.m); n.fromBufferAttribute(N, i).applyMatrix3(this.nm).normalize();
      this.k.vert(b, p, n, U ? [U.getX(i) * us, U.getY(i) * us] : [0, 0], o.innerF && N.getZ(i) < -0.5 ? { ...o, inner: true } : o);
    }
    for (let i = 0; i < g.index.count; i++) b.idx.push(base + g.index.getX(i));
    g.dispose();
  }
  cyl(mat, u, z, d, r, len, axis = 'y', o = {}) { // centred at (u,z,d)
    const g = new THREE.CylinderGeometry(o.r2 ?? r, r, len, o.seg ?? 14, o.hseg ?? Math.max(1, Math.round(len / 14)), !!o.open);
    if (axis === 'x') g.rotateZ(-Math.PI / 2); if (axis === 'z') g.rotateX(Math.PI / 2);
    this.geom(mat, g, { ...o, at: [u, z, d] });
  }
  lathe(mat, prof, u, z, d, o = {}) { const g = new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r, y)), o.seg ?? 24); this.geom(mat, g, { ...o, at: [u, z, d] }); }
  ball(mat, u, z, d, r, o = {}) { const g = new THREE.SphereGeometry(r, o.seg ?? 14, o.seg2 ?? 10); if (o.s) g.scale(...o.s); this.geom(mat, g, { ...o, at: [u, z, d] }); }
  tube(mat, pts, r, o = {}) { // pts: [u,z,d]
    const c = new THREE.CatmullRomCurve3(pts.map(([a, b, d]) => V(a, b, -d)), false, 'catmullrom', o.tension ?? 0.3);
    this.geom(mat, new THREE.TubeGeometry(c, o.n ?? pts.length * 5, r, o.seg ?? 8), o);
  }
  // soft box (cushions): superellipsoid-like rounding
  soft(mat, u0, u1, z0, z1, d0, d1, rad, o = {}) {
    const w = u1 - u0, h = z1 - z0, dd = d1 - d0, n = o.n ?? 8, g = new THREE.BoxGeometry(w, h, dd, n, n, n), P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv;
    const H = [w / 2, h / 2, dd / 2], R = Math.min(rad, ...H), c = V(0, 0, 0), q = V(0, 0, 0);
    for (let i = 0; i < P.count; i++) {
      q.fromBufferAttribute(P, i); // concentrate vertices toward the edges
      const e = [q.x / H[0], q.y / H[1], q.z / H[2]].map((v) => Math.sign(v) * Math.pow(Math.abs(v), 0.6)); q.set(e[0] * H[0], e[1] * H[1], e[2] * H[2]);
      c.set(Math.max(-H[0] + R, Math.min(H[0] - R, q.x)), Math.max(-H[1] + R, Math.min(H[1] - R, q.y)), Math.max(-H[2] + R, Math.min(H[2] - R, q.z)));
      const dir = q.clone().sub(c); const nn = dir.lengthSq() > 1e-9 ? dir.normalize() : V(N.getX(i), N.getY(i), N.getZ(i));
      if (dir.lengthSq() > 1e-9) q.copy(c).addScaledVector(nn, R);
      if (o.puff) { const f = (1 - (q.x / H[0]) ** 2) * (1 - (q.z / H[2]) ** 2); if (Math.abs(nn.y) > 0.5) q.y += Math.sign(nn.y) * o.puff * f; }
      if (o.puffz) { const f = (1 - (q.x / H[0]) ** 2) * (1 - (q.y / H[1]) ** 2); q.z += Math.sign(q.z) * o.puffz * f; }
      const a = [Math.abs(nn.x), Math.abs(nn.y), Math.abs(nn.z)], mx = a.indexOf(Math.max(...a));
      U.setXY(i, (mx === 0 ? q.z : q.x) * M, (mx === 1 ? q.z : q.y) * M);
      P.setXYZ(i, q.x, q.y, q.z); N.setXYZ(i, nn.x, nn.y, nn.z);
    }
    this.geom(mat, g, { ...o, at: [(u0 + u1) / 2, (z0 + z1) / 2, (d0 + d1) / 2] });
  }
  // ---- moving parts
  hinge(u0, u1, z0, z1, side, o = {}) {
    const d = o.d ?? 0, pivot = this.p(side === 'L' ? u0 : u1, z0, d), ang = (o.angle ?? 95) * Math.PI / 180 * (side === 'L' ? -1 : 1);
    return this._part({ type: 'hinge', pivot, axis: V(0, 1, 0), amount: ang, open0: o.open ? 1 : 0, label: o.label, door: o.door }, u0, u1, z0, z1, d, o.th ?? 0.75);
  }
  flap(u0, u1, z0, z1, o = {}) { // drop-down front, hinged along its bottom edge
    const axis = V(1, 0, 0).applyMatrix3(this.nm).normalize();
    return this._part({ type: 'hinge', pivot: this.p(u0, z0, 0), axis, amount: Math.PI * 0.45, open0: 0, label: o.label }, u0, u1, z0, z1, 0, 0.75);
  }
  roll(u0, u1, z0, z1, o = {}) { // roller blind: shrinks towards its top edge
    return this._part({ type: 'roll', pivot: this.p(u0, z1, 0), amount: 0.94, open0: o.open ? 1 : 0, label: o.label }, u0, u1, z0, z1, o.d ?? 0, 0.5);
  }
  slide(u0, u1, z0, z1, travel, o = {}) {
    const dir = (o.along === 'u' ? V(Math.sign(travel), 0, 0) : V(0, 0, 1)).applyMatrix3(this.nm).normalize();
    return this._part({ type: 'slide', dir, amount: Math.abs(travel) * M, open0: o.open ? 1 : 0, label: o.label, door: o.door }, u0, u1, z0, z1, o.d ?? 0, o.th ?? 0.75, o.boxes);
  }
  // `boxes` [u0,u1,z0,z1,d0,d1]: what can be pointed at, for a piece you can see through
  _part(part, u0, u1, z0, z1, d, th, boxes = [[u0, u1, z0, z1, d, d + th]]) {
    const k = this.k, i = k.parts.length; Object.assign(part, { i, item: k.item?.id ?? null, room: k.room, layer: k.layer }); k.parts.push(part);
    for (const [a, b, p, q, e, f] of boxes) k.proxies.push({ part: i, m: this.m.clone().multiply(new THREE.Matrix4().makeTranslation((a + b) / 2 * M, (p + q) / 2 * M, -(e + f) / 2 * M)), size: [(b - a) * M, (q - p) * M, (f - e) * M] });
    return i;
  }
}
export function partMatrix(part, t, out = new THREE.Matrix4()) {
  if (part.type === 'slide') return out.makeTranslation(part.dir.x * part.amount * t, part.dir.y * part.amount * t, part.dir.z * part.amount * t);
  if (part.type === 'roll') { const s = 1 - part.amount * t; return out.makeScale(1, s, 1).setPosition(0, part.pivot.y * (1 - s), 0); }
  const r = new THREE.Matrix4().makeRotationAxis(part.axis, part.amount * t);
  return out.makeTranslation(part.pivot.x, part.pivot.y, part.pivot.z).multiply(r).multiply(new THREE.Matrix4().makeTranslation(-part.pivot.x, -part.pivot.y, -part.pivot.z));
}
export { V };
