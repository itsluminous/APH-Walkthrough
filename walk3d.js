// walk3d.js — first-person 3D walkthrough for the APH viewer.
// Builds a Three.js scene once from FLAT (walls/openings/rooms/furniture) and exposes
// init(container, FLAT, state) / update(state) per app.js's contract: no scene rebuild on
// toggle, only visibility + label text changes. See spec/50-data-model-notes.md for the
// coordinate system (inches; x east, y south, z up) and furniture authoring schema.
import * as THREE from 'three';
import { PointerLockControls } from 'three/addons/controls/PointerLockControls.js';
import { CSS2DRenderer, CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';
import { fmt, fmtDims } from './units.js';

// ---------------------------------------------------------------- module state
let FLAT = null;
let container = null;
let scene, camera, renderer, labelRenderer, controls;
let wallsGroup, furnitureGroup, labelsGroup, dimLinesGroup;
let resizeObserver = null;
let rafId = null;
let lastFrameTime = 0;
let meshBudget = 0; // running mesh count, logged for the verify step

// navigation
const EYE_HEIGHT = 63; // inches, per task brief
const WALK_SPEED = 55; // inches / second
const RUN_MULT = 2;
const TURN_SPEED = 90; // deg/sec for Q/E when not pointer-locked
const keys = Object.create(null);
let yaw = 0, pitch = 0; // radians, used when not pointer-locked (mobile drag-look + desktop fallback)
const velocity = new THREE.Vector3();
const pos = new THREE.Vector3(); // feet position (x,y world inches; camera.position.z = pos.z + EYE_HEIGHT)
let currentUnit = 'ftin';

// mobile touch nav
let isTouchDevice = false;
let joystickActive = false, joystickId = null, joystickStart = { x: 0, y: 0 }, joystickVec = { x: 0, y: 0 };
let lookActive = false, lookId = null, lookLast = { x: 0, y: 0 };
let hintShown = false;

// ---------------------------------------------------------------- small math/geometry helpers
function degToRad(d) { return d * Math.PI / 180; }

// World (x east, y south, inches) -> Three.js scene (X=x, Y=z-up, Z=-y) so "north" (-y, screen up on
// the architect sheet) maps to -Z (three.js "forward" convention), keeping rotations consistent with
// FACING_ROT (0=S=+y, 90=W=-x, 180=N=-y, 270=E=+x) via sceneYawFromFacingDeg below.
function toScene(x, y, z) { return new THREE.Vector3(x, z, -y); }

// FLAT's rotation convention is a compass yaw of the item FRONT (0=S,90=W,180=N,270=E), measured so
// that increasing the angle sweeps S->W->N->E. In scene space (X east, Z = -y south), facing south
// (+y world) is -Z scene, which is three.js yaw 0 already pointing -Z... three.js default "forward" for
// a mesh with no rotation is +Z. We rotate meshes about Y by (180 - rotationDeg) degrees so a 0 (south)
// facing item's front (originally +Z in local space) ends up pointing toward -Z scene (south, +y world).
function sceneRotYFromFacingDeg(rotationDeg) {
  return degToRad(180 - rotationDeg);
}

function textureFromCanvas(draw, w = 256, h = 256, repeatX = 1, repeatY = 1) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  draw(ctx, w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function roundedRectShape(w, h, r) {
  const shape = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  shape.moveTo(x, y + r);
  shape.lineTo(x, y + h - r);
  shape.quadraticCurveTo(x, y + h, x + r, y + h);
  shape.lineTo(x + w - r, y + h);
  shape.quadraticCurveTo(x + w, y + h, x + w, y + h - r);
  shape.lineTo(x + w, y + r);
  shape.quadraticCurveTo(x + w, y, x + w - r, y);
  shape.lineTo(x + r, y);
  shape.quadraticCurveTo(x, y, x, y + r);
  return shape;
}

function disposeMaterial(m) {
  if (!m) return;
  if (Array.isArray(m)) { m.forEach(disposeMaterial); return; }
  if (m.map) m.map.dispose();
  m.dispose();
}

function newMesh(geom, mat) {
  meshBudget++;
  return new THREE.Mesh(geom, mat);
}

function box(w, d, h, mat) { return newMesh(new THREE.BoxGeometry(w, h, d), mat); }
function boxAt(parent, x, y, z, w, d, h, mat) {
  const m = box(w, d, h, mat);
  m.position.set(x, z + h / 2, y);
  parent.add(m);
  return m;
}
function boxAtScene(parent, sx, sy, sz, w, d, h, mat) {
  // sx,sy,sz already in scene space top-left-independent (centre, bottom z)
  const m = box(w, d, h, mat);
  m.position.set(sx, sz + h / 2, sy);
  parent.add(m);
  return m;
}

function basicMat(hex, opts = {}) { return new THREE.MeshStandardMaterial({ color: hex, roughness: 0.85, metalness: 0.05, ...opts }); }
function metalMat(hex, opts = {}) { return new THREE.MeshStandardMaterial({ color: hex, roughness: 0.35, metalness: 0.75, ...opts }); }
function glassMat(hex, opts = {}) { return new THREE.MeshPhysicalMaterial({ color: hex, roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.55, ...opts }); }
function mirrorMat(hex) { return new THREE.MeshPhysicalMaterial({ color: hex, metalness: 1, roughness: 0.05 }); }

// ---------------------------------------------------------------- procedural textures (floors)
const textureCache = new Map();
function cachedTexture(key, factory) {
  if (!textureCache.has(key)) textureCache.set(key, factory());
  return textureCache.get(key);
}

function greyTileTexture() {
  return cachedTexture('greyTile', () => textureFromCanvas((ctx, w, h) => {
    ctx.fillStyle = '#9A9A96';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#7d7d79';
    ctx.lineWidth = 3;
    ctx.strokeRect(1.5, 1.5, w - 3, h - 3);
    // subtle speckle
    for (let i = 0; i < 40; i++) {
      ctx.fillStyle = `rgba(0,0,0,${0.03 + Math.random() * 0.04})`;
      ctx.beginPath();
      ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 2 + 0.5, 0, 7);
      ctx.fill();
    }
  }, 128, 128));
}
function smallGreyTileTexture() {
  return cachedTexture('smallGreyTile', () => textureFromCanvas((ctx, w, h) => {
    ctx.fillStyle = '#8f8f8b';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#6f6f6b';
    ctx.lineWidth = 2;
    const n = 4;
    for (let i = 0; i <= n; i++) {
      ctx.beginPath(); ctx.moveTo((i * w) / n, 0); ctx.lineTo((i * w) / n, h); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, (i * h) / n); ctx.lineTo(w, (i * h) / n); ctx.stroke();
    }
  }, 128, 128));
}
function walnutPlankTexture() {
  return cachedTexture('walnutPlank', () => textureFromCanvas((ctx, w, h) => {
    ctx.fillStyle = '#5A3A26';
    ctx.fillRect(0, 0, w, h);
    const planks = 4;
    for (let i = 0; i < planks; i++) {
      const y0 = (i * h) / planks;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.04)';
      ctx.fillRect(0, y0, w, h / planks);
      ctx.strokeStyle = 'rgba(0,0,0,0.35)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, y0); ctx.lineTo(w, y0); ctx.stroke();
      // grain streaks
      for (let g = 0; g < 6; g++) {
        ctx.strokeStyle = `rgba(40,20,10,${0.08 + Math.random() * 0.1})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        const yy = y0 + Math.random() * (h / planks);
        ctx.moveTo(0, yy);
        ctx.bezierCurveTo(w * 0.3, yy + 4, w * 0.6, yy - 4, w, yy);
        ctx.stroke();
      }
    }
  }, 256, 128));
}
function stoneTexture() {
  return cachedTexture('stone', () => textureFromCanvas((ctx, w, h) => {
    ctx.fillStyle = '#8a7c6d';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 60; i++) {
      ctx.fillStyle = `rgba(${90 + Math.random() * 40},${80 + Math.random() * 30},${65 + Math.random() * 25},0.5)`;
      ctx.beginPath();
      ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 6 + 2, 0, 7);
      ctx.fill();
    }
  }, 128, 128));
}
function whiteDadoTexture() {
  return cachedTexture('whiteDado', () => textureFromCanvas((ctx, w, h) => {
    ctx.fillStyle = '#F7F7F5';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#d8d8d4';
    ctx.lineWidth = 2;
    const n = 6;
    for (let i = 0; i <= n; i++) {
      ctx.beginPath(); ctx.moveTo((i * w) / n, 0); ctx.lineTo((i * w) / n, h); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, (i * h) / n); ctx.lineTo(w, (i * h) / n); ctx.stroke();
    }
  }, 128, 128));
}
function leafWallpaperTexture() {
  return cachedTexture('leafWallpaper', () => textureFromCanvas((ctx, w, h) => {
    ctx.fillStyle = '#E8E2D4';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(150,165,120,0.55)';
    ctx.fillStyle = 'rgba(150,165,120,0.35)';
    for (let i = 0; i < 24; i++) {
      const x = Math.random() * w, y = Math.random() * h;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(Math.random() * Math.PI * 2);
      ctx.beginPath();
      ctx.ellipse(0, 0, 10, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }, 256, 256));
}
function goldRingTexture() {
  return cachedTexture('goldRing', () => textureFromCanvas((ctx, w, h) => {
    ctx.fillStyle = '#EDE6D6';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#B87333';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(w / 2, h / 2, Math.min(w, h) * 0.32, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(w / 2, h / 2, Math.min(w, h) * 0.22, 0, Math.PI * 2); ctx.stroke();
  }, 128, 128));
}

function floorMaterialForRoom(room) {
  const finish = (room.floorFinish || '').toLowerCase();
  let tex;
  if (finish.includes('walnut') || finish.includes('wood')) tex = walnutPlankTexture();
  else if (room.id.startsWith('toilet')) tex = smallGreyTileTexture();
  else if (finish.includes('stone')) tex = stoneTexture();
  else tex = greyTileTexture();
  const t = tex.clone();
  t.needsUpdate = true;
  // repeat scaled to a 24" grid over the room's bbox (plank texture repeats differently — keep 1:1 per 48"x24")
  const xs = room.polygon.map(p => p[0]), ys = room.polygon.map(p => p[1]);
  const ew = Math.max(...xs) - Math.min(...xs), ns = Math.max(...ys) - Math.min(...ys);
  const unit = finish.includes('walnut') || finish.includes('wood') ? 48 : finish.includes('stone') ? 18 : room.id.startsWith('toilet') ? 12 : 24;
  t.repeat.set(Math.max(1, ew / unit), Math.max(1, ns / unit));
  return new THREE.MeshStandardMaterial({ map: t, roughness: 0.8, metalness: 0.02 });
}

// ---------------------------------------------------------------- walls (split around openings, lintel/sill)
function buildWalls() {
  const group = new THREE.Group();
  group.name = 'walls';
  const wallMat = basicMat('#EDE8DC', { roughness: 0.95 });
  const lintelMat = basicMat('#E3DECF', { roughness: 0.95 });

  for (const w of FLAT.walls) {
    const horizontal = (w.y1 - w.y0) <= (w.x1 - w.x0); // wall runs along x (thin in y)
    const t = w.thickness;
    const height = w.height;
    // openings whose centreline lies on this wall segment
    const onThis = FLAT.openings.filter(op => {
      if (horizontal) {
        if (op.axis !== 'x') return false;
        if (op.y < w.y0 - t * 0.6 || op.y > w.y1 + t * 0.6) return false;
        return op.x - op.width / 2 >= w.x0 - 0.5 && op.x + op.width / 2 <= w.x1 + 0.5;
      } else {
        if (op.axis !== 'y') return false;
        if (op.x < w.x0 - t * 0.6 || op.x > w.x1 + t * 0.6) return false;
        return op.y - op.width / 2 >= w.y0 - 0.5 && op.y + op.width / 2 <= w.y1 + 0.5;
      }
    });

    const lo = horizontal ? w.x0 : w.y0;
    const hi = horizontal ? w.x1 : w.y1;
    // build list of solid sub-segments [a,b] by cutting out opening spans along the wall's run axis
    const cuts = onThis
      .map(op => {
        const centre = horizontal ? op.x : op.y;
        return [Math.max(lo, centre - op.width / 2), Math.min(hi, centre + op.width / 2)];
      })
      .sort((a, b) => a[0] - b[0]);
    let solids = [];
    let cursor = lo;
    for (const [a, b] of cuts) {
      if (a > cursor) solids.push([cursor, a]);
      cursor = Math.max(cursor, b);
    }
    if (cursor < hi) solids.push([cursor, hi]);
    if (solids.length === 0 && onThis.length === 0) solids = [[lo, hi]];

    // full-height solids between/around openings
    for (const [a, b] of solids) {
      const len = b - a;
      if (len <= 0.05) continue;
      if (horizontal) {
        boxAt(group, (a + b) / 2, (w.y0 + w.y1) / 2, 0, len, t, height, wallMat);
      } else {
        boxAt(group, (w.x0 + w.x1) / 2, (a + b) / 2, 0, t, len, height, wallMat);
      }
    }
    // lintel above + sill below each opening on this wall
    for (const op of onThis) {
      const span = op.width;
      const sill = op.sill || 0;
      const opH = op.height;
      const top = sill + opH;
      const lintelH = Math.max(0, height - top);
      const sillH = sill;
      const cx = horizontal ? op.x : (w.x0 + w.x1) / 2;
      const cy = horizontal ? (w.y0 + w.y1) / 2 : op.y;
      if (lintelH > 0.1) {
        if (horizontal) boxAt(group, cx, cy, top, span, t, lintelH, lintelMat);
        else boxAt(group, cx, cy, top, t, span, lintelH, lintelMat);
      }
      if (sillH > 0.1 && (op.type === 'window' || op.type === 'sliding')) {
        if (horizontal) boxAt(group, cx, cy, 0, span, t, sillH, lintelMat);
        else boxAt(group, cx, cy, 0, t, span, sillH, lintelMat);
      }
    }
  }
  return group;
}

// ---------------------------------------------------------------- floors + ceiling
function buildFloorsAndCeiling() {
  const group = new THREE.Group();
  group.name = 'floorsCeiling';
  const ceilH = FLAT.meta.ceilingHeight.value;
  for (const room of FLAT.rooms) {
    if (room.exterior) continue;
    const shape = new THREE.Shape(room.polygon.map(([x, y]) => new THREE.Vector2(x, -y)));
    const geom = new THREE.ShapeGeometry(shape);
    geom.rotateX(-Math.PI / 2);
    const mat = floorMaterialForRoom(room);
    const floor = newMesh(geom, mat);
    floor.position.y = 0;
    group.add(floor);

    const ceilGeom = geom.clone();
    const ceil = newMesh(ceilGeom, basicMat('#F4F1E8', { roughness: 1 }));
    ceil.position.y = ceilH;
    ceil.rotation.x = Math.PI; // face downward
    group.add(ceil);
  }

  // warm cove strip around living + foyer: thin emissive box loop just below ceiling
  const coveMat = new THREE.MeshStandardMaterial({ color: '#FFD9A0', emissive: '#FFB15C', emissiveIntensity: 1.4, roughness: 0.6 });
  for (const roomId of ['living', 'foyer']) {
    const room = FLAT.rooms.find(r => r.id === roomId);
    if (!room) continue;
    const poly = room.polygon;
    const n = poly.length;
    for (let i = 0; i < n; i++) {
      const [x0, y0] = poly[i], [x1, y1] = poly[(i + 1) % n];
      const len = Math.hypot(x1 - x0, y1 - y0);
      if (len < 1) continue;
      const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
      const horiz = Math.abs(y1 - y0) < 0.01;
      const strip = box(horiz ? len - 2 : 2.5, horiz ? 2.5 : len - 2, 1.2, coveMat);
      strip.position.set(cx, ceilH - 3, cy);
      group.add(strip);
    }
  }
  return group;
}

// ---------------------------------------------------------------- lighting
function buildLighting() {
  const group = new THREE.Group();
  group.name = 'lighting';
  const hemi = new THREE.HemisphereLight('#fff3e0', '#3a3a3a', 1.1);
  group.add(hemi);

  const ceilH = FLAT.meta.ceilingHeight.value;
  for (const room of FLAT.rooms) {
    if (room.exterior) continue;
    const xs = room.polygon.map(p => p[0]), ys = room.polygon.map(p => p[1]);
    const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
    const cy = (Math.min(...ys) + Math.max(...ys)) / 2;
    const ew = Math.max(...xs) - Math.min(...xs), ns = Math.max(...ys) - Math.min(...ys);
    const area = ew * ns;
    const count = room.id === 'living' ? 2 : 1;
    for (let i = 0; i < count; i++) {
      const ox = count === 2 ? (i === 0 ? -ew * 0.22 : ew * 0.22) : 0;
      const light = new THREE.PointLight('#ffcf9e', Math.min(2.2, 0.35 + area / 9000), 0, 2);
      light.position.set(cx + ox, Math.min(ceilH - 10, 92), cy);
      group.add(light);
    }
  }
  return group;
}

// ---------------------------------------------------------------- furniture builders
// Each builder receives (parent, item) and adds meshes local to a per-item group already
// positioned/rotated at the item's centre with local +Z = "front" (south when rotation=0).
// Local coordinate convention inside a builder: x = across width (+ = item's right, i.e. the
// direction 90deg clockwise from front when viewed from front... for simplicity we use
// x = along w (left->right as drawn), y = up, z = along d (back(-) -> front(+)).

function group() { return new THREE.Group(); }

function addShutters(g, w, h, z0, n, bodyMat, handleMat, gap = 0.15, knob = false) {
  const unitW = (w - gap * (n - 1)) / n;
  for (let i = 0; i < n; i++) {
    const cx = -w / 2 + unitW / 2 + i * (unitW + gap);
    boxAt(g, cx, 0, z0, unitW, 1.0, h, bodyMat);
    // handle
    if (knob) {
      const knobM = box(1.3, 1.3, 1.3, handleMat);
      knobM.position.set(cx + unitW * 0.38, z0 + h * 0.5, 0.9);
      g.add(knobM);
    } else {
      const bar = box(0.6, 0.6, h * 0.35, handleMat);
      bar.position.set(cx + unitW * 0.38, z0 + h * 0.62, 0.9);
      g.add(bar);
    }
  }
}

function buildWardrobe(g, item) {
  const { w, d, h } = item;
  const mat = item.material || {};
  const body = basicMat(mat.body || '#EDE6D6');
  const front = basicMat(mat.front || mat.body || '#EDE6D6');
  const oak = basicMat(mat.top || '#C8A574');
  const handle = metalMat(mat.handles || '#1A1A1A');
  const plinth = item.details?.plinth ?? 3.9;
  const bodyH = item.details?.bodyH ?? (h - plinth);
  const shutters = item.details?.shutters ?? 3;
  // plinth / oak lower band
  boxAt(g, 0, -d / 2 + 0.5, 0, w, 1, plinth, oak);
  // carcass
  boxAt(g, 0, -d / 2 + 0.5, plinth, w, 1, bodyH, body);
  // shutters on front face
  const shutterGroup = group();
  shutterGroup.position.set(0, d / 2 - 0.6, 0);
  g.add(shutterGroup);
  addShutters(shutterGroup, w - 0.4, bodyH - 0.4, plinth + 0.2, Math.max(1, shutters), front, handle, 0.15, false);
  return g;
}

function buildLoft(g, item) {
  const { w, d, h } = item;
  const mat = item.material || {};
  const front = basicMat(mat.front || mat.body || '#EDE6D6');
  const handle = metalMat(mat.handles || '#1A1A1A');
  const shutters = item.details?.shutters ?? 4;
  boxAt(g, 0, -d / 2 + 0.5, 0, w, 1, h, basicMat(mat.body || '#EDE6D6'));
  const shutterGroup = group();
  shutterGroup.position.set(0, d / 2 - 0.6, 0);
  g.add(shutterGroup);
  addShutters(shutterGroup, w - 0.4, h - 0.4, 0.2, Math.max(1, shutters), front, handle, 0.15, true);
  return g;
}

function buildDresser(g, item) {
  const { w, d, h } = item;
  const mat = item.material || {};
  const body = basicMat(mat.body || '#C8A574');
  const front = basicMat(mat.front || mat.body || '#C8A574');
  const top = basicMat(mat.top || '#5A3A26');
  const drawers = item.details?.drawers || [{ h: h * 0.3 }, { h: h * 0.5 }];
  let zc = 0;
  boxAt(g, 0, 0, 0, w, d, 0.5, basicMat('#1A1A1A')); // base shadow
  let yAcc = 0;
  const totalH = drawers.reduce((s, dr) => s + dr.h, 0) || h;
  const scale = h / totalH;
  for (const dr of drawers) {
    const dh = dr.h * scale;
    boxAt(g, 0, -d / 2 + 0.6, yAcc, w - 0.5, d - 1, dh - 0.3, front);
    const pull = box(w * 0.3, 0.4, 0.5, metalMat('#1A1A1A'));
    pull.position.set(0, yAcc + dh * 0.5, d / 2 - 0.2);
    g.add(pull);
    yAcc += dh;
  }
  boxAt(g, 0, 0, h, w, d, 0.6, top);
  return g;
}

function buildMirror(g, item) {
  const { w, d, h } = item;
  const mat = item.material || {};
  const frame = basicMat(mat.body || '#EDE6D6');
  const glassMatM = mirrorMat(mat.front || '#CFE3EA');
  boxAt(g, 0, 0, 0, w, Math.max(0.5, d), h, frame);
  const glassGeom = new THREE.ShapeGeometry(roundedRectShape(w - 1.5, h - 1.5, Math.min(3, w * 0.08)));
  const glass = newMesh(glassGeom, glassMatM);
  glass.position.set(0, h / 2, (d || 0.5) / 2 + 0.05);
  g.add(glass);
  return g;
}

function buildBed(g, item) {
  const { w, d, h } = item;
  const mat = item.material || {};
  const frame = basicMat(mat.body || '#6E6E70');
  const mattress = basicMat(mat.top || '#8C8C8E', { roughness: 0.9 });
  boxAt(g, 0, 0, 0, w, d, h * 0.5, frame);
  boxAt(g, 0, 0, h * 0.5, w, d, h * 0.3, mattress);
  // headboard on the "back" (front=-d side, since bed faces N toward +d... keep at back = -d/2)
  boxAt(g, 0, -d / 2, h * 0.5, w, 2, 26, basicMat(mat.body || '#6E6E70'));
  // pillows
  const pillowMat = basicMat('#F2F0EC', { roughness: 0.95 });
  boxAt(g, -w * 0.22, -d / 2 + 10, h * 0.8, w * 0.32, 18, 6, pillowMat);
  boxAt(g, w * 0.22, -d / 2 + 10, h * 0.8, w * 0.32, 18, 6, pillowMat);
  return g;
}

function buildSofa(g, item) {
  const { w, d, h } = item;
  const mat = item.material || {};
  const fab = basicMat(mat.body || '#D9CBB4', { roughness: 0.95 });
  boxAt(g, 0, 0, 0, w, d, h * 0.35, fab); // seat base
  boxAt(g, 0, -d / 2 + 2, h * 0.35, w, 4, h * 0.65, fab); // back
  boxAt(g, -w / 2 + 2.5, 0, 0, 5, d, h * 0.55, fab); // arm
  boxAt(g, w / 2 - 2.5, 0, 0, 5, d, h * 0.55, fab); // arm
  const cushions = item.details?.cushions || 3;
  const cw = (w - 10) / cushions;
  for (let i = 0; i < cushions; i++) {
    const cx = -w / 2 + 5 + cw / 2 + i * cw;
    boxAt(g, cx, d * 0.1, h * 0.35, cw - 1, d * 0.6, 6, basicMat('#E2D6BE'));
  }
  return g;
}

function buildTable(g, item) {
  const { w, d, h } = item;
  const mat = item.material || {};
  const top = basicMat(mat.top || mat.body || '#1E1E1E');
  const legMat = metalMat(mat.handles || '#1A1A1A');
  if (item.details?.shape === 'round') {
    const r = Math.max(w, d) / 2;
    const geom = new THREE.CylinderGeometry(r, r, 1.5, 24);
    const topM = newMesh(geom, top);
    topM.position.set(0, h - 0.75, 0);
    g.add(topM);
    const legGeom = new THREE.CylinderGeometry(r * 0.08, r * 0.08, h - 1.5, 10);
    const leg = newMesh(legGeom, legMat);
    leg.position.set(0, (h - 1.5) / 2, 0);
    g.add(leg);
    const baseGeom = new THREE.CylinderGeometry(r * 0.3, r * 0.3, 0.6, 16);
    const base = newMesh(baseGeom, legMat);
    base.position.set(0, 0.3, 0);
    g.add(base);
  } else {
    boxAt(g, 0, 0, h - 1, w, d, 1, top);
    const legs = [[-w / 2 + 2, -d / 2 + 2], [w / 2 - 2, -d / 2 + 2], [-w / 2 + 2, d / 2 - 2], [w / 2 - 2, d / 2 - 2]];
    for (const [lx, ly] of legs) boxAt(g, lx, ly, 0, 1.5, 1.5, h - 1, legMat);
    // drawers underneath if specified (study table)
    if (item.details?.drawers) {
      let acc = 0;
      for (const dr of item.details.drawers) {
        boxAt(g, lerpRange(acc, item.details.drawers.length), 0, h - 2 - dr.h, dr.w, d - 2, dr.h - 0.3, basicMat(mat.front || mat.body || '#C8A574'));
        acc++;
      }
    }
  }
  return g;
}
function lerpRange(i, n) { return -((n - 1) / 2) * 6 + i * 6; }

function buildCounter(g, item) {
  const { w, d, h } = item;
  const mat = item.material || {};
  const top = basicMat(mat.top || '#1E1E1E', { roughness: 0.4, metalness: 0.15 });
  if (item.details?.roundedEnd) {
    const r = Math.min(d, 6);
    const shape = roundedRectShape(w, d, r);
    const geom = new THREE.ExtrudeGeometry(shape, { depth: h, bevelEnabled: false });
    geom.rotateX(-Math.PI / 2);
    geom.translate(0, h, 0);
    const m = newMesh(geom, top);
    g.add(m);
  } else {
    boxAt(g, 0, 0, 0, w, d, h, top);
  }
  return g;
}

function buildBaseUnit(g, item) {
  const { w, d, h } = item;
  const mat = item.material || {};
  const body = basicMat(mat.body || '#EDE6D6');
  const front = basicMat(mat.front || mat.body || '#EDE6D6');
  const handle = metalMat(mat.handles || '#B87333');
  const plinth = item.details?.plinth ?? 3.9;
  boxAt(g, 0, -d / 2 + 0.4, 0, w, 0.8, plinth, basicMat('#1A1A1A'));
  const bodyH = h - plinth;
  boxAt(g, 0, -d / 2 + 0.5, plinth, w, 1, bodyH, body);
  const fg = group();
  fg.position.set(0, d / 2 - 0.6, 0);
  g.add(fg);
  if (item.details?.drawers) {
    let yAcc = plinth;
    const total = item.details.drawers.reduce((s, dr) => s + dr.h, 0) + (item.details.drawers.length - 1) * (item.details.profileGap || 0.3);
    const scale = bodyH / total;
    for (const dr of item.details.drawers) {
      const dh = dr.h * scale;
      boxAt(fg, 0, 0, yAcc, w - 0.4, 1, dh - 0.25, front);
      const pull = box(w * 0.4, 0.4, 0.4, handle);
      pull.position.set(0, yAcc + dh - 1.2, 0.9);
      fg.add(pull);
      yAcc += dh + (item.details.profileGap || 0.3) * scale;
    }
  } else {
    const n = Math.max(1, item.details?.shutters || 1);
    addShutters(fg, w - 0.4, bodyH - 0.4, plinth + 0.2 - plinth, n, front, handle, 0.15, false);
  }
  return g;
}

function buildWallUnit(g, item) {
  const { w, d, h } = item;
  const mat = item.material || {};
  const body = basicMat(mat.body || '#EDE6D6');
  const front = basicMat(mat.front || mat.body || '#EDE6D6');
  const handle = metalMat(mat.handles || '#B87333');
  boxAt(g, 0, -d / 2 + 0.4, 0, w, 0.8, h, body);
  const fg = group();
  fg.position.set(0, d / 2 - 0.5, 0);
  if (item.details?.sections) {
    let xAcc = -w / 2;
    for (const s of item.details.sections) {
      const sw = s.w;
      const sideMat = s.type === 'glass' ? glassMat(mat.body || MAT_GLASS) : front;
      boxAt(fg, xAcc + sw / 2, 0, 0, sw - 0.3, 1, h - 0.4, sideMat);
      xAcc += sw;
    }
  } else {
    addShutters(fg, w - 0.4, h - 0.4, 0, 2, front, handle, 0.15, false);
  }
  g.add(fg);
  return g;
}
const MAT_GLASS = '#2B2B2B';

function buildTallUnit(g, item) {
  const { w, d, h } = item;
  const mat = item.material || {};
  const body = basicMat(mat.body || '#EDE6D6');
  const front = basicMat(mat.front || mat.body || '#EDE6D6');
  boxAt(g, 0, -d / 2 + 0.5, 0, w, 1, h, body);
  // microwave niche carve-out (kitchen tall unit) rendered as a recessed dark box
  if (item.details?.stackBottomUp) {
    let yAcc = item.details.plinth ?? 0;
    for (const seg of item.details.stackBottomUp) {
      const segH = seg.h || 10;
      if (seg.type === 'niche') {
        boxAt(g, 0, -d / 2 + 1.2, yAcc, seg.w || w - 2, 1, segH, basicMat('#1A1A1A'));
      } else if (seg.type === 'doors') {
        const fg = group();
        fg.position.set(0, d / 2 - 0.6, yAcc);
        addShutters(fg, w - 0.4, segH - 0.3, 0, 2, front, metalMat(mat.handles || '#B87333'), 0.15, false);
        g.add(fg);
      } else if (seg.type === 'drawer') {
        boxAt(g, 0, -d / 2 + 0.6, yAcc, (seg.w || w - 1), 1, segH - 0.3, front);
      }
      yAcc += segH;
    }
  } else {
    // generic compartments (foyer tall unit)
    const comps = item.details?.compartments || [{ h: h / 3, open: true }, { h: h / 3, open: true }, { h: h / 3, open: false }];
    let yAcc = item.details?.plinth ?? 0;
    for (const c of comps) {
      if (c.open) boxAt(g, 0, -d / 2 + 2, yAcc, w - 1.5, d - 4, c.h - 1, basicMat('#D9D6CF'));
      else boxAt(g, 0, d / 2 - 0.6, yAcc, w - 0.4, 1, c.h - 0.4, front);
      yAcc += c.h;
    }
  }
  return g;
}

function buildPooja(g, item) {
  const { w, d, h } = item;
  const mat = item.material || {};
  const body = basicMat(mat.body || '#EDE6D6');
  const wood = basicMat(mat.top || '#A8734A');
  const det = item.details || {};
  const plinth = det.plinth ?? 3.9;
  boxAt(g, 0, 0, 0, w, d, plinth, wood);
  // platform with steps
  const platW = det.platform?.w ?? w * 0.85;
  const blockH = det.platform?.blockH ?? 13.6;
  boxAt(g, 0, 0, plinth, platW, d - 2, blockH, basicMat(det.platform?.topColour || '#8A8A88'));
  let stepY = plinth + blockH;
  for (const s of det.platform?.steps || [3, 3.5]) { boxAt(g, 0, 0, stepY, platW - 2, d - 4, s, basicMat('#CFCFCB')); stepY += s; }
  // drawer under niche
  if (det.drawer) boxAt(g, 0, d / 2 - 0.6, stepY, det.drawer.w, 1, det.drawer.h, basicMat(mat.front || '#EDE6D6'));
  // crown steps
  let crownY = h - (det.crownSteps || []).reduce((s, c) => s + c.h, 0);
  for (const c of det.crownSteps || []) { boxAt(g, 0, 0, crownY, c.w, d, c.h, wood); crownY += c.h; }
  // niche (white back wall, emissive downlights, 4 corner shelves)
  const nicheW = det.niche?.w ?? w * 0.8, nicheH = det.niche?.h ?? h * 0.5;
  const nicheY = stepY + (det.drawer?.h || 0) + 2;
  boxAt(g, 0, d / 2 - 0.4, nicheY, nicheW, 0.6, Math.min(nicheH, h - nicheY - 4), new THREE.MeshStandardMaterial({ color: '#F7F7F5', emissive: '#FFE9C0', emissiveIntensity: 0.3 }));
  const shelves = det.cornerShelves?.count ?? 4;
  for (let i = 0; i < shelves; i++) {
    const sy = nicheY + (i + 0.5) * (Math.min(nicheH, h - nicheY - 4) / shelves);
    boxAt(g, (i % 2 === 0 ? -1 : 1) * nicheW * 0.32, d / 2 - 1.2, sy, det.cornerShelves?.w ?? 7, det.cornerShelves?.d ?? 6, 0.6, wood);
  }
  // cream panel with gold ring motif (front panel below crown)
  const panelTex = goldRingTexture();
  const panelMat = new THREE.MeshStandardMaterial({ map: panelTex, roughness: 0.9 });
  boxAt(g, 0, d / 2 - 0.3, crownY - 10, w * 0.7, 0.3, 10, panelMat);
  return g;
}

function buildTvWall(g, item) {
  const { w, h } = item;
  const mat = item.material || {};
  const texM = new THREE.MeshStandardMaterial({ map: leafWallpaperTexture(), roughness: 0.95 });
  boxAt(g, 0, 0, 0, w, 0.5, h, texM);
  return g;
}

function buildTvConsole(g, item) {
  const { w, d, h } = item;
  const mat = item.material || {};
  const body = basicMat(mat.body || '#EDE6D6');
  const front = basicMat(mat.front || mat.body || '#EDE6D6');
  boxAt(g, 0, 0, 0, w, d, h, body);
  const det = item.details || {};
  const fg = group();
  fg.position.set(0, d / 2 - 0.5, 0);
  let xAcc = -w / 2;
  for (const dr of det.drawers || []) {
    const dw = dr.w;
    boxAt(fg, xAcc + dw / 2, 0, h * 0.35, dw - 0.4, 1, dr.h - 0.3, front);
    xAcc += dw;
  }
  for (const oc of det.openCompartments || []) {
    boxAt(g, -w / 2 + oc.w / 2 + 2, 0, 2, oc.w - 1, d - 2, oc.h - 1, basicMat('#D9D6CF'));
  }
  g.add(fg);
  // rounded end
  if (det.roundedEnd) {
    const r = det.roundedEndW || 8;
    const cyl = new THREE.CylinderGeometry(r, r, h, 16, 1, false, 0, Math.PI / 2);
    const m = newMesh(cyl, body);
    m.rotation.y = det.roundedEnd === 'E' ? 0 : Math.PI;
    m.position.set(w / 2 - r, h / 2, -d / 2 + r);
    g.add(m);
  }
  return g;
}

function buildShelf(g, item) {
  const { w, d, h } = item;
  const mat = item.material || {};
  const body = basicMat(mat.body || '#A8734A');
  const det = item.details || {};
  if (det.compartments) {
    // lit display column: N bays stacked, emissive at the back
    const n = det.compartments;
    const compH = det.compartmentH ?? h / n;
    for (let i = 0; i < n; i++) {
      boxAt(g, 0, 0, i * compH, w, d, compH - 0.6, body);
      if (det.lit) boxAt(g, 0, d / 2 - 0.3, i * compH + 1, w - 1, 0.4, compH - 2.5, new THREE.MeshStandardMaterial({ color: '#2a2a2a', emissive: '#FFD45C', emissiveIntensity: 0.9 }));
    }
  } else {
    boxAt(g, 0, 0, 0, w, Math.max(d, 6), Math.max(h, 1.5), body);
  }
  return g;
}

function buildAppliance(g, item) {
  const { w, d, h } = item;
  const mat = item.material || {};
  const body = basicMat(mat.body || '#1A1A1A', { roughness: 0.45, metalness: 0.3 });
  if (item.details?.burners) {
    boxAt(g, 0, 0, 0, w, d, h, body);
    const n = item.details.burners;
    const ringMat = metalMat('#555');
    for (let i = 0; i < n; i++) {
      const cx = -w / 2 + (w / n) * (i + 0.5);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(Math.min(w, d) / (n * 1.6), 0.4, 8, 16), ringMat);
      ring.position.set(cx, h + 0.3, 0);
      ring.rotation.x = Math.PI / 2;
      g.add(ring);
      meshBudget++;
    }
  } else if (item.details?.sizeInches) {
    // smart TV: thin black panel
    boxAt(g, 0, 0, 0, w, 1.2, h, body);
  } else {
    boxAt(g, 0, 0, 0, w, d, h, body);
    if (item.details?.doors === 2) {
      boxAt(g, 0, d / 2 + 0.1, h * 0.5, 0.2, 0.2, h * 0.9, metalMat('#333'));
    }
  }
  return g;
}

function buildSink(g, item) {
  const { w, d, h } = item;
  const body = metalMat(item.material?.body || '#B8BCC0');
  const bowls = item.details?.bowls ?? 1;
  const bowlW = w / bowls - 1;
  for (let i = 0; i < bowls; i++) {
    const cx = -w / 2 + bowlW / 2 + 1 + i * (bowlW + 1);
    boxAt(g, cx, 0, -1.2, bowlW, d - 1, 1.5, body);
  }
  const tap = metalMat('#CFCFCF');
  const tapM = box(0.8, 0.8, 6, tap);
  tapM.position.set(0, h + 3, -d / 2 + 1);
  g.add(tapM);
  return g;
}

function buildChimney(g, item) {
  const { w, d, h } = item;
  const body = metalMat(item.material?.body || '#1A1A1A');
  const slant = new THREE.CylinderGeometry(w / 2, w / 2.6, h, 4, 1, false);
  const m = newMesh(slant, body);
  m.rotation.y = Math.PI / 4;
  g.add(m);
  boxAt(g, 0, 0, h, w * 0.6, d * 0.5, 30, body); // duct cover up
  return g;
}

function buildFoyerBench(g, item) {
  const { w, d, h } = item;
  const mat = item.material || {};
  const body = basicMat(mat.body || '#A8734A');
  const cushion = basicMat(mat.top || '#B98B5E', { roughness: 0.95 });
  const cubby = item.details?.cubby;
  boxAt(g, 0, -d / 2 + 0.5, 0, w, 1, h * 0.75, body);
  boxAt(g, 0, 0, h * 0.75, w, d, 3, cushion);
  if (cubby) boxAt(g, w / 2 - cubby.w / 2 - 2, 0, 0, cubby.w, d - 3, cubby.h, basicMat('#D9D6CF'));
  return g;
}

function buildSunburstMirror(g, item) {
  const { w, h } = item;
  const r = Math.max(w, h) / 2;
  const frameMat = metalMat(item.material?.body || '#B87333');
  const ring = new THREE.Mesh(new THREE.TorusGeometry(r * 0.55, 1, 8, 24), frameMat);
  g.add(ring); meshBudget++;
  const glass = newMesh(new THREE.CircleGeometry(r * 0.5, 24), mirrorMat(item.material?.front || '#CFE3EA'));
  glass.position.z = 0.3;
  g.add(glass);
  const spokes = 16;
  for (let i = 0; i < spokes; i++) {
    const a = (i / spokes) * Math.PI * 2;
    const spoke = box(0.5, 0.3, r * 0.5, frameMat);
    spoke.position.set(Math.cos(a) * r * 0.75, Math.sin(a) * r * 0.75, 0);
    spoke.rotation.z = a;
    g.add(spoke);
  }
  return g;
}

function buildVanity(g, item) {
  const { w, d, h } = item;
  const mat = item.material || {};
  const body = basicMat(mat.body || '#EDE6D6');
  const front = basicMat(mat.front || mat.body || '#EDE6D6');
  const top = basicMat(mat.top || '#1E1E1E', { roughness: 0.4 });
  const det = item.details || {};
  const legH = det.legs ?? 4;
  boxAt(g, 0, -d / 2 + 0.4, 0, w, 0.8, legH, metalMat('#1A1A1A'));
  const carcassD = det.carcassD ?? d - 2;
  boxAt(g, 0, -carcassD / 2, legH, w, carcassD, h - legH - 2, body);
  boxAt(g, 0, 0, h - 2, w, d, 2, top);
  // basin
  boxAt(g, 0, 0, h, w * 0.35, d * 0.5, 1.5, basicMat('#F7F7F5'));
  if (det.openUnit) {
    const ow = det.openUnit.w;
    const ox = det.openUnit.side === 'N' ? -w / 2 + ow / 2 : w / 2 - ow / 2;
    boxAt(g, ox, d / 2 - 1, legH + 2, ow - 1, 1, h - legH - 6, basicMat(det.openUnit.finish || '#C8A574'));
  }
  if (det.shutterCompartment) {
    const sw = det.shutterCompartment.w;
    const sx = det.openUnit ? (det.openUnit.side === 'N' ? w / 2 - sw / 2 : -w / 2 + sw / 2) : 0;
    const fg = group();
    fg.position.set(sx, d / 2 - 0.6, legH);
    addShutters(fg, sw - 0.4, h - legH - 2.4, 0, 2, front, metalMat(mat.handles || '#1A1A1A'), 0.15, false);
    g.add(fg);
  }
  return g;
}

function buildWC(g, item) {
  const { w, d, h } = item;
  const body = basicMat(item.material?.body || '#F7F7F5', { roughness: 0.3 });
  boxAt(g, 0, d / 2 - 4, h * 0.55, w * 0.65, 6, h * 0.5, body);
  boxAt(g, 0, 0, 0, w, d, h * 0.55, body);
  return g;
}

function buildLedge(g, item) {
  const { w, d, h } = item;
  const body = basicMat(item.material?.body || '#F2F0EC');
  boxAt(g, 0, 0, 0, w, d, h, body);
  const plate = box(3, 0.3, 4, metalMat('#CFCFCF'));
  plate.position.set(0, h * 0.7, d / 2 + 0.2);
  g.add(plate);
  return g;
}

function buildPonyWall(g, item) {
  const { w, d, h } = item;
  const body = basicMat(item.material?.body || '#F2F0EC');
  boxAt(g, 0, 0, 0, w, d, h, body);
  return g;
}

function buildShower(g, item) {
  const { w, d } = item;
  const tile = basicMat(item.material?.body || '#4A4A48', { roughness: 0.6 });
  // floor zone only (zoneOnly) — thin tinted slab + wall fittings
  boxAt(g, 0, 0, 0, w, d, 0.3, tile);
  const bar = box(0.6, 0.6, 30, metalMat('#B8BCC0'));
  bar.position.set(w / 2 - 2, item.details?.mixerZ ?? 42, d / 2 - 2);
  g.add(bar);
  return g;
}

function buildDoorLeaf(g, item) {
  const { w, d, h } = item;
  const body = basicMat(item.material?.body || '#3B2A20', { roughness: 0.6 });
  boxAt(g, 0, 0, 0, Math.max(w, 1), Math.max(d, 1.5), h, body);
  const lever = box(0.6, 3, 0.6, metalMat(item.material?.handles || '#B8BCC0'));
  lever.position.set(w > d ? w * 0.38 : 0, h * 0.45, (d > w ? d * 0.5 + 0.4 : (w > d ? d * 0.5 + 0.4 : 0.9)));
  g.add(lever);
  return g;
}

function buildAC(g, item) {
  const { w, d, h } = item;
  const body = basicMat(item.material?.body || '#F7F7F5', { roughness: 0.4 });
  boxAt(g, 0, 0, 0, w, d, h, body);
  boxAt(g, 0, -d * 0.1, -0.2, w * 0.9, d * 0.7, 0.3, basicMat('#E5E5E5'));
  return g;
}

function buildRug(g, item) {
  const { w, d } = item;
  const body = basicMat(item.material?.body || '#4F4F52', { roughness: 1 });
  boxAt(g, 0, 0, 0, w, d, 0.4, body);
  return g;
}

function buildPlant(g, item) {
  const { h } = item;
  const pot = basicMat(item.material?.body || '#1A1A1A');
  const leaf = basicMat(item.material?.top || '#4E7A3C', { roughness: 0.9 });
  const potM = new THREE.Mesh(new THREE.CylinderGeometry(5, 4, h * 0.25, 10), pot);
  potM.position.y = h * 0.125;
  g.add(potM); meshBudget++;
  const foliage = new THREE.Mesh(new THREE.ConeGeometry(7, h * 0.75, 8), leaf);
  foliage.position.y = h * 0.25 + h * 0.375;
  g.add(foliage); meshBudget++;
  return g;
}

function buildStool(g, item) {
  const { w, d, h } = item;
  const body = basicMat(item.material?.body || '#A8734A');
  boxAt(g, 0, 0, 0, w, d, h, body);
  return g;
}

function buildPanel(g, item) {
  const { w, d, h } = item;
  const body = basicMat(item.material?.body || '#C8A574');
  boxAt(g, 0, 0, 0, Math.max(w, 1), Math.max(d, 1), h, body);
  return g;
}

function buildWallPanel(g, item) {
  const { w, d, h } = item;
  const det = item.details || {};
  let mat;
  if (det.tile) mat = new THREE.MeshStandardMaterial({ map: whiteDadoTexture(), roughness: 0.3 });
  else if (item.id === 'liv_tvwallpaper') mat = new THREE.MeshStandardMaterial({ map: leafWallpaperTexture(), roughness: 0.95 });
  else mat = basicMat(item.material?.body || '#E8E2D4');
  boxAt(g, 0, 0, 0, w, Math.max(d, 0.3), h, mat);
  return g;
}

function buildDecal(g, item) {
  const { w, h } = item;
  const mat = basicMat(item.material?.body || '#C8845A', { roughness: 0.95 });
  boxAt(g, 0, 0.2, 0, w, 0.3, h, mat);
  return g;
}

function buildGenericBox(g, item) {
  const { w, d, h } = item;
  const mat = basicMat(item.material?.body || '#8E9094');
  boxAt(g, 0, 0, 0, Math.max(w, 1), Math.max(d, 1), Math.max(h, 1), mat);
  return g;
}

function buildLight(g, item) {
  const { w, h } = item;
  const mat = new THREE.MeshStandardMaterial({ color: item.material?.body || '#F7F7F5', emissive: '#FFF3D0', emissiveIntensity: 0.6 });
  const disc = newMesh(new THREE.CylinderGeometry(w / 2, w / 2, 1.5, 16), mat);
  disc.rotation.x = Math.PI / 2;
  g.add(disc);
  return g;
}

const BUILDERS = {
  wardrobe: buildWardrobe,
  loft: buildLoft,
  dresser: buildDresser,
  mirror: buildMirror,
  bed: buildBed,
  sofa: buildSofa,
  table: buildTable,
  counter: buildCounter,
  baseUnit: buildBaseUnit,
  wallUnit: buildWallUnit,
  tallUnit: buildTallUnit,
  pooja: buildPooja,
  wallPanel: buildWallPanel,
  shelf: buildShelf,
  appliance: buildAppliance,
  sink: buildSink,
  bench: buildFoyerBench,
  shoeRack: buildBaseUnit,
  console: buildBaseUnit,
  vanity: buildVanity,
  wc: buildWC,
  ledge: buildLedge,
  ponyWall: buildPonyWall,
  shower: buildShower,
  doorLeaf: buildDoorLeaf,
  ac: buildAC,
  rug: buildRug,
  plant: buildPlant,
  stool: buildStool,
  panel: buildPanel,
  decal: buildDecal,
  post: buildGenericBox,
  light: buildLight,
};
// special-case overrides keyed by item id (assemblies that don't fit the generic type dispatch)
const ID_BUILDERS = {
  liv_tvwallpaper: buildTvWall,
  liv_tvconsole: buildTvConsole,
  liv_displaycolumn: buildShelf,
  foy_mirror: buildSunburstMirror,
  foy_mainddoor_leaf: buildDoorLeaf,
  kit_chimney: buildChimney,
};

function buildFurnitureItem(item) {
  const g = group();
  g.name = item.id;
  const builder = ID_BUILDERS[item.id] || BUILDERS[item.type] || buildGenericBox;
  try {
    builder(g, item);
  } catch (e) {
    console.warn('walk3d: furniture builder failed for', item.id, item.type, e);
    buildGenericBox(g, item);
  }
  const scenePos = toScene(item.x, item.y, item.elevation || 0);
  g.position.set(scenePos.x, scenePos.y, scenePos.z);
  g.rotation.y = sceneRotYFromFacingDeg(item.rotation);
  g.userData.item = item;
  return g;
}

function buildFurniture() {
  const g = new THREE.Group();
  g.name = 'furniture';
  for (const item of FLAT.furniture) {
    g.add(buildFurnitureItem(item));
  }
  return g;
}

// ---------------------------------------------------------------- dimension labels (CSS2D)
function makeLabelEl(text, cls) {
  const div = document.createElement('div');
  div.className = `w3d-label ${cls || ''}`;
  div.textContent = text;
  return div;
}

function ensureLabelStyles() {
  if (document.getElementById('w3d-label-style')) return;
  const style = document.createElement('style');
  style.id = 'w3d-label-style';
  style.textContent = `
    .w3d-label { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 11px;
      color: #fff; background: rgba(20,20,22,0.72); padding: 2px 6px; border-radius: 4px; white-space: nowrap;
      pointer-events: none; transform: translate(-50%, -100%); border: 1px solid rgba(255,255,255,0.15); }
    .w3d-label.room { font-size: 13px; font-weight: 600; background: rgba(40,60,90,0.78); }
    .w3d-label.furn-measured { border-left: 3px solid #3BA55D; }
    .w3d-label.furn-brochure { border-left: 3px solid #E0A526; }
    .w3d-label.furn-other { border-left: 3px solid #9AA0A6; }
    .w3d-hint { position:absolute; inset:0; display:flex; align-items:center; justify-content:center;
      background: rgba(10,12,14,0.78); color:#eee; font-family:-apple-system,sans-serif; text-align:center;
      padding: 24px; z-index: 20; isolation: isolate; }
    .w3d-hint .box { background:#1c1f24; border:1px solid #333a42; border-radius:12px; padding:20px 24px; max-width:360px; }
    .w3d-joystick, .w3d-joystick-knob { position:absolute; border-radius:50%; pointer-events:none; }
    .w3d-joystick { width:96px; height:96px; background:rgba(255,255,255,0.08); border:2px solid rgba(255,255,255,0.25); }
    .w3d-joystick-knob { width:44px; height:44px; background:rgba(255,255,255,0.35); }
  `;
  document.head.appendChild(style);
}

function provClass(provenance) {
  if (provenance === 'measured') return 'furn-measured';
  if (provenance === 'brochure') return 'furn-brochure';
  return 'furn-other';
}

function buildLabels() {
  const g = new THREE.Group();
  g.name = 'labels';

  // furniture labels: name + fmtDims at top centre
  for (const item of FLAT.furniture) {
    const topZ = (item.elevation || 0) + item.h;
    const scenePos = toScene(item.x, item.y, topZ);
    const div = makeLabelEl('', provClass(item.provenance));
    const obj = new CSS2DObject(div);
    obj.position.set(scenePos.x, scenePos.y + 2, scenePos.z);
    obj.userData = { kind: 'furniture', item };
    g.add(obj);
  }

  const ceilH = FLAT.meta.ceilingHeight.value;
  for (const room of FLAT.rooms) {
    if (room.exterior) continue;
    const xs = room.polygon.map(p => p[0]), ys = room.polygon.map(p => p[1]);
    const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
    const cy = (Math.min(...ys) + Math.max(...ys)) / 2;
    const ew = Math.max(...xs) - Math.min(...xs), ns = Math.max(...ys) - Math.min(...ys);
    const scenePos = toScene(cx, cy, Math.min(ceilH - 4, 88));
    const div = makeLabelEl('', 'room');
    const obj = new CSS2DObject(div);
    obj.position.set(scenePos.x, scenePos.y, scenePos.z);
    obj.userData = { kind: 'room', room, ew, ns };
    g.add(obj);
  }
  return g;
}

function refreshLabelText(unit) {
  if (!labelsGroup) return;
  for (const obj of labelsGroup.children) {
    const ud = obj.userData;
    if (ud.kind === 'furniture') {
      obj.element.textContent = `${ud.item.name} — ${fmtDims(ud.item.w, ud.item.d, ud.item.h, unit)}`;
    } else if (ud.kind === 'room') {
      obj.element.textContent = `${ud.room.name} — ${fmt(ud.ew, unit)} × ${fmt(ud.ns, unit)}`;
    }
  }
}

function hideLabelsBeyond(cameraWorldPos) {
  // Furniture labels were culled past 25 ft (300"), but the flat's longest run is ~37 ft, so
  // from almost any room nearly all ~112 furniture labels across the WHOLE flat stayed on
  // screen at once, stacking into unreadable overlapping text (see spec/60-visual-qa.md).
  // Room-name labels were not culled at all (the early `continue` always left them visible),
  // so every room's name label showed simultaneously too. Tighten furniture culling to a
  // range where a label is still legible/relevant, and apply the same kind of cull to room
  // labels (with a larger range, since a room name is meant to help get oriented across a
  // bigger space, not just a nightstand-sized item).
  const maxDistFurniture = 9 * 12; // 9 ft in inches
  const maxDistRoom = 16 * 12; // 16 ft in inches
  for (const obj of labelsGroup.children) {
    const isFurniture = obj.userData.kind === 'furniture';
    const maxDist = isFurniture ? maxDistFurniture : maxDistRoom;
    const d = obj.position.distanceTo(cameraWorldPos);
    obj.element.style.display = d > maxDist ? 'none' : '';
  }
}

// ---------------------------------------------------------------- dimension lines (thin boxes + end ticks)
function buildDimensionLines() {
  const g = new THREE.Group();
  g.name = 'dimLines';
  const lineMat = basicMat('#FFD45C', { emissive: '#FFD45C', emissiveIntensity: 0.4 });
  const z = 2; // 2" above floor

  for (const room of FLAT.rooms) {
    if (room.exterior) continue;
    const xs = room.polygon.map(p => p[0]), ys = room.polygon.map(p => p[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs);
    const y0 = Math.min(...ys), y1 = Math.max(...ys);
    const inset = 3;
    // E-W line along the north-most inner edge
    addDimLine(g, x0 + inset, x1 - inset, y0 + inset, true, z, lineMat);
    // N-S line along the west-most inner edge
    addDimLine(g, y0 + inset, y1 - inset, x0 + inset, false, z, lineMat);
  }
  return g;
}
function addDimLine(g, a, b, fixed, horizontal, z, mat) {
  const len = b - a;
  if (len <= 1) return;
  const mid = (a + b) / 2;
  if (horizontal) {
    boxAtScene(g, (mid), (fixed), z, len, 0.4, 0.4, mat);
    boxAtScene(g, a, fixed, z, 0.4, 3, 2, mat);
    boxAtScene(g, b, fixed, z, 0.4, 3, 2, mat);
  } else {
    boxAtScene(g, fixed, mid, z, 0.4, len, 0.4, mat);
    boxAtScene(g, fixed, a, z, 3, 0.4, 2, mat);
    boxAtScene(g, fixed, b, z, 3, 0.4, 2, mat);
  }
}
// boxAtScene above expects world (x east,y south) centre + z0 bottom like boxAt; reuse boxAt directly
// (kept boxAtScene name for clarity at call sites; implementation identical to boxAt)

// ---------------------------------------------------------------- collision + navigation
function isInsideAnyRoomOrOpening(x, y) {
  for (const room of FLAT.rooms) {
    if (room.exterior) continue;
    if (FLAT.helpers.pointInPoly(x, y, room.polygon)) return true;
  }
  for (const op of FLAT.openings) {
    const expand = 2;
    let x0, x1, y0, y1;
    if (op.axis === 'x') { x0 = op.x - op.width / 2 - expand; x1 = op.x + op.width / 2 + expand; y0 = op.y - expand; y1 = op.y + expand; }
    else { y0 = op.y - op.width / 2 - expand; y1 = op.y + op.width / 2 + expand; x0 = op.x - expand; x1 = op.x + expand; }
    if (x >= x0 && x <= x1 && y >= y0 && y <= y1) return true;
  }
  return false;
}

function attemptMove(dx, dy) {
  const nx = pos.x + dx, ny = pos.y + dy;
  if (isInsideAnyRoomOrOpening(nx, ny)) { pos.x = nx; pos.y = ny; return; }
  // slide along x then y
  if (dx !== 0 && isInsideAnyRoomOrOpening(nx, pos.y)) { pos.x = nx; }
  else if (dy !== 0 && isInsideAnyRoomOrOpening(pos.x, ny)) { pos.y = ny; }
}

function spawnAtEntrance() {
  const foyer = FLAT.rooms.find(r => r.id === 'foyer');
  const doorOp = FLAT.openings.find(o => o.id === 'op_main_door');
  if (doorOp && foyer) {
    // just inside the entrance, facing into the foyer (west, toward the room interior)
    pos.set(doorOp.x - 14, doorOp.y, 0);
    yaw = degToRad(90); // facing west (compass W maps to scene -X; see teleport logic below)
  } else if (foyer) {
    const xs = foyer.polygon.map(p => p[0]), ys = foyer.polygon.map(p => p[1]);
    pos.set((Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2, 0);
    yaw = 0;
  }
  applyYawPitchToCamera();
}

// yaw here is a scene-space heading: 0 = looking toward -Z (world north, -y), increasing yaw rotates
// toward -X (world west) to match three.js's right-handed Y-up rotation of the camera about +Y.
function applyYawPitchToCamera() {
  camera.rotation.set(0, 0, 0);
  camera.rotateY(yaw);
  camera.rotateX(pitch);
}

function compassYawToScene(compass) {
  // compass heading the camera should FACE, mapped to our scene yaw convention (see applyYawPitchToCamera).
  // World: N=-y(scene -Z, yaw 0), W=-x(scene -X, yaw +90 i.e. rotateY(+90) turns -Z toward -X), S=+y(yaw 180), E=+x(yaw 270/-90)
  switch (compass) {
    case 'N': return 0;
    case 'W': return degToRad(90);
    case 'S': return degToRad(180);
    case 'E': return degToRad(-90);
    default: return 0;
  }
}

function teleportToRoom(roomId) {
  const room = FLAT.rooms.find(r => r.id === roomId);
  if (!room) return;
  const xs = room.polygon.map(p => p[0]), ys = room.polygon.map(p => p[1]);
  const ew = Math.max(...xs) - Math.min(...xs), ns = Math.max(...ys) - Math.min(...ys);
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2;
  let x = cx, y = cy;
  if (!isInsideAnyRoomOrOpening(x, y)) {
    // nudge toward the first polygon vertex until inside (handles L-shaped room bbox centres)
    const [vx, vy] = room.polygon[0];
    for (let t = 0.1; t <= 1; t += 0.1) {
      const tx = cx + (vx - cx) * t, ty = cy + (vy - cy) * t;
      if (isInsideAnyRoomOrOpening(tx, ty)) { x = tx; y = ty; break; }
    }
  }
  pos.set(x, y, 0);
  yaw = compassYawToScene(ew >= ns ? 'E' : 'N');
  pitch = 0;
  applyYawPitchToCamera();
}

function updateCameraPosition() {
  const scenePos = toScene(pos.x, pos.y, pos.z + EYE_HEIGHT);
  camera.position.set(scenePos.x, scenePos.y, scenePos.z);
}

// ---------------------------------------------------------------- desktop input
function setupDesktopControls() {
  controls = new PointerLockControls(camera, renderer.domElement);
  renderer.domElement.addEventListener('click', () => {
    if (!isTouchDevice) controls.lock();
  });
  controls.addEventListener('lock', () => { yaw = camera.rotation.y; });
  controls.addEventListener('unlock', () => {});

  window.addEventListener('keydown', (e) => { keys[e.code] = true; });
  window.addEventListener('keyup', (e) => { keys[e.code] = false; });
}

function stepDesktopInput(dt) {
  const speedMult = (keys.ShiftLeft || keys.ShiftRight) ? RUN_MULT : 1;
  const speed = WALK_SPEED * speedMult * dt;
  let fwd = 0, strafe = 0;
  if (keys.KeyW || keys.ArrowUp) fwd += 1;
  if (keys.KeyS || keys.ArrowDown) fwd -= 1;
  if (keys.KeyD || keys.ArrowRight) strafe += 1;
  if (keys.KeyA || keys.ArrowLeft) strafe -= 1;

  if (!controls.isLocked) {
    if (keys.KeyQ) yaw -= degToRad(TURN_SPEED * dt);
    if (keys.KeyE) yaw += degToRad(TURN_SPEED * dt);
    applyYawPitchToCamera();
  } else {
    yaw = camera.rotation.y;
    pitch = camera.rotation.x;
  }

  if (fwd !== 0 || strafe !== 0) {
    const forwardDir = new THREE.Vector3();
    camera.getWorldDirection(forwardDir);
    forwardDir.y = 0; forwardDir.normalize();
    const rightDir = new THREE.Vector3().crossVectors(forwardDir, new THREE.Vector3(0, 1, 0));
    const moveScene = new THREE.Vector3()
      .addScaledVector(forwardDir, fwd * speed)
      .addScaledVector(rightDir, strafe * speed);
    // scene (X east, Z = -y south) -> world (x east, y south)
    attemptMove(moveScene.x, -moveScene.z);
  }
}

// ---------------------------------------------------------------- mobile touch input
function setupMobileControls() {
  ensureLabelStyles();
  const hint = document.createElement('div');
  hint.className = 'w3d-hint';
  hint.innerHTML = `<div class="box"><strong>Touch controls</strong><br><br>Left half: drag to move (virtual joystick).<br>Right half: drag to look around.<br><br>Tap anywhere to dismiss.</div>`;
  hint.addEventListener('pointerdown', () => { hint.remove(); hintShown = true; });
  container.appendChild(hint);

  const joyEl = document.createElement('div');
  joyEl.className = 'w3d-joystick';
  joyEl.style.display = 'none';
  const knobEl = document.createElement('div');
  knobEl.className = 'w3d-joystick-knob';
  joyEl.appendChild(knobEl);
  container.appendChild(joyEl);

  const rect = () => container.getBoundingClientRect();

  renderer.domElement.addEventListener('touchstart', onTouchStart, { passive: false });
  renderer.domElement.addEventListener('touchmove', onTouchMove, { passive: false });
  renderer.domElement.addEventListener('touchend', onTouchEnd, { passive: false });
  renderer.domElement.addEventListener('touchcancel', onTouchEnd, { passive: false });

  function onTouchStart(e) {
    e.preventDefault();
    const r = rect();
    for (const t of e.changedTouches) {
      const localX = t.clientX - r.left;
      const isLeft = localX < r.width / 2;
      if (isLeft && !joystickActive) {
        joystickActive = true; joystickId = t.identifier;
        joystickStart = { x: t.clientX, y: t.clientY };
        joystickVec = { x: 0, y: 0 };
        joyEl.style.display = 'block';
        joyEl.style.left = `${t.clientX - r.left - 48}px`;
        joyEl.style.top = `${t.clientY - r.top - 48}px`;
        knobEl.style.left = '26px'; knobEl.style.top = '26px';
      } else if (!isLeft && !lookActive) {
        lookActive = true; lookId = t.identifier;
        lookLast = { x: t.clientX, y: t.clientY };
      }
    }
  }
  function onTouchMove(e) {
    e.preventDefault();
    for (const t of e.changedTouches) {
      if (t.identifier === joystickId) {
        const dx = t.clientX - joystickStart.x, dy = t.clientY - joystickStart.y;
        const max = 42;
        const len = Math.min(max, Math.hypot(dx, dy));
        const ang = Math.atan2(dy, dx);
        joystickVec = { x: (Math.cos(ang) * len) / max, y: (Math.sin(ang) * len) / max };
        knobEl.style.left = `${26 + Math.cos(ang) * len}px`;
        knobEl.style.top = `${26 + Math.sin(ang) * len}px`;
      } else if (t.identifier === lookId) {
        const dx = t.clientX - lookLast.x, dy = t.clientY - lookLast.y;
        lookLast = { x: t.clientX, y: t.clientY };
        yaw += dx * 0.0035;
        pitch -= dy * 0.0035;
        pitch = Math.max(-Math.PI / 2 + 0.05, Math.min(Math.PI / 2 - 0.05, pitch));
        applyYawPitchToCamera();
      }
    }
  }
  function onTouchEnd(e) {
    e.preventDefault();
    for (const t of e.changedTouches) {
      if (t.identifier === joystickId) { joystickActive = false; joystickId = null; joystickVec = { x: 0, y: 0 }; joyEl.style.display = 'none'; }
      if (t.identifier === lookId) { lookActive = false; lookId = null; }
    }
  }
}

function stepMobileInput(dt) {
  if (joystickVec.x === 0 && joystickVec.y === 0) return;
  const speed = WALK_SPEED * dt;
  const forwardDir = new THREE.Vector3();
  camera.getWorldDirection(forwardDir);
  forwardDir.y = 0; forwardDir.normalize();
  const rightDir = new THREE.Vector3().crossVectors(forwardDir, new THREE.Vector3(0, 1, 0));
  const moveScene = new THREE.Vector3()
    .addScaledVector(forwardDir, -joystickVec.y * speed)
    .addScaledVector(rightDir, joystickVec.x * speed);
  attemptMove(moveScene.x, -moveScene.z);
}

// ---------------------------------------------------------------- resize + render loop
function onResize() {
  if (!container || !renderer) return;
  const w = container.clientWidth || 1, h = container.clientHeight || 1;
  renderer.setSize(w, h, false);
  labelRenderer.setSize(w, h);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}

function isContainerVisible() {
  return !!(container && container.offsetParent !== null && !container.hidden);
}

function animate(time) {
  rafId = requestAnimationFrame(animate);
  if (!isContainerVisible()) return;
  const dt = Math.min(0.1, (time - (lastFrameTime || time)) / 1000);
  lastFrameTime = time;

  if (isTouchDevice) stepMobileInput(dt);
  else stepDesktopInput(dt);
  updateCameraPosition();
  hideLabelsBeyond(camera.position);

  renderer.render(scene, camera);
  labelRenderer.render(scene, camera);
}

// ---------------------------------------------------------------- init / update (public API)
export function init(containerEl, FLATData, state) {
  container = containerEl;
  FLAT = FLATData;
  currentUnit = state.unit;
  isTouchDevice = ('ontouchstart' in window) || navigator.maxTouchPoints > 0;

  ensureLabelStyles();
  container.innerHTML = '';

  scene = new THREE.Scene();
  scene.background = new THREE.Color('#cfe3f5');

  const w = container.clientWidth || window.innerWidth, h = container.clientHeight || window.innerHeight;
  camera = new THREE.PerspectiveCamera(70, w / h, 0.1, 5000);

  renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.setSize(w, h);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = false;
  container.appendChild(renderer.domElement);

  labelRenderer = new CSS2DRenderer();
  labelRenderer.setSize(w, h);
  labelRenderer.domElement.style.position = 'absolute';
  labelRenderer.domElement.style.top = '0';
  labelRenderer.domElement.style.left = '0';
  labelRenderer.domElement.style.pointerEvents = 'none';
  // Explicit low z-index: every individual CSS2DObject label div gets a `transform:
  // translate(...)` written every frame (see CSS2DRenderer.render in the three.js addon),
  // which can promote this whole container to its own GPU compositing layer. Left at the
  // default `z-index: auto`, that layer was visually winning over the touch-controls hint
  // overlay (`.w3d-hint`, z-index 20) on mobile even though standard DOM z-index rules say
  // the hint should paint on top — the hint's `.box` measured a correct opaque background
  // in computed styles, but dimension-label text still showed through it on screen. Pin
  // this renderer's own z-index well below every toolbar/overlay z-index used elsewhere.
  labelRenderer.domElement.style.zIndex = '1';
  container.appendChild(labelRenderer.domElement);

  wallsGroup = buildWalls();
  const floorCeil = buildFloorsAndCeiling();
  const lighting = buildLighting();
  furnitureGroup = buildFurniture();
  labelsGroup = buildLabels();
  dimLinesGroup = buildDimensionLines();

  scene.add(wallsGroup, floorCeil, lighting, furnitureGroup, labelsGroup, dimLinesGroup);

  spawnAtEntrance();
  updateCameraPosition();

  if (isTouchDevice) setupMobileControls();
  else setupDesktopControls();

  resizeObserver = new ResizeObserver(() => onResize());
  resizeObserver.observe(container);

  applyState(state);

  if (!rafId) rafId = requestAnimationFrame(animate);

  window.__walk3d = { scene, renderer, camera, controls };
}

let lastRoom = null;
function applyState(state) {
  if (furnitureGroup) furnitureGroup.visible = !!state.furniture;
  // labelsGroup holds CSS2DObjects (furniture + room name labels). CSS2DRenderer's
  // renderObject() checks each object's OWN `.visible` flag only — it does not walk up
  // the scene graph and inherit a parent Group's visibility the way WebGLRenderer does
  // for ordinary meshes (confirmed in three.js 0.160.0 CSS2DRenderer.js: `const visible =
  // (object.visible === true) && ...` with no ancestor check). So `labelsGroup.visible =
  // false` alone left every label on screen; the Dimensions toggle had no visible effect
  // in 3D. Explicitly set `.visible` on each CSS2DObject child too.
  if (labelsGroup) {
    labelsGroup.visible = !!state.dimensions;
    for (const obj of labelsGroup.children) obj.visible = !!state.dimensions;
  }
  if (dimLinesGroup) dimLinesGroup.visible = !!state.dimensions;
  currentUnit = state.unit;
  refreshLabelText(currentUnit);
  if (state.room && state.room !== lastRoom) {
    teleportToRoom(state.room);
  }
  lastRoom = state.room;
}

export function update(state) {
  if (!container || !scene) return;
  applyState(state);
}
