// Real-time view of the home: baked light + real-time sun, room reflections, moving doors and shutters.
import * as THREE from 'three';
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

const BASE = import.meta.env.BASE_URL, REACH = 2.4, H = FLAT.meta.ceilingHeight.value;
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
    this.goto('living'); this.input(); this.resize(); new ResizeObserver(() => this.resize()).observe(this.el);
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
    // invisible boxes for clicking on doors and shutters
    this.hit = k.proxies.map((p) => { const m = new THREE.Mesh(new THREE.BoxGeometry(...p.size.map((s) => Math.max(s, 0.03)))); m.userData = { part: p.part, base: p.m }; m.matrixAutoUpdate = false; return m; }); this.ray = new THREE.Raycaster(); this.ray.far = REACH; this.wallHit = this.meshes.filter((m) => m.userData.kind === 'lm' && !m.material.transparent);
    // boxes for asking what a piece of interior work is made of, and an outline for the chosen one
    this.works = FLAT.furniture.filter((it) => workOf(it.id)).map((it) => { const [x0, y0, x1, y1] = it.bbox, m = new THREE.Mesh(new THREE.BoxGeometry(Math.max(x1 - x0, 1.2) * M, it.h * M, Math.max(y1 - y0, 1.2) * M)); m.position.set(it.x * M, (it.elevation + it.h / 2) * M, it.y * M); m.updateMatrixWorld(); m.userData = it; return m; });
    this.marks = new THREE.Group(); this.scene.add(this.marks); this.markMat = new THREE.LineBasicMaterial({ color: 0xff6a2b, toneMapped: false, depthTest: false, transparent: true });
    this.mirrorSetup();
  }
  pickWork(ndc) { this.ray.setFromCamera(ndc || new THREE.Vector2(), this.cam); this.ray.far = 9; const h = this.ray.intersectObjects(this.works.filter((m) => this.layerOn(m.userData.layer)), false)[0], w = h && this.ray.intersectObjects(this.wallHit.filter((m) => m.visible), false)[0]; this.ray.far = REACH; return !h || (w && w.distance < h.distance - 0.06) ? null : workOf(h.object.userData.id); }
  mark(work) { for (const l of this.marks.children) l.geometry.dispose(); this.marks.clear(); this.marked = work; if (!work) return; for (const m of this.works) if (work.items.includes(m.userData.id)) { const l = new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry), this.markMat); l.position.copy(m.position); l.scale.setScalar(1.004); l.renderOrder = 30; this.marks.add(l); } }
  face(work) { // stand in the work's room and turn towards it
    if (work.room !== this.room) { this.goto(work.room); this.step(0); } const b = new THREE.Box3(); for (const m of this.works) if (work.items.includes(m.userData.id)) b.expandByObject(m); if (b.isEmpty()) return; const c = b.getCenter(new THREE.Vector3()), p = this.player, d = Math.hypot(c.x - p.x, c.z - p.z), dy = c.y - this.cam.position.y; let yaw = Math.atan2(-(c.x - p.x), -(c.z - p.z)); yaw += Math.round((p.ty - yaw) / (2 * Math.PI)) * 2 * Math.PI; p.ty = yaw; p.tp = Math.max(-0.7, Math.min(0.5, Math.atan2(dy, Math.max(d, 0.5)) * 0.8));
  }
  setPart(i) { const p = this.kit.parts[i], m = p ? partMatrix(p, this.t[i] * this.t[i] * (3 - 2 * this.t[i])) : new THREE.Matrix4(); m.toArray(this.partData, i * 16); this.partTex.needsUpdate = true; return m; }
  layerOn(l) { const s = this.state; return l === 'structure' || (l === 'bare' && !s.interior) || (l === 'builtin' && s.interior) || (l === 'loose' && s.furniture) || (l === 'caps' && this.overview); }
  async applyVariant() {
    const s = this.state, name = lightName(s.night, s.interior, s.furniture), tok = this.tok = Symbol(); this.lights ??= new Map(); let L = this.lights.get(name);
    if (!L) { try { L = await loadLight(`${BASE}assets/light/${name}`, this.kit); this.lights.set(name, L); if (this.lights.size > 3) { const k0 = this.lights.keys().next().value; this.lights.get(k0).map.dispose(); this.lights.delete(k0); } } catch (e) { console.error(e); this.hooks.error?.('Lighting data could not be loaded. Check the connection and reload.'); } }
    if (tok !== this.tok || !L) return; const seen = new Set();
    for (const m of this.meshes) { const u = m.userData; m.visible = this.layerOn(u.layer); if (u.kind === 'lm') { const mm = m.material; if (!mm.lightMap) mm.needsUpdate = true; mm.lightMap = L.map; seen.add(mm); } else if (m.visible) { const a = m.geometry.attributes.aLight; a.array.set(L.verts.subarray(u.at * 3, (u.at + u.cnt) * 3)); a.needsUpdate = true; } }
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
    // the flipped floor camera mirrors handedness, so sample with x flipped back
    if (this.quality > 1 && !this.overview) { const fl = this.floorMeshes ??= this.meshes.filter((m) => m.material.defines.PLANAR !== undefined && m.userData.kind === 'lm'); fl.forEach((m) => { m.userData.v = m.visible; m.visible = false; }); const c = this.reflectCam(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 1, 0)); this.flip(c); r.setRenderTarget(this.floorRT); r.clear(); r.render(this.scene, c); fl.forEach((m) => { m.visible = m.userData.v; }); this.unflip(); u.uReflOn.value = 1; }
    if (best) { const c = this.reflectCam(best.o, best.n); best.mesh.material.uniforms.vp.value.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse); const on = u.uReflOn.value; u.uReflOn.value = 0; r.setRenderTarget(this.mirRT); r.clear(); r.render(this.scene, c); u.uReflOn.value = on; best.mesh.visible = true; }
    r.setRenderTarget(null); r.toneMapping = tm; this.notes.group.visible = nv; this.marks.visible = true;
  }
  flip(c) { const e = c.projectionMatrix.elements; for (const i of [0, 4, 8, 12]) e[i] *= -1; c.projectionMatrixInverse.copy(c.projectionMatrix).invert(); this.renderer.getContext().frontFace; this.flipped = true; for (const m of this.mats.map.values()) if (m.side !== THREE.DoubleSide) { m.userData.side = m.side; m.side = m.side === THREE.FrontSide ? THREE.BackSide : THREE.FrontSide; } }
  unflip() { for (const m of this.mats.map.values()) if (m.userData.side !== undefined) { m.side = m.userData.side; delete m.userData.side; } }
  resize() { const w = this.el.clientWidth || 1, h = this.el.clientHeight || 1, pr = Math.min(devicePixelRatio || 1, this.quality > 1 ? 2 : this.quality > 0 ? 1.6 : 1); this.renderer.setPixelRatio(pr); this.renderer.setSize(w, h); this.cam.aspect = w / h; this.cam.fov = w < h ? 78 : 64; this.cam.updateProjectionMatrix(); const W = Math.round(w * pr), H = Math.round(h * pr); this.mats.u.uRes.value.set(W, H); this.floorRT.setSize(W >> 1, H >> 1); this.mirRT.setSize(Math.min(1400, W), Math.round(Math.min(1400, W) * H / W)); }
  // ---- controls
  input() {
    const c = this.renderer.domElement, p = this.player, S = 0.0024; c.style.touchAction = 'none'; let drag = null, moved = 0, joyId = null, j0;
    addEventListener('keydown', (e) => { if (!this.active || e.target.matches?.('input,select,textarea')) return; if (/^(Key[WASD]|Arrow|Shift)/.test(e.code)) { p.keys.add(e.code); e.preventDefault(); } if ((e.code === 'KeyE' || e.code === 'Space') && !e.repeat) { this.use(); e.preventDefault(); } }); addEventListener('keyup', (e) => p.keys.delete(e.code)); addEventListener('blur', () => p.keys.clear());
    c.addEventListener('pointerdown', (e) => { if (!this.active) return; if (e.pointerType === 'touch' && joyId === null && e.clientX < innerWidth * 0.42 && e.clientY > innerHeight * 0.45) { joyId = e.pointerId; j0 = [e.clientX, e.clientY]; this.hooks.joy?.(j0, [0, 0]); } else if (drag === null) { drag = { id: e.pointerId, x: e.clientX, y: e.clientY, touch: e.pointerType === 'touch' }; moved = 0; } try { c.setPointerCapture(e.pointerId); } catch {} });
    c.addEventListener('pointermove', (e) => { if (!this.active) return; if (document.pointerLockElement === c) { if (Math.abs(e.movementX) < 300) p.look(e.movementX * S, e.movementY * S); return; } if (e.pointerId === joyId) { const dx = e.clientX - j0[0], dy = e.clientY - j0[1], l = Math.hypot(dx, dy), m = Math.min(1, l / 52); p.joy = l < 5 ? [0, 0] : [dx / l * m, dy / l * m]; p.joyRun = l > 95; this.hooks.joy?.(j0, p.joy); } else if (drag?.id === e.pointerId) { const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY; moved += Math.abs(dx) + Math.abs(dy); const g = drag.touch ? 0.0055 : 0.0042; p.look(-dx * g, -dy * g); } });
    const up = (e) => { if (e.pointerId === joyId) { joyId = null; p.joy = [0, 0]; this.hooks.joy?.(null); } else if (drag?.id === e.pointerId) { if (e.type === 'pointerup' && moved < 7) { if (document.pointerLockElement === c) this.use(); else { const b = c.getBoundingClientRect(); this.use(new THREE.Vector2((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2)); } } drag = null; } }; c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
  }
  pick(ndc) { this.ray.setFromCamera(ndc || new THREE.Vector2(), this.cam); for (const m of this.hit) { const i = m.userData.part; m.matrixWorld.fromArray(this.partData, i * 16).multiply(m.userData.base); } const list = this.hit.filter((m) => this.layerOn(this.kit.parts[m.userData.part].layer)), h = this.ray.intersectObjects(list, false)[0]; if (!h) return null; const w = this.ray.intersectObjects(this.wallHit.filter((m) => m.visible), false)[0]; return w && w.distance < h.distance - 0.06 ? null : h.object.userData.part; }
  use(ndc) { if (this.state.materials && document.pointerLockElement !== this.renderer.domElement) { const w = this.pickWork(ndc); if (w && w !== this.marked) { this.hooks.work?.(w, true); return 0; } } const i = this.pick(ndc); if (i) this.toggle(i); return i; }
  toggle(i) { this.goal[i] = this.goal[i] > 0.5 ? 0 : 1; }
  goto(id) { const v = VIEWS[id]; if (!v) return; const q = this.state.furniture || this.state.interior || !v.bare ? v.at : v.bare; this.player.place(...q); [this.player.x, this.player.z] = this.player.resolve(this.player.x, this.player.z); this.player.apply(); this.fade = 0; }
  setOverview(on) { this.overview = on; this.roof.visible = !on; for (const m of this.meshes) m.visible = this.layerOn(m.userData.layer) && !(on && m.userData.mat === 'ceiling') && !(on && /lamp|led/.test(m.userData.mat)); this.renderer.shadowMap.needsUpdate = true; }
  async set(state) { const o = this.state, v = ['night', 'interior', 'furniture'].some((k) => o[k] !== state[k]); Object.assign(this.state, state); this.notes?.update(this.state); if (state.room) this.goto(state.room); if (v && this.clock) { await this.applyVariant();[this.player.x, this.player.z] = this.player.resolve(this.player.x, this.player.z); } }
  step(dt) {
    let mv = false; for (let i = 1; i < this.t.length; i++) if (this.t[i] !== this.goal[i]) { const s = dt / 0.62; this.t[i] = this.goal[i] > this.t[i] ? Math.min(this.goal[i], this.t[i] + s) : Math.max(this.goal[i], this.t[i] - s); this.setPart(i); mv = true; } if (mv && !this.state.night) this.renderer.shadowMap.needsUpdate = true; if (this.active) this.player.update(dt); this.cam.updateMatrixWorld(); (this.frustum ??= new THREE.Frustum()).setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(this.cam.projectionMatrix, this.cam.matrixWorldInverse));
    const [x, y, h] = this.player.plan; const rm = FLAT.rooms.find((q) => !q.exterior && FLAT.helpers.pointInPoly(x, y, q.polygon)); if (rm && rm.id !== this.room) { this.room = rm.id; this.notes.setRoom(rm.id); this.hooks.room?.(rm.id); } this.hooks.pos?.(x, y, h);
  }
  frame(t) {
    const dt = Math.min(0.05, (t - this.clock) / 1000 || 0.016), raw = t - this.clock; this.clock = t; if (this.hidden) return; this.step(dt); this.draw();
    if (this.active) { this.ptick = (this.ptick || 0) + 1; if (this.ptick % 6 === 0) { const i = this.pick(); if (i !== this.last || this.lastOpen !== this.goal[i]) { this.last = i; this.lastOpen = this.goal[i]; const p = i && this.kit.parts[i]; this.hooks.prompt?.(p ? `${this.goal[i] > 0.5 ? 'Close' : 'Open'} ${p.label}` : null); } if (this.state.materials && document.pointerLockElement === this.renderer.domElement) { const w = this.pickWork(); if (w && w !== this.marked) this.hooks.work?.(w, false); } } }
    if (this.active && !document.hidden && raw < 400) { this.ema = (this.ema ?? 16) * 0.96 + raw * 0.04; this.slow = this.ema > 27 ? (this.slow || 0) + 1 : 0; if (this.slow > 90 && this.quality > 0) { this.quality--; this.slow = 0; this.ema = 16; this.resize(); } }
  }
  draw() { const r = this.renderer; r.info.reset(); if (this.frustum) this.renderReflections(); r.render(this.scene, this.cam); }
}
