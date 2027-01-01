// Real-time view of the home: baked light + real-time sun, room reflections, moving doors and shutters.
import * as THREE from 'three';
import { MeshBVH } from 'three-mesh-bvh';
import { buildHome, FLAT } from './build/index.js';
import { partMatrix } from './build/kit.js';
import { DROP_Z } from './build/shell.js';
import { M } from './coords.js';
import { Materials, partDepthMaterial } from './materials.js';
import { makeSky, SUN_DIR } from './sky.js';
import { loadLight, lightName } from './lightdata.js';
import { Player } from './player.js';
import { makeNotes } from './notes.js';
import { VIEWS } from './views.js';
import { workOf } from '../data/materials.js';
import { layerOn, layerOf } from '../data/layers.js';

const BASE = import.meta.env.BASE_URL, REACH = 4.5, ZMAX = 4, CUT = 108.5 * M, H = FLAT.meta.ceilingHeight.value;
export class Walkthrough {
  constructor(el, state, hooks) { this.el = el; this.state = { ...state }; this.hooks = hooks; }
  async init() {
    const touch = matchMedia('(pointer:coarse)').matches; this.touch = touch;
    const r = this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }); this.el.replaceChildren(r.domElement);
    r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = 1; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.shadowMap.autoUpdate = false; r.info.autoReset = false;
    this.quality = touch ? 1 : 2; this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(66, 1, 0.04, 120);
    this.scene.add(this.sky = makeSky()); const sun = this.sun = new THREE.DirectionalLight(0xfff0d8, 1.9); const c = new THREE.Vector3(223 * M, 1.2, 286 * M); sun.position.copy(c).addScaledVector(SUN_DIR, 22); sun.target.position.copy(c); sun.castShadow = true; sun.shadow.mapSize.setScalar(touch ? 2048 : 4096); Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 45 }); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.012; sun.shadow.radius = 3; this.scene.add(sun, sun.target);
    this.hooks.progress?.(0.1, 'Building rooms'); await new Promise((q) => setTimeout(q));
    this.kit = buildHome(); this.mats = new Materials(BASE, Math.min(8, r.capabilities.getMaxAnisotropy()), () => {}); this.build(); this.hooks.progress?.(0.4, 'Loading light');
    this.player = new Player(this.cam, this.kit); this.player.vis = this.state; this.player.open = this.t; this.notes = makeNotes(this.scene, FLAT);
    await this.applyVariant(); this.hooks.progress?.(0.85, 'Finishing');
    this.zoom = 1; this.fov0 = 64; this.goto('living'); this.input(); this.resize(); new ResizeObserver(() => this.resize()).observe(this.el);
    await r.compileAsync(this.scene, this.cam); this.captureRooms(); this.clock = performance.now(); r.setAnimationLoop((t) => this.frame(t)); this.hooks.progress?.(1, 'Ready');
  }
  build() {
    const k = this.kit, n = k.parts.length; this.t = new Float32Array(n); this.goal = new Float32Array(n); this.partData = new Float32Array(n * 16); k.parts.forEach((p, i) => { this.t[i] = this.goal[i] = p?.open0 || 0; }); this.partTex = new THREE.DataTexture(this.partData, n * 4, 1, THREE.RGBAFormat, THREE.FloatType); this.mats.u.uParts.value = this.partTex; for (let i = 0; i < n; i++) this.setPart(i);
    this.boxes = {}; for (const rm of FLAT.rooms) { if (rm.exterior) continue; const xs = rm.polygon.map((p) => p[0] * M), ys = rm.polygon.map((p) => p[1] * M), v = VIEWS[rm.id]; this.boxes[rm.id] = { min: new THREE.Vector3(Math.min(...xs), 0, Math.min(...ys)), max: new THREE.Vector3(Math.max(...xs), H * M, Math.max(...ys)), probe: new THREE.Vector3((v.probe?.[0] ?? (Math.min(...xs) + Math.max(...xs)) / 2 / M) * M, 1.35, (v.probe?.[1] ?? (Math.min(...ys) + Math.max(...ys)) / 2 / M) * M) }; }
    this.meshes = []; const depth = partDepthMaterial(this.mats.u); let at = 0;
    for (const b of k.buckets.values()) {
      const g = new THREE.BufferGeometry(), cnt = b.pos.length / 3, hasPart = b.part.some((p) => p); const A = (nm, a, s) => g.setAttribute(nm, new THREE.Float32BufferAttribute(a, s)); A('position', b.pos, 3); A('normal', b.nor, 3); A('uv', b.uv, 2); if (b.kind === 'lm') A('uv1', b.uv1, 2); else g.setAttribute('aLight', new THREE.BufferAttribute(new Float32Array(cnt * 3), 3)); if (hasPart) A('aPart', b.part, 1); g.setIndex(b.idx); g.computeBoundingSphere(); if (hasPart) g.boundingSphere.radius += 1;
      const room = this.boxes[b.room] ? b.room : 'living', m = this.mats.get(b.mat, room, b.kind === 'lm', hasPart, this.boxes[room]), mesh = new THREE.Mesh(g, m); mesh.matrixAutoUpdate = false; const see = m.transparent; mesh.castShadow = !see && b.layer !== 'caps'; mesh.receiveShadow = !m.userData.lamp; m.shadowSide = THREE.DoubleSide; if (hasPart) mesh.customDepthMaterial = depth; mesh.userData = { layer: b.layer, room: b.room, mat: b.mat, at, cnt, kind: b.kind }; if (see) mesh.renderOrder = b.mat === 'sheer' ? 3 : 2; at += cnt; this.scene.add(mesh); this.meshes.push(mesh);
    }
    // solid roof that only the sun sees, so no light leaks along the ceiling line
    const roof = new THREE.Mesh(new THREE.BoxGeometry(440 * M, 0.3, 574 * M), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, side: THREE.DoubleSide })); roof.position.set(220 * M, (H + 0.1) * M + 0.15, 287 * M); roof.castShadow = true; this.scene.add(roof); this.roof = roof;
    // the same for outer walls: their drawn face is paper thin, and the sun would slip past it along the corners
    for (const w of FLAT.walls) { if (!w.exterior || w.rooms.some((r) => /^balcony/.test(r))) continue; const v = w.exteriorFace === 'W' || w.exteriorFace === 'E', lo = v ? 'y0' : 'x0', hi = v ? 'y1' : 'x1'; let segs = [[w[lo], w[hi]]];
      for (const o of FLAT.openings) { if ((o.axis === 'y') !== v) continue; const c = v ? o.x : o.y, a = (v ? o.y : o.x) - o.width / 2 - 1, b = a + o.width + 2; if (c < (v ? w.x0 : w.y0) - 1 || c > (v ? w.x1 : w.y1) + 1) continue; segs = segs.flatMap(([s, e]) => (b <= s || a >= e ? [[s, e]] : [[s, a], [b, e]].filter(([p, q]) => q - p > 0.5))); }
      for (const [s, e] of segs) { const q = { ...w, [lo]: s, [hi]: e }, m = new THREE.Mesh(new THREE.BoxGeometry((q.x1 - q.x0) * M, H * M, (q.y1 - q.y0) * M), roof.material); m.position.set((q.x0 + q.x1) / 2 * M, H * M / 2, (q.y0 + q.y1) / 2 * M); m.castShadow = true; this.scene.add(m); } }
    // invisible boxes for clicking on doors and shutters
    this.hit = k.proxies.map((p) => { const m = new THREE.Mesh(new THREE.BoxGeometry(...p.size.map((s) => Math.max(s, 0.03)))); m.userData = { part: p.part, base: p.m }; m.matrixAutoUpdate = false; return m; }); this.ray = new THREE.Raycaster(); this.ray.far = this.reach; this.wallHit = this.meshes.filter((m) => m.userData.kind === 'lm' && !m.material.transparent);
    // boxes for asking what a piece of interior work is made of, and an outline for the chosen one
    this.works = FLAT.furniture.filter((it) => workOf(it.id)).map((it) => { const [x0, y0, x1, y1] = it.bbox, m = new THREE.Mesh(new THREE.BoxGeometry(Math.max(x1 - x0, 1.2) * M, it.h * M, Math.max(y1 - y0, 1.2) * M)); m.position.set(it.x * M, (it.elevation + it.h / 2) * M, it.y * M); m.updateMatrixWorld(); m.userData = it; return m; });
    this.solid = this.solidLayers();
    this.marks = new THREE.Group(); this.scene.add(this.marks); this.markMat = new THREE.LineBasicMaterial({ color: 0xff6a2b, toneMapped: false, depthTest: false, transparent: true });
    this.mirrorSetup();
  }
  // everything that stands still and is not glass, one search tree per layer: what the eye cannot see past, the pointer cannot reach past
  solidLayers() {
    const by = {}; for (const m of this.meshes) if (!m.material.transparent && m.userData.layer !== 'caps') (by[m.userData.layer] ??= []).push(m.geometry);
    return Object.entries(by).map(([layer, list]) => {
      const pos = new Float32Array(list.reduce((n, g) => n + g.attributes.position.array.length, 0)), idx = []; let at = 0;
      for (const g of list) { const p = g.attributes.aPart?.array, I = g.index.array; pos.set(g.attributes.position.array, at * 3); for (let i = 0; i < I.length; i += 3) if (!p?.[I[i]]) idx.push(at + I[i], at + I[i + 1], at + I[i + 2]); at += g.attributes.position.count; }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setIndex(idx); return { layer, bvh: new MeshBVH(g) };
    });
  }
  get reach() { return this.overview ? 12 : REACH; }
  blocked(d) { const { origin: o, direction: v } = this.ray.ray, from = this.overview && v.y < 0 ? Math.max(0, (o.y - CUT) / -v.y) : 0; return this.solid.some((s) => this.layerOn(s.layer) && s.bvh.raycastFirst(this.ray.ray, THREE.DoubleSide, from, d - 0.06)); } // with the roof off, what was up there blocks nothing
  pickWork(ndc) { this.ray.setFromCamera(ndc || new THREE.Vector2(), this.cam); this.ray.far = 9; const h = this.ray.intersectObjects(this.works.filter((m) => this.layerOn(layerOf(m.userData))), false)[0]; this.ray.far = this.reach; return !h || this.blocked(h.distance) ? null : workOf(h.object.userData.id); }
  mark(work) { for (const l of this.marks.children) l.geometry.dispose(); this.marks.clear(); this.marked = work; if (!work) return; for (const m of this.works) if (work.items.includes(m.userData.id)) { const l = new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry), this.markMat); l.position.copy(m.position); l.scale.setScalar(1.004); l.renderOrder = 30; this.marks.add(l); } }
  face(work) { // stand in the work's room and turn towards it
    if (work.room !== this.room) { this.goto(work.room); this.step(0); } const b = new THREE.Box3(); for (const m of this.works) if (work.items.includes(m.userData.id)) b.expandByObject(m); if (b.isEmpty()) return; const c = b.getCenter(new THREE.Vector3()), p = this.player, d = Math.hypot(c.x - p.x, c.z - p.z), dy = c.y - this.cam.position.y; let yaw = Math.atan2(-(c.x - p.x), -(c.z - p.z)); yaw += Math.round((p.ty - yaw) / (2 * Math.PI)) * 2 * Math.PI; p.ty = yaw; p.tp = Math.max(-0.7, Math.min(0.5, Math.atan2(dy, Math.max(d, 0.5)) * 0.8));
  }
  setPart(i) { const p = this.kit.parts[i], m = p ? partMatrix(p, this.t[i] * this.t[i] * (3 - 2 * this.t[i])) : new THREE.Matrix4(); m.toArray(this.partData, i * 16); this.partTex.needsUpdate = true; return m; }
  layerOn(l) { return l === 'caps' ? !!this.overview : layerOn(l, this.state); }
  async applyVariant() {
    const s = this.state, name = lightName(s.night, s.interior, s.furniture, s.proposed), tok = this.tok = Symbol(); this.lights ??= new Map(); let L = this.lights.get(name);
    if (!L) { try { L = await loadLight(`${BASE}assets/light/${name}`, this.kit); this.lights.set(name, L); if (this.lights.size > 3) { const k0 = this.lights.keys().next().value; this.lights.get(k0).map.dispose(); this.lights.delete(k0); } } catch (e) { console.error(e); this.hooks.error?.('Lighting data could not be loaded. Check the connection and reload.'); } }
    if (tok !== this.tok) return; if (!L) { for (const m of this.meshes) m.visible = this.shown(m); return; } const seen = new Set();
    for (const m of this.meshes) { const u = m.userData; m.visible = this.shown(m); if (u.kind === 'lm') { const mm = m.material; if (!mm.lightMap) mm.needsUpdate = true; mm.lightMap = L.map; seen.add(mm); } else if (m.visible) { const a = m.geometry.attributes.aLight; a.array.set(L.verts.subarray(u.at * 3, (u.at + u.cnt) * 3)); a.needsUpdate = true; } }
    this.sky.material.uniforms.night.value = s.night ? 1 : 0; this.sun.intensity = s.night ? 0 : 1.9; this.mats.u.uLamp.value = s.night ? 1 : 0.12; this.renderer.shadowMap.needsUpdate = true; if (this.clock) this.captureRooms(); this.fade = 0;
  }
  captureRooms() { // small reflection cube per room, prefiltered
    const r = this.renderer, pm = this.pm ??= new THREE.PMREMGenerator(r), rt = this.cubeRT ??= new THREE.WebGLCubeRenderTarget(this.quality > 1 ? 256 : 128, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }), cc = this.cubeCam ??= new THREE.CubeCamera(0.05, 60, rt), tm = r.toneMapping; r.toneMapping = THREE.NoToneMapping; this.mats.u.uReflOn.value = 0; this.notes.group.visible = false; const old = this.env || {}; this.env = {}; for (const m of this.mirrors) m.mesh.visible = false;
    for (const [id, b] of Object.entries(this.boxes)) { cc.position.copy(b.probe); cc.update(r, this.scene); this.env[id] = pm.fromCubemap(rt.texture); }
    for (const m of this.mats.map.values()) { const e = this.env[m.userData.room]?.texture; if (!m.envMap) m.needsUpdate = true; m.envMap = e; m.envMapIntensity = m.metalness > 0.5 ? 1.15 : 0.9; }
    for (const o of Object.values(old)) o.dispose(); r.toneMapping = tm; this.notes.group.visible = true;
  }
  // ---- planar reflections: floor (glossy tiles) and the nearest mirror
  mirrorSetup() {
    this.floorRT = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, samples: 0 }); this.mats.u.uRefl.value = this.floorRT.texture; this.mirRT = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 }); this.vcam = new THREE.PerspectiveCamera(); this.vcam.matrixAutoUpdate = false; this.mirrors = [];
    for (const q of this.kit.mirrors) { const pts = q.outline || [[q.u0, q.z0], [q.u1, q.z0], [q.u1, q.z1], [q.u0, q.z1]], sh = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))), g = new THREE.ShapeGeometry(sh), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const v = q.F.p(P.getX(i), P.getY(i), q.d - 0.03); P.setXYZ(i, v.x, v.y, v.z); } g.computeBoundingSphere(); g.computeVertexNormals(); const o = q.F.p(0, 0, q.d), n = q.F.p(0, 0, q.d - 1).sub(o).normalize(); const mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: { t: { value: this.mirRT.texture }, vp: { value: new THREE.Matrix4() } }, side: THREE.DoubleSide, vertexShader: 'varying vec4 c; uniform mat4 vp; void main(){ c=vp*vec4(position,1.); gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec4 c; uniform sampler2D t; void main(){ vec2 q=c.xy/c.w*.5+.5; gl_FragColor=vec4(texture2D(t,q).rgb*vec3(.93,.95,.95),1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' })); mesh.visible = false; this.scene.add(mesh); this.mirrors.push({ mesh, o, n, layer: q.layer, room: q.room }); }
  }
  reflectCam(o, n) { // virtual camera behind plane (o,n), clipped at the plane
    const c = this.vcam, src = this.cam, S = new THREE.Matrix4().set(1 - 2 * n.x * n.x, -2 * n.x * n.y, -2 * n.x * n.z, 0, -2 * n.x * n.y, 1 - 2 * n.y * n.y, -2 * n.y * n.z, 0, -2 * n.x * n.z, -2 * n.y * n.z, 1 - 2 * n.z * n.z, 0, 0, 0, 0, 1), d = o.dot(n); S.setPosition(2 * d * n.x, 2 * d * n.y, 2 * d * n.z);
    const pos = src.position.clone().applyMatrix4(S), f = new THREE.Vector3(0, 0, -1).transformDirection(src.matrixWorld), up = new THREE.Vector3(0, 1, 0).transformDirection(src.matrixWorld), refl = (v) => v.addScaledVector(n, -2 * v.dot(n)); refl(f); refl(up); c.position.copy(pos); c.up.copy(up); c.matrix.lookAt(pos, pos.clone().add(f), up); c.matrix.setPosition(pos); c.matrixWorld.copy(c.matrix); c.matrixWorldInverse.copy(c.matrixWorld).invert(); c.matrixWorldAutoUpdate = false; c.projectionMatrix.copy(src.projectionMatrix);
    const pl = new THREE.Plane().setFromNormalAndCoplanarPoint(n, o).applyMatrix4(c.matrixWorldInverse), cp = new THREE.Vector4(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant), P = c.projectionMatrix.elements, q = new THREE.Vector4((Math.sign(cp.x) + P[8]) / P[0], (Math.sign(cp.y) + P[9]) / P[5], -1, (1 + P[10]) / P[14]); cp.multiplyScalar(2 / cp.dot(q)); P[2] = cp.x; P[6] = cp.y; P[10] = cp.z + 1 - 0.0005; P[14] = cp.w; c.projectionMatrixInverse.copy(c.projectionMatrix).invert(); return c;
  }
  renderReflections() {
    const r = this.renderer, tm = r.toneMapping, u = this.mats.u; r.toneMapping = THREE.NoToneMapping; u.uReflOn.value = 0; const nv = this.notes.group.visible; this.notes.group.visible = this.marks.visible = false; let best = null, bd = 6;
    for (const m of this.mirrors) { m.mesh.visible = false; if (!this.layerOn(m.layer)) continue; const v = this.cam.position.clone().sub(m.o), d = v.length(); m.mesh.geometry.boundingSphere; if (v.dot(m.n) > 0.02 && d < bd && this.frustum.intersectsSphere(m.mesh.geometry.boundingSphere) && (m.room === this.room || d < 3.2)) { bd = d; best = m; } }
    // the floor camera is a true rotation, so its picture is left-right swapped; the shader samples it swapped back
    if (this.quality > 1 && !this.overview) { const fl = this.floorMeshes ??= this.meshes.filter((m) => m.material.defines.PLANAR !== undefined && m.userData.kind === 'lm'); fl.forEach((m) => { m.userData.v = m.visible; m.visible = false; }); const c = this.reflectCam(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 1, 0)); r.setRenderTarget(this.floorRT); r.clear(); r.render(this.scene, c); fl.forEach((m) => { m.visible = m.userData.v; }); u.uReflOn.value = 1; }
    if (best) { const c = this.reflectCam(best.o, best.n); best.mesh.material.uniforms.vp.value.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse); const on = u.uReflOn.value; u.uReflOn.value = 0; r.setRenderTarget(this.mirRT); r.clear(); r.render(this.scene, c); u.uReflOn.value = on; best.mesh.visible = true; }
    r.setRenderTarget(null); r.toneMapping = tm; this.notes.group.visible = nv; this.marks.visible = true;
  }
  resize() { const w = this.el.clientWidth || 1, h = this.el.clientHeight || 1, pr = Math.min(devicePixelRatio || 1, this.quality > 1 ? 2 : this.quality > 0 ? 1.6 : 1); this.renderer.setPixelRatio(pr); this.renderer.setSize(w, h); this.cam.aspect = w / h; this.fov0 = w < h ? 78 : 64; this.applyZoom(); const W = Math.round(w * pr), H = Math.round(h * pr); this.mats.u.uRes.value.set(W, H); this.floorRT.setSize(W >> 1, H >> 1); this.mirRT.setSize(Math.min(1400, W), Math.round(Math.min(1400, W) * H / W)); }
  // ---- zoom: narrows the view; the point under the fingers or the pointer stays where it is
  applyZoom() { this.cam.fov = 2 * Math.atan(Math.tan(this.fov0 * Math.PI / 360) / this.zoom) * 180 / Math.PI; this.cam.updateProjectionMatrix(); }
  setZoom(z, ndc) {
    z = Math.max(1, Math.min(ZMAX, z)); if (z < 1.04) z = 1; if (z === this.zoom) return; const t = Math.tan(this.fov0 * Math.PI / 360), a = (n, asp, q) => Math.atan(n * t * asp / q);
    if (ndc) this.player.look(a(ndc.x, this.cam.aspect, this.zoom) - a(ndc.x, this.cam.aspect, z), -(a(ndc.y, 1, this.zoom) - a(ndc.y, 1, z))); this.zoom = z; this.applyZoom(); this.hooks.zoom?.(z);
  }
  // ---- controls
  input() {
    const c = this.renderer.domElement, p = this.player, S = 0.0024, touches = new Map(); c.style.touchAction = 'none'; let drag = null, joy = null, pinch = null;
    const locked = () => document.pointerLockElement === c, ndcOf = (x, y) => { const b = c.getBoundingClientRect(); return new THREE.Vector2((x - b.left) / b.width * 2 - 1, 1 - (y - b.top) / b.height * 2); };
    const far = (o) => Math.hypot(o.x - o.x0, o.y - o.y0), fresh = (o) => !o || (performance.now() - o.t < 260 && far(o) < 14), tap = (o, dist, ms) => far(o) < dist && o.max < dist * 1.6 && performance.now() - o.t < ms;
    const mk = (e) => ({ id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, max: 0, t: performance.now(), touch: e.pointerType === 'touch' }), dropJoy = () => { joy = null; p.joy = [0, 0]; p.joyRun = false; this.hooks.joy?.(null); };
    const startPinch = () => { const [a, b] = [...touches.values()]; if (joy) dropJoy(); drag = null; pinch = { a: a.id, b: b.id, d: Math.max(20, Math.hypot(a.x - b.x, a.y - b.y)), z: this.zoom, mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 }; };
    addEventListener('keydown', (e) => { if (!this.active || e.target.matches?.('input,select,textarea')) return; if (/^(Key[WASD]|Arrow|Shift)/.test(e.code)) { p.keys.add(e.code); e.preventDefault(); } if (e.code === 'KeyX' && !e.repeat && !e.metaKey && !e.ctrlKey) this.setDuck(!p.duck); if (e.code === 'KeyY' && !e.repeat && !e.metaKey && !e.ctrlKey) this.setFly(!p.fly || !!p.down); if ((e.code === 'KeyE' || e.code === 'Space') && !e.repeat) { this.use(); e.preventDefault(); } }); addEventListener('keyup', (e) => p.keys.delete(e.code)); addEventListener('blur', () => p.keys.clear());
    c.addEventListener('pointerdown', (e) => {
      if (!this.active) return; const o = mk(e), left = e.clientX < innerWidth * 0.42 && e.clientY > innerHeight * 0.45; try { c.setPointerCapture(e.pointerId); } catch { /* pointer already gone */ }
      if (o.touch) { touches.set(o.id, o); if (pinch) return; if (touches.size === 2 && (joy ? fresh(joy) && !drag : drag && (!left || fresh(drag)))) return startPinch(); } // two fingers landing together zoom; a thumb already walking keeps walking
      if (o.touch && !joy && left) { joy = o; this.hooks.joy?.([o.x, o.y], [0, 0]); } else if (!drag) drag = o;
    });
    c.addEventListener('pointermove', (e) => {
      if (!this.active) return; if (locked()) { if (Math.abs(e.movementX) < 300) p.look(e.movementX * S / this.zoom, e.movementY * S / this.zoom); return; }
      const o = touches.get(e.pointerId) || (drag?.id === e.pointerId ? drag : null); if (!o) return; const dx = e.clientX - o.x, dy = e.clientY - o.y; o.x = e.clientX; o.y = e.clientY; o.max = Math.max(o.max, far(o)); const g = (o.touch ? 0.0055 : 0.0042) / this.zoom;
      if (pinch) { const a = touches.get(pinch.a), b = touches.get(pinch.b); if (!a || !b) return; const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2; p.look(-(mx - pinch.mx) * g, -(my - pinch.my) * g); pinch.mx = mx; pinch.my = my; this.setZoom(pinch.z * Math.hypot(a.x - b.x, a.y - b.y) / pinch.d, ndcOf(mx, my)); return; }
      if (o === joy) { const jx = o.x - o.x0, jy = o.y - o.y0, l = Math.hypot(jx, jy), m = Math.min(1, l / 52); p.joy = l < 7 ? [0, 0] : [jx / l * m, jy / l * m]; p.joyRun = l > 95; this.hooks.joy?.([o.x0, o.y0], p.joy); } else if (o === drag) p.look(-dx * g, -dy * g);
    });
    const up = (e) => {
      const ended = e.type === 'pointerup'; touches.delete(e.pointerId);
      if (pinch) { if (e.pointerId === pinch.a || e.pointerId === pinch.b) { pinch = null; const r = [...touches.values()][0]; if (r) { drag = r; r.max = 999; } } return; } // the finger left on the glass looks around
      if (joy?.id === e.pointerId) { const o = joy; dropJoy(); if (ended && tap(o, 12, 350)) this.use(ndcOf(o.x0, o.y0), 26); }
      else if (drag?.id === e.pointerId) { const o = drag; drag = null; if (ended && tap(o, o.touch ? 16 : 8, o.touch ? 600 : 2000)) { if (locked()) this.use(); else this.use(ndcOf(o.x0, o.y0), o.touch ? 26 : 10); } }
    };
    c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
    c.addEventListener('wheel', (e) => { if (!this.active) return; e.preventDefault(); const d = e.deltaY * (e.deltaMode ? 16 : 1); this.setZoom(this.zoom * Math.exp(-Math.max(-120, Math.min(120, d)) * (e.ctrlKey ? 0.01 : 0.0022)), locked() ? null : ndcOf(e.clientX, e.clientY)); }, { passive: false });
  }
  cast(ndc) {
    this.ray.setFromCamera(ndc, this.cam); const h = this.ray.intersectObjects(this.hitOn, false)[0]; if (!h) return null; const part = h.object.userData.part;
    return this.blocked(h.distance) ? null : { part, d: h.distance };
  }
  // the part under a point on screen; a near miss within `slack` pixels still counts
  pick(ndc, slack = 14) {
    const at = ndc || new THREE.Vector2(), q = new THREE.Vector2(), w = this.el.clientWidth || 1, h = this.el.clientHeight || 1; for (const m of this.hit) m.matrixWorld.fromArray(this.partData, m.userData.part * 16).multiply(m.userData.base); this.hitOn = this.hit.filter((m) => this.layerOn(this.kit.parts[m.userData.part].layer)); if (!this.hitOn.length) return null;
    const c = this.cast(at); if (c) return c.part; for (const f of [0.5, 1]) { let best = null; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r = this.cast(q.set(at.x + Math.cos(a) * slack * f * 2 / w, at.y + Math.sin(a) * slack * f * 2 / h)); if (r && (!best || r.d < best.d)) best = r; } if (best) return best.part; }
    // nothing there: looking into an open cupboard or drawer means closing it
    this.hitOn = this.hitOn.filter((m) => { const i = m.userData.part, p = this.kit.parts[i]; if (this.goal[i] < 0.5 || p.door || /balcony|room|window/.test(p.label || '')) return false; m.matrixWorld.copy(m.userData.base); return true; }); return this.hitOn.length ? this.cast(at)?.part ?? null : null;
  }
  use(ndc, slack) { if (this.state.materials && document.pointerLockElement !== this.renderer.domElement) { const w = this.pickWork(ndc); if (w && w !== this.marked) { this.hooks.work?.(w, true); return 0; } } const i = this.pick(ndc, slack); if (i) this.toggle(i); return i; }
  setFly(on, now) { const was = this.player.duck; this.player.setFly(!!on, now); if (was && on) this.hooks.duck?.(false); this.hooks.fly?.(!!on); }
  setDuck(on) { if (this.player.fly) return; this.player.duck = !!on; this.hooks.duck?.(this.player.duck); }
  toggle(i) { this.goal[i] = this.goal[i] > 0.5 ? 0 : 1; }
  goto(id) { const v = VIEWS[id]; if (!v) return; const q = this.state.furniture || this.state.interior || !v.bare ? v.at : v.bare; this.setZoom(1); const air = this.player.fly && !this.player.down; if (this.player.fly && !air) this.setFly(false, true); this.player.place(...q); if (air) this.player.setFly(true); else this.player.settle(); this.player.apply(); this.fade = 0; }
  // roof off: no ceilings or ceiling lamps (everything white plastic above CUT is a lamp body), wall tops closed. The sun still meets a roof, so the light stays as it is indoors.
  shown(m) { const u = m.userData; return this.layerOn(u.layer) && !(this.overview && /^(ceiling|lamp|led)$/.test(u.mat)); }
  setOverview(on) { if (!!on === !!this.overview) return; this.overview = !!on; this.ray.far = this.reach; const cut = on ? [this.cut ??= new THREE.Plane(new THREE.Vector3(0, -1, 0), CUT)] : null; this.renderer.localClippingEnabled = true; for (const m of this.meshes) { m.visible = this.shown(m); if (m.userData.mat === 'upvc' && !!m.material.clippingPlanes !== !!cut) { m.material.clippingPlanes = cut; m.material.needsUpdate = true; } } }
  async set(state) { const o = this.state, v = ['night', 'interior', 'furniture', 'proposed'].some((k) => o[k] !== state[k]); Object.assign(this.state, state); this.notes?.update(this.state); this.aimed = undefined; if (!this.state.dimensions) this.hooks.size?.(null); if (state.room) this.goto(state.room); if (v && this.clock) { await this.applyVariant();this.player.settle(); } }
  step(dt) {
    let mv = false; for (let i = 1; i < this.t.length; i++) if (this.t[i] !== this.goal[i]) { const s = dt / 0.62; this.t[i] = this.goal[i] > this.t[i] ? Math.min(this.goal[i], this.t[i] + s) : Math.max(this.goal[i], this.t[i] - s); this.setPart(i); mv = true; } if (mv && !this.state.night) this.renderer.shadowMap.needsUpdate = true; if (this.active) { this.player.update(dt); this.setOverview(this.player.above); } this.cam.updateMatrixWorld(); (this.frustum ??= new THREE.Frustum()).setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(this.cam.projectionMatrix, this.cam.matrixWorldInverse));
    const [x, y, h] = this.player.plan; const rm = FLAT.rooms.find((q) => !q.exterior && FLAT.helpers.pointInPoly(x, y, q.polygon)); if (rm && rm.id !== this.room) { this.room = rm.id; this.notes.setRoom(rm.id); this.hooks.room?.(rm.id); } this.hooks.pos?.(x, y, h);
  }
  frame(t) {
    const dt = Math.min(0.05, (t - this.clock) / 1000 || 0.016), raw = t - this.clock; this.clock = t; if (this.hidden) return; this.step(dt); if (this.state.dimensions && this.active && (this.dtick = (this.dtick || 0) + 1) % 5 === 0) this.measure(); this.draw();
    if (this.active) { this.ptick = (this.ptick || 0) + 1; if (this.ptick % 6 === 0) { const i = this.pick(); if (i !== this.last || this.lastOpen !== this.goal[i]) { this.last = i; this.lastOpen = this.goal[i]; const p = i && this.kit.parts[i]; this.hooks.prompt?.(p ? `${this.goal[i] > 0.5 ? 'Close' : 'Open'} ${p.label}` : null); } if (this.state.materials && document.pointerLockElement === this.renderer.domElement) { const w = this.pickWork(); if (w && w !== this.marked) this.hooks.work?.(w, false); } } }
    if (this.active && !document.hidden && raw < 400) { this.ema = (this.ema ?? 16) * 0.96 + raw * 0.04; this.slow = this.ema > 27 ? (this.slow || 0) + 1 : 0; if (this.slow > 90 && this.quality > 0) { this.quality--; this.slow = 0; this.ema = 16; this.resize(); } }
  }
  measure() { // sizes of whatever is close by, and the full card for what is in the middle of the view
    const walls = this.wallHit.filter((m) => m.visible), clear = (v) => { const o = this.cam.position, d = v.distanceTo(o); this.ray.set(o, v.clone().sub(o).normalize()); this.ray.far = 9; const h = this.ray.intersectObjects(walls, false)[0]; this.ray.far = this.reach; return !h || h.distance > d - 0.08; };
    const [x, y] = this.player.plan, it = this.notes.near({ cam: this.cam, x, y, room: this.room, w: this.el.clientWidth, h: this.el.clientHeight, on: (l) => this.layerOn(l), clear, max: this.touch ? 3 : 5 }); const k = it ? it.id + this.state.unit : null; if (k !== this.aimed) { this.aimed = k; this.hooks.size?.(it); }
  }
  draw() { const r = this.renderer; r.info.reset(); if (this.frustum) this.renderReflections(); r.render(this.scene, this.cam); }
}
