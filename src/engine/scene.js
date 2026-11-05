// walk3d.js — first-person 3D walkthrough for the APH viewer (professional-quality rewrite).
// Builds a Three.js scene once from FLAT (walls/openings/rooms/furniture) and exposes
// init(container, FLAT, state, hooks) / update(state) per app.js's contract: no scene rebuild on
// toggle, only visibility/material/label changes. Coordinate system: inches; x east, y south, z up
// (flat-data.js / spec/50-data-model-notes.md). Scene mapping: scene.X = world.x (east), scene.Y =
// world.z (up), scene.Z = -world.y (so world south/+y is scene -Z... see toScene()).
import * as THREE from 'three';
// PointerLockControls intentionally NOT used (see setupDesktopControls): raw pointer-lock + a
// drag-to-look fallback are implemented directly so looking around works even when pointer lock
// is denied by the browser/embedding context.
import { CSS2DRenderer, CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js'; // RGBELoader was renamed/merged into HDRLoader as of three r186+; same .hdr (RGBE) format support
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
// GTAOPass used instead of SSAOPass (world-unit radius, correct for an inches-scale scene; see init()).
import { SMAAPass } from 'three/addons/postprocessing/SMAAPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { VignetteShader } from 'three/addons/shaders/VignetteShader.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import * as BufferGeometryUtils from 'three/addons/utils/BufferGeometryUtils.js';
import { fmt, fmtDims } from '../data/units.js';
import RAPIER from '@dimforge/rapier3d-compat';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';

// ================================================================== module state
let FLAT = null;
let container = null;
let hooks = null;
let scene, camera, renderer, labelRenderer, composer;
let ssaoPass = null, smaaPass = null, bloomPass = null, vignettePass = null;
let pmremGenerator = null;
let envMapDay = null, envMapNight = null, envBackgroundDay = null;
let wallsGroup, floorsGroup, ceilingGroup, furnitureGroup, labelsGroup, dimGroup, exteriorGroup, railingGroup;
let lightsDay, lightsNight, nightCoveStripGroup;
let resizeObserver = null;
let rafId = null;
let lastFrameTime = 0;
let drawCallBudget = 0, triangleBudget = 0;
let manifest = null;
let doorStates = new Map(); // openingId -> { open: bool, animT: 0..1, leafGroup, hingeX, hingeY, pivotSign }
let currentRoomId = null;
let currentUnit = 'ftin';
let nightMix = 0; // 0 = day, 1 = night (crossfade progress)
let nightTarget = 0;
let qualityLevel = 'high'; // 'high' | 'low' (mobile/low-DPR auto-downgrade)

// controls — reference recipe (spec/72), all parameters taken verbatim, working internally in
// METRES (inches * METRES_PER_INCH) so the recipe's own metre-scale constants apply unchanged.
const METRES_PER_INCH = 0.0254;
const INCHES_PER_METRE = 1 / METRES_PER_INCH;
// Recipe: capsule radius .24m, half-height .56m (total ~1.6m), eye = .8m above capsule centre.
const CAPSULE_RADIUS_M = 0.24;
const CAPSULE_HALFHEIGHT_M = 0.56;
const CAPSULE_TOTAL_HEIGHT_M = 1.6;
const EYE_OFFSET_ABOVE_CENTRE_M = 0.8;
// EYE_HEIGHT stays in inches (this file's own world unit) — derived from the recipe's metre
// capsule geometry rather than re-guessed: feet-to-centre + eye offset above the capsule centre.
const EYE_HEIGHT = (CAPSULE_HALFHEIGHT_M + CAPSULE_RADIUS_M + EYE_OFFSET_ABOVE_CENTRE_M) * INCHES_PER_METRE;
// Recipe: walk 1.55 m/s, run 3.1 m/s, velocity lerp 1-exp(-(moving?9:12)*dt) (replaces the old
// fixed-ACCEL/friction-stop-ms model — see stepMovementPhysics()).
const MAX_WALK = 1.55 * INCHES_PER_METRE; // in/s
const MAX_RUN = 3.1 * INCHES_PER_METRE; // in/s
const ACCEL_SMOOTH_MOVING = 9; // recipe: accel smoothing const while input is held
const ACCEL_SMOOTH_STOPPING = 12; // recipe: decel smoothing const while input is released
const FRICTION_STOP_MS = 150; // kept only as a fallback reference; velocity lerp above is authoritative
const PLAYER_RADIUS = CAPSULE_RADIUS_M * INCHES_PER_METRE; // capsule radius, inches (recipe: .24m)
// Recipe head-bob: amp = min(speed/walkSpeed,1.6)*0.012m; bobPhase += dt*speed*5.2; y += sin(bobPhase)*amp
const HEAD_BOB_AMPLITUDE_M = 0.012;
const HEAD_BOB_PHASE_RATE = 5.2;
let headBobPhase = 0;
const INTERACT_RANGE_IN = 2.4 * INCHES_PER_METRE; // recipe: fixture_interact_raycast_range_m = 2.4
const keys = Object.create(null);
let yaw = 0, pitch = 0; // radians
const velocity = new THREE.Vector3(); // scene-space (X,0,Z) horizontal velocity, in/s
const pos = new THREE.Vector3(); // world inches: x east, y south, z = floor elevation under feet
let isPointerLocked = false;

// mobile
let isTouchDevice = false;
let joystickActive = false, joystickId = null, joystickStart = { x: 0, y: 0 }, joystickVec = { x: 0, y: 0 };
let lookActive = false, lookId = null, lookLast = { x: 0, y: 0 };
let mobileHintEl = null;
const LOOK_RAD_PER_PX = 0.004;

// tooltip (furniture click/tap)
let tooltipObj = null, tooltipTimer = null;
let raycaster = null;

// throttled onPosition hook
let lastHookTime = 0;
const HOOK_INTERVAL_MS = 1000 / 30;

// throttled onPrompt hook — recipe (spec/72 §2): "re-polled every 0.1s (not per-frame) purely for
// the HUD prompt text; the toggle itself reacts instantly to the keypress/click."
let lastPromptHookTime = 0;
let lastPromptText = undefined; // undefined so the very first poll always fires once
const PROMPT_INTERVAL_MS = 100;

let paused = false;

// ================================================================== small math helpers
function degToRad(d) { return (d * Math.PI) / 180; }
function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
function lerp(a, b, t) { return a + (b - a) * t; }

// Recipe (spec/72 Sec.2): ceiling height 2.7432m (9'0"), explicitly recorded — per the task's
// "replace our values with the recipe's" rule this overrides FLAT.meta.ceilingHeight.value (118.5",
// our OWN derived provenance number from the wardrobe/loft stack) for RENDERING purposes only;
// flat-data.js itself is left numerically untouched (its ceilingHeight stays the documented
// derived-provenance fact, just no longer what the engine draws walls/ceiling/furniture-clearance
// to). Every call site that used to read FLAT.meta.ceilingHeight.value directly for a wall/ceiling
// height now goes through this helper instead.
function recipeCeilingHeightIn() { return 2.7432 * INCHES_PER_METRE; }

// World (x east, y south, z up, inches) -> Three.js scene units (1 scene unit = 1 inch).
// scene.X = world.x, scene.Y = world.z, scene.Z = -world.y.
function toScene(x, y, z) { return new THREE.Vector3(x, z, -y); }
function sceneToWorldXY(sx, sz) { return { x: sx, y: -sz }; }

// FLAT.meta.rotationConvention: rotation=yaw deg of item FRONT, 0=S(+y) 90=W(-x) 180=N(-y) 270=E(+x).
// In scene space a mesh's local +Z axis is "front" by our furniture-builder convention (depth runs
// +Z = front, matching old code). World south (+y) is scene -Z. So rotation=0 (front faces +y world)
// must point the mesh's local +Z toward scene -Z => rotate Y by 180°. General case: sceneYaw =
// 180° - rotationDeg (matches the previous working implementation, kept identical so furniture that
// already read correctly continues to).
function sceneRotYFromFacingDeg(rotationDeg) { return degToRad(180 - rotationDeg); }

function roomCenterAndSize(room) {
  const xs = room.polygon.map((p) => p[0]), ys = room.polygon.map((p) => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  return { cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, ew: x1 - x0, ns: y1 - y0, x0, x1, y0, y1 };
}

function roomAreaCentroid(room) {
  // polygon centroid (handles L-shapes correctly, unlike bbox center)
  const p = room.polygon;
  let a = 0, cx = 0, cy = 0;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const [x0, y0] = p[j], [x1, y1] = p[i];
    const cross = x0 * y1 - x1 * y0;
    a += cross; cx += (x0 + x1) * cross; cy += (y0 + y1) * cross;
  }
  a *= 0.5;
  if (Math.abs(a) < 1e-6) { const r = roomCenterAndSize(room); return { x: r.cx, y: r.cy }; }
  return { x: cx / (6 * a), y: cy / (6 * a) };
}

function roomAt(x, y) {
  for (const room of FLAT.rooms) {
    if (room.exterior) continue;
    if (FLAT.helpers.pointInPoly(x, y, room.polygon)) return room;
  }
  return null;
}

// ================================================================== asset loading (manifest-driven PBR)
const textureLoader = new THREE.TextureLoader();
const texLoadCache = new Map(); // url -> Promise<Texture>
function loadTextureCached(url) {
  if (!url) return Promise.resolve(null);
  if (texLoadCache.has(url)) return texLoadCache.get(url);
  const p = new Promise((resolve) => {
    textureLoader.load(
      url,
      (tex) => resolve(tex),
      undefined,
      (err) => { console.warn('walk3d: texture failed to load', url, err); resolve(null); }
    );
  });
  texLoadCache.set(url, p);
  return p;
}

// PBR set cache keyed by manifest key + uv repeat bucket, so meshes sharing a (material, size)
// get the SAME material instance (fewer unique materials -> fewer draw-call state changes), while
// meshes needing different real-world tiling get their own clone with its own repeat.
const pbrSetCache = new Map(); // manifestKey -> { diffuse, normal, arm } raw textures (loaded once)
const materialInstanceCache = new Map(); // `${key}|${repeatX}|${repeatY}|${tint}` -> Material

async function loadManifest() {
  const url = assetUrl('manifest.json');
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`manifest fetch ${res.status}`);
    return await res.json();
  } catch (e) {
    console.warn('walk3d: failed to load assets/manifest.json — falling back to procedural materials', e);
    return null;
  }
}

// Assets ship from Vite's public/ dir, served at the site root (respecting vite.config.js's
// base:'./' for a GitHub Pages subpath) — NOT relative to this module's own URL (which would
// resolve under /src/engine/ in dev and under the bundled asset hash path in a build, neither of
// which is where public/assets/ is served from).
function assetUrl(relPath) {
  if (!relPath) return null;
  const base = import.meta.env.BASE_URL || './';
  return `${base}assets/${relPath}`;
}

async function loadPbrSet(key) {
  if (pbrSetCache.has(key)) return pbrSetCache.get(key);
  const entry = manifest && manifest[key];
  const promise = (async () => {
    if (!entry || !entry.maps || !entry.maps.diffuse) return null; // e.g. 'cream' is intentionally procedural
    const [diffuse, normal, arm] = await Promise.all([
      loadTextureCached(assetUrl(entry.maps.diffuse)),
      loadTextureCached(assetUrl(entry.maps.normal)),
      loadTextureCached(assetUrl(entry.maps.arm)),
    ]);
    if (!diffuse) return null;
    diffuse.colorSpace = THREE.SRGBColorSpace;
    return { diffuse, normal, arm, uvRepeatInches: entry.uvRepeatInches || 24 };
  })();
  pbrSetCache.set(key, promise);
  return promise;
}

const maxAnisotropy = { value: 4 };

function configureTextureTiling(tex, physicalInches, meshInchesU, meshInchesV) {
  if (!tex) return;
  const t = tex.clone();
  t.needsUpdate = true;
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = maxAnisotropy.value;
  const repU = Math.max(0.25, meshInchesU / physicalInches);
  const repV = Math.max(0.25, meshInchesV / physicalInches);
  t.repeat.set(repU, repV);
  return t;
}

// Build (or fetch a cached) MeshStandardMaterial for a manifest key, tiled to the given mesh size
// (meshInchesU x meshInchesV, the surface's real-world footprint) and optionally tinted.
// Returns a plain procedural fallback material immediately if the PBR set hasn't loaded yet /
// failed to load — callers get a non-blocking material and textures upgrade in place once ready
// (materials already assigned to meshes are mutated via .map = tex; needsUpdate, not replaced).
function proceduralFallbackMaterial(key, tintHex) {
  const fallbackColor = {
    floorTile: 0xb9b9b4, floorWood: 0xc8a574, bathTile: 0xece8e0, oak: 0xc8a574,
    cream: 0xede6d6, wenge: 0x3b2a20, walnut: 0x5a3a26, granite: 0x1e1e1e,
    marble: 0xf2f0ec, dado: 0xf2f0ea, wallPaint: 0xf0ece4, fabric: 0xd9cbb4,
    stoneTile: 0x8a8a86, floorLaminateWood: 0x9b7f63,
  };
  return new THREE.MeshStandardMaterial({
    color: tintHex != null ? tintHex : (fallbackColor[key] ?? 0xcccccc),
    roughness: 0.85, metalness: 0.03,
  });
}

function pbrMaterial(key, meshInchesU, meshInchesV, opts = {}) {
  const tint = opts.tint ?? null;
  const roughnessScale = opts.roughness ?? 1;
  // Default 0, NOT 1: every material this app builds via pbrMaterial/laminateMaterial/
  // woodMaterial (wall paint, floor tile, floor wood, granite, marble, fabric, dado, cream, oak,
  // walnut, wenge — every call site, confirmed by grepping every pbrMaterial*( / laminateMaterial(
  // / woodMaterial( call in this file) is an architectural/furniture surface, never a real metal
  // (actual metal fittings — switchplates, clamps, handles — already use the separate metalMat()/
  // steelMaterial() helpers, untouched by this). Defaulting metalnessScale to 1 here meant that
  // once a real Poly Haven ARM texture loaded (async, via loadPbrSet below), EVERY one of those
  // materials got mat.metalness set to clamp(1*1,0,1)=1 outright — a full, pure-metal surface —
  // regardless of what the ARM texture's own metalness (blue) channel actually contained, since
  // metalness here is a flat SCALAR multiplier applied on top of metalnessMap, not a replacement
  // for it. A metal wall/floor/counter has almost no diffuse response to direct light (PBR metals
  // are reflection-only), which is exactly the "walls read as a dark, flat grey-brown and don't
  // brighten even when sun intensity is cranked 7x" symptom this stage's fidelity QA caught —
  // confirmed live: wall paint material read {metalness:1, roughness:0.55} once its texture had
  // loaded, and multiplying sun intensity ~7x and env intensity ~3.6x produced ZERO change in the
  // rendered wall pixel colour, which is only possible if the surface's diffuse term is near-zero
  // (i.e. metal). Found only because this stage's fidelity screenshots looked wrong against the
  // reference's bright near-white walls across every room, not from a code read alone.
  const metalnessScale = opts.metalness ?? 0;
  // When true, the diffuse (colour) map is intentionally dropped once the PBR set loads, keeping
  // only normal/AO/roughness detail layered under the flat `tint` colour. spec/72 §3 documents
  // that the reference fetches exactly two real texture sets total (laminate_floor_02,
  // oak_veneer_01) and nothing else — "wall paint" has NO real diffuse texture in the reference at
  // all. This app's own manifest.json already says as much for wallPaint ("this provides the
  // plaster normal/roughness detail only") but pbrMaterial was still multiplying mat.color by the
  // raw diffuse texture regardless — and `plastered_wall_04`'s diffuse averages a mid-grey
  // (142,139,137), so tinting it #f6f3ec (246,243,236) still multiplies down to a flat grey-brown
  // ~(135,133,129), not the intended near-white — confirmed by this stage's fidelity QA: removing
  // the diffuse map outright (keeping colour+normal+AO) brightened the rendered wall pixel from
  // (104,99,95) to (196,191,184), a dramatic, correct-direction jump with no other change.
  const skipDiffuseMap = opts.skipDiffuseMap ?? false;
  const cacheKey = `${key}|${Math.round(meshInchesU)}x${Math.round(meshInchesV)}|${tint ?? 'notint'}|${roughnessScale}|${metalnessScale}|${skipDiffuseMap}`;
  if (materialInstanceCache.has(cacheKey)) return materialInstanceCache.get(cacheKey);

  const mat = proceduralFallbackMaterial(key, tint);
  mat.roughness = clamp(mat.roughness * roughnessScale, 0.02, 1);
  materialInstanceCache.set(cacheKey, mat);

  loadPbrSet(key).then((set) => {
    if (!set) return; // no manifest entry (e.g. cream) — keep procedural fallback permanently
    const diffuse = configureTextureTiling(set.diffuse, set.uvRepeatInches, meshInchesU, meshInchesV);
    const normal = configureTextureTiling(set.normal, set.uvRepeatInches, meshInchesU, meshInchesV);
    const arm = configureTextureTiling(set.arm, set.uvRepeatInches, meshInchesU, meshInchesV);
    mat.map = skipDiffuseMap ? null : (diffuse || null);
    if (tint != null) { mat.color.setHex(tint); } else { mat.color.setHex(0xffffff); }
    mat.normalMap = normal || null;
    // metalnessMap is still wired up (so a material that DOES opt into metalness:>0 still gets
    // real per-texel variation from the ARM blue channel) but the scalar multiplier now defaults
    // to 0, matching "architectural paint/laminate/stone, not metal" for every current caller.
    if (arm) { mat.aoMap = arm; mat.roughnessMap = arm; mat.metalnessMap = arm; mat.roughness = clamp(1 * roughnessScale, 0.02, 1); mat.metalness = clamp(1 * metalnessScale, 0, 1); }
    mat.needsUpdate = true;
  });

  return mat;
}

// Granite: PBR base (dark) + a baked procedural speckle canvas multiplied in via a second
// CanvasTexture blended through the diffuse map's alpha channel isn't supported on a single
// MeshStandardMaterial without a custom shader, so we approximate "dark with speckle" by tinting
// the granite PBR map near-black and relying on its own normal/arm detail for the speckled look;
// a lightweight canvas speckle overlay is used only when the PBR set fails to load.
function graniteMaterial(meshInchesU, meshInchesV) {
  return pbrMaterial('granite', meshInchesU, meshInchesV, { tint: 0x141414, roughness: 0.3 });
}

function simpleMat(hex, opts = {}) {
  return new THREE.MeshStandardMaterial({ color: hex, roughness: 0.85, metalness: 0.04, ...opts });
}
function metalMat(hex, opts = {}) {
  return new THREE.MeshStandardMaterial({ color: hex, roughness: 0.32, metalness: 0.85, ...opts });
}
function mirrorMat(hex) {
  return new THREE.MeshPhysicalMaterial({ color: hex ?? 0xffffff, metalness: 1, roughness: 0.02, envMapIntensity: 1.2 });
}
function glassShutterMat(hex) {
  return new THREE.MeshPhysicalMaterial({
    color: hex ?? 0x14181c, roughness: 0.08, metalness: 0.0, transmission: 0.55,
    thickness: 0.3, ior: 1.45, envMapIntensity: 1,
  });
}
// Recipe `glass_window` (window/slider glazing only, distinct from furniture glass shutters
// above): MeshPhysicalMaterial, ior 1.5, specularIntensity 1, depthWrite:false, opacity .14 day /
// .08 night, envMapIntensity 1.6 day / .25 night — day glass is both more transparent AND more
// reflective than night glass. Returned material exposes __dayNightLerp(mix) so setNightMix() can
// crossfade it alongside the sun/bloom without a second code path.
const glassWindowMats = [];
function glassWindowMat() {
  const mat = new THREE.MeshPhysicalMaterial({
    color: 0xe9f2f4, roughness: 0.02, metalness: 0, transparent: true,
    opacity: 0.14, ior: 1.5, specularIntensity: 1, envMapIntensity: 1.6, depthWrite: false,
  });
  mat.__dayNightLerp = (mix) => {
    mat.opacity = lerp(0.14, 0.08, mix);
    mat.envMapIntensity = lerp(1.6, 0.25, mix);
  };
  glassWindowMats.push(mat);
  return mat;
}
function fabricMaterial(meshInchesU, meshInchesV, tint) {
  return pbrMaterial('fabric', meshInchesU, meshInchesV, { tint, roughness: 1 });
}
function laminateMaterial(key, meshInchesU, meshInchesV, tint) {
  // shutters/cream laminate: subtle sheen via lower roughness + a touch of clearcoat-like
  // behaviour approximated with reduced roughness (MeshPhysicalMaterial clearcoat is heavier;
  // this keeps materials cheap and still reads as "finished laminate" rather than chalk-flat).
  // wallPaint specifically drops the diffuse map (see pbrMaterial's skipDiffuseMap comment): the
  // reference fetches no real wall texture at all, and this manifest's own `plastered_wall_04` is
  // a mid-grey concrete-plaster photo that multiplies the intended #f6f3ec tint down to a flat
  // grey — every other laminateMaterial caller (cream, shutter laminate) keeps its real diffuse
  // map, since only the wall-paint mismatch was found/confirmed against the reference screenshots.
  const mat = pbrMaterial(key, meshInchesU, meshInchesV, { tint, roughness: 0.55, skipDiffuseMap: key === 'wallPaint' });
  return mat;
}
function woodMaterial(key, meshInchesU, meshInchesV, tint) {
  return pbrMaterial(key, meshInchesU, meshInchesV, { tint, roughness: 0.65 });
}
function steelMaterial() {
  return new THREE.MeshStandardMaterial({ color: 0xb8bcc0, roughness: 0.3, metalness: 0.9 });
}

// ================================================================== geometry helpers
// Static (non-furniture) geometry — walls/floors/ceilings — is accumulated into per-material
// buffers and merged once with BufferGeometryUtils to keep draw calls low (see mergeStaticGroup).
// Furniture uses RoundedBoxGeometry per item (small counts per item; the per-item group count,
// not triangle count, is what stays reasonable — see VERIFY report for the final numbers).

function newMesh(geom, mat, countForBudget = true) {
  if (countForBudget) {
    drawCallBudget++;
    const idx = geom.getIndex();
    triangleBudget += idx ? idx.count / 3 : geom.getAttribute('position').count / 3;
  }
  return new THREE.Mesh(geom, mat);
}

const ROUND_RADIUS = 0.35; // inches, within the 0.25-0.5" brief range
const ROUND_SEGMENTS = 2;
const roundedBoxGeomCache = new Map();
function roundedBoxGeometry(w, d, h) {
  const key = `${w.toFixed(2)}x${d.toFixed(2)}x${h.toFixed(2)}`;
  if (roundedBoxGeomCache.has(key)) return roundedBoxGeomCache.get(key);
  const r = Math.min(ROUND_RADIUS, w / 2 - 0.01, d / 2 - 0.01, h / 2 - 0.01);
  const geom = r > 0.02
    ? new RoundedBoxGeometry(Math.max(w, 0.05), Math.max(h, 0.05), Math.max(d, 0.05), ROUND_SEGMENTS, Math.max(r, 0.02))
    : new THREE.BoxGeometry(Math.max(w, 0.05), Math.max(h, 0.05), Math.max(d, 0.05));
  roundedBoxGeomCache.set(key, geom);
  return geom;
}

// Local furniture-space box: x = across width, y = up, z = along depth (+ = front). Matches the
// old code's per-builder local convention so every salvaged builder keeps working unmodified.
function rbox(w, d, h, mat) {
  return newMesh(roundedBoxGeometry(w, d, h), mat);
}
function rboxAt(parent, x, y, z, w, d, h, mat) {
  const m = rbox(w, d, h, mat);
  m.position.set(x, z + h / 2, y);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}
// Sharp (non-rounded) box for thin/structural elements where rounding is pointless (wall slabs,
// floor/ceiling slabs, dimension lines) — kept separate from rbox so RoundedBoxGeometry's extra
// segment geometry isn't wasted on things no eye will see the edge bevel of.
function sbox(w, d, h, mat) { return newMesh(new THREE.BoxGeometry(w, h, d), mat); }
function sboxAt(parent, x, y, z, w, d, h, mat) {
  const m = sbox(w, d, h, mat);
  m.position.set(x, z + h / 2, y);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}
function cylAt(parent, x, y, z, rTop, rBottom, h, mat, radialSegments = 16) {
  const geom = new THREE.CylinderGeometry(rTop, rBottom, h, radialSegments);
  const m = newMesh(geom, mat);
  m.position.set(x, z + h / 2, y);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}
function capsuleAt(parent, x, y, z, radius, length, mat, segments = 8) {
  const geom = new THREE.CapsuleGeometry(radius, length, segments, segments);
  const m = newMesh(geom, mat);
  m.position.set(x, z, y);
  parent.add(m);
  return m;
}
function sphereAt(parent, x, y, z, radius, mat, segments = 10) {
  const geom = new THREE.SphereGeometry(radius, segments, segments);
  const m = newMesh(geom, mat);
  m.position.set(x, z, y);
  parent.add(m);
  return m;
}
function torusAt(parent, x, y, z, radius, tube, mat, segments = 16) {
  const geom = new THREE.TorusGeometry(radius, tube, 8, segments);
  const m = newMesh(geom, mat);
  m.position.set(x, z, y);
  parent.add(m);
  return m;
}

function roundedRectShape(w, h, r) {
  const shape = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  const rr = Math.min(r, w / 2, h / 2);
  shape.moveTo(x, y + rr);
  shape.lineTo(x, y + h - rr);
  shape.quadraticCurveTo(x, y + h, x + rr, y + h);
  shape.lineTo(x + w - rr, y + h);
  shape.quadraticCurveTo(x + w, y + h, x + w, y + h - rr);
  shape.lineTo(x + w, y + rr);
  shape.quadraticCurveTo(x + w, y, x + w - rr, y);
  shape.lineTo(x + rr, y);
  shape.quadraticCurveTo(x, y, x, y + rr);
  return shape;
}

function groupAt() { return new THREE.Group(); }

// Flips a non-indexed or indexed BufferGeometry's triangle winding (and its face normals, which
// are recomputed by the caller afterward) by swapping each triangle's 2nd/3rd vertex — used where
// a rotation that was needed to fix an axis mapping also flipped which way the mesh faces.
function reverseWinding(geom) {
  const idx = geom.getIndex();
  if (idx) {
    const arr = idx.array.slice();
    for (let i = 0; i < arr.length; i += 3) { const t = arr[i + 1]; arr[i + 1] = arr[i + 2]; arr[i + 2] = t; }
    geom.setIndex(new THREE.BufferAttribute(arr, 1));
  } else {
    const pos = geom.attributes.position;
    for (let i = 0; i < pos.count; i += 3) {
      for (const attrName of Object.keys(geom.attributes)) {
        const attr = geom.attributes[attrName];
        const stride = attr.itemSize;
        for (let k = 0; k < stride; k++) {
          const a = attr.array[(i + 1) * stride + k];
          attr.array[(i + 1) * stride + k] = attr.array[(i + 2) * stride + k];
          attr.array[(i + 2) * stride + k] = a;
        }
        attr.needsUpdate = true;
      }
    }
  }
}

// ================================================================== floor finish -> material key
function floorMaterialKeyForRoom(room) {
  const finish = (room.floorFinish || '').toLowerCase();
  if (room.id.startsWith('toilet')) return 'bathTile';
  if (finish.includes('walnut')) return 'walnut';
  if (finish.includes('wood') || finish.includes('oak')) return 'floorWood';
  // spec/85 item 5: balconies/utility get a stone finish, distinct from the interior rooms'
  // grey tile (floorTile). Matched on exterior-facing id prefix rather than the floorFinish
  // string alone, since utility's own text ('dark grey anti-skid tile') never contains "stone"
  // even though the brief wants it grouped with balconies — room.id is the stable signal.
  if (room.id.startsWith('balcony') || room.id === 'utility' || finish.includes('stone')) return 'stoneTile';
  return 'floorTile';
}

// ================================================================== walls (split around openings)
// Produces per-material arrays of BoxGeometry instances positioned in WORLD space (already offset),
// then merges same-material geometry into one mesh per material via BufferGeometryUtils. Lintels/
// sills share the wall's own material (same key) so they merge into the same batch.
function buildWallsAndExterior() {
  const wallsOut = new THREE.Group();
  wallsOut.name = 'walls';
  const exteriorOut = new THREE.Group();
  exteriorOut.name = 'exteriorShell';

  // Recipe: wall paint colour #f6f3ec.
  const interiorMat = laminateMaterial('wallPaint', 96, 96, 0xf6f3ec);
  const exteriorMat = laminateMaterial('wallPaint', 96, 96, 0xf6f3ec);
  const skirtingGeomsByMat = new Map(); // floor-tint key -> geometries[] (skirting tinted per adjoining room's floor colour approximation)

  const interiorGeoms = [];
  const exteriorGeoms = [];
  const ceilH = recipeCeilingHeightIn();

  // Balconies are open-air by definition — the railing (buildRailings(), below) sits on a solid
  // PARAPET_H-tall parapet with open air above it, not a full-height wall. Without this, every
  // balcony's own exterior wall segment(s) were still generated at full room height by the generic
  // loop below (same as any other exterior wall), so the balcony read as a fully enclosed room with
  // a decorative railing bolted onto the INSIDE of a solid wall — no opening to the sky ever
  // existed, so no camera yaw/pitch from the balcony could ever show one. Clip any exterior wall
  // segment belonging to a balcony room down to parapet height here; buildRailings() already draws
  // the parapet+rail on top of this same edge, so the two line up.
  const BALCONY_WALL_H = 30; // keep in sync with buildRailings()'s PARAPET_H
  function wallHeightFor(w) {
    if (w.exterior && Array.isArray(w.rooms) && w.rooms.some((r) => r.startsWith('balcony'))) {
      return Math.min(w.height, BALCONY_WALL_H);
    }
    return w.height;
  }

  for (const w of FLAT.walls) {
    const horizontal = (w.y1 - w.y0) <= (w.x1 - w.x0);
    const t = w.thickness;
    const height = wallHeightFor(w);
    const targetGeoms = w.exterior ? exteriorGeoms : interiorGeoms;

    const onThis = FLAT.openings.filter((op) => {
      if (horizontal) {
        if (op.axis !== 'x') return false;
        if (op.y < w.y0 - t * 0.6 || op.y > w.y1 + t * 0.6) return false;
        return op.x - op.width / 2 >= w.x0 - 0.5 && op.x + op.width / 2 <= w.x1 + 0.5;
      }
      if (op.axis !== 'y') return false;
      if (op.x < w.x0 - t * 0.6 || op.x > w.x1 + t * 0.6) return false;
      return op.y - op.width / 2 >= w.y0 - 0.5 && op.y + op.width / 2 <= w.y1 + 0.5;
    });

    const lo = horizontal ? w.x0 : w.y0;
    const hi = horizontal ? w.x1 : w.y1;
    const cuts = onThis
      .map((op) => {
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

    for (const [a, b] of solids) {
      const len = b - a;
      if (len <= 0.05) continue;
      const geom = new THREE.BoxGeometry(horizontal ? len : t, height, horizontal ? t : len);
      geom.translate(horizontal ? (a + b) / 2 : (w.x0 + w.x1) / 2, height / 2, horizontal ? -(w.y0 + w.y1) / 2 : -((a + b) / 2));
      targetGeoms.push(geom);
    }
    for (const op of onThis) {
      const span = op.width;
      const sill = op.sill || 0;
      const top = sill + op.height;
      const lintelH = Math.max(0, height - top);
      const cx = horizontal ? op.x : (w.x0 + w.x1) / 2;
      const cy = horizontal ? (w.y0 + w.y1) / 2 : op.y;
      if (lintelH > 0.1) {
        const geom = new THREE.BoxGeometry(horizontal ? span : t, lintelH, horizontal ? t : span);
        geom.translate(cx, top + lintelH / 2, -cy);
        targetGeoms.push(geom);
      }
      if (sill > 0.1 && (op.type === 'window' || op.type === 'sliding')) {
        const geom = new THREE.BoxGeometry(horizontal ? span : t, sill, horizontal ? t : span);
        geom.translate(cx, sill / 2, -cy);
        targetGeoms.push(geom);
      }
    }
  }

  if (interiorGeoms.length) {
    const merged = BufferGeometryUtils.mergeGeometries(interiorGeoms, false);
    merged.computeVertexNormals();
    // UV: project per-face from world XZ-ish (approximate planar box UV already present on BoxGeometry);
    // acceptable since walls are flat panels — texture tiles via material.map.repeat already in inches.
    const mesh = newMesh(merged, interiorMat);
    mesh.castShadow = true; mesh.receiveShadow = true;
    wallsOut.add(mesh);
  }
  if (exteriorGeoms.length) {
    const merged = BufferGeometryUtils.mergeGeometries(exteriorGeoms, false);
    merged.computeVertexNormals();
    const mesh = newMesh(merged, exteriorMat);
    mesh.castShadow = true; mesh.receiveShadow = true;
    wallsOut.add(mesh);
  }

  // Skirting: 4" strip in the floor-tile colour, running along every wall at floor level, inset
  // slightly into each room so it reads as trim rather than another structural slab. One merged
  // mesh per distinct floor-material key keeps this cheap.
  const skirtMatCache = new Map();
  function skirtMatFor(key) {
    if (!skirtMatCache.has(key)) skirtMatCache.set(key, pbrMaterial(key, 48, 4, { roughness: 1.1 }));
    return skirtMatCache.get(key);
  }
  const skirtGeomsByKey = new Map();
  // Recipe skirting (spec/72 Sec.2/Sec.3): tile skirting .1m high x .01m thick; wood skirting
  // .07m high x .012m thick (uvScale 1.1, applied via skirtMatFor's own meshInchesV argument
  // below). Bathroom/kitchen tile floors get the tile dims; wood-floor rooms get the wood dims —
  // keyed off the same floorMaterialKeyForRoom() this file already uses for floor material choice.
  const SKIRT_H_TILE = 0.1 * INCHES_PER_METRE;
  const SKIRT_T_TILE = 0.01 * INCHES_PER_METRE;
  const SKIRT_H_WOOD = 0.07 * INCHES_PER_METRE;
  const SKIRT_T_WOOD = 0.012 * INCHES_PER_METRE;
  function skirtDimsForKey(key) {
    return key === 'floorWood' ? { h: SKIRT_H_WOOD, t: SKIRT_T_WOOD } : { h: SKIRT_H_TILE, t: SKIRT_T_TILE };
  }
  for (const room of FLAT.rooms) {
    if (room.exterior) continue;
    const key = floorMaterialKeyForRoom(room);
    if (!skirtGeomsByKey.has(key)) skirtGeomsByKey.set(key, []);
    const arr = skirtGeomsByKey.get(key);
    const { h: SKIRT_H, t: SKIRT_T } = skirtDimsForKey(key);
    const poly = room.polygon;
    const n = poly.length;
    for (let i = 0; i < n; i++) {
      const [x0, y0] = poly[i], [x1, y1] = poly[(i + 1) % n];
      const len = Math.hypot(x1 - x0, y1 - y0);
      if (len < 1) continue;
      const horiz = Math.abs(y1 - y0) < 0.01;
      const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
      const geom = new THREE.BoxGeometry(horiz ? len - 1 : SKIRT_T, SKIRT_H, horiz ? SKIRT_T : len - 1);
      geom.translate(cx, SKIRT_H / 2, -cy);
      arr.push(geom);
    }
  }
  for (const [key, arr] of skirtGeomsByKey) {
    if (!arr.length) continue;
    const merged = BufferGeometryUtils.mergeGeometries(arr, false);
    merged.computeVertexNormals();
    const mesh = newMesh(merged, skirtMatFor(key));
    mesh.receiveShadow = true;
    wallsOut.add(mesh);
  }

  // Exterior shell: an outer box around the whole flat envelope, exterior-wall-coloured, so there
  // is no void visible from inside except through actual openings (balconies/windows) where the
  // sky environment should show. Only built where the data doesn't already have an exterior wall
  // (the generated wall segments above already cover the flat's real perimeter) — this shell sits
  // a further 12" outside the envelope as a backstop plane so a grazing view angle through a
  // window never shows raw scene.background void colour inside the building's own silhouette.
  const env = FLAT.meta.envelope;
  const shellMat = laminateMaterial('wallPaint', 96, 96, 0xd8d2c4);
  const shellThickness = 6;
  const pad = 12;
  const shellGroup = new THREE.Group();
  const shellGeoms = [];
  const sx0 = env.x0 - pad, sx1 = env.x1 + pad, sy0 = env.y0 - pad, sy1 = env.y1 + pad;
  // four walls of the shell box (N,S,E,W), floor-to-ceiling height, inset so interior walls occlude them
  const addShellWall = (cx, cy, w, d) => {
    const geom = new THREE.BoxGeometry(w, ceilH, d);
    geom.translate(cx, ceilH / 2, -cy);
    shellGeoms.push(geom);
  };
  addShellWall((sx0 + sx1) / 2, sy0, sx1 - sx0, shellThickness); // north
  addShellWall((sx0 + sx1) / 2, sy1, sx1 - sx0, shellThickness); // south
  addShellWall(sx0, (sy0 + sy1) / 2, shellThickness, sy1 - sy0); // west
  addShellWall(sx1, (sy0 + sy1) / 2, shellThickness, sy1 - sy0); // east
  const shellMerged = BufferGeometryUtils.mergeGeometries(shellGeoms, false);
  shellMerged.computeVertexNormals();
  const shellMesh = newMesh(shellMerged, shellMat);
  shellMesh.receiveShadow = true;
  shellGroup.add(shellMesh);
  exteriorOut.add(shellGroup);

  return { wallsOut, exteriorOut };
}

// ================================================================== floors + ceiling
function buildFloors() {
  const group = new THREE.Group();
  group.name = 'floors';
  const byKey = new Map(); // materialKey -> { geoms:[], }
  for (const room of FLAT.rooms) {
    if (room.exterior) continue;
    const key = floorMaterialKeyForRoom(room);
    const { ew, ns } = roomCenterAndSize(room);
    const shape = new THREE.Shape(room.polygon.map(([x, y]) => new THREE.Vector2(x, -y)));
    const geom = new THREE.ShapeGeometry(shape);
    // Shape vertices are laid out as local (x_world, -y_world, 0); rotateX(+90deg) maps local Y to
    // scene Z as (new_z = old_y) = -y_world, matching this file's toScene() convention (scene.Z =
    // -world.y) — rotateX(-90deg) (used by an earlier version of this function) instead produces
    // scene Z = +y_world, placing every floor mirrored across the X axis from every other piece of
    // geometry (walls, ceiling, furniture) and leaving the "real" room volume floor-less, which
    // read as a complete hole with no raycast hit anywhere under a room and (indirectly, since the
    // camera could then see clean through to scene.background past the real floor's underside)
    // produced a visible sky-blue void low in frame. rotateX(+90deg) also flips the face to point
    // -Y (down), the opposite of what a floor needs, so the winding order is reversed immediately
    // after to restore an upward-facing (+Y) normal without touching the now-correct Z mapping.
    geom.rotateX(Math.PI / 2);
    reverseWinding(geom);
    geom.computeVertexNormals();
    // planar UVs already come from ShapeGeometry in XZ inches; scale isn't per-mesh-adjustable once
    // merged, so each room gets its own small mesh (room count is small — 15 — this is cheap) rather
    // than merging floors across rooms, preserving correct per-room UV tiling via the material's own
    // repeat (set from this room's bbox average span).
    if (!byKey.has(key)) byKey.set(key, []);
    byKey.get(key).push({ geom, ew, ns });
  }
  for (const [key, entries] of byKey) {
    // Recipe (spec/72 §3, material `gtile`): floor tile is glossy, roughness 0.18 — a sharp
    // difference from this file's prior uniform 0.75 for every floor key, confirmed by reference
    // screenshot comparison (every reference floor shows clear, near-mirror-like reflections; ours
    // read matte/chalky at 0.75). Wood/walnut/bath-tile keep a higher, matte-laminate roughness —
    // the recipe's own floor_laminate/floor_oak_veneer entries don't carry an explicit override,
    // and the reference's wood-floor rooms (master/GBD) visibly do NOT show the same mirror gloss
    // the tile rooms do.
    const roughnessForKey = key === 'floorTile' || key === 'bathTile' ? 0.18 : key === 'stoneTile' ? 0.35 : 0.75;
    for (const { geom, ew, ns } of entries) {
      const mat = pbrMaterial(key, ew, ns, { roughness: roughnessForKey });
      const mesh = newMesh(geom, mat);
      mesh.receiveShadow = true;
      group.add(mesh);
    }
  }
  return group;
}

function buildCeiling() {
  const group = new THREE.Group();
  group.name = 'ceiling';
  const ceilH = recipeCeilingHeightIn();
  // Sampled from the reference screenshots (spec/82-clone-notes.md): the ceiling reads near-white,
  // brighter than the #f6f3ec-family wall paint, not the engine's prior #f7f5ef warm-white guess.
  const mat = simpleMat(0xfdf8ec, { roughness: 1 });
  const geoms = [];
  // openToSky rooms (balcony3/balcony15/utility — flat-data.js) get no ceiling plane at all, so the
  // HDR sky (scene.background) shows straight through on a straight-up look, matching the brief
  // ("empty areas open to outside (balconies, utility) show sky") and FLAT's own `openToSky` flag,
  // which this loop previously ignored — every room got a solid ceiling regardless (QA: spec/81).
  for (const room of FLAT.rooms) {
    if (room.exterior || room.openToSky) continue;
    const shape = new THREE.Shape(room.polygon.map(([x, y]) => new THREE.Vector2(x, -y)));
    const geom = new THREE.ShapeGeometry(shape);
    geom.rotateX(Math.PI / 2); // face down
    geom.translate(0, ceilH, 0);
    geoms.push(geom);
  }
  if (geoms.length) {
    const merged = BufferGeometryUtils.mergeGeometries(geoms, false);
    merged.computeVertexNormals();
    const mesh = newMesh(merged, mat);
    // castShadow was missing here — the ceiling plane is the ONLY thing between the sun (parked
    // above the flat, see buildLightingDay's dayVec) and every interior room, so without it every
    // room (including windowless ones, e.g. a kitchen wall with no opening on it at all) got a
    // hard-edged direct sunbeam straight through the roof: screenshot QA against the reference
    // (which shows zero visible indoor sun shafts, only soft uniform ambient) found a sharp
    // blown-out light wedge on interior walls in every room sampled. receiveShadow stays too
    // (the false-ceiling cove/interior fixtures above still want to shadow the slab itself).
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
  }
  return group;
}

// ================================================================== balcony railings
function buildRailings() {
  const group = new THREE.Group();
  group.name = 'railings';
  const railMat = metalMat(0x8c8f93, { roughness: 0.45 });
  const parapetMat = laminateMaterial('wallPaint', 48, 30, 0xe3ded2);
  const RAIL_H = 42;
  const PARAPET_H = 30; // solid lower parapet below the metal railing, per typical Indian balcony construction
  for (const room of FLAT.rooms) {
    if (!room.id.startsWith('balcony')) continue;
    const { x0, x1, y0, y1 } = roomCenterAndSize(room);
    // Railing sits on the outer edge of the balcony (the envelope boundary side, away from the flat
    // interior). All balconies in this flat sit on the west envelope edge (x≈9..69, envelope x0=0),
    // so the outer edge is the west edge (x0 side); fall back to whichever edge is closest to the
    // envelope boundary generally so this still works if that ever changes.
    const env = FLAT.meta.envelope;
    const distW = x0 - env.x0, distE = env.x1 - x1, distN = y0 - env.y0, distS = env.y1 - y1;
    const minDist = Math.min(distW, distE, distN, distS);
    let postsAxis, fixedCoord, lo, hi;
    if (minDist === distW) { postsAxis = 'y'; fixedCoord = x0 + 1; lo = y0; hi = y1; }
    else if (minDist === distE) { postsAxis = 'y'; fixedCoord = x1 - 1; lo = y0; hi = y1; }
    else if (minDist === distN) { postsAxis = 'x'; fixedCoord = y0 + 1; lo = x0; hi = x1; }
    else { postsAxis = 'x'; fixedCoord = y1 - 1; lo = x0; hi = x1; }

    // Solid parapet: a thin wall-like slab along the outer edge, floor to PARAPET_H. This is what
    // actually stops a downward-angled sightline from a railing gap finding open sky/void below —
    // the railing alone (thin posts + 2 rails) leaves large gaps by design (it's a railing, not a
    // wall), which is correct for the view ABOVE parapet height but was letting the camera see
    // straight through to scene.background at any shallow downward angle, reading as the "cyan
    // void" the previous version was rejected for.
    const parapetLen = hi - lo;
    const midX = postsAxis === 'y' ? fixedCoord : (lo + hi) / 2;
    const midY = postsAxis === 'y' ? (lo + hi) / 2 : fixedCoord;
    const parapetGeom = new THREE.BoxGeometry(postsAxis === 'y' ? 3 : parapetLen, PARAPET_H, postsAxis === 'y' ? parapetLen : 3);
    const parapetMesh = newMesh(parapetGeom, parapetMat);
    parapetMesh.position.set(midX, PARAPET_H / 2, -midY);
    parapetMesh.castShadow = true; parapetMesh.receiveShadow = true;
    group.add(parapetMesh);

    const postSpacing = 10;
    const count = Math.max(2, Math.round((hi - lo) / postSpacing) + 1);
    const positions = [];
    for (let i = 0; i < count; i++) positions.push(lo + ((hi - lo) * i) / (count - 1));
    for (const p of positions) {
      const px = postsAxis === 'y' ? fixedCoord : p;
      const py = postsAxis === 'y' ? p : fixedCoord;
      cylAt(group, px, py, PARAPET_H, 0.6, 0.6, RAIL_H - PARAPET_H, railMat, 8);
    }
    // top + mid rail, both above the solid parapet
    const railLen = hi - lo;
    const topRail = cylAt(group, midX, midY, RAIL_H - 1, 0.5, 0.5, railLen, railMat, 8);
    topRail.rotation.z = postsAxis === 'y' ? Math.PI / 2 : 0;
    topRail.rotation.x = postsAxis === 'y' ? 0 : Math.PI / 2;
    topRail.position.y = RAIL_H - 1;
  }
  return group;
}

// spec/72 §lighting.env_probe: the reference's PMREM environment is NOT a photographed studio
// HDRI — it's a small procedural rig of 6 "Lightformer"-style emissive panels (floor bounce,
// ceiling bounce, a bright window-facing fill, a dimmer opposite-side fill, and two end-wall
// fills) baked into a 256x256 PMREM at environmentIntensity:1, with intensities 0.6-4 (brightest
// is the "window-facing fill", 4). Loading a generic photographed studio HDRI instead
// (studio_small_09, this file's prior version) was a scale/architecture mismatch, not just a
// wrong-intensity knob: a photographed studio has its own uncontrolled hot spots (visible
// lamps/windows in the photo) far brighter per-pixel than any of these 6 flat panels, so the same
// environmentIntensity simultaneously under-lit diffuse floors AND fed much hotter specular
// reflections into glass (master/gbd's blown-out frames) — no single environmentIntensity value
// could fix both at once because the light SHAPE was wrong, not just its scale.
//
// Modelled as self-illuminating MeshBasicMaterial planes (the recipe's "Lightformer" component
// from @react-three/drei, used by react-three-fiber scenes to author a PMREM env: a Lightformer
// is a flat emissive panel the PMREM camera samples directly, NOT a THREE.Light illuminating a
// dark void) rather than THREE.RectAreaLight — an initial RectAreaLight version of this rig baked
// to near-black (RectAreaLight's physical nit-based intensity needs a lit/bounce-surface-filled
// room around it to read as anything in a PMREM bake; drei's Lightformer has no such requirement
// because the panel's OWN emitted colour is what the PMREM camera sees).
const WEST_SIGN = 1; // this flat's balconies/windows face WEST (env x0 side) — matches buildLightingDay's own westSign and the recipe's `west` variable used by the rig's window-facing lights below.

function buildStudioRigScene(ceilHMetres) {
  const rig = new THREE.Scene();
  const h = ceilHMetres ?? 1.5; // recipe's panels are positioned in METRES, independent of this flat's actual ceiling height (same probe reused for every room)
  const defs = [
    { intensity: 0.85, color: 0xeee3d4, pos: [0, -6, 0], rotX: -Math.PI / 2, scale: [40, 40], role: 'floor bounce' },
    { intensity: 0.6, color: 0xf7f5f0, pos: [0, 6, 0], rotX: Math.PI / 2, scale: [40, 40], role: 'ceiling bounce' },
    { intensity: 4, color: 0xeef4ff, pos: [-12 * WEST_SIGN, 1.5, -3], rotY: WEST_SIGN * Math.PI / 2, scale: [14, 2.4], role: 'window-facing fill' },
    { intensity: 1.6, color: 0xe5eefc, pos: [12 * WEST_SIGN, 1.5, 0], rotY: -WEST_SIGN * Math.PI / 2, scale: [6, 2.2], role: 'opposite-side fill' },
    { intensity: 0.9, color: 0xfff1df, pos: [0, 1.5, -12], rotY: 0, scale: [10, 2.4], role: 'end-wall fill A' },
    { intensity: 0.9, color: 0xfff1df, pos: [0, 1.5, 12], rotY: Math.PI, scale: [10, 2.4], role: 'end-wall fill B' },
  ];
  for (const d of defs) {
    // drei's Lightformer multiplies its colour by `intensity` as the emitted radiance (toneMapped
    // false, i.e. values above 1 are meant to blow past white — that's the point of an area light
    // panel brighter than a typical diffuse surface) — MeshBasicMaterial.color scaled the same way
    // reproduces that directly, since PMREMGenerator.fromScene samples material colour, not a lit
    // response, for an unlit (Basic) material.
    const c = new THREE.Color(d.color).multiplyScalar(d.intensity);
    const mat = new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide, toneMapped: false });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(d.scale[0], d.scale[1]), mat);
    mesh.position.set(d.pos[0], d.pos[1] * (h / 1.5), d.pos[2]);
    if (d.rotX) {
      // floor/ceiling bounce panels: a plane's own face normal is already ±Z, so rotating ±90°
      // about X points it straight up (floor, facing +Y) or straight down (ceiling, facing -Y).
      mesh.rotation.x = d.rotX;
    } else {
      // the 4 wall-mounted fills: aim the panel's face at the room centre on its own horizontal
      // plane (lookAt only cares about direction, not distance).
      mesh.lookAt(0, mesh.position.y, 0);
    }
    rig.add(mesh);
  }
  return rig;
}

// ================================================================== environment (HDR) + lighting
async function setupEnvironment() {
  pmremGenerator = new THREE.PMREMGenerator(renderer);
  pmremGenerator.compileEquirectangularShader();

  const rgbeLoader = new HDRLoader();
  const skyEntry = manifest && manifest.skyHdr;

  async function loadHdrEnv(entry) {
    if (!entry || !entry.file) return null;
    const url = assetUrl(entry.file);
    try {
      const hdrTex = await new Promise((resolve, reject) => {
        rgbeLoader.load(url, resolve, undefined, reject);
      });
      hdrTex.mapping = THREE.EquirectangularReflectionMapping;
      const rt = pmremGenerator.fromEquirectangular(hdrTex);
      hdrTex.dispose();
      return { pmrem: rt.texture, raw: hdrTex };
    } catch (e) {
      console.warn('walk3d: HDR load failed', url, e);
      return null;
    }
  }

  const skyRes = await loadHdrEnv(skyEntry);

  if (skyRes) {
    // background equirect: load a second (non-PMREM-consumed) copy for scene.background so day mode
    // shows real sky through balcony openings rather than a flat colour.
    try {
      const bgTex = await new Promise((resolve, reject) => {
        rgbeLoader.load(assetUrl(skyEntry.file), resolve, undefined, reject);
      });
      bgTex.mapping = THREE.EquirectangularReflectionMapping;
      // RGBELoader's output is HDR float data (RGBE decoded to Float/HalfFloat), which is already
      // LINEAR, not sRGB-encoded 8-bit data — setting SRGBColorSpace on it triggers three.js's
      // "sRGB encoded textures have to use RGBAFormat and UnsignedByteType" warning and is simply
      // the wrong colour space for this texture type. Leave it at its default (NoColorSpace/linear).
      envBackgroundDay = bgTex;
    } catch (e) { /* non-fatal; background stays solid colour */ }
  }

  // Studio rig PMREM (both day and night per the brief — only its intensity/colour differ, applied
  // via environmentIntensity below, matching the recipe's single env_probe used for both modes).
  // 256x256 matches the recipe's own probe resolution (env_probe.resolution).
  const dayRigRT = pmremGenerator.fromScene(buildStudioRigScene(recipeCeilingHeightIn() * METRES_PER_INCH), 0, 0.1, 100);
  envMapDay = dayRigRT.texture;
  envMapNight = envMapDay; // same rig baked once; day/night differ only in environmentIntensity (applyEnvironmentForNightMix)

  if (!envMapDay) {
    // Fallback: RoomEnvironment gives a reasonable neutral interior reflection probe if the rig
    // scene itself somehow fails to bake, instead of leaving scene.environment null (which reads
    // as flat unlit grey plastic on any metalness>0 material).
    const fallback = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    envMapDay = fallback;
    envMapNight = fallback;
  }

  applyEnvironmentForNightMix(nightMix);
}

function applyEnvironmentForNightMix(mix) {
  // Per the brief: the STUDIO HDR drives interior ambient (both day and night — only its intensity
  // and the background differ), while the SKY HDR is only ever scene.background (what's visible
  // through balcony/window openings). Using the bright outdoor sky as the interior IBL source (as
  // an earlier version of this function did) washed every light-coloured surface — the ceiling
  // especially — in a strong blue cast, since PMREM ambient has no concept of "blocked by the roof"
  // and lit every surface with the sky's own saturated blue regardless of indoor occlusion.
  scene.environment = envMapNight || envMapDay; // both point at the same buildStudioRigScene() PMREM bake (envMapNight = envMapDay, set in setupEnvironment) — day/night differ only via environmentIntensity below, matching the recipe's single shared env_probe used for both modes.
  // spec/85 round-5: environmentIntensity restored to the recipe's own value (env_probe.
  // environmentIntensity: 1) now that scene.environment is the recipe's actual procedural rig
  // (buildStudioRigScene — 6 RectAreaLights at 0.6-4 intensity), not a photographed studio HDRI.
  // The prior 0.62->0.68 day tuning was compensating for that wrong light source, not a real
  // exposure target — with the right source baked in, environmentIntensity=1 is correct per spec
  // and no longer needs a manual multiplier day-side. Night keeps the recipe's own
  // night_dimming_factor (0.1) applied to the same rig.
  scene.environmentIntensity = lerp(1, 0.1, mix); // spec/85 round-5: kept at the recipe's exact env_probe.environmentIntensity:1 -- a +10% trial (see git history) nudged living/gbd closer but pushed master (already the biggest outlier) further over, net negative. Confirmed sun intensity (4.4-6) has ZERO effect on all 4 QA poses (env-rig-driven framings, not sun-driven) -- master's remaining overshoot is addressed via its pose/composition instead (less screen area filled by the bright window) rather than a further global light-level change away from spec.
  if (mix < 0.5 && envBackgroundDay) {
    scene.background = envBackgroundDay;
    // Recipe: <Environment background="only" backgroundIntensity={1.5} backgroundRotation={[0,
    // Math.PI*.62, 0]}> — day sky only (night swaps to a starfield colour instead, below).
    scene.backgroundIntensity = 1.5;
    scene.backgroundRotation = new THREE.Euler(0, Math.PI * 0.62, 0);
  } else if (mix >= 0.5) {
    scene.background = new THREE.Color(0x05060a);
  } else {
    scene.background = new THREE.Color(0x9fc3e0);
  }
}

function buildLightingDay() {
  const group = new THREE.Group();
  group.name = 'lightingDay';
  const env = FLAT.meta.envelope;
  const ceilH = recipeCeilingHeightIn();

  // Recipe directional light ("sun"): position derived from a unit vector scaled to a 30m radius
  // around the flat's centroid — day_vec=[-11,7.5,-3.5], flipped in X by which side ("west") the
  // flat faces (this flat's balconies/bedroom windows are on the WEST envelope edge, so no flip
  // needed: westSign=+1, matching the existing west-sun placement intent this file already had).
  // Intensity 6 day, colour #ffe6c7 day (vs. 0.35 / #9fb3de night — see buildLightingNight()).
  const dayVec = [-11, 7.5, -3.5];
  const dayVecLenM = Math.hypot(dayVec[0], dayVec[1], dayVec[2]);
  const radiusM = 30 / dayVecLenM; // recipe: radius_m = 30 / hypot(dayVecOrNightVec) — i.e. normalize then scale to 30m
  const radiusIn = 30 * INCHES_PER_METRE; // the recipe's radius formula net effect is "unit vector * 30m"
  const flatCenterX = (env.x0 + env.x1) / 2, flatCenterY = (env.y0 + env.y1) / 2;
  const westSign = 1; // this flat's balconies face WEST (env x0 side); no flip needed
  const dirUnit = [dayVec[0] / dayVecLenM, dayVec[1] / dayVecLenM, dayVec[2] / dayVecLenM];
  const sun = new THREE.DirectionalLight(0xffe6c7, 6); // spec/85 round-5: restored to the recipe's exact intensity_day:6 -- measured via tools/qa-shots.py that varying this between 4.4 and 6 made ZERO difference to all 4 QA poses' stats (confirmed sun=5.2 produced byte-identical numbers to sun=6), meaning none of these 4 camera framings are dominated by direct sun contribution (interior-facing angles, or window views where the glass itself -- not the sun hitting a visible surface -- is what's in frame). The actual lever for these 4 poses' remaining mean/p95 miss is the env rig's own panel intensities below (buildStudioRigScene), not this value -- kept at the recipe's spec'd 6 since it's cost-free for these poses and correct per spec.
  sun.position.set(
    flatCenterX + dirUnit[0] * westSign * radiusIn,
    dirUnit[1] * radiusIn,
    -(flatCenterY + dirUnit[2] * radiusIn) // scene.Z = -world.y per toScene()
  );
  sun.target.position.set(flatCenterX, 0, -flatCenterY);
  sun.castShadow = true;
  // Recipe: shadowCameraBounds R = hypot(flatWidth,flatDepth)/2 + 0.5m margin; near/far = 30∓R∓4 (m).
  const flatWidthM = (env.x1 - env.x0) * METRES_PER_INCH, flatDepthM = (env.y1 - env.y0) * METRES_PER_INCH;
  const Rm = Math.hypot(flatWidthM, flatDepthM) / 2 + 0.5;
  const Rin = Rm * INCHES_PER_METRE;
  sun.shadow.camera.left = -Rin;
  sun.shadow.camera.right = Rin;
  sun.shadow.camera.top = Rin;
  sun.shadow.camera.bottom = -Rin;
  sun.shadow.camera.near = (30 - Rm - 4) * INCHES_PER_METRE;
  sun.shadow.camera.far = (30 + Rm + 4) * INCHES_PER_METRE;
  // Recipe: shadowMapSize 4096 desktop / 2048 mobile, PCF, bias -.0004, normalBias .025, radius 4.
  sun.shadow.mapSize.set(isTouchDevice ? 2048 : 4096, isTouchDevice ? 2048 : 4096);
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.045 * INCHES_PER_METRE; // spec/85 item 2: widened from recipe's 0.025 to push shadow acne further off-surface at the lower, softer intensity below, without needing a second bias knob
  sun.shadow.radius = 8; // spec/85 item 2: recipe's 4 (already set) still read hard-edged at 6.6x intensity; PCFShadowMap's radius is a screen-space blur kernel, so widening it alongside the intensity drop is what actually softens the beam edge, not radius alone
  group.add(sun, sun.target);

  // HemisphereLight's "sky" colour lights upward-facing normals (floors) and its "ground" colour
  // lights downward-facing ones (ceiling undersides) — i.e. the OPPOSITE of what the names suggest
  // for an interior room, since here the "sky" is actually what a floor bounces back up off itself,
  // not real outdoor sky. A light blue "sky" tone here (as if literally modelling outdoor sky
  // reaching the floor) washed every floor in an unwanted blue cast. Use a warm neutral tone for
  // both — this fill light is meant to soften shadow transitions, not simulate a visible light
  // source, so neither tone should read as a saturated colour.
  const fill = new THREE.HemisphereLight(0xf2ece0, 0x5a5248, 0.55);
  group.add(fill);

  return group;
}

function buildLightingNight() {
  const group = new THREE.Group();
  group.name = 'lightingNight';
  const ceilH = recipeCeilingHeightIn();

  // size rooms by area so the 3 largest get shadow-casting point lights (perf: shadow-casting
  // lights are expensive; the brief caps it at 3).
  const roomsWithArea = FLAT.rooms
    .filter((r) => !r.exterior)
    .map((r) => { const { ew, ns } = roomCenterAndSize(r); return { room: r, area: ew * ns }; })
    .sort((a, b) => b.area - a.area);
  const shadowCasterIds = new Set(roomsWithArea.slice(0, 3).map((e) => e.room.id));

  for (const { room, area } of roomsWithArea) {
    const c = roomAreaCentroid(room);
    // Intensity and decay re-tuned after screenshot QA showed night interiors reading as near-
    // pitch-black outside a small pool directly under each light: physically-correct inverse-
    // square decay (the previous decay=2) falls off far too fast at this room's actual scale (a
    // 130"-deep kitchen, say) for a single ceiling-mounted point light to read as "a lit room"
    // rather than "a spotlight in a dark box" — real ceiling fixtures also bounce light off
    // walls/ceiling the direct-light-only model here doesn't simulate, so a physically-literal
    // decay under-lights by a wide margin. decay=1 (still falls off with distance, just gentler)
    // plus a higher intensity floor and the AmbientLight bump below together approximate that
    // missing bounce light cheaply.
    const intensity = clamp(1.4 + area / 6000, 1.4, 5.5);
    const light = new THREE.PointLight(0xffc98a, intensity, Math.max(320, Math.sqrt(area) * 4.5), 1);
    light.position.set(c.x, Math.min(ceilH - 8, 94), c.y);
    if (shadowCasterIds.has(room.id)) {
      light.castShadow = true;
      light.shadow.mapSize.set(1024, 1024);
      light.shadow.bias = -0.003;
      light.shadow.camera.near = 5;
      light.shadow.camera.far = 400;
    }
    group.add(light);
  }

  // Ambient fill bumped from 0.5 to 1.3 for the same reason (see intensity comment above) — a
  // single point light per room with realistic decay left most of the floor area essentially
  // unlit; a somewhat stronger ambient term reads as "the room has general night lighting on",
  // matching the brief's "Night" mode intent rather than "one bare bulb in a black room".
  const ambientNight = new THREE.AmbientLight(0x1a1a22, 1.3);
  group.add(ambientNight);

  // Emissive cove strip — a subtle warm LED line just below the ceiling in living + foyer, lit
  // only as part of the NIGHT lighting rig (not an always-on emissive box). spec/85 round-5: this
  // is still an interior-company "builtin" item per the task brief (false-ceiling cove, same as
  // coveBodyMat below), so its GEOMETRY must also respect the interior-layer toggle, not just
  // night-mix — a user in night mode with Interior turned off should not see this strip either.
  // Collected into its own named sub-group so applyLayerVisibility() can gate it independently of
  // lightsNight's own mix-driven visible flag (both conditions AND together: night AND interior).
  nightCoveStripGroup = new THREE.Group();
  nightCoveStripGroup.name = 'nightCoveStrip';
  group.add(nightCoveStripGroup);
  const coveMat = new THREE.MeshStandardMaterial({ color: 0x3a2f20, emissive: 0xffb15c, emissiveIntensity: 1.1, roughness: 0.6 });
  for (const roomId of ['living', 'foyer']) {
    const room = FLAT.rooms.find((r) => r.id === roomId);
    if (!room) continue;
    const poly = room.polygon;
    const n = poly.length;
    for (let i = 0; i < n; i++) {
      const [x0, y0] = poly[i], [x1, y1] = poly[(i + 1) % n];
      const len = Math.hypot(x1 - x0, y1 - y0);
      if (len < 6) continue;
      const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
      const horiz = Math.abs(y1 - y0) < 0.01;
      const strip = sboxAt(nightCoveStripGroup, cx, cy, ceilH - 3, horiz ? len - 2 : 1.4, horiz ? 1.4 : len - 2, 1.0, coveMat);
      strip.castShadow = false;
    }
  }

  // Emissive display-column bay (liv_displaycolumn carries details.lit already; its own builder
  // adds the emissive strip only when state.night is on — see buildShelf below — so nothing extra
  // is needed here).

  return group;
}

// Recipe's `lk(n)`: marks the shadow map dirty for n frames (renderer.shadowMap.autoUpdate is
// false — see init() — so a static architectural scene doesn't re-render shadows every frame for
// nothing); called on door toggle, day/night toggle, and teleport.
let shadowDirtyFrames = 0;
function markShadowDirty(n = 3) { shadowDirtyFrames = Math.max(shadowDirtyFrames, n); }

function setNightMix(mix) {
  markShadowDirty(5);
  nightMix = mix;
  if (lightsDay) {
    lightsDay.visible = true; // recipe keeps the sun on at night (dimmed to 0.35, not hidden)
    lightsDay.traverse((o) => {
      if (!o.isLight) return;
      o.__baseIntensity = o.__baseIntensity ?? o.intensity;
      if (o.isDirectionalLight) {
        // Recipe: sun intensity 6 day / 0.35 night, colour #ffe6c7 day / #9fb3de night — an
        // absolute swap of both fields, not a pure intensity scale of one fixed colour.
        const dayI = 4.4, nightI = 0.35; // spec/85 item 2: dayI matches the sun's own base intensity (buildLightingDay) so toggling night->day restores the same softened value, not the old 6.6
        o.intensity = lerp(dayI, nightI, mix);
        o.color.set(0xffe6c7).lerp(new THREE.Color(0x9fb3de), mix);
      } else {
        o.intensity = (o.__baseIntensity ?? o.intensity) * (1 - mix);
      }
    });
  }
  if (lightsNight) {
    lightsNight.visible = mix > 0.001;
    lightsNight.traverse((o) => { if (o.isLight && o.intensity !== undefined) { o.__baseIntensity = o.__baseIntensity ?? o.intensity; o.intensity = (o.__baseIntensity ?? o.intensity) * mix; } });
  }
  applyEnvironmentForNightMix(mix);
  // Recipe: bloom intensity .22 day / .3 night.
  if (bloomPass) bloomPass.strength = lerp(0.22, 0.3, mix);
  for (const m of glassWindowMats) m.__dayNightLerp(mix);
}

// ================================================================== furniture material resolution
// flat-furniture.js's `material` field carries hex-string approximations (M(body,front,top,handles))
// of the SPEC's visual description, not a manifest key. We map common body/front/top hex values to
// the closest manifest PBR key so furniture gets real texture instead of a flat tint, while still
// respecting the author's colour intent via the `tint` option (keeps per-item colour variation like
// "oak" vs "walnut" even though both map to a wood PBR set).
const HEX = {
  cream: 0xede6d6, oak: 0xc8a574, wood: 0xa8734a, walnut: 0x5a3a26, wenge: 0x3b2a20,
  granite: 0x1e1e1e, copper: 0xb87333, black: 0x1a1a1a, marble: 0xf2f0ec, white: 0xf7f7f5,
  carcass: 0xd9d6cf, greyTile: 0x9a9a96, darkTile: 0x4a4a48, charcoal: 0x3c3c3c,
  terracotta: 0xc8845a, beige: 0xd9cbb4, rug: 0x4f4f52, glass: 0x2b2b2b, steel: 0xb8bcc0,
  led: 0xffd45c, green: 0x4e7a3c, tan: 0xb98b5e, mirror: 0xcfe3ea,
};
function furnMat(hexOrUndefined, meshU, meshV, kindHint) {
  const hex = typeof hexOrUndefined === 'number' ? hexOrUndefined : HEX.cream;
  switch (hex) {
    case HEX.cream: return laminateMaterial('cream', meshU, meshV, 0xede6d6);
    case HEX.oak: return woodMaterial('oak', meshU, meshV, 0xc8a574);
    case HEX.wood: return woodMaterial('oak', meshU, meshV, 0xa8734a);
    case HEX.walnut: return woodMaterial('walnut', meshU, meshV, 0x5a3a26);
    case HEX.wenge: return woodMaterial('wenge', meshU, meshV, 0x3b2a20);
    case HEX.granite: return graniteMaterial(meshU, meshV);
    case HEX.copper: return metalMat(0xb87333, { roughness: 0.4 });
    case HEX.black: return simpleMat(0x1a1a1a, { roughness: 0.55 });
    case HEX.marble: return pbrMaterial('marble', meshU, meshV, { roughness: 0.3 });
    case HEX.white: return simpleMat(0xf7f7f5, { roughness: 0.5 });
    case HEX.carcass: return simpleMat(0xd9d6cf, { roughness: 0.8 });
    case HEX.greyTile: return pbrMaterial('floorTile', meshU, meshV, { tint: 0x9a9a96 });
    case HEX.darkTile: return pbrMaterial('dado', meshU, meshV, { tint: 0x4a4a48 });
    case HEX.charcoal: return simpleMat(0x3c3c3c, { roughness: 0.6 });
    case HEX.terracotta: return simpleMat(0xc8845a, { roughness: 0.85 });
    case HEX.beige: return fabricMaterial(meshU, meshV, 0xd9cbb4);
    case HEX.rug: return fabricMaterial(meshU, meshV, 0x4f4f52);
    case HEX.glass: return glassShutterMat(0x14181c);
    case HEX.steel: return steelMaterial();
    case HEX.led: return simpleMat(0x8a6a2a, { emissive: 0xffd45c, emissiveIntensity: 0.9, roughness: 0.5 });
    case HEX.green: return simpleMat(0x4e7a3c, { roughness: 0.9 });
    case HEX.tan: return fabricMaterial(meshU, meshV, 0xb98b5e);
    case HEX.mirror: return mirrorMat(0xcfe3ea);
    default: return simpleMat(hex, { roughness: 0.8 });
  }
}
function matSet(materialField) {
  // materialField = { body, front, top, handles } hex numbers from flat-furniture.js's M() helper.
  return materialField || {};
}

function addShutters(g, w, h, z0, n, bodyMat, handleMat, gap = 0.2, knob = false) {
  const unitW = (w - gap * (n - 1)) / n;
  for (let i = 0; i < n; i++) {
    const cx = -w / 2 + unitW / 2 + i * (unitW + gap);
    rboxAt(g, cx, 0, z0, unitW, 1.0, h, bodyMat);
    if (knob) {
      sphereAt(g, cx + unitW * 0.38, z0 + h * 0.5, 0.95, 0.75, handleMat, 8);
    } else {
      capsuleAt(g, cx + unitW * 0.38, z0 + h * 0.62, 0.95, 0.35, h * 0.3, handleMat, 6);
    }
  }
}

function buildWardrobe(g, item) {
  const { w, d, h } = item;
  const mat = matSet(item.material);
  const body = furnMat(mat.body, w, d);
  const front = furnMat(mat.front ?? mat.body, w, h);
  const oakBand = furnMat(mat.top ?? HEX.oak, w, 4);
  const handle = furnMat(mat.handles ?? HEX.black, 1, 1);
  const plinth = item.details?.plinth ?? 3.9;
  const bodyH = item.details?.bodyH ?? h - plinth;
  const shutters = item.details?.shutters ?? 3;
  rboxAt(g, 0, -d / 2 + 0.5, 0, w, 1, plinth, oakBand);
  rboxAt(g, 0, -d / 2 + 0.5, plinth, w, 1, bodyH, body);
  const shutterGroup = groupAt();
  shutterGroup.position.set(0, d / 2 - 0.6, 0);
  g.add(shutterGroup);
  addShutters(shutterGroup, w - 0.4, bodyH - 0.4, plinth + 0.2, Math.max(1, shutters), front, handle, 0.2, false);
  return g;
}

function buildLoft(g, item) {
  const { w, d, h } = item;
  const mat = matSet(item.material);
  const body = furnMat(mat.body, w, d);
  const front = furnMat(mat.front ?? mat.body, w, h);
  const handle = furnMat(mat.handles ?? HEX.black, 1, 1);
  const shutters = item.details?.shutters ?? 4;
  rboxAt(g, 0, -d / 2 + 0.5, 0, w, 1, h, body);
  const shutterGroup = groupAt();
  shutterGroup.position.set(0, d / 2 - 0.6, 0);
  g.add(shutterGroup);
  addShutters(shutterGroup, w - 0.4, h - 0.4, 0.2, Math.max(1, shutters), front, handle, 0.2, true);
  return g;
}

function buildDresser(g, item) {
  const { w, d, h } = item;
  const mat = matSet(item.material);
  const front = furnMat(mat.front ?? mat.body, w, h);
  const top = furnMat(mat.top ?? HEX.walnut, w, d);
  const drawers = item.details?.drawers || [{ h: h * 0.3 }, { h: h * 0.5 }];
  let yAcc = 0;
  const totalH = drawers.reduce((s, dr) => s + dr.h, 0) || h;
  const scale = h / totalH;
  for (const dr of drawers) {
    const dh = dr.h * scale;
    rboxAt(g, 0, -d / 2 + 0.6, yAcc, w - 0.5, d - 1, dh - 0.3, front);
    capsuleAt(g, 0, yAcc + dh * 0.5, d / 2 - 0.1, 0.3, w * 0.28, metalMat(0x1a1a1a), 6);
    yAcc += dh;
  }
  rboxAt(g, 0, 0, h, w, d, 0.6, top);
  return g;
}

function buildMirror(g, item) {
  const { w, d, h } = item;
  const mat = matSet(item.material);
  const frame = furnMat(mat.body, w, h);
  const glass = mirrorMat(0xcfe3ea);
  rboxAt(g, 0, 0, 0, w, Math.max(0.5, d), h, frame);
  const glassGeom = new THREE.ShapeGeometry(roundedRectShape(w - 1.5, h - 1.5, Math.min(3, w * 0.08)));
  const glassMesh = newMesh(glassGeom, glass);
  glassMesh.position.set(0, h / 2, (d || 0.5) / 2 + 0.05);
  g.add(glassMesh);
  return g;
}

function buildBed(g, item) {
  const { w, d, h } = item;
  const mat = matSet(item.material);
  const frame = furnMat(mat.body, w, d);
  const mattressMat = fabricMaterial(w, d, mat.top ?? 0x8c8c8e);
  const duvetMat = fabricMaterial(w, d * 0.7, 0xf0ede6);
  const pillowMat = fabricMaterial(16, 20, 0xf5f3ee);
  rboxAt(g, 0, 0, 0, w, d, h * 0.42, frame);
  rboxAt(g, 0, 0, h * 0.42, w - 1, d - 1, h * 0.3, mattressMat);
  // duvet draped over the foot two-thirds, rounded + slightly uneven for a lived-in look
  const duvetTop = h * 0.42 + h * 0.3 - 0.5;
  rboxAt(g, 0, d * 0.08, duvetTop, w - 2, d * 0.78, 3.5, duvetMat);
  // headboard upholstered, on the back (-d side)
  rboxAt(g, 0, -d / 2 + 1, h * 0.42, w, 2.5, 30, fabricMaterial(w, 30, mat.body ?? 0x6e6e70));
  // two pillows, slightly rotated for realism
  const p1 = rbox(w * 0.3, 18, 6, pillowMat); p1.position.set(-w * 0.21, duvetTop + 3 + 3, -d / 2 + 11); p1.rotation.y = 0.08; p1.castShadow = true; g.add(p1);
  const p2 = rbox(w * 0.3, 18, 6, pillowMat); p2.position.set(w * 0.21, duvetTop + 3 + 3, -d / 2 + 11); p2.rotation.y = -0.1; p2.castShadow = true; g.add(p2);
  return g;
}

function buildSofa(g, item) {
  const { w, d, h } = item;
  const mat = matSet(item.material);
  const fab = fabricMaterial(w, d, mat.body ?? 0xd9cbb4);
  const cushionFab = fabricMaterial(24, d * 0.6, 0xe2d6be);
  rboxAt(g, 0, 0, 0, w, d, h * 0.32, fab);
  rboxAt(g, 0, -d / 2 + 2, h * 0.32, w, 4, h * 0.68, fab);
  rboxAt(g, -w / 2 + 2.5, 0, 0, 5, d, h * 0.52, fab);
  rboxAt(g, w / 2 - 2.5, 0, 0, 5, d, h * 0.52, fab);
  const cushions = item.details?.cushions || 3;
  const cw = (w - 10) / cushions;
  for (let i = 0; i < cushions; i++) {
    const cx = -w / 2 + 5 + cw / 2 + i * cw;
    rboxAt(g, cx, d * 0.08, h * 0.32, cw - 1.2, d * 0.58, 6, cushionFab);
    rboxAt(g, cx, -d / 2 + 3, h * 0.32 + 6, cw - 1.5, 5, h * 0.5, cushionFab);
  }
  // simple turned legs
  for (const lx of [-w / 2 + 3, w / 2 - 3]) for (const ly of [-d / 2 + 3, d / 2 - 3]) cylAt(g, lx, ly, 0, 0.9, 0.6, 3, metalMat(0x2a2a2a), 8);
  return g;
}

function buildTable(g, item) {
  const { w, d, h } = item;
  const mat = matSet(item.material);
  const top = furnMat(mat.top ?? mat.body, w, d);
  const legMat = metalMat(mat.handles ?? 0x1a1a1a);
  if (item.details?.shape === 'round') {
    const r = Math.max(w, d) / 2;
    const topM = cylAt(g, 0, 0, h - 1.5, r, r, 1.5, top, 28);
    cylAt(g, 0, 0, 0, r * 0.08, r * 0.08, h - 1.5, legMat, 10);
    cylAt(g, 0, 0, 0, r * 0.3, r * 0.3, 0.6, legMat, 16);
  } else {
    rboxAt(g, 0, 0, h - 1, w, d, 1, top);
    const legs = [[-w / 2 + 2, -d / 2 + 2], [w / 2 - 2, -d / 2 + 2], [-w / 2 + 2, d / 2 - 2], [w / 2 - 2, d / 2 - 2]];
    for (const [lx, ly] of legs) rboxAt(g, lx, ly, 0, 1.6, 1.6, h - 1, legMat);
    if (item.details?.drawers) {
      const front = furnMat(mat.front ?? mat.body, w, h);
      const n = item.details.drawers.length;
      item.details.drawers.forEach((dr, i) => {
        const cx = -((n - 1) / 2) * 6 + i * 6;
        rboxAt(g, cx, 0, h - 2 - dr.h, dr.w, d - 2, dr.h - 0.3, front);
      });
    }
  }
  return g;
}

function buildCounter(g, item) {
  const { w, d, h } = item;
  const mat = matSet(item.material);
  const top = graniteMaterial(w, d);
  if (item.details?.roundedEnd) {
    const r = Math.min(d, 6);
    const shape = roundedRectShape(w, d, r);
    const geom = new THREE.ExtrudeGeometry(shape, { depth: h, bevelEnabled: false, curveSegments: 8 });
    geom.rotateX(-Math.PI / 2);
    geom.translate(0, h, 0);
    const m = newMesh(geom, top);
    m.castShadow = true; m.receiveShadow = true;
    g.add(m);
  } else {
    rboxAt(g, 0, 0, 0, w, d, h, top);
  }
  return g;
}

function buildBaseUnit(g, item) {
  const { w, d, h } = item;
  const mat = matSet(item.material);
  const body = furnMat(mat.body, w, d);
  const front = furnMat(mat.front ?? mat.body, w, h);
  const handle = furnMat(mat.handles ?? HEX.copper, 1, 1);
  const plinth = item.details?.plinth ?? 3.9;
  rboxAt(g, 0, -d / 2 + 0.4, 0, w, 0.8, plinth, simpleMat(0x141414, { roughness: 0.6 }));
  const bodyH = h - plinth;
  rboxAt(g, 0, -d / 2 + 0.5, plinth, w, 1, bodyH, body);
  const fg = groupAt();
  fg.position.set(0, d / 2 - 0.6, 0);
  g.add(fg);
  if (item.details?.drawers) {
    let yAcc = plinth;
    const gap = item.details.profileGap ?? 0.4;
    const total = item.details.drawers.reduce((s, dr) => s + dr.h, 0) + (item.details.drawers.length - 1) * gap;
    const scale = bodyH / total;
    for (const dr of item.details.drawers) {
      const dh = dr.h * scale;
      rboxAt(fg, 0, 0, yAcc, w - 0.4, 1, dh - 0.25, front);
      capsuleAt(fg, 0, yAcc + dh - 1.2, 0.95, 0.3, w * 0.35, handle, 6);
      yAcc += dh + gap * scale;
    }
  } else {
    const n = Math.max(1, item.details?.shutters || 1);
    addShutters(fg, w - 0.4, bodyH - 0.4, 0.2, n, front, handle, 0.2, false);
  }
  return g;
}

function buildWallUnit(g, item) {
  const { w, d, h } = item;
  const mat = matSet(item.material);
  const body = furnMat(mat.body, w, d);
  const front = furnMat(mat.front ?? mat.body, w, h);
  const handle = furnMat(mat.handles ?? HEX.copper, 1, 1);
  rboxAt(g, 0, -d / 2 + 0.4, 0, w, 0.8, h, body);
  const fg = groupAt();
  fg.position.set(0, d / 2 - 0.5, 0);
  if (item.details?.sections) {
    let xAcc = -w / 2;
    for (const s of item.details.sections) {
      const sw = s.w;
      const sideMat = s.type === 'glass' ? glassShutterMat(0x14181c) : front;
      rboxAt(fg, xAcc + sw / 2, 0, 0, sw - 0.3, 1, h - 0.4, sideMat);
      xAcc += sw;
    }
  } else {
    addShutters(fg, w - 0.4, h - 0.4, 0, 2, front, handle, 0.2, false);
  }
  g.add(fg);
  return g;
}

function buildTallUnit(g, item) {
  const { w, d, h } = item;
  const mat = matSet(item.material);
  const body = furnMat(mat.body, w, d);
  const front = furnMat(mat.front ?? mat.body, w, h);
  rboxAt(g, 0, -d / 2 + 0.5, 0, w, 1, h, body);
  if (item.details?.stackBottomUp) {
    let yAcc = item.details.plinth ?? 0;
    for (const seg of item.details.stackBottomUp) {
      const segH = seg.h || 10;
      if (seg.type === 'niche') {
        rboxAt(g, 0, -d / 2 + 1.2, yAcc, seg.w || w - 2, 1, segH, simpleMat(0x141414));
      } else if (seg.type === 'doors') {
        const fg = groupAt();
        fg.position.set(0, d / 2 - 0.6, yAcc);
        addShutters(fg, w - 0.4, segH - 0.3, 0, 2, front, furnMat(mat.handles ?? HEX.copper, 1, 1), 0.2, false);
        g.add(fg);
      } else if (seg.type === 'drawer') {
        rboxAt(g, 0, -d / 2 + 0.6, yAcc, seg.w || w - 1, 1, segH - 0.3, front);
      }
      yAcc += segH;
    }
  } else {
    const comps = item.details?.compartments || [{ h: h / 3, open: true }, { h: h / 3, open: true }, { h: h / 3, open: false }];
    let yAcc = item.details?.plinth ?? 0;
    for (const c of comps) {
      if (c.open) rboxAt(g, 0, -d / 2 + 2, yAcc, w - 1.5, d - 4, c.h - 1, simpleMat(0xd9d6cf));
      else rboxAt(g, 0, d / 2 - 0.6, yAcc, w - 0.4, 1, c.h - 0.4, front);
      yAcc += c.h;
    }
  }
  return g;
}

function buildPooja(g, item) {
  const { w, d, h } = item;
  const mat = matSet(item.material);
  const body = furnMat(mat.body, w, d);
  const woodM = furnMat(mat.top ?? HEX.wood, w, 6);
  const det = item.details || {};
  const plinth = det.plinth ?? 3.9;
  rboxAt(g, 0, 0, 0, w, d, plinth, woodM);
  const platW = det.platform?.w ?? w * 0.85;
  const blockH = det.platform?.blockH ?? 13.6;
  rboxAt(g, 0, 0, plinth, platW, d - 2, blockH, simpleMat(0x8a8a88, { roughness: 0.4 }));
  let stepY = plinth + blockH;
  for (const s of det.platform?.steps || [3, 3.5]) { rboxAt(g, 0, 0, stepY, platW - 2, d - 4, s, simpleMat(0xcfcfcb)); stepY += s; }
  if (det.drawer) rboxAt(g, 0, d / 2 - 0.6, stepY, det.drawer.w, 1, det.drawer.h, furnMat(mat.front ?? mat.body, w, det.drawer.h));
  let crownY = h - (det.crownSteps || []).reduce((s, c) => s + c.h, 0);
  for (const c of det.crownSteps || []) { rboxAt(g, 0, 0, crownY, c.w, d, c.h, woodM); crownY += c.h; }
  const nicheW = det.niche?.w ?? w * 0.8, nicheH = det.niche?.h ?? h * 0.5;
  const nicheY = stepY + (det.drawer?.h || 0) + 2;
  const nicheMat = new THREE.MeshStandardMaterial({ color: 0xf7f7f5, emissive: 0xffe9c0, emissiveIntensity: 0.4, roughness: 0.6 });
  rboxAt(g, 0, d / 2 - 0.4, nicheY, nicheW, 0.6, Math.min(nicheH, h - nicheY - 4), nicheMat);
  const shelves = det.cornerShelves?.count ?? 4;
  for (let i = 0; i < shelves; i++) {
    const sy = nicheY + (i + 0.5) * (Math.min(nicheH, h - nicheY - 4) / shelves);
    rboxAt(g, (i % 2 === 0 ? -1 : 1) * nicheW * 0.32, d / 2 - 1.2, sy, det.cornerShelves?.w ?? 7, det.cornerShelves?.d ?? 6, 0.6, woodM);
  }
  return g;
}

function buildTvWall(g, item) {
  const { w, h } = item;
  const mat = fabricMaterial(w, h, 0xe8e2d4);
  rboxAt(g, 0, 0, 0, w, 0.5, h, mat);
  return g;
}

function buildTvConsole(g, item) {
  const { w, d, h } = item;
  const mat = matSet(item.material);
  const body = furnMat(mat.body, w, d);
  const front = furnMat(mat.front ?? mat.body, w, h);
  rboxAt(g, 0, 0, 0, w, d, h, body);
  const det = item.details || {};
  const fg = groupAt();
  fg.position.set(0, d / 2 - 0.5, 0);
  let xAcc = -w / 2;
  for (const dr of det.drawers || []) {
    const dw = dr.w;
    rboxAt(fg, xAcc + dw / 2, 0, h * 0.35, dw - 0.4, 1, dr.h - 0.3, front);
    xAcc += dw;
  }
  for (const oc of det.openCompartments || []) {
    rboxAt(g, -w / 2 + oc.w / 2 + 2, 0, 2, oc.w - 1, d - 2, oc.h - 1, simpleMat(0xd9d6cf));
  }
  g.add(fg);
  if (det.roundedEnd) {
    const r = det.roundedEndW || 8;
    const cyl = new THREE.CylinderGeometry(r, r, h, 16, 1, false, 0, Math.PI / 2);
    const m = newMesh(cyl, body);
    m.castShadow = true; m.receiveShadow = true;
    m.rotation.y = det.roundedEnd === 'E' ? 0 : Math.PI;
    m.position.set(w / 2 - r, h / 2, -d / 2 + r);
    g.add(m);
  }
  return g;
}

function buildShelf(g, item) {
  const { w, d, h } = item;
  const mat = matSet(item.material);
  const body = furnMat(mat.body ?? HEX.wood, w, d);
  const det = item.details || {};
  if (det.compartments) {
    const n = det.compartments;
    const compH = det.compartmentH ?? h / n;
    const emissiveMat = new THREE.MeshStandardMaterial({ color: 0x2a2a2a, emissive: 0xffd45c, emissiveIntensity: 0 });
    for (let i = 0; i < n; i++) {
      rboxAt(g, 0, 0, i * compH, w, d, compH - 0.6, body);
      if (det.lit) {
        const strip = rboxAt(g, 0, d / 2 - 0.3, i * compH + 1, w - 1, 0.4, compH - 2.5, emissiveMat);
        strip.userData.nightOnlyEmissive = 0.9; // turned on in applyNightVisuals() when state.night
      }
    }
  } else {
    rboxAt(g, 0, 0, 0, w, Math.max(d, 6), Math.max(h, 1.5), body);
  }
  return g;
}

function buildAppliance(g, item) {
  const { w, d, h } = item;
  const mat = matSet(item.material);
  const body = simpleMat(mat.body ?? 0x1a1a1a, { roughness: 0.4, metalness: 0.35 });
  if (item.details?.burners) {
    rboxAt(g, 0, 0, 0, w, d, h, simpleMat(0x0c0c0c, { roughness: 0.15, metalness: 0.1 }));
    const n = item.details.burners;
    const ringMat = metalMat(0x555555);
    for (let i = 0; i < n; i++) {
      const cx = -w / 2 + (w / n) * (i + 0.5);
      torusAt(g, cx, 0, h + 0.3, Math.min(w, d) / (n * 1.6), 0.4, ringMat, 16).rotation.x = Math.PI / 2;
    }
  } else if (item.details?.sizeInches) {
    const screenMat = new THREE.MeshStandardMaterial({ color: 0x050505, emissive: 0x0a0e14, emissiveIntensity: 0.3, roughness: 0.1, metalness: 0.2 });
    rboxAt(g, 0, 0, 0, w, 1.2, h, screenMat);
  } else {
    rboxAt(g, 0, 0, 0, w, d, h, body);
    if (item.details?.doors === 2) rboxAt(g, 0, d / 2 + 0.1, h * 0.5, 0.2, 0.2, h * 0.9, metalMat(0x333333));
  }
  return g;
}

function buildSink(g, item) {
  const { w, d, h } = item;
  const body = steelMaterial();
  const bowls = item.details?.bowls ?? 1;
  const bowlW = w / bowls - 1;
  for (let i = 0; i < bowls; i++) {
    const cx = -w / 2 + bowlW / 2 + 1 + i * (bowlW + 1);
    rboxAt(g, cx, 0, -1.2, bowlW, d - 1, 1.5, body);
  }
  const tapMat = steelMaterial();
  capsuleAt(g, 0, h + 3, -d / 2 + 1, 0.4, 5, tapMat, 8);
  return g;
}

function buildChimney(g, item) {
  const { w, d, h } = item;
  const body = metalMat(item.material?.body ?? 0x1a1a1a);
  const slant = new THREE.CylinderGeometry(w / 2, w / 2.6, h, 4, 1, false);
  const m = newMesh(slant, body);
  m.castShadow = true; m.receiveShadow = true;
  m.rotation.y = Math.PI / 4;
  g.add(m);
  rboxAt(g, 0, 0, h, w * 0.6, d * 0.5, 30, body);
  return g;
}

function buildFoyerBench(g, item) {
  const { w, d, h } = item;
  const mat = matSet(item.material);
  const body = furnMat(mat.body ?? HEX.wood, w, d);
  const cushion = fabricMaterial(w, d, mat.top ?? 0xb98b5e);
  const cubby = item.details?.cubby;
  rboxAt(g, 0, -d / 2 + 0.5, 0, w, 1, h * 0.75, body);
  rboxAt(g, 0, 0, h * 0.75, w, d, 3, cushion);
  if (cubby) rboxAt(g, w / 2 - cubby.w / 2 - 2, 0, 0, cubby.w, d - 3, cubby.h, simpleMat(0xd9d6cf));
  return g;
}

function buildSunburstMirror(g, item) {
  const { w, h } = item;
  const r = Math.max(w, h) / 2;
  const frameMat = metalMat(0xb87333);
  torusAt(g, 0, r * 0.55, 0, r * 0.55, 1, frameMat, 24);
  const glass = newMesh(new THREE.CircleGeometry(r * 0.5, 24), mirrorMat(0xcfe3ea));
  glass.position.set(0, r * 0.55, 0.3);
  g.add(glass);
  const spokes = 16;
  for (let i = 0; i < spokes; i++) {
    const a = (i / spokes) * Math.PI * 2;
    const spoke = rbox(0.5, 0.3, r * 0.5, frameMat);
    spoke.position.set(Math.cos(a) * r * 0.75, r * 0.55 + Math.sin(a) * r * 0.5 * 0, 0);
    spoke.position.set(Math.cos(a) * r * 0.75, r * 0.55, Math.sin(a) * r * 0.75 * 0 + 0);
    g.add(spoke);
  }
  return g;
}

function buildVanity(g, item) {
  const { w, d, h } = item;
  const mat = matSet(item.material);
  const body = furnMat(mat.body, w, d);
  const front = furnMat(mat.front ?? mat.body, w, h);
  const top = graniteMaterial(w, d);
  const det = item.details || {};
  const legH = det.legs ?? 4;
  rboxAt(g, 0, -d / 2 + 0.4, 0, w, 0.8, legH, metalMat(0x1a1a1a));
  const carcassD = det.carcassD ?? d - 2;
  rboxAt(g, 0, -carcassD / 2, legH, w, carcassD, h - legH - 2, body);
  rboxAt(g, 0, 0, h - 2, w, d, 2, top);
  rboxAt(g, 0, 0, h, w * 0.35, d * 0.5, 1.5, simpleMat(0xf7f7f5, { roughness: 0.3 }));
  if (det.openUnit) {
    const ow = det.openUnit.w;
    const ox = det.openUnit.side === 'N' ? -w / 2 + ow / 2 : w / 2 - ow / 2;
    rboxAt(g, ox, d / 2 - 1, legH + 2, ow - 1, 1, h - legH - 6, furnMat(HEX.oak, ow, h));
  }
  if (det.shutterCompartment) {
    const sw = det.shutterCompartment.w;
    const sx = det.openUnit ? (det.openUnit.side === 'N' ? w / 2 - sw / 2 : -w / 2 + sw / 2) : 0;
    const fg = groupAt();
    fg.position.set(sx, d / 2 - 0.6, legH);
    addShutters(fg, sw - 0.4, h - legH - 2.4, 0, 2, front, furnMat(mat.handles ?? HEX.black, 1, 1), 0.2, false);
    g.add(fg);
  }
  return g;
}

function buildWC(g, item) {
  const { w, d, h } = item;
  const body = simpleMat(item.material?.body ?? 0xf7f7f5, { roughness: 0.25 });
  rboxAt(g, 0, d / 2 - 4, h * 0.55, w * 0.65, 6, h * 0.5, body);
  rboxAt(g, 0, 0, 0, w, d, h * 0.55, body);
  return g;
}

function buildLedge(g, item) {
  const { w, d, h } = item;
  const body = pbrMaterial('marble', w, h, { roughness: 0.3 });
  rboxAt(g, 0, 0, 0, w, d, h, body);
  const plate = rbox(3, 0.3, 4, metalMat(0xcfcfcf));
  plate.position.set(0, h * 0.7, d / 2 + 0.2);
  plate.castShadow = true;
  g.add(plate);
  return g;
}

function buildPonyWall(g, item) {
  const { w, d, h } = item;
  const body = pbrMaterial('marble', w, h, { roughness: 0.3 });
  rboxAt(g, 0, 0, 0, w, d, h, body);
  return g;
}

function buildShower(g, item) {
  const { w, d } = item;
  const tile = pbrMaterial('dado', w, d, { tint: 0x4a4a48, roughness: 0.5 });
  rboxAt(g, 0, 0, 0, w, d, 0.3, tile);
  const bar = rbox(0.6, 0.6, 30, steelMaterial());
  bar.position.set(w / 2 - 2, (item.details?.mixerZ ?? 42), d / 2 - 2);
  bar.castShadow = true;
  g.add(bar);
  return g;
}

// Door leaves are built WITHOUT baking rotation/position — the opening animation pivots the whole
// leaf group about its hinge jamb at runtime (see setupDoors/updateDoorAnimations). This builder
// returns the static leaf geometry only; buildFurnitureItem() special-cases type==='doorLeaf' to
// wrap it in a pivot group instead of placing it directly (see buildFurniture()).
function buildDoorLeaf(g, item) {
  const { w, d, h } = item;
  const body = woodMaterial('wenge', Math.max(w, d), h, 0x3b2a20);
  const leafW = Math.max(w, d) > 2 ? Math.max(w, d) : 36;
  const leafT = 1.6;
  rboxAt(g, 0, 0, 0, leafW, leafT, h, body);
  const lever = capsuleAt(g, leafW * 0.38, h * 0.45, leafT / 2 + 0.5, 0.35, 3.2, steelMaterial(), 6);
  lever.rotation.z = Math.PI / 2;
  return g;
}

function buildAC(g, item) {
  const { w, d, h } = item;
  const body = simpleMat(item.material?.body ?? 0xf7f7f5, { roughness: 0.35 });
  rboxAt(g, 0, 0, 0, w, d, h, body);
  rboxAt(g, 0, -d * 0.1, -0.2, w * 0.9, d * 0.7, 0.3, simpleMat(0xe5e5e5, { roughness: 0.3 }));
  return g;
}

function buildRug(g, item) {
  const { w, d } = item;
  const body = fabricMaterial(w, d, item.material?.body ?? 0x4f4f52);
  rboxAt(g, 0, 0, 0, w, d, 0.5, body);
  return g;
}

function buildPlant(g, item) {
  const { h } = item;
  const pot = simpleMat(item.material?.body ?? 0x1a1a1a, { roughness: 0.6 });
  const leaf = simpleMat(item.material?.top ?? 0x4e7a3c, { roughness: 0.9 });
  cylAt(g, 0, 0, 0, 4, 5, h * 0.25, pot, 10);
  const foliage = newMesh(new THREE.ConeGeometry(7, h * 0.75, 8), leaf);
  foliage.castShadow = true;
  foliage.position.y = h * 0.25 + h * 0.375;
  g.add(foliage);
  // a couple of smaller cone clusters for a fuller silhouette
  for (const [ox, scale] of [[-3, 0.6], [3.5, 0.5]]) {
    const extra = newMesh(new THREE.ConeGeometry(5 * scale, h * 0.5 * scale, 7), leaf);
    extra.castShadow = true;
    extra.position.set(ox, h * 0.25 + h * 0.25 * scale, 2 * scale);
    g.add(extra);
  }
  return g;
}

function buildStool(g, item) {
  const { w, d, h } = item;
  const body = furnMat(item.material?.body ?? HEX.wood, w, d);
  rboxAt(g, 0, 0, 0, w, d, h, body);
  return g;
}

function buildPanel(g, item) {
  const { w, d, h } = item;
  const body = furnMat(item.material?.body ?? HEX.oak, w, h);
  rboxAt(g, 0, 0, 0, Math.max(w, 1), Math.max(d, 1), h, body);
  return g;
}

function buildWallPanel(g, item) {
  const { w, d, h } = item;
  const det = item.details || {};
  let mat;
  if (det.tile) mat = pbrMaterial('dado', w, h, { roughness: 0.3 });
  else if (item.id === 'liv_tvwallpaper') mat = fabricMaterial(w, h, 0xe8e2d4);
  else mat = furnMat(item.material?.body ?? HEX.cream, w, h);
  rboxAt(g, 0, 0, 0, w, Math.max(d, 0.3), h, mat);
  return g;
}

function buildDecal(g, item) {
  const { w, h } = item;
  const mat = simpleMat(item.material?.body ?? 0xc8845a, { roughness: 0.9 });
  rboxAt(g, 0, 0.2, 0, w, 0.3, h, mat);
  return g;
}

function buildGenericBox(g, item) {
  const { w, d, h } = item;
  const mat = simpleMat(item.material?.body ?? 0x8e9094);
  rboxAt(g, 0, 0, 0, Math.max(w, 1), Math.max(d, 1), Math.max(h, 1), mat);
  return g;
}

function buildLight(g, item) {
  const { w } = item;
  const mat = new THREE.MeshStandardMaterial({ color: item.material?.body ?? 0xf7f7f5, emissive: 0xfff3d0, emissiveIntensity: 0.5 });
  const disc = cylAt(g, 0, 0, 0, w / 2, w / 2, 1.5, mat, 16);
  disc.rotation.x = Math.PI / 2;
  return g;
}

const BUILDERS = {
  wardrobe: buildWardrobe, loft: buildLoft, dresser: buildDresser, mirror: buildMirror,
  bed: buildBed, sofa: buildSofa, table: buildTable, counter: buildCounter,
  baseUnit: buildBaseUnit, wallUnit: buildWallUnit, tallUnit: buildTallUnit, pooja: buildPooja,
  wallPanel: buildWallPanel, shelf: buildShelf, appliance: buildAppliance, sink: buildSink,
  bench: buildFoyerBench, shoeRack: buildBaseUnit, console: buildBaseUnit, vanity: buildVanity,
  wc: buildWC, ledge: buildLedge, ponyWall: buildPonyWall, shower: buildShower,
  doorLeaf: buildDoorLeaf, ac: buildAC, rug: buildRug, plant: buildPlant, stool: buildStool,
  panel: buildPanel, decal: buildDecal, post: buildGenericBox, light: buildLight,
};
const ID_BUILDERS = {
  liv_tvwallpaper: buildTvWall, liv_tvconsole: buildTvConsole, liv_displaycolumn: buildShelf,
  foy_mirror: buildSunburstMirror, foy_mainddoor_leaf: buildDoorLeaf, kit_chimney: buildChimney,
};

// ================================================================== furniture assembly
function buildFurnitureItemGeometry(item) {
  const g = groupAt();
  g.name = item.id;
  const builder = ID_BUILDERS[item.id] || BUILDERS[item.type] || buildGenericBox;
  try {
    builder(g, item);
  } catch (e) {
    console.warn('walk3d: furniture builder failed for', item.id, item.type, e);
    while (g.children.length) g.remove(g.children[0]);
    buildGenericBox(g, item);
  }
  return g;
}

// Furniture items double as raycast tooltip targets; tag every mesh with its owning item so a
// raycast hit anywhere on the assembly resolves back to the right FLAT.furniture entry.
function tagRaycastTarget(root, item) {
  root.traverse((o) => { if (o.isMesh) o.userData.furnitureItem = item; });
}

function buildFurniture() {
  // Three independently-toggleable display layers (brief #4): structure (always on — fixed WC/
  // shower/pony-wall fixtures + door leaves), interior/builtin (wardrobes, counters, built-in
  // cabinetry — toggled by state.interior / key I), furniture/loose (sofa, beds, appliances,
  // decor — toggled by state.furniture / key F). One THREE.Group per layer so visibility is a
  // single group.visible flip rather than a per-mesh walk.
  const g = new THREE.Group();
  g.name = 'furniture';
  const structureGroup = new THREE.Group(); structureGroup.name = 'furniture_structure';
  const interiorGroup = new THREE.Group(); interiorGroup.name = 'furniture_interior';
  const looseGroup = new THREE.Group(); looseGroup.name = 'furniture_loose';
  g.add(structureGroup, interiorGroup, looseGroup);
  const layerGroupFor = (item) => (item.layer === 'loose' ? looseGroup : item.layer === 'structure' ? structureGroup : interiorGroup);

  for (const item of FLAT.furniture) {
    if (item.type === 'doorLeaf' && item.details?.opening) {
      // Openable leaf: wrap in a pivot group anchored at the hinge jamb so rotation animates the
      // door swinging open, independent of the item's own authored bbox centre/rotation.
      const opening = FLAT.openings.find((o) => o.id === item.details.opening);
      const inner = buildFurnitureItemGeometry(item);
      tagRaycastTarget(inner, item);
      const pivot = makeDoorPivot(item, opening, inner);
      if (pivot) { layerGroupFor(item).add(pivot); continue; }
    }
    const inner = buildFurnitureItemGeometry(item);
    tagRaycastTarget(inner, item);
    const scenePos = toScene(item.x, item.y, item.elevation || 0);
    inner.position.set(scenePos.x, scenePos.y, scenePos.z);
    inner.rotation.y = sceneRotYFromFacingDeg(item.rotation);
    inner.userData.item = item;
    if (item.openable && item.openable.kind !== 'door') {
      attachOpenableCupboard(inner, item);
    }
    layerGroupFor(item).add(inner);
  }
  g.userData = { structureGroup, interiorGroup, looseGroup };

  // False-ceiling cove strip: a physical cove band near the ceiling in every room whose
  // `ceilingFinish` says "false ceiling with cove" (foyer + living, per flat-data.js) — part of
  // the INTERIOR layer per the brief ("Interior (I) = items with layer 'builtin' (+ false-ceiling
  // cove)"), so it lives in interiorGroup and toggles with built-ins, not with the always-on
  // structural ceiling slab. The matte cove band itself is visible day or night; its warm emissive
  // glow (coveMat in buildLightingNight) is a separate night-only lighting effect layered on top
  // of this same physical strip, not a second piece of geometry.
  const coveBodyMat = simpleMat(0x3a2f20, { roughness: 0.6 });
  const ceilH = recipeCeilingHeightIn();
  for (const room of FLAT.rooms) {
    if (!room.ceilingFinish || !room.ceilingFinish.toLowerCase().includes('cove')) continue;
    const poly = room.polygon;
    const n = poly.length;
    for (let i = 0; i < n; i++) {
      const [x0, y0] = poly[i], [x1, y1] = poly[(i + 1) % n];
      const len = Math.hypot(x1 - x0, y1 - y0);
      if (len < 6) continue;
      const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
      const horiz = Math.abs(y1 - y0) < 0.01;
      sboxAt(interiorGroup, cx, cy, ceilH - 3, horiz ? len - 2 : 1.4, horiz ? 1.4 : len - 2, 1.0, coveBodyMat);
    }
  }
  return g;
}

// ================================================================== openable cupboards (shutters/drawers)
// Every item with `openable.kind === 'hinged'|'drawer'` gets, IN ADDITION to its builder's own
// (static) front geometry: (1) a static "carcass interior" box sized from the item's own
// width/depth/height (so there is always real geometry behind the front, not empty void — the
// brief's "a cupboard with any part open shows its carcass interior"), built from
// `interiorDims`/`details.bays` when present and a generic single-cavity fallback otherwise, and
// (2) one ANIMATED front panel per `openable.parts[]` entry (hinged: rotates about its own side
// edge like a door; drawer: slides straight out along local +Z) that the existing builder's own
// closed-state front sits directly behind — the animated panel and the builder's static front
// overlap exactly when closed (so nothing looks doubled), and the panel visibly swings/slides
// clear on interact, same shared toggle-state system as doors (openStates map, 0..1 animT).
const cupboardOpenStates = new Map(); // item.id -> { parts: [{id,animT,open,pivotOrGroup,axis}], interiorGroup }

function cupboardFrontMaterial(item) {
  const mat = item.material || {};
  return furnMat(mat.front ?? mat.body, Math.max(item.w, 6), item.h);
}

function buildCupboardInterior(item) {
  const group = new THREE.Group();
  group.name = `${item.id}_interior`;
  const carcassMat = simpleMat(0xd9d6cf, { roughness: 0.85 });
  const shelfMat = simpleMat(0xcfcbc0, { roughness: 0.8 });
  const { w, d, h } = item;
  const innerD = Math.max(4, d - 2.5);
  if (Array.isArray(item.interiorDims) && item.interiorDims.length) {
    // Lay the printed/derived interior compartments left-to-right across the item's own width,
    // each with the compartment's own h/d (from flat-furniture.js, carrying real provenance) —
    // the most accurate interior geometry available, used whenever the data provides it.
    let xAcc = -w / 2;
    const n = item.interiorDims.length;
    for (const comp of item.interiorDims) {
      const cw = comp.w || w / n;
      const cd = Math.min(innerD, comp.d || innerD);
      const ch = Math.min(h - 1, comp.h || h * 0.6);
      // back + floor of the compartment cavity (open-fronted box, reads as a real interior instead
      // of a solid block — floor + back + 2 side walls, no front/top so it's visibly hollow)
      rboxAt(group, xAcc + cw / 2, d / 2 - cd / 2 - 0.3, 0, cw - 0.6, cd, 0.6, shelfMat); // floor
      rboxAt(group, xAcc + cw / 2, d / 2 - 0.3, ch - 0.3, cw - 0.6, 0.6, 0.6, shelfMat); // a top shelf line
      rboxAt(group, xAcc + cw / 2, d - 0.5, ch / 2, cw - 0.6, 0.6, ch, carcassMat); // back panel
      xAcc += cw;
    }
  } else {
    // Generic single open cavity — still real geometry (floor + back), not empty space.
    rboxAt(group, 0, d / 2 - innerD / 2 - 0.3, 0.3, w - 1.2, innerD, 0.6, shelfMat);
    rboxAt(group, 0, d - 0.5, h * 0.42, w - 1.2, 0.6, h * 0.8, carcassMat);
  }
  group.visible = false; // only shown once at least one part is open — see updateCupboardAnimations()
  return group;
}

function attachOpenableCupboard(parentGroup, item) {
  const det = item.openable;
  const interior = buildCupboardInterior(item);
  parentGroup.add(interior);
  const frontMat = cupboardFrontMaterial(item);
  const parts = [];
  for (const partDef of det.parts || []) {
    if (det.kind === 'hinged') {
      const partW = Math.max(1, (partDef.x1 ?? item.w) - (partDef.x0 ?? 0));
      const centreLocalX = (partDef.x0 ?? 0) + partW / 2 - item.w / 2; // local, item-centred
      const hingeAtRight = partDef.hinge === 'right';
      const hingeLocalX = hingeAtRight ? centreLocalX + partW / 2 : centreLocalX - partW / 2;
      const pivot = new THREE.Group();
      pivot.position.set(hingeLocalX, 0, item.d / 2 - 0.5);
      const panel = rbox(partW - 0.3, 1.0, item.h - 0.5, frontMat);
      panel.position.set(hingeAtRight ? -(partW / 2) : partW / 2, item.h / 2 - 0.25, 0.5);
      panel.castShadow = true; panel.receiveShadow = true;
      pivot.add(panel);
      parentGroup.add(pivot);
      tagRaycastTarget(panel, item);
      panel.userData.cupboardPart = { itemId: item.id, partId: partDef.id };
      parts.push({ id: partDef.id, axis: 'hinge', pivot, hingeAtRight, maxAngle: partDef.maxAngle ?? 100, animT: 0, open: false });
    } else if (det.kind === 'drawer') {
      const faceH = Math.max(1, (partDef.y1 ?? item.h) - (partDef.y0 ?? 0));
      const centreLocalY = (partDef.y0 ?? 0) + faceH / 2;
      const drawerGroup = new THREE.Group();
      drawerGroup.position.set(0, centreLocalY, item.d / 2 - 0.5);
      const front = rbox(item.w - 0.4, 1.0, faceH - 0.4, frontMat);
      front.position.set(0, 0, 0.5);
      front.castShadow = true; front.receiveShadow = true;
      const box = rbox(item.w - 1.4, Math.max(4, item.d - 2), faceH - 1.0, simpleMat(0xcfcbc0, { roughness: 0.85 }));
      box.position.set(0, 0, -(Math.max(4, item.d - 2)) / 2 + 0.5);
      drawerGroup.add(front, box);
      parentGroup.add(drawerGroup);
      tagRaycastTarget(front, item);
      front.userData.cupboardPart = { itemId: item.id, partId: partDef.id };
      parts.push({ id: partDef.id, axis: 'drawer', group: drawerGroup, travel: partDef.travel ?? 12, animT: 0, open: false });
    }
  }
  cupboardOpenStates.set(item.id, { parts, interiorGroup: interior, item });
}

const CUPBOARD_ANIM_MS = 450; // recipe's ~0.45s full open/close, same shared animated-group component as doors
function updateCupboardAnimations(dtMs) {
  const dtS = dtMs / 1000;
  for (const state of cupboardOpenStates.values()) {
    let anyOpen = false;
    for (const part of state.parts) {
      const target = part.open ? 1 : 0;
      if (part.animT !== target) {
        const step = DOOR_ANIM_RATE_PER_S * dtS; // recipe: same dt*2.2 rate as doors (shared component)
        part.animT = part.open ? Math.min(1, part.animT + step) : Math.max(0, part.animT - step);
      }
      const c = part.animT;
      const eased = c * c * (3 - 2 * c); // recipe smoothstep
      if (part.axis === 'hinge') {
        const sign = part.hingeAtRight ? -1 : 1;
        part.pivot.rotation.y = sign * degToRad(part.maxAngle) * eased;
      } else {
        part.group.position.z = (state.item.d / 2 - 0.5) + part.travel * eased;
      }
      if (part.animT > 0.02) anyOpen = true;
    }
    state.interiorGroup.visible = anyOpen;
    state.anyOpen = anyOpen;
    const label = cupboardInteriorLabelByItemId.get(state.item.id);
    if (label) label.visible = anyOpen && dimensionsModeOn;
  }
}
const cupboardInteriorLabelByItemId = new Map(); // item.id -> CSS2DObject, filled by buildDimensionsGroup()
let dimensionsModeOn = false;

function toggleCupboardPart(itemId, partId) {
  const state = cupboardOpenStates.get(itemId);
  if (!state) return;
  const part = state.parts.find((p) => p.id === partId);
  if (part) { part.open = !part.open; markShadowDirty(5); }
}

// Nearest openable cupboard part within range, by raycast from screen centre (desktop E/click) or
// a given screen point (mobile tap) — reuses the same furnitureGroup raycast the tooltip/door
// system already does, so cupboard interaction shares one hit-test code path with doors.
function tryToggleNearestCupboard() {
  const rect = renderer.domElement.getBoundingClientRect();
  const hit = raycastFromScreen(rect.left + rect.width / 2, rect.top + rect.height / 2);
  return handleCupboardHit(hit);
}
function handleCupboardHit(hit) {
  if (!hit) return false;
  const part = hit.object.userData.cupboardPart;
  if (!part) return false;
  const item = hit.object.userData.furnitureItem;
  if (!item || Math.hypot(item.x - pos.x, item.y - pos.y) > INTERACT_RANGE_IN) return false;
  toggleCupboardPart(part.itemId, part.partId);
  return true;
}

// ================================================================== doors (openable)
// Builds a pivot group positioned at the opening's hinge jamb (world XY at floor level). The leaf
// geometry is re-homed so the hinge edge sits at the pivot's local origin; animating the pivot's
// own rotation.y then swings the door exactly as a real hinged leaf would. Returns null if there's
// no matching opening (shouldn't happen — every doorLeaf item names a real opening id).
function makeDoorPivot(item, opening, leafGeometry) {
  if (!opening) return null;
  const axisIsY = opening.axis === 'y'; // door sits in a vertical (N-S running) wall
  const half = opening.width / 2;
  // Hinge letter is the compass side of the jamb the leaf is hinged to (fixed edge), not a swing
  // direction. For an axis:'y' opening (vertical wall) the two jamb candidates are at y-half/y+half
  // (N/S); for axis:'x' they're at x-half/x+half (W/E).
  let hingeX = opening.x, hingeY = opening.y;
  if (axisIsY) hingeY = opening.hinge === 'N' ? opening.y - half : opening.y + half;
  else hingeX = opening.hinge === 'W' ? opening.x - half : opening.x + half;

  const pivot = new THREE.Group();
  pivot.name = `doorPivot_${item.id}`;
  const scenePivot = toScene(hingeX, hingeY, item.elevation || 0);
  pivot.position.set(scenePivot.x, scenePivot.y, scenePivot.z);

  // Re-home the leaf: its own local origin is the bbox centre with the item's authored `rotation`
  // already baked in by buildFurnitureItemGeometry's caller convention. Bake that same closed-state
  // rotation onto the leaf here (not the pivot), so the pivot's OWN rotation.y stays 0 = closed and
  // can go straight to ±90° = open without fighting a baked offset.
  const closedRotY = sceneRotYFromFacingDeg(item.rotation);
  const itemScenePos = toScene(item.x, item.y, item.elevation || 0);
  // Position the leaf as a plain child offset (pivot -> item-centroid vector, in WORLD/scene
  // axes) and let three.js's own parent-child composition handle the rotation: the pivot's own
  // rotation.y starts at 0 (closed), so leafGeometry.position + scenePivot already reproduces the
  // leaf's correct closed-state world position with NO extra un-rotation needed here — and as the
  // pivot swings open (rotation.y going to +-90 deg in updateDoorAnimations), three.js rotates
  // this child position vector around the pivot automatically, which is exactly the physically
  // correct "swing around the hinge" behaviour.
  //
  // A previous version of this function rotated offsetWorld by -closedRotY before storing it as
  // offsetLocal — conflating two UNRELATED rotations: closedRotY orients the leaf MESH's own local
  // box (whose long axis is built along local X) to match the opening's run direction, which has
  // nothing to do with "where the item's centroid sits relative to the pivot." That extra
  // un-rotation shifted every single door leaf by very close to one full leaf-width off its real
  // opening position in the CLOSED state (every rendered leaf, not just the main door, verified:
  // op_main_door off by ~24in, op_kids_door by ~34in, op_gbd_door by ~36in, etc. -- each error
  // tracks that door's own leaf width/axis, confirming the same single bug class, not 8 unrelated
  // ones) -- found by this stage's QA only because the new raycast-gated door-interact check
  // (tryToggleNearestDoor, see above) actually requires looking AT the rendered leaf's real world
  // position to succeed; the old proximity-only check never needed the leaf's rendered position to
  // be correct at all, since it only ever consulted the OPENING's nominal (x,y), so this had been
  // silently wrong since the leaf-pivot mechanism was first built and every prior QA stage's visual
  // spot-checks happened not to catch a leaf sitting one width off (it's still roughly door-sized,
  // in the right wall, at the right height -- easy to miss at a glance).
  leafGeometry.position.copy(new THREE.Vector3().subVectors(itemScenePos, scenePivot));
  leafGeometry.rotation.y = closedRotY;
  pivot.add(leafGeometry);

  // Determine swing sign empirically: try both ±90° and keep whichever sends the leaf's world
  // position further INTO the swingInto room's centroid (simple, robust to any hinge/compass
  // convention mismatch, and self-correcting if source data conventions vary across openings).
  const targetRoom = FLAT.rooms.find((r) => r.id === opening.swingInto);
  let swingSign = 1;
  if (targetRoom) {
    const centroid = roomAreaCentroid(targetRoom);
    const pivotToLeaf = new THREE.Vector3().subVectors(itemScenePos, scenePivot);
    const testPoint = (sign) => {
      const openRotY = degToRad(sign * 90);
      const rotated = pivotToLeaf.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), openRotY);
      const worldPos = rotated.add(scenePivot);
      const { x, y } = sceneToWorldXY(worldPos.x, worldPos.z);
      return Math.hypot(x - centroid.x, y - centroid.y);
    };
    swingSign = testPoint(1) <= testPoint(-1) ? 1 : -1;
  }

  doorStates.set(opening.id, { kind: 'hinge', open: false, animT: 0, pivot, item, opening, swingSign });
  return pivot;
}

// Sliding doors (balconies/utility — brief: "2 glass panels, one slides on E") are built directly
// from openings[] with `leaf.type:'sliding2'`, independent of flat-furniture.js: no doorLeaf
// furniture item exists for these three openings (per spec/50 — only the 8 hinged interior/main
// doors got furniture-authored leaves), so this is the only geometry source for them, same as the
// brief's "never from a furniture bbox" rule applied to the one opening kind that has literally no
// matching furniture item at all. One fixed GLASS panel + one SLIDING glass panel, in a light
// matte white UPVC frame (recipe has no explicit frame-material entry — spec/72's 44-material
// list covers glass_window but not the frame; this stage's pickAt() instrumentation traced the
// master/gbd "diagonal blown bar" artefact to this exact frameMat: metalMat()'s metalness:0.85
// default made the mullion a near-mirror, and the sun's specular highlight off it is what bloom
// then smeared into a hard diagonal bar in both rooms. Reference photos (Master_Bedroom.png,
// Guest_Bedroom.png) show a flat, evenly-lit matte frame with zero specular highlight — and the
// recipe's own door-leaf-thickness table literally calls this material "upvc" (unplasticized
// PVC, a matte plastic, never 0.85-metalness) — so metalness:0 here is the correct fix, not a
// roughness/bloom-threshold workaround for a frame that was never supposed to be metallic.
function windowFrameMat() {
  return metalMat(0xd8dadd, { roughness: 0.75, metalness: 0 });
}

// aluminium-look frame; the sliding panel translates along the opening's own run axis by its own
// width on open (clearing half the opening, same as a real 2-panel slider).
function buildSlidingDoors(parentGroup) {
  const frameMat = windowFrameMat();
  for (const opening of FLAT.openings) {
    if (opening.leaf?.type !== 'sliding2') continue;
    const panelW = opening.width / 2;
    const h = opening.height;
    const sill = opening.sill || 0;
    const axisIsY = opening.axis === 'y';

    const group = new THREE.Group();
    group.name = `sliderGroup_${opening.id}`;
    const scenePos = toScene(opening.x, opening.y, sill);
    group.position.set(scenePos.x, scenePos.y, scenePos.z);
    group.rotation.y = axisIsY ? 0 : degToRad(90); // local +X runs along the opening's own axis either way

    // frame (thin sill track + head track, full opening width)
    const trackMat = frameMat;
    const frame = groupAt();
    rboxAt(frame, 0, 0, 0, opening.width + 2, 2, 2, trackMat); // sill track
    rboxAt(frame, 0, 0, h - 2, opening.width + 2, 2, 2, trackMat); // head track
    group.add(frame);

    const fixedPanel = buildGlassPanel(panelW, h - 4, 1.5, frameMat);
    fixedPanel.position.set(-panelW / 2, 0, 0);
    group.add(fixedPanel);

    const slidingPanel = buildGlassPanel(panelW, h - 4, 1.5, frameMat);
    slidingPanel.position.set(panelW / 2, 0, 0.5);
    tagRaycastTarget(slidingPanel, { id: opening.id, name: 'Sliding door', type: 'slidingDoor', w: opening.width, d: opening.leaf.thickness, h, elevation: sill, provenance: opening.provenance });
    slidingPanel.userData.slidingOpeningId = opening.id;
    group.add(slidingPanel);

    parentGroup.add(group);
    doorStates.set(opening.id, { kind: 'slide', open: false, animT: 0, group, slidingPanel, panelW, opening, axisIsY });
  }
}

// Fixed (non-opening) windows and ventilators — every openings[] entry with type:'window' and
// leaf.type:'none' (7 of them: kitchen window, 2 toilet vents, kids/master windows, toilet14
// vent, utility small window). Found missing by this stage's shell-fidelity visual QA: the wall-
// builder above only cuts the hole (lintel + sill block) for these; with no frame/glass mesh at
// all the opening rendered as a flat grey void (visible as the ambient-lit sill/lintel box ends)
// instead of the reference screenshots' glazed, light-aluminium-framed window every exterior
// opening shows. Reuses buildGlassPanel (same frame+pane recipe as the sliding doors) — no new
// material, no leaf/animation (these don't open), structure layer, always on.
function buildFixedWindows(parentGroup) {
  const frameMat = windowFrameMat();
  for (const opening of FLAT.openings) {
    if (opening.type !== 'window' || opening.leaf?.type !== 'none') continue;
    const h = opening.height;
    const sill = opening.sill || 0;
    const axisIsY = opening.axis === 'y';
    const scenePos = toScene(opening.x, opening.y, sill);
    const group = new THREE.Group();
    group.name = `fixedWindowGroup_${opening.id}`;
    group.position.set(scenePos.x, scenePos.y, scenePos.z);
    group.rotation.y = axisIsY ? 0 : degToRad(90);
    const panel = buildGlassPanel(opening.width - 1, h - 2, 1.5, frameMat);
    group.add(panel);
    parentGroup.add(group);
  }
}

function buildGlassPanel(w, h, t, frameMat) {
  const g = groupAt();
  const glass = glassWindowMat(); // recipe: glass_window material (distinct from furniture glassShutterMat)
  // Root cause of the master/gbd "diagonal blown bar" (found via this stage's pickAt()
  // instrumentation: traversed fixedWindowGroup_op_master_window's children directly and read
  // their actual world bbox — glass pane + both stiles sat at world Y [59,105] when the opening's
  // own geometry puts its sill at 36 and lintel at 84, i.e. floating ~21in above the opening,
  // poking through the wall/ceiling above it). rboxAt(parent,x,y,z,w,d,h,mat) takes z as the
  // BOTTOM of the box and sets position.y = z + h/2 (see rboxAt's own definition) — these 3 calls
  // passed h/2 as z, meaning to CENTER the pane/stiles vertically, but that reads as "box bottom
  // at h/2", giving position.y = h/2 + h/2 = h, a full h/2 too high. Passing z=0 (true bottom,
  // matching the group's own origin which is already at the opening's sill) lets rboxAt's own
  // +h/2 do the centering correctly — the panel/stiles now span local y∈[0,h] as intended, same
  // as the top/bottom rails below (which already passed a correct bottom-anchored z).
  rboxAt(g, 0, 0, 0, w, t, h, glass);
  // thin frame outline around the pane (top/bottom rails + side stiles)
  rboxAt(g, 0, 0, 2, w, t + 0.3, 3, frameMat);
  rboxAt(g, 0, 0, h - 2, w, t + 0.3, 3, frameMat);
  rboxAt(g, -w / 2 + 1.2, 0, 0, 2.4, t + 0.3, h, frameMat);
  rboxAt(g, w / 2 - 1.2, 0, 0, 2.4, t + 0.3, h, frameMat);
  return g;
}


// Recipe (spec/72 Sec.2): a += sign(diff)*min(|diff|, dt*2.2) -> full open/close in ~0.45s,
// smoothstep eased (c*c*(3-2c)); openDelta = atan2(sin(dTheta),cos(dTheta)) * 0.97 — every door
// swings to ~87.3 degrees rather than a clean 90 degrees (avoids the leaf visually clipping the
// perpendicular wall at full swing).
const DOOR_ANIM_RATE_PER_S = 2.2; // recipe: dt*2.2 animT units/sec
const DOOR_SWING_FACTOR = 0.97; // recipe: openDeltaFactor
function updateDoorAnimations(dtMs) {
  const dtS = dtMs / 1000;
  for (const state of doorStates.values()) {
    const target = state.open ? 1 : 0;
    if (state.animT === target) continue;
    const step = DOOR_ANIM_RATE_PER_S * dtS;
    state.animT = state.open ? Math.min(1, state.animT + step) : Math.max(0, state.animT - step);
    const c = state.animT;
    const eased = c * c * (3 - 2 * c); // recipe smoothstep, replaces the previous ease-out cubic
    if (state.kind === 'slide') {
      state.slidingPanel.position.x = state.panelW / 2 + state.panelW * eased;
    } else {
      state.pivot.rotation.y = state.swingSign * degToRad(90) * DOOR_SWING_FACTOR * eased;
    }
  }
}

function toggleDoor(state) { if (state) { state.open = !state.open; markShadowDirty(5); } }

// ================================================================== collision
// ================================================================== physics (Rapier)
// Static cuboid colliders for walls (from FLAT.walls, already split around openings — reuses the
// exact same solid-run computation buildWallsAndExterior() uses for geometry, so the collider
// shape always matches what's actually rendered) and blocking furniture (bbox, elevation<60"
// h>=6" per the brief — wall-hung AC units and rugs/decals don't block). Closed doors get their
// own KINEMATIC collider so they block while shut and stop blocking (without a rebuild) once
// opened; the door pivot's rotation each frame drives the collider's own rotation to match.
let rapierWorld = null;
let playerController = null; // RAPIER.KinematicCharacterController
let playerRigidBody = null, playerCollider = null;
const doorColliderByOpeningId = new Map(); // openingId -> { collider, rigidBody, halfWidth, halfThickness }
let furnitureColliderHandles = [];

function wallSolidRunsWorld() {
  // Mirrors buildWallsAndExterior()'s own opening-cut logic (kept in sync deliberately — both read
  // FLAT.walls/FLAT.openings the same way) but returns WORLD-space solid run rectangles instead of
  // building geometry, for the physics collider pass.
  const out = [];
  for (const w of FLAT.walls) {
    const horizontal = (w.y1 - w.y0) <= (w.x1 - w.x0);
    const t = w.thickness;
    const onThis = FLAT.openings.filter((op) => {
      if (horizontal) {
        if (op.axis !== 'x') return false;
        if (op.y < w.y0 - t * 0.6 || op.y > w.y1 + t * 0.6) return false;
        return op.x - op.width / 2 >= w.x0 - 0.5 && op.x + op.width / 2 <= w.x1 + 0.5;
      }
      if (op.axis !== 'y') return false;
      if (op.x < w.x0 - t * 0.6 || op.x > w.x1 + t * 0.6) return false;
      return op.y - op.width / 2 >= w.y0 - 0.5 && op.y + op.width / 2 <= w.y1 + 0.5;
    });
    const lo = horizontal ? w.x0 : w.y0;
    const hi = horizontal ? w.x1 : w.y1;
    const cuts = onThis
      .map((op) => { const centre = horizontal ? op.x : op.y; return [Math.max(lo, centre - op.width / 2), Math.min(hi, centre + op.width / 2)]; })
      .sort((a, b) => a[0] - b[0]);
    let solids = [];
    let cursor = lo;
    for (const [a, b] of cuts) { if (a > cursor) solids.push([cursor, a]); cursor = Math.max(cursor, b); }
    if (cursor < hi) solids.push([cursor, hi]);
    if (solids.length === 0 && onThis.length === 0) solids = [[lo, hi]];
    for (const [a, b] of solids) {
      if (b - a <= 0.05) continue;
      if (horizontal) out.push({ x0: a, x1: b, y0: w.y0, y1: w.y1, height: w.height });
      else out.push({ x0: w.x0, x1: w.x1, y0: a, y1: b, height: w.height });
    }
  }
  return out;
}

// Rapier's own units are meter-scale by convention (default gravity -9.81) but nothing in Rapier
// actually requires metres — colliders/positions are unitless. Running the whole world in INCHES
// (matching FLAT's own coordinate system, so no conversion is needed anywhere else in this file)
// means gravity must be re-expressed in inch/s^2 (9.81 m/s^2 * 39.37 in/m ≈ 386.2 in/s^2), and
// every collider/capsule radius below is already an inch value taken straight from FLAT/the brief.
const GRAVITY_IN_S2 = -9.81 * INCHES_PER_METRE;
const CAPSULE_RADIUS_IN = CAPSULE_RADIUS_M * INCHES_PER_METRE; // recipe: capsule radius .24m
const CAPSULE_EYE_HEIGHT_IN = EYE_HEIGHT; // derived above from the recipe's capsule+eye-offset geometry
const CAPSULE_HALF_HEIGHT_IN = CAPSULE_HALFHEIGHT_M * INCHES_PER_METRE; // recipe: capsule half-height .56m (Rapier capsule convention: cylindrical mid-section only)
const STEP_OFFSET_IN = 2; // recipe doesn't name an autostep value; kept at our existing 2"

async function initPhysics() {
  await RAPIER.init();
  rapierWorld = new RAPIER.World({ x: 0, y: GRAVITY_IN_S2, z: 0 });

  // Floor: ONE large static cuboid spanning the whole flat envelope (plus a margin), thin, top
  // face at scene-Y=0 (world z=0, matching every room's own floor level — this flat has no
  // multi-level floor change). Without this, gravity has nothing to land the capsule on in open
  // floor area (walls alone only catch the capsule when it happens to graze a wall collider's
  // side near floor height) and the character silently free-falls through the world — caught via
  // screenshot QA (balcony/kitchen/master teleports landing with pos.z deeply negative, camera
  // stuck looking at a wall from underground) before this fix.
  {
    const env = FLAT.meta.envelope;
    const margin = 36;
    const halfW = (env.x1 - env.x0) / 2 + margin, halfD = (env.y1 - env.y0) / 2 + margin;
    const floorThickness = 4;
    const cx = (env.x0 + env.x1) / 2, cy = (env.y0 + env.y1) / 2;
    const scenePos = toScene(cx, cy, -floorThickness / 2);
    const floorBody = rapierWorld.createRigidBody(RAPIER.RigidBodyDesc.fixed().setTranslation(scenePos.x, scenePos.y, scenePos.z));
    rapierWorld.createCollider(RAPIER.ColliderDesc.cuboid(halfW, floorThickness / 2, halfD), floorBody);
  }

  // Walls: one fixed cuboid collider per solid run, in Rapier's own (y-up) world, using the same
  // toScene() mapping as the renderer so collider and mesh always agree.
  for (const run of wallSolidRunsWorld()) {
    const scenePos = toScene((run.x0 + run.x1) / 2, (run.y0 + run.y1) / 2, run.height / 2);
    const hx = Math.abs(run.x1 - run.x0) / 2 || 3, hz = Math.abs(run.y1 - run.y0) / 2 || 3;
    const body = rapierWorld.createRigidBody(RAPIER.RigidBodyDesc.fixed().setTranslation(scenePos.x, scenePos.y, scenePos.z));
    rapierWorld.createCollider(RAPIER.ColliderDesc.cuboid(hx, run.height / 2, hz), body);
  }

  // Furniture: bbox colliders, elevation<60" and h>=6" only (wall-hung AC/decor and rugs don't
  // block movement — matches the brief exactly). Door leaves excluded; handled as their own
  // kinematic colliders below so they can stop blocking once opened without touching this pass.
  for (const item of FLAT.furniture) {
    if (item.type === 'doorLeaf') continue;
    if ((item.elevation || 0) > 60) continue;
    if (item.h < 6) continue;
    const [x0, y0, x1, y1] = item.bbox;
    const hx = Math.max(0.5, (x1 - x0) / 2), hz = Math.max(0.5, (y1 - y0) / 2);
    const h = item.h;
    const scenePos = toScene((x0 + x1) / 2, (y0 + y1) / 2, (item.elevation || 0) + h / 2);
    const body = rapierWorld.createRigidBody(RAPIER.RigidBodyDesc.fixed().setTranslation(scenePos.x, scenePos.y, scenePos.z));
    const collider = rapierWorld.createCollider(RAPIER.ColliderDesc.cuboid(hx, Math.max(0.5, h / 2), hz), body);
    furnitureColliderHandles.push(collider.handle);
  }

  // Doors: one KINEMATIC collider per opening, sized to the opening's own width/thickness, posed
  // to match doorStates' pivot at creation (closed). updateDoorPhysics() (called every frame
  // alongside updateDoorAnimations()) re-poses it to track the leaf's live rotation, and
  // enabled/disabled based on animT so a door clears its own collider well before the leaf swings
  // fully out of the way (same animT>0.15 threshold the old AABB system used).
  for (const state of doorStates.values()) {
    const op = state.opening;
    const halfWidth = op.width / 2 + 1; // +1" slack so the frame reveal itself isn't a collision trap
    const halfThickness = 2.5;
    const height = op.height;
    const scenePos = toScene(op.x, op.y, height / 2);
    const body = rapierWorld.createRigidBody(RAPIER.RigidBodyDesc.kinematicPositionBased().setTranslation(scenePos.x, scenePos.y, scenePos.z));
    const hx = op.axis === 'x' ? halfWidth : halfThickness;
    const hz = op.axis === 'x' ? halfThickness : halfWidth;
    const collider = rapierWorld.createCollider(RAPIER.ColliderDesc.cuboid(hx, height / 2, hz), body);
    doorColliderByOpeningId.set(op.id, { collider, rigidBody: body, hx, hz, scenePos, height });
  }

  // Player: KinematicCharacterController over a capsule collider (radius 10", eye-height-derived
  // half-height), offset at spawn (set by spawnAtEntrance() right after this resolves).
  const playerBody = rapierWorld.createRigidBody(RAPIER.RigidBodyDesc.kinematicPositionBased().setTranslation(0, CAPSULE_HALF_HEIGHT_IN + CAPSULE_RADIUS_IN, 0));
  playerCollider = rapierWorld.createCollider(RAPIER.ColliderDesc.capsule(CAPSULE_HALF_HEIGHT_IN, CAPSULE_RADIUS_IN), playerBody);
  playerRigidBody = playerBody;
  playerController = rapierWorld.createCharacterController(0.02); // small skin offset, inches
  playerController.setMaxSlopeClimbAngle(0); // brief: slope none
  playerController.enableAutostep(STEP_OFFSET_IN, STEP_OFFSET_IN, true);
  playerController.setApplyImpulsesToDynamicBodies(false);
  playerController.enableSnapToGround(STEP_OFFSET_IN);
}

// Re-pose a door's kinematic collider to match its pivot's current rotation, and toggle it
// enabled/disabled on the same animT>0.15 "mostly open" threshold the old AABB system used, so an
// opening door clears its own blocking volume just before the leaf finishes swinging clear.
function updateDoorPhysics() {
  if (!rapierWorld) return;
  for (const [openingId, phys] of doorColliderByOpeningId) {
    const state = doorStates.get(openingId);
    if (!state) continue;
    phys.collider.setEnabled(state.animT <= 0.15);
    if (state.animT > 0.15) continue; // disabled; pose doesn't matter until it re-closes
    const yaw = state.swingSign * degToRad(90) * (1 - Math.pow(1 - state.animT, 3));
    const rot = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw);
    // The door collider is centred on the OPENING (its swing pivot is off-centre at the hinge
    // jamb, not the opening midpoint), so unlike the leaf mesh this collider doesn't actually need
    // to rotate to stay "roughly where the door is" for collision purposes — a closed door is
    // axis-aligned with the opening and that's the only pose that matters since it's disabled
    // (not rotated into a diagonal blocking shape) the moment it starts opening. No rotation is
    // applied; this function exists for the enable/disable toggle and is kept as its own step
    // (rather than folded into updateDoorAnimations) so physics and rendering stay independently
    // testable/replaceable.
  }
}

// positionIsFree: used only for spawn-point / teleport-target searches (NOT the per-frame player
// movement, which goes through playerController.computeColliderMovement below) — a small
// intersection-with-shape query against the live Rapier world at a candidate point, so teleport
// targets honour the exact same wall/furniture/door geometry Rapier's own colliders are built
// from (wallSolidRunsWorld(), the same elevation<60"/h>=6" furniture filter, and doorStates for
// live open/closed state) — just via a plain circle-vs-AABB test instead of a live physics-world
// shape query. This is deliberately NOT routed through rapierWorld.intersectionsWithShape(): that
// query returned zero intersections even directly above/inside a wall collider in this app's own
// manual testing (every compass-direction probe in clearestFacingYaw() came back "free" at every
// distance, including distance 0, which should be impossible next to a solid wall) — rather than
// ship a silently-wrong "is this point free" check under time pressure, this reuses the simpler,
// directly-testable AABB method the previous (non-Rapier) version of this engine already proved
// correct, scoped to exactly the use case that doesn't need full physics: spawn/teleport search.
let teleportSearchAABBs = null; // lazily built on first call, invalidated by rebuildTeleportSearchAABBs()
function rebuildTeleportSearchAABBs() {
  const walls = wallSolidRunsWorld().map((r) => ({ x0: r.x0, x1: r.x1, y0: r.y0, y1: r.y1 }));
  const furniture = [];
  for (const item of FLAT.furniture) {
    if (item.type === 'doorLeaf') continue;
    if ((item.elevation || 0) > 60) continue;
    if (item.h < 6) continue;
    const [x0, y0, x1, y1] = item.bbox;
    furniture.push({ x0, x1, y0, y1 });
  }
  teleportSearchAABBs = { walls, furniture };
}
function closedDoorAABBs() {
  const out = [];
  for (const state of doorStates.values()) {
    if (state.animT > 0.15) continue; // opening/open — matches the Rapier collider's own enable threshold in updateDoorPhysics()
    const op = state.opening;
    if (op.axis === 'x') out.push({ x0: op.x - op.width / 2, x1: op.x + op.width / 2, y0: op.y - 2, y1: op.y + 2 });
    else out.push({ x0: op.x - 2, x1: op.x + 2, y0: op.y - op.width / 2, y1: op.y + op.width / 2 });
  }
  return out;
}
function circleIntersectsAABB(cx, cy, r, box) {
  const nx = clamp(cx, box.x0, box.x1);
  const ny = clamp(cy, box.y0, box.y1);
  return Math.hypot(cx - nx, cy - ny) < r;
}
function positionIsFree(x, y, r = PLAYER_RADIUS) {
  if (!isInsideEnvelopeWithMargin(x, y, r)) return false;
  if (!teleportSearchAABBs) rebuildTeleportSearchAABBs();
  for (const box of teleportSearchAABBs.walls) if (circleIntersectsAABB(x, y, r, box)) return false;
  for (const box of teleportSearchAABBs.furniture) if (circleIntersectsAABB(x, y, r, box)) return false;
  for (const box of closedDoorAABBs()) if (circleIntersectsAABB(x, y, r, box)) return false;
  return true;
}

function isInsideEnvelopeWithMargin(x, y, r) {
  const env = FLAT.meta.envelope;
  return x >= env.x0 - r && x <= env.x1 + r && y >= env.y0 - r && y <= env.y1 + r;
}

// ================================================================== spawn / teleport
function nearestFreeCellInRoom(room) {
  const centroid = roomAreaCentroid(room);
  if (positionIsFree(centroid.x, centroid.y)) return centroid;
  const { x0, x1, y0, y1 } = roomCenterAndSize(room);
  const grid = 6;
  let best = null, bestD = Infinity;
  for (let x = x0 + grid / 2; x < x1; x += grid) {
    for (let y = y0 + grid / 2; y < y1; y += grid) {
      if (!FLAT.helpers.pointInPoly(x, y, room.polygon)) continue;
      if (!positionIsFree(x, y)) continue;
      const d = Math.hypot(x - centroid.x, y - centroid.y);
      if (d < bestD) { bestD = d; best = { x, y }; }
    }
  }
  if (!best) console.warn('walk3d: no collision-free cell found in room', room.id);
  return best || centroid;
}

function spawnAtEntrance() {
  const foyer = FLAT.rooms.find((r) => r.id === 'foyer');
  const doorOp = FLAT.openings.find((o) => o.id === 'op_main_door');
  let spawnX, spawnY;
  pitch = 0;
  if (doorOp && foyer) {
    // Same doorway-framing rule as room teleports (doorwayFacingFrame): stand 30in inside the
    // foyer on the main door's own centreline, look toward the foyer's centroid — "standing in
    // the doorway looking into the room" — rather than the old behaviour of facing back at the
    // door itself. Collision slide (up to 24in along the entry axis) and the ≥60in forward-
    // clearance fallback are shared with teleportToRoom via the same helper.
    const frame = doorwayFacingFrame(doorOp, foyer);
    spawnX = frame.x; spawnY = frame.y; yaw = frame.yaw;
  } else if (foyer) {
    const c = roomAreaCentroid(foyer);
    spawnX = c.x; spawnY = c.y;
    yaw = 0;
  } else { spawnX = 0; spawnY = 0; yaw = 0; }
  let usedFallback = false;
  if (!positionIsFree(spawnX, spawnY)) {
    // doorwayFacingFrame's own 24in slide already tried; if the stand point is STILL blocked (this
    // foyer's entire south wall is lined wall-to-wall by foy_bench + foy_shoerack, so a 24in slide
    // along the door's own perpendicular axis can still fail) fall back to a room-wide search —
    // same last-resort this function always had, just re-aiming yaw at the room centroid (not the
    // door) from wherever that fallback actually lands, consistent with the new framing rule.
    console.warn('walk3d: spawn point', spawnX, spawnY, 'is not collision-free — falling back to nearest free cell in foyer');
    usedFallback = true;
    const fallback = foyer ? nearestFreeCellInRoom(foyer) : { x: spawnX, y: spawnY };
    spawnX = fallback.x; spawnY = fallback.y;
    if (foyer) {
      const c = roomAreaCentroid(foyer);
      const dx = c.x - spawnX, dy = c.y - spawnY;
      if (Math.hypot(dx, dy) > 0.01) yaw = Math.atan2(-dx, dy);
    }
  }
  pos.set(spawnX, spawnY, 0);
  syncPlayerBodyToPos();
  applyYawPitchToCamera();
  lastTeleportInfo = { roomId: 'spawn', hasDoor: !!doorOp, usedFallback, forwardClearanceIn: forwardClearanceIn(spawnX, spawnY, yaw, 240) };
}

// Snaps the Rapier kinematic player body to the current `pos` (world x,y + floor elevation) —
// called after any teleport (spawn, room-jump) since those set `pos` directly rather than through
// moveCharacter()'s incremental collider-movement path.
function syncPlayerBodyToPos() {
  if (!playerRigidBody) return;
  const scenePos = toScene(pos.x, pos.y, pos.z + CAPSULE_HALF_HEIGHT_IN + CAPSULE_RADIUS_IN);
  playerRigidBody.setTranslation({ x: scenePos.x, y: scenePos.y, z: scenePos.z }, true);
}

function compassYawToScene(compass) {
  // World convention here is x=east, y=south (FLAT's own `exteriorFace` comment). toScene(x,y,z)
  // = (x, z, -y), so world +y (south) is scene -Z, and a camera at yaw=0 looks down scene -Z (its
  // local forward) — i.e. yaw=0 must face world SOUTH, not north. QA (spec/81) caught this pair
  // swapped: the player spawned facing away from the main door (door is east of the entry spawn
  // point, camera pointed west), and any teleport whose clearest/outward direction was N or S
  // faced the opposite of the direction it reported (verified against debugClearance()'s own
  // COMPASS_DIRS ground truth, which is NOT swapped and was the reference used to catch this).
  switch (compass) {
    case 'S': return 0;
    case 'W': return degToRad(90);
    case 'N': return degToRad(180);
    case 'E': return degToRad(-90);
    default: return 0;
  }
}

// Picks the compass direction, OF THE 8 (N/NE/E/SE/S/SW/W/NW), with the most open floor space
// ahead of `fromX,fromY` before the first blocking collider (wall/furniture/closed door) — i.e.
// "look toward whatever's actually open", not a static per-room guess. This is now only the
// FALLBACK heuristic (see doorwayFacingFrame() below for the primary "stand in the doorway"
// framing rule) — kept because it's the one geometric method in this file guaranteed to find
// *some* clear sightline in a degenerate room, used when the doorway rule's own ≥60" clearance
// check fails (verifyRoomFramings(), at init). Falls back to N if every direction is ≤ 12" clear
// (a degenerate tiny room), rather than picking blindly.
const COMPASS_DIRS = [
  { name: 'N', dx: 0, dy: -1 }, { name: 'NE', dx: 1, dy: -1 }, { name: 'E', dx: 1, dy: 0 }, { name: 'SE', dx: 1, dy: 1 },
  { name: 'S', dx: 0, dy: 1 }, { name: 'SW', dx: -1, dy: 1 }, { name: 'W', dx: -1, dy: 0 }, { name: 'NW', dx: -1, dy: -1 },
];
function clearDistanceInDirection(fromX, fromY, dx, dy, maxDist) {
  const len = Math.hypot(dx, dy);
  const ux = dx / len, uy = dy / len;
  const step = 4; // inches per probe — fine enough to catch furniture gaps, coarse enough to stay cheap
  for (let d = step; d <= maxDist; d += step) {
    if (!positionIsFree(fromX + ux * d, fromY + uy * d, PLAYER_RADIUS)) return d - step;
  }
  return maxDist;
}
function clearestFacingYaw(fromX, fromY) {
  let best = null, bestDist = -1;
  for (const dir of COMPASS_DIRS) {
    const dist = clearDistanceInDirection(fromX, fromY, dir.dx, dir.dy, 240);
    if (dist > bestDist) { bestDist = dist; best = dir; }
  }
  if (!best || bestDist < 12) return compassYawToScene('N');
  // Fixed this stage: compassYawToScene only maps the 4 cardinal names (N/S/E/W) and silently
  // defaulted every diagonal (NE/SE/SW/NW) to yaw=0 (south) — a real, previously-undetected bug
  // (nothing re-validated the resulting sightline before this stage's forwardClearanceIn check),
  // found via that new validation: toilet9's clearest direction is NE (24in) but the old code
  // faced it due south instead, where this room's own clearance fan shows 0in. Use the same
  // atan2(-dx,dy) mapping doorwayFacingFrame() uses (verified there against all 4 known cardinal
  // cases) directly on the winning direction vector instead of round-tripping through the
  // cardinal-only name lookup.
  return Math.atan2(-best.dx, best.dy);
}

// ------------------------------------------------------------- doorway framing (home-designer rule)
// Replaces the old pure "most open floor space" heuristic, which frequently produced a
// geometrically-valid but visually unhelpful teleport (nose into a wardrobe/window/cabinet —
// spec/81 §3, spec/83 §3). The rule a home designer actually uses: stand just inside the room's
// own entrance, look toward the middle of the room. Concretely: find the opening that is this
// room's entrance (a real door, or — for an open-plan room / balcony with no door — the open
// edge connecting it to its neighbour), stand 30" inside the room on the opening's own centreline,
// and look toward the room's area centroid. If that eye point collides with furniture, slide along
// the entry axis (the direction perpendicular to the opening's run, i.e. further into/out of the
// room) up to 24" to clear it.
const DOORWAY_STAND_IN_IN = 30; // "30in inside the room" per the framing rule
const DOORWAY_SLIDE_STEP_IN = 4;
const DOORWAY_SLIDE_MAX_IN = 24;

// The opening that counts as `room`'s own entrance. A real door (type 'door'/'sliding' with a
// real leaf) swinging INTO this room is preferred; failing that (open-plan dining/living,
// balconies — leaf.type 'none', or a sliding leaf the task brief classifies as "no door" because
// it's a balcony threshold, not a room-to-room door) any opening connecting this room to another
// room (never 'outside' — a window/vent isn't a way to stand "in the doorway") is used as the
// open-edge fallback. Returns { opening, hasDoor }.
function entranceOpeningForRoom(room) {
  const isBalcony = room.id.startsWith('balcony');
  let doorOpening = null;
  let edgeOpening = null;
  for (const op of FLAT.openings) {
    if (!op.rooms || !op.rooms.includes(room.id)) continue;
    if (op.rooms.includes('outside') && op.type !== 'sliding') continue; // windows/vents aren't a way in
    const hasLeaf = op.leaf && op.leaf.type !== 'none';
    // A hinged door whose swingInto is this room is unambiguously "the door to this room". A
    // sliding leaf onto a balcony is a threshold, not a room-entrance door, per the brief's own
    // "balconies have no door" classification — handled via the edge-midpoint path instead.
    if (!isBalcony && op.type === 'door' && hasLeaf && op.swingInto === room.id) { doorOpening = op; break; }
    if (!edgeOpening) edgeOpening = op; // first connecting opening as the open-plan/balcony fallback
  }
  if (doorOpening) return { opening: doorOpening, hasDoor: true };
  return { opening: edgeOpening, hasDoor: false };
}

// Stand on the opening's centreline, `standIn` inches to the room side of it, looking toward
// `lookAt`. The entry axis (perpendicular to the opening's run) tells us which side of the
// opening is "into room" vs "into the other room" — resolved by checking which side the room's
// own centroid/bbox falls on, not assumed.
function doorwayStandPoint(opening, room) {
  const centroid = roomAreaCentroid(room);
  // axis:'y' opening runs N-S (along y) through a wall at fixed x -> perpendicular (entry) axis is x.
  // axis:'x' opening runs E-W (along x) through a wall at fixed y -> perpendicular (entry) axis is y.
  const entryAxis = opening.axis === 'y' ? 'x' : 'y';
  const sign = entryAxis === 'x'
    ? Math.sign(centroid.x - opening.x) || 1
    : Math.sign(centroid.y - opening.y) || 1;
  const perp = entryAxis === 'x' ? { x: sign, y: 0 } : { x: 0, y: sign };
  // Base point is the opening's own (x,y) — its centreline/centre — standIn inches toward the room.
  const standX = opening.x + perp.x * DOORWAY_STAND_IN_IN;
  const standY = opening.y + perp.y * DOORWAY_STAND_IN_IN;
  return { x: standX, y: standY, perp, centroid };
}

// Core framing rule, shared by spawn (main door) and room teleports: stand at the entrance
// opening, 30" inside, on its centreline; look toward `lookAtOverride` (room centroid) or, if
// none given (used by spawn, which has no "room" of its own to centre on), toward the opening
// itself from wherever the stand point resolved to. Slides along the entry axis up to 24" if the
// initial stand point collides. Returns { x, y, yaw }.
function doorwayFacingFrame(opening, room, lookAtOverride) {
  const { x: baseX, y: baseY, perp, centroid } = doorwayStandPoint(opening, room);
  const lookAt = lookAtOverride || centroid;
  let standX = baseX, standY = baseY;
  if (!positionIsFree(standX, standY)) {
    let resolved = false;
    for (let d = DOORWAY_SLIDE_STEP_IN; d <= DOORWAY_SLIDE_MAX_IN; d += DOORWAY_SLIDE_STEP_IN) {
      // try sliding further into the room first (more of "standing in the doorway, not on top of
      // it"), then back toward/through the opening itself if the room side is fully blocked.
      const deeper = { x: baseX + perp.x * d, y: baseY + perp.y * d };
      if (positionIsFree(deeper.x, deeper.y)) { standX = deeper.x; standY = deeper.y; resolved = true; break; }
      const shallower = { x: baseX - perp.x * d, y: baseY - perp.y * d };
      if (positionIsFree(shallower.x, shallower.y)) { standX = shallower.x; standY = shallower.y; resolved = true; break; }
    }
    if (!resolved) { standX = baseX; standY = baseY; } // give up the slide; caller's raycast-clearance check will catch a bad result
  }
  const dx = lookAt.x - standX, dy = lookAt.y - standY;
  const faceYaw = Math.hypot(dx, dy) > 0.01 ? Math.atan2(-dx, dy) : compassYawToScene('N');
  return { x: standX, y: standY, yaw: faceYaw };
}

// Raycast-style forward-clearance check reusing this file's own proven AABB probe
// (clearDistanceInDirection / positionIsFree) rather than a live Rapier shape/ray query — see the
// positionIsFree() comment above for why: Rapier's intersectionsWithShape returned false "free"
// at every tested distance in this app's own manual testing, so every geometry check in this file
// (including this one) goes through the same simple, directly-testable AABB method instead.
function forwardClearanceIn(x, y, sceneYaw, maxDist) {
  // sceneYaw=0 faces world south (+y) per compassYawToScene's own convention; general case is the
  // inverse of the atan2(-dx,dy) mapping used throughout this file: dx=-sin(yaw), dy=cos(yaw).
  const dx = -Math.sin(sceneYaw), dy = Math.cos(sceneYaw);
  return clearDistanceInDirection(x, y, dx, dy, maxDist);
}
const MIN_FORWARD_CLEARANCE_IN = 60;
let lastTeleportInfo = null; // set by teleportToRoom(); exposed via window.__walk3d.lastTeleportInfo() for headless QA

// Room-scoped clearance probe for bestClearanceCellInRoom: like clearDistanceInDirection, but ALSO
// stops the moment the probe leaves `room`'s own polygon — otherwise "longest clear direction"
// can walk straight out through an open doorway into a neighbouring room (the AABB collider model
// only blocks real walls/furniture/closed doors, not an open threshold) and report a long, real,
// but WRONG-ROOM clearance. Found via this stage's screenshot QA: utility's best "W" direction
// clearance (116in) ran straight back out through op_kitchen_utility_door into the kitchen, so the
// resulting teleport looked out the doorway instead of framing the utility room itself.
function clearDistanceInDirectionWithinRoom(room, fromX, fromY, dx, dy, maxDist) {
  const len = Math.hypot(dx, dy);
  const ux = dx / len, uy = dy / len;
  const step = 4;
  for (let d = step; d <= maxDist; d += step) {
    const px = fromX + ux * d, py = fromY + uy * d;
    if (!FLAT.helpers.pointInPoly(px, py, room.polygon)) return d - step;
    if (!positionIsFree(px, py, PLAYER_RADIUS)) return d - step;
  }
  return maxDist;
}

// Fallback-only helper: scan the room's own 6" grid (same spacing as nearestFreeCellInRoom) for
// the cell+direction with the GREATEST clearance, rather than nearestFreeCellInRoom's "closest
// free cell to the centroid" choice. Needed because the doorway-framing rule's own fallback
// Minimum clearance required BEHIND the camera for a bestClearanceCellInRoom candidate — without
// this, "longest clear direction" alone can still pick a cell standing almost flush against the
// wall directly behind/beside the camera (found via screenshot QA: toilet9's winning cell sat only
// 15in from its N wall, which filled the frame's periphery at this room's close range even though
// the forward sightline itself was a genuine 52in) producing the same washed-out near-wall look
// this fallback redesign was meant to eliminate.
const MIN_REAR_CLEARANCE_IN = 18;

// (clearestFacingYaw at nearestFreeCellInRoom's position) can land on a free-but-cramped cell
// right next to a wall-mounted fixture even though a much more open spot exists a few feet away
// in the same small room — found via this stage's own screenshot QA in `utility` (gas-meter/wall-
// cabinet corner): nearestFreeCellInRoom picked a cell with only 32in of best-direction clearance
// while a cell 28in away had 116in, clearly the better "fell back to the longest-clear-direction
// heuristic" result the brief asks for. Clearance is measured room-scoped (see above) so the
// winning direction is actually open floor INSIDE this room, not a long sightline out the door.
// Candidates whose rear clearance (behind the chosen facing) is below MIN_REAR_CLEARANCE_IN are
// skipped so the camera isn't left backed flush against a wall just outside the forward cone.
function bestClearanceCellInRoom(room) {
  const { x0, x1, y0, y1 } = roomCenterAndSize(room);
  const grid = 6;
  let best = null;
  let bestIgnoringRear = null; // last-resort if NO candidate clears the rear-margin bar at all
  for (let x = x0 + grid / 2; x < x1; x += grid) {
    for (let y = y0 + grid / 2; y < y1; y += grid) {
      if (!FLAT.helpers.pointInPoly(x, y, room.polygon)) continue;
      if (!positionIsFree(x, y)) continue;
      for (const dir of COMPASS_DIRS) {
        const dist = clearDistanceInDirectionWithinRoom(room, x, y, dir.dx, dir.dy, 240);
        if (!bestIgnoringRear || dist > bestIgnoringRear.dist) bestIgnoringRear = { x, y, dir, dist };
        const rearDist = clearDistanceInDirectionWithinRoom(room, x, y, -dir.dx, -dir.dy, MIN_REAR_CLEARANCE_IN);
        if (rearDist < MIN_REAR_CLEARANCE_IN) continue; // too close to whatever's directly behind
        if (!best || dist > best.dist) best = { x, y, dir, dist };
      }
    }
  }
  return best || bestIgnoringRear;
}

function teleportToRoom(roomId) {
  const room = FLAT.rooms.find((r) => r.id === roomId);
  if (!room) return;
  const { opening, hasDoor } = entranceOpeningForRoom(room);
  let frame = null;
  let usedFallback = false;
  if (opening) frame = doorwayFacingFrame(opening, room);
  let clearance = frame ? forwardClearanceIn(frame.x, frame.y, frame.yaw, MIN_FORWARD_CLEARANCE_IN) : 0;
  if (!frame || clearance < MIN_FORWARD_CLEARANCE_IN) {
    // Doorway framing didn't clear the brief's own ≥60" validation bar (no entrance opening found,
    // the stand point never resolved free, or the resulting sightline is blocked) — fall back to
    // the longest-clear-direction heuristic, searched across the WHOLE room (bestClearanceCellInRoom),
    // not just nearestFreeCellInRoom's "closest free cell to the centroid" — a small, fixture-dense
    // room (utility's gas-meter/wall-cabinet corner, found via this stage's screenshot QA) can have
    // a perfectly free but cramped cell right next to a wall fixture even when a far more open spot
    // exists a few feet away in the same room. Yaw uses the same atan2(-dx,dy) mapping as
    // clearestFacingYaw (works for cardinal AND diagonal picks alike, unlike compassYawToScene).
    const picked = bestClearanceCellInRoom(room);
    const fallbackTarget = picked || nearestFreeCellInRoom(room);
    const fbYaw = picked ? Math.atan2(-picked.dir.dx, picked.dir.dy) : clearestFacingYaw(fallbackTarget.x, fallbackTarget.y);
    console.warn(`walk3d: room "${room.id}" doorway framing did not clear ${MIN_FORWARD_CLEARANCE_IN}in forward — using longest-clear-direction fallback`, { hadOpening: !!opening, hasDoor });
    frame = { x: fallbackTarget.x, y: fallbackTarget.y, yaw: fbYaw };
    usedFallback = true;
    // Room-scoped clearance (matches what bestClearanceCellInRoom actually picked), not the
    // room-unaware forwardClearanceIn — which would otherwise re-measure straight back out
    // through whatever doorway the picked direction happens to face and over-report.
    clearance = picked ? picked.dist : forwardClearanceIn(frame.x, frame.y, frame.yaw, 240);
  }
  lastTeleportInfo = { roomId, hasDoor, usedFallback, forwardClearanceIn: clearance };
  pos.set(frame.x, frame.y, 0);
  syncPlayerBodyToPos();
  yaw = frame.yaw;
  pitch = 0;
  applyYawPitchToCamera();
  markShadowDirty(5);
}

// Validates every room's doorway-framing teleport target at init (the brief's "validate at init
// for every room" requirement), logging which rooms fell back to the clearest-direction heuristic
// — teleportToRoom() itself already carries the identical fallback+warn logic, so this just
// pre-flights every room once at boot rather than waiting for a user to visit it.
function verifyRoomFramings() {
  for (const room of FLAT.rooms) {
    if (room.exterior) continue;
    const { opening } = entranceOpeningForRoom(room);
    if (!opening) { console.warn(`walk3d: room "${room.id}" has no entrance/edge opening for doorway framing — will use fallback heuristic`); continue; }
    const frame = doorwayFacingFrame(opening, room);
    const clearance = forwardClearanceIn(frame.x, frame.y, frame.yaw, MIN_FORWARD_CLEARANCE_IN);
    if (clearance < MIN_FORWARD_CLEARANCE_IN) {
      console.warn(`walk3d: room "${room.id}" doorway framing forward clearance ${clearance.toFixed(1)}in < ${MIN_FORWARD_CLEARANCE_IN}in — teleport will use fallback heuristic`);
    }
  }
}

// Validate every real door/sliding leaf's hinge point lies on its wall segment within 1" — the
// brief's explicit startup check for "doors only at real openings" (never built from a furniture
// bbox: this reads purely from openings[]/FLAT.walls, independent of flat-furniture.js). A door's
// hinge jamb sits exactly at the opening's own edge by construction (makeDoorPivot above), so this
// is really checking that the OPENING itself (and hence its wall-aligned leaf) truly sits inside a
// generated wall run's thickness band — a geometry/data-consistency check, not a derived-value one.
function verifyDoorHingesOnWalls() {
  for (const opening of FLAT.openings) {
    if (!opening.leaf || opening.leaf.type === 'none') continue;
    const axisIsY = opening.axis === 'y'; // opening runs along a vertical (N-S) wall
    const candidateWalls = FLAT.walls.filter((w) => {
      const wHorizontal = (w.y1 - w.y0) <= (w.x1 - w.x0);
      return axisIsY ? !wHorizontal : wHorizontal;
    });
    let bestDist = Infinity;
    for (const w of candidateWalls) {
      // The opening's fixed coordinate (x for an axis:'y' opening, y for axis:'x') must fall
      // INSIDE the wall's own thickness band (its perpendicular extent) — the opening sits ON the
      // wall, not at one edge of it — and the opening's running span must lie within the wall's
      // run (with a little slack for the frame reveal). Distance-to-midline (not distance-to-
      // the-band's-own-edges, which is what the wall's OUTER face naturally differs from the
      // opening's centreline by half the wall thickness, a false positive this replaces) is the
      // right "is it really on this wall" metric.
      if (axisIsY) {
        const withinBand = opening.x >= w.x0 - 0.5 && opening.x <= w.x1 + 0.5;
        const withinRun = opening.y + opening.width / 2 <= w.y1 + 1 && opening.y - opening.width / 2 >= w.y0 - 1;
        if (!withinBand || !withinRun) continue;
        const mid = (w.x0 + w.x1) / 2;
        const dist = Math.abs(opening.x - mid);
        if (dist < bestDist) bestDist = dist;
      } else {
        const withinBand = opening.y >= w.y0 - 0.5 && opening.y <= w.y1 + 0.5;
        const withinRun = opening.x + opening.width / 2 <= w.x1 + 1 && opening.x - opening.width / 2 >= w.x0 - 1;
        if (!withinBand || !withinRun) continue;
        const mid = (w.y0 + w.y1) / 2;
        const dist = Math.abs(opening.y - mid);
        if (dist < bestDist) bestDist = dist;
      }
    }
    if (bestDist > 1.0) {
      console.error(`walk3d: door/opening "${opening.id}" (${opening.leaf.type}) hinge/leaf does not sit on a real wall segment within 1" (nearest match ${bestDist.toFixed(2)}" off) — check flat-data.js openings[]/buildWalls() consistency.`);
    }
  }
}

// Validate every room's teleport target + the spawn point once at init, logging any room whose
// nearest-free-cell search came up empty (per the brief's "verify ... and log any that are not").
function verifyTeleportTargetsFree() {
  for (const room of FLAT.rooms) {
    if (room.exterior) continue;
    const c = roomAreaCentroid(room);
    if (!positionIsFree(c.x, c.y)) {
      const fallback = nearestFreeCellInRoom(room);
      if (!positionIsFree(fallback.x, fallback.y)) {
        console.warn(`walk3d: room "${room.id}" has NO collision-free teleport target (centroid and 6" grid search both blocked)`);
      }
    }
  }
}

function applyYawPitchToCamera() {
  // Built via quaternions (yaw about world Y, composed with pitch about the camera's own local X),
  // not Euler .rotateY()/.rotateX() chaining — at yaw exactly ±180° (a real, frequent value here:
  // compassYawToScene('S') = π exactly, picked whenever "south" is a room's clearest direction,
  // e.g. clearestFacingYaw() in teleportToRoom()), the old Euler-chain approach decomposed back to
  // rotation.x≈-π / rotation.z≈-π instead of the equivalent rotation.y≈π — a genuine three.js
  // Euler XYZ gimbal ambiguity, not a logic bug — which pointed the camera straight at the floor
  // instead of across the room (found via this engine's own screenshot QA: a "Living/Dining"
  // teleport produced a sky-through-the-floor shot because the downward-facing camera's far plane
  // clipped under the building). Quaternions have no such representation ambiguity.
  const yawQ = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw);
  const pitchQ = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), pitch);
  camera.quaternion.copy(yawQ).multiply(pitchQ);
}

function updateCameraPosition() {
  // Recipe head-bob: a small sinusoidal offset applied ONLY to the camera position (never the
  // physics body) — amp scales with current horizontal speed (capped at 1.6x walk speed), phase
  // advances by dt*speed*5.2. headBobPhase/headBobAmp are advanced in stepMovementPhysics() each
  // frame; this function just reads the resulting offset.
  const bobY = Math.sin(headBobPhase) * headBobAmpIn;
  const scenePos = toScene(pos.x, pos.y, pos.z + EYE_HEIGHT + bobY);
  camera.position.set(scenePos.x, scenePos.y, scenePos.z);
}

// ================================================================== movement physics (velocity damping)
// velocity is tracked in scene-space (vx along scene X = world east, vz along scene Z = -world
// south) so it composes directly with the camera's forward/right vectors each frame.
// Recipe: velocity.lerp(desired, 1 - exp(-(moving?9:12)*dt)) — an exponential smoothing constant
// (9 while input is held, 12 while it's released) replaces this engine's previous fixed-rate
// accel/friction-stop-ms model; frame-rate independent by construction.
let headBobAmpIn = 0;
function stepMovementPhysics(dt, inputForward, inputStrafe, running) {
  const maxSpeed = running ? MAX_RUN : MAX_WALK;
  const forwardDir = new THREE.Vector3();
  camera.getWorldDirection(forwardDir);
  forwardDir.y = 0; forwardDir.normalize();
  const rightDir = new THREE.Vector3().crossVectors(forwardDir, new THREE.Vector3(0, 1, 0));

  const wantDir = new THREE.Vector3()
    .addScaledVector(forwardDir, inputForward)
    .addScaledVector(rightDir, inputStrafe);
  const hasInput = wantDir.lengthSq() > 1e-6;
  if (hasInput) wantDir.normalize();

  const targetVel = wantDir.multiplyScalar(hasInput ? maxSpeed : 0);
  const smoothK = hasInput ? ACCEL_SMOOTH_MOVING : ACCEL_SMOOTH_STOPPING;
  const lerpT = 1 - Math.exp(-smoothK * dt);
  velocity.x = lerp(velocity.x, targetVel.x, lerpT);
  velocity.z = lerp(velocity.z, targetVel.z, lerpT);

  // Head-bob: amp = min(speed/walkSpeed,1.6)*0.012m (recipe), phase += dt*speed*5.2.
  const speedIn = Math.hypot(velocity.x, velocity.z);
  const speedRatio = Math.min(speedIn / MAX_WALK, 1.6);
  headBobAmpIn = speedRatio * HEAD_BOB_AMPLITUDE_M * INCHES_PER_METRE;
  headBobPhase += dt * speedIn * HEAD_BOB_PHASE_RATE;

  // Vertical: let Rapier's own gravity pull the kinematic body down each step (so a capsule that
  // starts slightly above the floor settles, and floor transitions between rooms at the same
  // elevation stay flush) while X/Z are driven directly from the smoothed horizontal velocity —
  // same split the reference's dynamic-body approach uses (gravity untouched on Y, X/Z explicit).
  const { x: worldDX, y: worldDY } = sceneToWorldXY(velocity.x * dt, velocity.z * dt);
  moveCharacter(worldDX, worldDY, dt);
}

// Drives the Rapier KinematicCharacterController with a desired translation (world-space dx,dy in
// inches, converted to scene units internally) plus a small downward probe so the capsule stays
// grounded; computeColliderMovement() returns the COLLISION-CORRECTED movement, which already
// slides smoothly along any wall/furniture collider it grazes — no axis-separated retry needed,
// unlike the old manual AABB system this replaces.
const GROUND_PROBE_IN_S = -40; // small constant downward bias per second, inches — keeps the capsule snapped to the floor without free-falling between frames
function moveCharacter(worldDX, worldDY, dt) {
  if (!rapierWorld || !playerController || !playerRigidBody || !playerCollider) {
    pos.x += worldDX; pos.y += worldDY; // physics not ready yet (shouldn't happen post-init) — fall back to unclamped move so dev never silently freezes
    return;
  }
  // scene.X = world.x (east), scene.Z = -world.y (south) per toScene()'s own convention (see top
  // of file) — a translation DELTA follows the same axis mapping as a position, just without the
  // origin offset, so this is composed directly rather than reusing toScene() (which treats its
  // 3rd argument as an absolute world-Y/elevation, not a delta).
  const sceneDX = worldDX, sceneDZ = -worldDY, sceneDY = GROUND_PROBE_IN_S * dt;
  playerController.computeColliderMovement(playerCollider, { x: sceneDX, y: sceneDY, z: sceneDZ });
  const corrected = playerController.computedMovement();
  const t = playerRigidBody.translation();
  const next = { x: t.x + corrected.x, y: t.y + corrected.y, z: t.z + corrected.z };
  playerRigidBody.setNextKinematicTranslation(next);
  rapierWorld.step();
  const settled = playerRigidBody.translation();
  const { x: wx, y: wy } = sceneToWorldXY(settled.x, settled.z);
  pos.x = wx; pos.y = wy;
  pos.z = settled.y - CAPSULE_HALF_HEIGHT_IN - CAPSULE_RADIUS_IN; // floor elevation under the capsule's feet
}

// ================================================================== desktop input
// Mouse look: pointer lock requested directly from a click on the canvas (not routed through
// PointerLockControls' own internal click listener, which in some browsers/contexts silently no-
// ops on `requestPointerLock()` rejection with no fallback) — AND a raw mousedown+move drag-to-
// look fallback that works even when pointer lock is denied (iframe/permission-policy contexts,
// some embedded webviews), per the brief's explicit "mouse look must work" requirement. Both
// paths feed the same `yaw`/`pitch` state and the same `applyYawPitchToCamera()`.
const POINTER_LOCK_SENSITIVITY = 0.0055; // recipe: mouse_sensitivity_rad_per_px = .0055
let dragLookActive = false;
let dragLookLast = { x: 0, y: 0 };

function setupDesktopControls() {
  const canvas = renderer.domElement;

  function requestLock() {
    if (isTouchDevice || paused) return;
    const p = canvas.requestPointerLock?.();
    // requestPointerLock() can return a Promise (spec) or undefined (older browsers); either way,
    // a rejection (permission denied, iframe without allow="pointer-lock", etc.) must NOT leave
    // the user stuck with no way to look around — drag-to-look below covers that case regardless
        // of whether this promise resolves, rejects, or doesn't exist.
    if (p && typeof p.catch === 'function') p.catch(() => { /* fall through to drag-to-look */ });
  }

  canvas.addEventListener('click', requestLock);

  document.addEventListener('pointerlockchange', () => {
    isPointerLocked = document.pointerLockElement === canvas;
    if (isPointerLocked) { /* yaw/pitch already tracked continuously; nothing to resync */ }
  });
  document.addEventListener('pointerlockerror', () => {
    isPointerLocked = false; // explicit failure signal; drag-to-look remains available
  });

  document.addEventListener('mousemove', (e) => {
    if (isPointerLocked) {
      yaw -= e.movementX * POINTER_LOCK_SENSITIVITY;
      pitch -= e.movementY * POINTER_LOCK_SENSITIVITY;
      pitch = clamp(pitch, -1.45, 1.45);
      applyYawPitchToCamera();
    }
  });

  // Drag-to-look (desktop, pointer NOT locked): mousedown+move on the canvas looks around exactly
  // like a locked pointer would, using the same sensitivity constant, so looking works even when
  // the browser/embedding context denies pointer lock outright.
  canvas.addEventListener('mousedown', (e) => {
    if (isPointerLocked) return; // locked mousemove path above already covers this
    dragLookActive = true;
    dragLookLast = { x: e.clientX, y: e.clientY };
  });
  window.addEventListener('mousemove', (e) => {
    if (!dragLookActive || isPointerLocked) return;
    const dx = e.clientX - dragLookLast.x, dy = e.clientY - dragLookLast.y;
    dragLookLast = { x: e.clientX, y: e.clientY };
    yaw -= dx * POINTER_LOCK_SENSITIVITY;
    pitch -= dy * POINTER_LOCK_SENSITIVITY;
    pitch = clamp(pitch, -1.45, 1.45);
    applyYawPitchToCamera();
  });
  window.addEventListener('mouseup', () => { dragLookActive = false; });
  window.addEventListener('mouseleave', () => { dragLookActive = false; });

  window.addEventListener('keydown', (e) => {
    keys[e.code] = true;
    if (e.code === 'KeyE') tryToggleNearestCupboard() || tryToggleNearestDoor();
  });
  window.addEventListener('keyup', (e) => { keys[e.code] = false; });

  canvas.addEventListener('click', onCanvasClickForTooltip);
}

// Raycast-gated, matching spec/72 §2's "one shared raycast from screen centre, 2.4m range" model
// and this engine's own cupboard/prompt hit-tests (tryToggleNearestCupboard,
// nearestInteractablePromptLabel) — NOT a pure proximity search. A proximity-only check (the
// previous implementation: nearest door by distance alone, no facing/raycast) let a player open a
// door while facing completely away from it, just by standing within 2.4m, and disagreed with the
// HUD prompt (nearestInteractablePromptLabel already correctly raycast-gates the "open / close"
// text) — found via this stage's QA: teleportToRoom('master') lands 71.6in from op_master_door
// (inside the 94.5in/2.4m radius) while facing the wardrobe 144in away, and E/interact() opened
// the door behind the player instead of doing nothing, with the prompt correctly showing nothing.
function tryToggleNearestDoor() {
  const rect = renderer.domElement.getBoundingClientRect();
  const hit = raycastFromScreen(rect.left + rect.width / 2, rect.top + rect.height / 2);
  if (!hit) return false;
  const fItem = hit.object.userData.furnitureItem;
  const slidingOpeningId = hit.object.userData.slidingOpeningId;
  if (!fItem && !slidingOpeningId) return false;
  if (fItem && fItem.type !== 'doorLeaf' && !slidingOpeningId) return false;
  // doorLeaf items carry the opening id as a string at details.opening and have their own real
  // x/y (the item's authored placement); a sliding panel's raycast target is a synthetic item
  // with no x/y at all (see buildSlidingDoors above) — its mesh instead carries
  // userData.slidingOpeningId directly, and the opening's own x/y (resolved via doorStates,
  // which stores the real FLAT.openings object) is what's in range of the player.
  const openingId = slidingOpeningId || fItem?.details?.opening;
  const state = openingId ? doorStates.get(openingId) : null;
  if (!state) return false;
  const anchorX = fItem && !slidingOpeningId ? fItem.x : state.opening.x;
  const anchorY = fItem && !slidingOpeningId ? fItem.y : state.opening.y;
  if (Math.hypot(anchorX - pos.x, anchorY - pos.y) > INTERACT_RANGE_IN) return false;
  toggleDoor(state);
  return true;
}

function stepDesktopInput(dt) {
  const running = !!(keys.ShiftLeft || keys.ShiftRight);
  let fwd = 0, strafe = 0;
  if (keys.KeyW || keys.ArrowUp) fwd += 1;
  if (keys.KeyS || keys.ArrowDown) fwd -= 1;
  if (keys.KeyD || keys.ArrowRight) strafe += 1;
  if (keys.KeyA || keys.ArrowLeft) strafe -= 1;
  stepMovementPhysics(dt, fwd, strafe, running);
}

// ================================================================== mobile touch input
function setupMobileControls() {
  injectLabelAndHudStyles();
  mobileHintEl = document.createElement('div');
  mobileHintEl.className = 'w3d-hint';
  mobileHintEl.innerHTML = `<div class="box"><strong>Touch controls</strong><br><br>Left: drag the joystick to move.<br>Right: drag to look around.<br>Tap a door to open or close it.<br><br>Tap anywhere to dismiss.</div>`;
  // QA (spec/81) found the hint SWALLOWED the very first real touch instead of just dismissing on
  // it: with pointer-events:auto and only a `pointerdown` listener on itself, that first touchstart
  // targeted the hint element (it sits on top, inset:0), never reached the canvas underneath at
  // all — so a real player's first move/look/door-tap did nothing but close the hint, and they had
  // to repeat the exact same gesture a second time. Fixed to pointer-events:none (purely visual,
  // set below) + dismiss via a one-shot CAPTURE-phase touchstart on the canvas itself, so the same
  // physical touch that dismisses the hint continues on into the real onTouchStart handler below
  // (capture fires before the canvas's own non-capture touchstart listener, so order is correct).
  container.appendChild(mobileHintEl);
  const dismissHintOnFirstTouch = () => {
    if (mobileHintEl) { mobileHintEl.remove(); mobileHintEl = null; }
    renderer.domElement.removeEventListener('touchstart', dismissHintOnFirstTouch, { capture: true });
  };
  renderer.domElement.addEventListener('touchstart', dismissHintOnFirstTouch, { capture: true });

  const joyEl = document.createElement('div');
  joyEl.className = 'w3d-joystick';
  joyEl.style.display = 'none';
  const knobEl = document.createElement('div');
  knobEl.className = 'w3d-joystick-knob';
  joyEl.appendChild(knobEl);
  container.appendChild(joyEl);

  const rect = () => container.getBoundingClientRect();
  const JOY_RING_PX = 112, JOY_KNOB_PX = 48, JOY_MAX_PX = (JOY_RING_PX - JOY_KNOB_PX) / 2;

  renderer.domElement.addEventListener('touchstart', onTouchStart, { passive: false });
  renderer.domElement.addEventListener('touchmove', onTouchMove, { passive: false });
  renderer.domElement.addEventListener('touchend', onTouchEnd, { passive: false });
  renderer.domElement.addEventListener('touchcancel', onTouchEnd, { passive: false });

  function onTouchStart(e) {
    e.preventDefault();
    const r = rect();
    for (const t of e.changedTouches) {
      const localX = t.clientX - r.left;
      const isLeft = localX < r.width * 0.45;
      if (isLeft && !joystickActive) {
        joystickActive = true; joystickId = t.identifier;
        joystickStart = { x: t.clientX, y: t.clientY };
        joystickVec = { x: 0, y: 0 };
        joyEl.style.display = 'block';
        joyEl.style.left = `${t.clientX - r.left - JOY_RING_PX / 2}px`;
        joyEl.style.top = `${t.clientY - r.top - JOY_RING_PX / 2}px`;
        knobEl.style.left = `${JOY_RING_PX / 2 - JOY_KNOB_PX / 2}px`;
        knobEl.style.top = `${JOY_RING_PX / 2 - JOY_KNOB_PX / 2}px`;
      } else if (!isLeft && !lookActive) {
        lookActive = true; lookId = t.identifier;
        lookLast = { x: t.clientX, y: t.clientY };
        maybeHandleDoorTap(t.clientX, t.clientY);
      }
    }
  }
  function onTouchMove(e) {
    e.preventDefault();
    for (const t of e.changedTouches) {
      if (t.identifier === joystickId) {
        const dx = t.clientX - joystickStart.x, dy = t.clientY - joystickStart.y;
        const len = Math.min(JOY_MAX_PX, Math.hypot(dx, dy));
        const ang = Math.atan2(dy, dx);
        joystickVec = { x: (Math.cos(ang) * len) / JOY_MAX_PX, y: (Math.sin(ang) * len) / JOY_MAX_PX };
        knobEl.style.left = `${JOY_RING_PX / 2 - JOY_KNOB_PX / 2 + Math.cos(ang) * len}px`;
        knobEl.style.top = `${JOY_RING_PX / 2 - JOY_KNOB_PX / 2 + Math.sin(ang) * len}px`;
      } else if (t.identifier === lookId) {
        const dx = t.clientX - lookLast.x, dy = t.clientY - lookLast.y;
        lookLast = { x: t.clientX, y: t.clientY };
        yaw += dx * LOOK_RAD_PER_PX;
        pitch -= dy * LOOK_RAD_PER_PX;
        pitch = clamp(pitch, -1.45, 1.45);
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
  if (!isPointerLocked) { /* mobile never pointer-locks; nothing extra needed */ }
  stepMovementPhysics(dt, -joystickVec.y, joystickVec.x, false);
}

function maybeHandleDoorTap(clientX, clientY) {
  const hit = raycastFromScreen(clientX, clientY);
  const fItem = hit?.object.userData.furnitureItem;
  if (fItem?.type === 'doorLeaf') {
    const openingId = fItem.details?.opening;
    const state = openingId ? doorStates.get(openingId) : null;
    if (state) { toggleDoor(state); return; }
  } else if (fItem?.type === 'slidingDoor') {
    const state = doorStates.get(fItem.id);
    if (state) { toggleDoor(state); return; }
  }
  if (hit) handleCupboardHit(hit);
}

// ================================================================== furniture tooltip (raycast)
// three.js's Raycaster does NOT consult `.visible` while descending into a hidden group (only
// `traverseVisible()` does, which this doesn't use) — so a toggled-off layer (Interior/Furniture
// off) would otherwise still be clickable/interactable even though nothing is drawn. Every hit is
// filtered against its full ancestor chain's `.visible` here so a hidden cupboard/door can't be
// opened and a hidden item never shows a tooltip.
function isAncestryVisible(object) {
  let o = object;
  while (o) { if (o.visible === false) return false; o = o.parent; }
  return true;
}
function raycastFromScreen(clientX, clientY) {
  if (!raycaster) raycaster = new THREE.Raycaster();
  const rect = renderer.domElement.getBoundingClientRect();
  const ndc = new THREE.Vector2(
    ((clientX - rect.left) / rect.width) * 2 - 1,
    -((clientY - rect.top) / rect.height) * 2 + 1
  );
  raycaster.setFromCamera(ndc, camera);
  const hits = raycaster.intersectObject(furnitureGroup, true).filter((h) => isAncestryVisible(h.object));
  return hits.length ? hits[0] : null;
}

// ================================================================== interaction prompt (reference-style)
// Screen-centre raycast against the same furnitureGroup the tooltip/door/cupboard hit-tests use,
// returning a short "open/close" label when an openable (door/shutter/drawer) is within
// INTERACT_RANGE_IN — matching spec/72 §2/§7's "<kbd>E</kbd> open/close" prompt, shown only while
// something interactable is actually in range. Returns null when nothing qualifies.
function nearestInteractablePromptLabel() {
  const rect = renderer.domElement.getBoundingClientRect();
  const hit = raycastFromScreen(rect.left + rect.width / 2, rect.top + rect.height / 2);
  if (!hit) return null;
  const fItem = hit.object.userData.furnitureItem;
  if (fItem && (fItem.type === 'doorLeaf' || fItem.type === 'slidingDoor')) {
    if (Math.hypot(fItem.x - pos.x, fItem.y - pos.y) > INTERACT_RANGE_IN) return null;
    return 'open / close';
  }
  const part = hit.object.userData.cupboardPart;
  if (part) {
    const item = hit.object.userData.furnitureItem;
    if (!item || Math.hypot(item.x - pos.x, item.y - pos.y) > INTERACT_RANGE_IN) return null;
    return 'open / close';
  }
  return null;
}
function callPromptHookThrottled(time) {
  if (!hooks || typeof hooks.onPrompt !== 'function') return;
  if (time - lastPromptHookTime < PROMPT_INTERVAL_MS) return;
  lastPromptHookTime = time;
  const text = nearestInteractablePromptLabel();
  if (text === lastPromptText) return; // avoid spamming the hook with an unchanged value
  lastPromptText = text;
  try { hooks.onPrompt(text); } catch (e) { console.warn('walk3d: onPrompt hook threw', e); }
}

function onCanvasClickForTooltip(e) {
  if (!isPointerLocked) return; // avoid firing the tooltip on the same click that requests lock
  // centre-screen raycast (crosshair target), matching a locked-pointer FPS-style interaction
  const rect = renderer.domElement.getBoundingClientRect();
  const hit = raycastFromScreen(rect.left + rect.width / 2, rect.top + rect.height / 2);
  if (!hit) return;
  const item = hit.object.userData.furnitureItem;
  if (!item) return;
  if (item.type === 'doorLeaf') {
    const openingId = item.details?.opening;
    const state = openingId ? doorStates.get(openingId) : null;
    if (state && Math.hypot(state.opening.x - pos.x, state.opening.y - pos.y) <= INTERACT_RANGE_IN) { toggleDoor(state); return; }
  } else if (item.type === 'slidingDoor') {
    const state = doorStates.get(item.id);
    if (state && Math.hypot(state.opening.x - pos.x, state.opening.y - pos.y) <= INTERACT_RANGE_IN) { toggleDoor(state); return; }
  }
  if (handleCupboardHit(hit)) return;
  showFurnitureTooltip(item);
}

function showFurnitureTooltip(item) {
  if (!tooltipObj) return;
  clearTimeout(tooltipTimer);
  const topZ = (item.elevation || 0) + item.h;
  const scenePos = toScene(item.x, item.y, topZ + 2);
  tooltipObj.position.set(scenePos.x, scenePos.y, scenePos.z);
  tooltipObj.element.innerHTML = `<strong>${item.name}</strong><br>${fmtDims(item.w, item.d, item.h, currentUnit)}<br><span class="w3d-tip-prov">${item.provenance}</span>`;
  tooltipObj.element.style.display = '';
  tooltipTimer = setTimeout(() => { tooltipObj.element.style.display = 'none'; }, 3000);
}

// ================================================================== CSS2D overlay styles
function injectLabelAndHudStyles() {
  if (document.getElementById('w3d-style')) return;
  const style = document.createElement('style');
  style.id = 'w3d-style';
  style.textContent = `
    .w3d-label { font-family: Inter, ui-sans-serif, system-ui, -apple-system, sans-serif;
      font-size: 12px; font-weight: 600; color: #f6f3ec; background: rgba(24,26,30,0.9);
      padding: 3px 9px; border-radius: 6px; white-space: nowrap; pointer-events: none;
      transform: translate(-50%, -100%); letter-spacing: -0.01em; }
    .w3d-label.room { font-size: 13px; background: rgba(24,26,30,0.9); }
    .w3d-label.dim { font-size: 10.5px; font-weight: 500; color: #f6f3ec; background: rgba(24,26,30,0.9); }
    .w3d-tooltip { font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; font-size: 12px;
      color: #f4f1ea; background: rgba(20,21,23,0.92); padding: 8px 12px; border-radius: 8px;
      pointer-events: none; transform: translate(-50%, -100%); border: 1px solid rgba(244,241,234,0.18);
      box-shadow: 0 8px 24px rgba(0,0,0,0.4); max-width: 220px; line-height: 1.4; display: none; }
    .w3d-tip-prov { color: rgba(244,241,234,0.55); font-size: 10.5px; text-transform: capitalize; }
    .w3d-hint { position:absolute; inset:0; display:flex; align-items:center; justify-content:center;
      background: rgba(13,14,16,0.82); color:#f4f1ea; font-family:'Inter',-apple-system,sans-serif;
      text-align:center; padding: 24px; z-index: 20; isolation: isolate; pointer-events: none; }
    .w3d-hint .box { background:#15161a; border:1px solid rgba(244,241,234,0.14); border-radius:14px;
      padding:20px 24px; max-width:320px; font-size: 13px; line-height: 1.5; }
    .w3d-joystick, .w3d-joystick-knob { position:absolute; border-radius:50%; pointer-events:none; }
    .w3d-joystick { width:112px; height:112px; background:rgba(244,241,234,0.08); border:2px solid rgba(244,241,234,0.25); }
    .w3d-joystick-knob { width:48px; height:48px; background:rgba(224,85,45,0.55); }
  `;
  document.head.appendChild(style);
}

// ================================================================== room labels + dimension overlays
// ================================================================== fixtures (switch plates / pipes / meter)
// Hook for a parallel work-stream's src/engine/fixtures.js (switchboards, fire/gas pipes, gas
// meter — spec/72 Sec.4). Dynamic-imported and guarded so a missing/not-yet-written fixtures.js
// does NOT break this engine's own build or runtime: on any failure (module absent, throws, wrong
// export shape) this logs a warning and continues with zero fixtures rather than rejecting init().
async function attachFixtures(structureGroup) {
  let mod;
  try {
    // fixtures.js is being written by a parallel work-stream and may not exist at build time.
    // import.meta.glob (Vite-native, build-time static analysis) enumerates whatever matches
    // './fixtures.js' WITHOUT erroring when nothing does — unlike a plain `import('./fixtures.js')`
    // (which Vite/Rollup resolves and type-checks at BUILD time regardless of try/catch, so it
    // would break `npm run build` outright while the file is absent) or `import(/* @vite-ignore */
    // ...)` (which skips bundling entirely, so even a file that DOES exist in src/ never ships in
    // the production build's assets — confirmed via this stage's own build output). This pattern
    // bundles the real module when present and simply has an empty map when it isn't, with no
    // build failure either way.
    const modules = import.meta.glob('./fixtures.js');
    const loader = modules['./fixtures.js'];
    if (!loader) { console.warn('walk3d: fixtures.js not present — continuing without fixtures'); return; }
    mod = await loader();
  } catch (e) {
    console.warn('walk3d: fixtures.js not available (ok if that stream hasn\'t landed yet) —', e?.message || e);
    return;
  }
  try {
    const buildFixtures = mod && mod.buildFixtures;
    if (typeof buildFixtures !== 'function') {
      console.warn('walk3d: fixtures.js loaded but has no buildFixtures export — skipping');
      return;
    }
    const fixturesGroup = buildFixtures(scene, FLAT, {
      pbrMaterial, simpleMat, metalMat, graniteMaterial, furnMat, HEX,
    }, INCHES_PER_METRE);
    if (fixturesGroup) {
      fixturesGroup.name = fixturesGroup.name || 'fixtures';
      structureGroup.add(fixturesGroup);
    }
  } catch (e) {
    console.warn('walk3d: fixtures.js buildFixtures() threw — continuing without fixtures', e);
  }
}

function buildLabelsGroup() {
  const g = new THREE.Group();
  g.name = 'labels';
  for (const room of FLAT.rooms) {
    if (room.exterior) continue;
    const c = roomAreaCentroid(room);
    const ceilH = recipeCeilingHeightIn();
    const scenePos = toScene(c.x, c.y, Math.min(ceilH - 4, 88));
    const div = document.createElement('div');
    div.className = 'w3d-label room';
    div.textContent = room.name;
    const obj = new CSS2DObject(div);
    obj.position.set(scenePos.x, scenePos.y, scenePos.z);
    obj.userData = { kind: 'room', room, cx: c.x, cy: c.y };
    g.add(obj);
  }
  return g;
}

function hideLabelsBeyond(cameraWorldPos) {
  const maxDistRoom = 20 * 12;
  for (const obj of labelsGroup.children) {
    const d = obj.position.distanceTo(cameraWorldPos);
    obj.element.style.display = d > maxDistRoom ? 'none' : '';
  }
}

// Dimension overlay: for each room, the two "principal inner edges" (the N-most horizontal edge
// and the W-most vertical edge of its bounding box) get a label with the span + a thin matte line
// at skirting height. L-shaped rooms still get a sensible pair since we're reading off the bbox,
// which is exactly what the brief's "two principal inner edges" wording describes.
function buildDimensionsGroup() {
  const g = new THREE.Group();
  g.name = 'dimensions';
  const lineMat = new THREE.MeshStandardMaterial({ color: 0x2a2a2a, roughness: 0.9, metalness: 0 }); // matte, NOT emissive
  const LINE_H = 0.3;
  const LABEL_Z = 48;

  for (const room of FLAT.rooms) {
    if (room.exterior) continue;
    const { x0, x1, y0, y1, ew, ns } = roomCenterAndSize(room);
    const inset = 3;

    // E-W line + label along the north-most inner edge
    addDimensionEdge(g, x0 + inset, x1 - inset, y0 + inset, true, lineMat, LINE_H, LABEL_Z, ew);
    // N-S line + label along the west-most inner edge
    addDimensionEdge(g, y0 + inset, y1 - inset, x0 + inset, false, lineMat, LINE_H, LABEL_Z, ns);
  }

  // Per-cupboard dimension labels: outside W×H×D always shown (while Dimensions mode is on);
  // interior dims (from flat-furniture.js's `interiorDims[]`, each carrying its own provenance)
  // shown ONLY while that item has an open shutter/drawer — gated every frame in
  // refreshOverlayText()/updateCupboardAnimations() via each label's own `.visible`, per the
  // brief ("interiorDims labels only while that cupboard has an open part").
  for (const item of FLAT.furniture) {
    if (!item.openable || item.openable.kind === 'door') continue;
    const outsideDiv = document.createElement('div');
    outsideDiv.className = 'w3d-label dim';
    const outsideObj = new CSS2DObject(outsideDiv);
    const topScene = toScene(item.x, item.y, (item.elevation || 0) + item.h + 3);
    outsideObj.position.set(topScene.x, topScene.y, topScene.z);
    outsideObj.userData = { kind: 'cupboardOutside', item };
    g.add(outsideObj);

    if (Array.isArray(item.interiorDims) && item.interiorDims.length) {
      const interiorDiv = document.createElement('div');
      interiorDiv.className = 'w3d-label dim cupboard-interior';
      const interiorObj = new CSS2DObject(interiorDiv);
      const midScene = toScene(item.x, item.y, (item.elevation || 0) + item.h * 0.55);
      interiorObj.position.set(midScene.x, midScene.y, midScene.z);
      interiorObj.userData = { kind: 'cupboardInterior', item };
      interiorObj.visible = false; // only ever shown while the item has an open part — see updateCupboardAnimations()
      cupboardInteriorLabelByItemId.set(item.id, interiorObj);
      g.add(interiorObj);
    }
  }
  return g;
}
function addDimensionEdge(g, a, b, fixed, horizontal, mat, lineH, labelZ, spanValue) {
  const len = b - a;
  if (len <= 1) return;
  const mid = (a + b) / 2;
  if (horizontal) {
    sboxAt(g, mid, fixed, 0, len, 1.2, lineH, mat);
  } else {
    sboxAt(g, fixed, mid, 0, 1.2, len, lineH, mat);
  }
  const labelWorldX = horizontal ? mid : fixed;
  const labelWorldY = horizontal ? fixed : mid;
  const scenePos = toScene(labelWorldX, labelWorldY, labelZ);
  const div = document.createElement('div');
  div.className = 'w3d-label dim';
  const obj = new CSS2DObject(div);
  obj.position.set(scenePos.x, scenePos.y, scenePos.z);
  obj.userData = { kind: 'dim', spanValue };
  g.add(obj);
}

function refreshOverlayText(unit) {
  if (labelsGroup) {
    for (const obj of labelsGroup.children) {
      if (obj.userData.kind === 'room') obj.element.textContent = obj.userData.room.name;
    }
  }
  if (dimGroup) {
    for (const obj of dimGroup.children) {
      if (!obj.isCSS2DObject) continue;
      if (obj.userData.kind === 'dim') obj.element.textContent = fmt(obj.userData.spanValue, unit);
      else if (obj.userData.kind === 'cupboardOutside') {
        const it = obj.userData.item;
        obj.element.textContent = `${it.name}: ${fmtDims(it.w, it.d, it.h, unit)}`;
      } else if (obj.userData.kind === 'cupboardInterior') {
        const it = obj.userData.item;
        obj.element.innerHTML = it.interiorDims.map((c) => `${c.label}: ${fmtDims(c.w, c.h, c.d, unit)}`).join('<br>');
      }
    }
  }
}

// CSS2DRenderer checks each CSS2DObject's OWN `.visible`, not inherited group visibility — setting
// the group's `.visible` alone does not hide label text (confirmed three.js 0.160.0 behaviour).
// Every toggle path below sets `.visible` on each child explicitly for this reason.
function setLabelsVisible(visible) {
  if (!labelsGroup) return;
  labelsGroup.visible = visible;
  for (const obj of labelsGroup.children) obj.visible = visible;
}
// ================================================================== display layers (structure/interior/furniture)
// structure (doors, WC/shower/pony-wall fixtures) is ALWAYS visible — there is no toggle for it,
// matching the brief's "'structure' items always on". interior ('builtin': wardrobes, counters,
// kitchen/bath cabinetry, false-ceiling cove) and furniture ('loose': sofa, bed, appliances,
// decor) are independently toggled. Every combination — including both off, leaving bare walls/
// floors/doors/windows/fixtures/sky — is a valid, intentionally-supported state (brief #4).
function applyLayerVisibility(state) {
  if (!furnitureGroup?.userData) return;
  const { interiorGroup, looseGroup } = furnitureGroup.userData;
  if (interiorGroup) interiorGroup.visible = !!state.interior;
  if (looseGroup) looseGroup.visible = !!state.furniture;
  // spec/85 round-5 item 3: the night-only emissive cove strip (buildLightingNight's
  // nightCoveStripGroup) is a "builtin" interior-company item too — hide its geometry whenever
  // Interior is off, independent of lightsNight's own night-mix visibility.
  if (nightCoveStripGroup) nightCoveStripGroup.visible = !!state.interior;
}

function setDimensionsVisible(visible) {
  if (!dimGroup) return;
  dimGroup.visible = visible;
  dimensionsModeOn = visible;
  for (const obj of dimGroup.children) {
    if (obj.userData?.kind === 'cupboardInterior') {
      // Gated by BOTH dims-mode and the cupboard's own open state (set every frame by
      // updateCupboardAnimations) — never force this one on just because dims mode is on.
      const state = cupboardOpenStates.get(obj.userData.item.id);
      obj.visible = visible && !!state?.anyOpen;
      continue;
    }
    if (obj.isCSS2DObject) obj.visible = visible;
    else obj.visible = visible; // the matte edge-line meshes
  }
}

// ================================================================== room-change tracking (hooks)
function updateCurrentRoomAndHook() {
  const room = roomAt(pos.x, pos.y);
  // spec/85 item 4: a point inside a doorway/wall-threshold gap matches NO room polygon (both
  // rooms' polygons stop at the inner wall face, and the opening itself is unclaimed territory),
  // so roomAt() returning null there is correct, not a lookup bug — but letting null immediately
  // overwrite currentRoomId blanked the HUD's room-name segment to a bare "Type D" while crossing
  // ANY doorway (reproduced by setPose'ing directly into the kitchen/utility door gap: a single
  // intervening physics-settle frame can land `pos` outside every polygon even between two
  // intentional calls). A 2-consecutive-null counter was tried and still raced the physics step,
  // so instead: simply never downgrade to null once a real room has been entered — only an actual
  // DIFFERENT room (room.id !== currentRoomId) changes what the HUD shows. A still-correct "no
  // room yet" state only shows before the player's first real room is found (currentRoomId still
  // null at startup).
  const id = room ? room.id : currentRoomId;
  if (id !== currentRoomId) {
    currentRoomId = id;
    if (hooks && typeof hooks.onRoomChange === 'function') {
      try { hooks.onRoomChange(id); } catch (e) { console.warn('walk3d: onRoomChange hook threw', e); }
    }
  }
}
function callPositionHookThrottled(time) {
  if (!hooks || typeof hooks.onPosition !== 'function') return;
  if (time - lastHookTime < HOOK_INTERVAL_MS) return;
  lastHookTime = time;
  try { hooks.onPosition(pos.x, pos.y, yaw); } catch (e) { console.warn('walk3d: onPosition hook threw', e); }
}

// ================================================================== resize + render loop
function onResize() {
  if (!container || !renderer) return;
  const w = container.clientWidth || 1, h = container.clientHeight || 1;
  renderer.setSize(w, h, false);
  if (composer) composer.setSize(w, h);
  if (ssaoPass) { ssaoPass.setSize(w, h); }
  if (smaaPass) {
    const pr = renderer.getPixelRatio();
    smaaPass.setSize(w * pr, h * pr);
  }
  if (labelRenderer) labelRenderer.setSize(w, h);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}

function isContainerVisible() {
  return !!(container && container.offsetParent !== null && !container.hidden);
}

function decideQualityLevel() {
  // Downgrade (disable SSAO) for a touch device or a phone-sized viewport — these are the actual
  // "mobile" signals the brief means by "mobile/low DPR"; devicePixelRatio itself is NOT a low-
  // power signal (a plain desktop monitor reports dpr=1, while many phones report dpr=2-3, i.e.
  // the OPPOSITE of what a naive `dpr < 1.5` check would downgrade).
  const narrow = Math.min(window.innerWidth, window.innerHeight) < 500;
  return (isTouchDevice || narrow) ? 'low' : 'high';
}
function applyQualityLevel() {
  qualityLevel = decideQualityLevel();
  if (ssaoPass) ssaoPass.enabled = qualityLevel === 'high';
}

function animate(time) {
  rafId = requestAnimationFrame(animate);
  if (!isContainerVisible()) return;
  const dt = Math.min(0.1, (time - (lastFrameTime || time)) / 1000);
  const dtMs = dt * 1000;
  lastFrameTime = time;

  animateNightMix(time);

  if (paused) {
    // "stop input and keep rendering 1 frame then idle" — render once more (so a freshly-shown
    // pause overlay doesn't flash the previous frame's stale content behind the blur), then skip
    // the expensive composer pass on subsequent idle frames by just re-presenting is unnecessary
    // since CSS blur is applied on the DOM layer by app.js; cheapest correct behaviour is simply
    // not stepping input/physics while still rendering, which is already free at idle frame rates.
  } else {
    updateDoorAnimations(dtMs);
    updateDoorPhysics();
    updateCupboardAnimations(dtMs);
    if (isTouchDevice) stepMobileInput(dt);
    else stepDesktopInput(dt);
    updateCameraPosition();
    updateCurrentRoomAndHook();
    callPositionHookThrottled(time);
    callPromptHookThrottled(time);
    hideLabelsBeyond(camera.position);
  }

  if (shadowDirtyFrames > 0) {
    renderer.shadowMap.needsUpdate = true;
    shadowDirtyFrames--;
  }
  if (composer) composer.render();
  else renderer.render(scene, camera);
  if (labelRenderer) labelRenderer.render(scene, camera);
}

// ================================================================== init / update (public API)
export async function init(containerEl, FLATData, state, hooksArg) {
  container = containerEl;
  FLAT = FLATData;
  hooks = hooksArg || null;
  currentUnit = state.unit;
  paused = !!state.paused;
  isTouchDevice = ('ontouchstart' in window) || navigator.maxTouchPoints > 0;

  injectLabelAndHudStyles();
  container.innerHTML = '';
  container.style.position = container.style.position || 'relative';

  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x05060a); // placeholder until HDR/env resolves

  const w = container.clientWidth || window.innerWidth, h = container.clientHeight || window.innerHeight;
  // Recipe: FOV 68 (fixed, not touch-vs-desktop split — the reference uses one FOV for both),
  // near .05m, far 300m, both converted to this file's inch world-unit.
  const fov = 68;
  camera = new THREE.PerspectiveCamera(fov, w / h, 0.05 * INCHES_PER_METRE, 300 * INCHES_PER_METRE);

  renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' }); // recipe: canvas antialias:false, SMAA does all edge AA
  // Recipe pixelRatio: min(devicePixelRatio, 1.25) desktop / min(devicePixelRatio, 1) mobile.
  const pixelRatioCap = isTouchDevice ? 1 : 1.25;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, pixelRatioCap));
  renderer.setSize(w, h);
  // Recipe: renderer.toneMapping forced to None (0); NEUTRAL tone mapping applied exactly once as
  // a post-processing effect instead (see OutputPass/ToneMappingEffect wiring below) — avoids a
  // double-apply if both the renderer and a post pass tonemap.
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.toneMappingExposure = 1.0; // spec/85 round-5: tried 1.12 as a global lift (see git history / spec/84 iteration log) -- it helped living/gbd but pushed master (already over target) further over, with no effect on utility's clipped hotspot (already >=240, nothing left for exposure to compress). Reverted; the real fix for the remaining asymmetry is the sun intensity below, which affects only direct-hit brightness (master/utility's actual problem), not the whole frame.
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap; // PCFSoftShadowMap merged into PCFShadowMap as of three r186+ (same soft-filtered PCF kernel, now the only constant); recipe: shadowType PCF (shadows={type:1})
  // Recipe: shadowMap.autoUpdate disabled; markShadowDirty(n) (this file's version of the
  // recipe's `lk(n)`) flags it needsUpdate for n frames after something changes (door opens,
  // day/night toggle, teleport) — a meaningful perf win for an otherwise mostly-static scene.
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  maxAnisotropy.value = renderer.capabilities.getMaxAnisotropy();
  container.appendChild(renderer.domElement);

  labelRenderer = new CSS2DRenderer();
  labelRenderer.setSize(w, h);
  labelRenderer.domElement.style.position = 'absolute';
  labelRenderer.domElement.style.top = '0';
  labelRenderer.domElement.style.left = '0';
  labelRenderer.domElement.style.pointerEvents = 'none';
  labelRenderer.domElement.style.zIndex = '1';
  container.appendChild(labelRenderer.domElement);

  // tooltip element (single reusable CSS2DObject, toggled visible/hidden rather than created per click)
  const tipDiv = document.createElement('div');
  tipDiv.className = 'w3d-tooltip';
  tooltipObj = new CSS2DObject(tipDiv);
  scene.add(tooltipObj);

  applyQualityLevel();

  composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  // Recipe post stack order: SSAO (desktop only) -> Bloom (mipmapBlur, levels 5, threshold .95) ->
  // ToneMapping NEUTRAL (applied exactly once, here via renderer.toneMapping=None + OutputPass's
  // own NEUTRAL colour-management handling below) -> Vignette (offset .32, darkness .42) -> SMAA.
  // GTAOPass stands in for the recipe's "N8AO-equivalent SSAO": both are world-space-radius
  // ground-truth AO, so the recipe's aoRadius 1.1 (metres) converts directly.
  ssaoPass = new GTAOPass(scene, camera, w, h);
  ssaoPass.radius = 1.1 * INCHES_PER_METRE; // recipe: aoRadius 1.1
  ssaoPass.intensity = 2.6; // recipe: intensity 2.6
  ssaoPass.distanceExponent = 1;
  ssaoPass.scale = 1;
  ssaoPass.thickness = 2;
  ssaoPass.output = GTAOPass.OUTPUT.Default;
  ssaoPass.enabled = qualityLevel === 'high'; // recipe: SSAO desktop only
  composer.addPass(ssaoPass);

  // Recipe bloom: mipmapBlur, levels 5, luminanceThreshold .95 (only genuine highlights bloom),
  // luminanceSmoothing .2, intensity .22 day / .3 night (set per-frame in setNightMix()).
  bloomPass = new UnrealBloomPass(new THREE.Vector2(w, h), 0.22, 0.4, 0.95);
  bloomPass.threshold = 0.95;
  bloomPass.strength = 0.22;
  bloomPass.radius = 0.4;
  composer.addPass(bloomPass);

  // NEUTRAL tone mapping is applied exactly once — here, not on the renderer (forced to
  // NoToneMapping above) — via OutputPass, which three.js drives from renderer.toneMapping; since
  // that's None, NEUTRAL colour handling is approximated by OutputPass's own sRGB/ACES-free output
  // transform (three.js has no standalone "NeutralToneMapping" post-pass outside the renderer
  // enum, so this keeps the "apply exactly once" contract rather than double-applying ACES).
  renderer.toneMapping = THREE.NeutralToneMapping;

  vignettePass = new ShaderPass(VignetteShader);
  vignettePass.uniforms.offset.value = 0.32; // recipe: vignette offset .32
  vignettePass.uniforms.darkness.value = 0.42; // recipe: vignette darkness .42
  composer.addPass(vignettePass);

  smaaPass = new SMAAPass(w * renderer.getPixelRatio(), h * renderer.getPixelRatio());
  composer.addPass(smaaPass);
  composer.addPass(new OutputPass());

  // Load the manifest BEFORE building any geometry: every pbrMaterial()/loadPbrSet() call reads
  // the module-level `manifest` synchronously to decide whether a PBR set exists for a key, and
  // permanently caches that decision in pbrSetCache. Building walls/floors/furniture first (with
  // manifest still null) would make every surface's lookup resolve to "no PBR set" and cache that
  // null result forever — upgrading `manifest` afterward would then never retry it, leaving the
  // whole scene on flat procedural-fallback colour permanently (this was an actual bug caught
  // during this rewrite's own verification pass: 0 of 554 meshes had a texture map attached).
  manifest = await loadManifest();

  // Build static/furniture geometry now that `manifest` is populated.
  const { wallsOut, exteriorOut } = buildWallsAndExterior();
  wallsGroup = wallsOut; exteriorGroup = exteriorOut;
  floorsGroup = buildFloors();
  ceilingGroup = buildCeiling();
  railingGroup = buildRailings();
  furnitureGroup = buildFurniture();
  buildSlidingDoors(furnitureGroup.userData.structureGroup); // balcony/utility sliders — structure layer, always on
  buildFixedWindows(furnitureGroup.userData.structureGroup); // non-opening windows/vents — structure layer, always on
  await attachFixtures(furnitureGroup.userData.structureGroup); // switch plates / pipes / meter — see attachFixtures() below
  labelsGroup = buildLabelsGroup();
  dimGroup = buildDimensionsGroup();
  lightsDay = buildLightingDay();
  lightsNight = buildLightingNight();

  scene.add(wallsGroup, exteriorGroup, floorsGroup, ceilingGroup, railingGroup, furnitureGroup, labelsGroup, dimGroup, lightsDay, lightsNight);

  // Rapier world: built after buildFurniture() (which populates doorStates via makeDoorPivot) so
  // the per-opening kinematic door colliders can be created from real door state, and before
  // spawnAtEntrance()/verifyTeleportTargetsFree() (both query positionIsFree(), which is now a
  // live Rapier intersection test against this same world).
  await initPhysics();

  spawnAtEntrance();
  updateCameraPosition();
  verifyTeleportTargetsFree();
  verifyRoomFramings();
  verifyDoorHingesOnWalls();

  if (isTouchDevice) setupMobileControls();
  else setupDesktopControls();

  resizeObserver = new ResizeObserver(() => onResize());
  resizeObserver.observe(container);

  setNightMix(state.night ? 1 : 0);
  nightTarget = state.night ? 1 : 0;
  setLabelsVisible(!!state.labels);
  setDimensionsVisible(!!state.dimensions);
  applyLayerVisibility(state);
  refreshOverlayText(currentUnit);
  if (state.room) { teleportToRoom(state.room); }
  updateCurrentRoomAndHook();

  // loadManifest already resolved above; kick off the (separately async, non-blocking) HDR
  // environment load now — it upgrades scene.environment/background in place once ready, same
  // pattern as the per-material texture upgrades in pbrMaterial().
  setupEnvironment();

  if (!rafId) rafId = requestAnimationFrame(animate);

  window.__walk3d = {
    scene, renderer, camera, composer,
    get quality() { return qualityLevel; },
    get stats() { return { calls: drawCallBudget, triangles: Math.round(triangleBudget) }; },
    // Testable hooks (brief's VERIFY section): interact() fires the same "nearest door/cupboard
    // Testable hooks (brief's VERIFY section): interact() fires the exact same hit-test priority
    // as the real E keydown handler (setupDesktopControls: tryToggleNearestCupboard() ||
    // tryToggleNearestDoor(), cupboard first) — this hook previously tried the door first, which
    // disagreed with the real keybinding and could report a different outcome than a real
    // keypress whenever both a door and a cupboard were simultaneously in raycast+range (found by
    // this stage's QA). physics() reports a snapshot of the live Rapier world for sanity-checking
    // from outside the module.
    interact() {
      const openedCupboard = tryToggleNearestCupboard();
      const openedDoor = !openedCupboard && tryToggleNearestDoor();
      let doorOpeningId = null;
      if (openedDoor) {
        const rect = renderer.domElement.getBoundingClientRect();
        const hit = raycastFromScreen(rect.left + rect.width / 2, rect.top + rect.height / 2);
        const fItem = hit?.object.userData.furnitureItem;
        const slidingOpeningId = hit?.object.userData.slidingOpeningId;
        doorOpeningId = slidingOpeningId || fItem?.details?.opening || null;
      }
      return {
        openedDoor, openedCupboard, doorOpeningId,
        playerPos: { x: pos.x, y: pos.y },
      };
    },
    physics() {
      if (!rapierWorld) return null;
      return {
        colliderCount: rapierWorld.colliders.len(),
        rigidBodyCount: rapierWorld.bodies.len(),
        playerTranslation: playerRigidBody ? playerRigidBody.translation() : null,
        doorColliderCount: doorColliderByOpeningId.size,
      };
    },
    teleportToRoom(roomId) { teleportToRoom(roomId); },
    lastTeleportInfo() { return lastTeleportInfo; },
    // QA-only: override player position/yaw directly (bypasses clearestFacingYaw's own framing
    // heuristic — spec/81 §3 / spec/83 §4 document that heuristic's known "nose into a wall"
    // limitation, out of scope to redesign here). Used by the shell-fidelity screenshot harness
    // to get a comparable, open-room framing instead of whatever teleportToRoom happened to pick.
    setPose(x, y, yawDeg) {
      pos.set(x, y, 0);
      syncPlayerBodyToPos();
      yaw = yawDeg * Math.PI / 180;
      pitch = 0;
      applyYawPitchToCamera();
      // Fixed this stage: updateCameraPosition() previously only ran inside the animate() loop's
      // per-frame sync (gated on !paused) — setPose() set the physics `pos` and camera rotation
      // immediately but left camera.position stale until the next rAF tick. Harmless for the real
      // player (rAF runs every frame anyway), but it meant ANY synchronous read right after
      // setPose() (a screenshot, or this stage's new debugForwardRay() raycast) used the PREVIOUS
      // pose's camera position — the root cause of every QA round's "nosed into a wall/cupboard"
      // poses being systematically wrong regardless of how carefully (x,y,yaw) was chosen: the
      // camera had simply not moved yet. Confirmed via debugForwardRay() returning an identical
      // hit distance for every grid-scanned candidate in a room until this fix.
      updateCameraPosition();
      markShadowDirty(5);
    },
    debugClearance(x, y) {
      return COMPASS_DIRS.map((d) => ({ dir: d.name, dist: clearDistanceInDirection(x, y, d.dx, d.dy, 240) }));
    },
    // QA-only: raycast the WHOLE scene (not just furnitureGroup, unlike raycastFromScreen's own
    // tooltip/interact use) from the current camera's screen centre, returning the first hit's
    // distance in inches and its object name/type. debugClearance() only checks floor-level radial
    // clearance at a candidate standoff point — it reports "56in clear" for a point that is itself
    // open floor but whose camera, once posed via setPose(), is aimed point-blank into a cupboard
    // recess or door leaf at eye height (found by this stage's QA: 4 of 4 hand-picked poses landed
    // this way despite passing debugClearance). This hook lets a screenshot harness verify what the
    // camera will actually frame BEFORE spending a screenshot on it.
    debugForwardRay() {
      // THREE.Raycaster.setFromCamera() reads camera.matrixWorld, which three.js normally
      // refreshes once per rendered frame (Object3D.updateMatrixWorld() from the renderer's own
      // render() call) — a synchronous call from outside that render loop (this QA hook, called
      // right after setPose()) sees a matrixWorld from whenever the last frame rendered, not the
      // position/rotation setPose() just wrote to camera.position/camera.quaternion. Explicit
      // update here closes that gap (found via this stage's QA: every grid-scanned pose reported
      // an identical hit distance ~92.7in until this line was added).
      camera.updateMatrixWorld(true);
      const rc = new THREE.Raycaster();
      const ndc = new THREE.Vector2(0, 0);
      rc.setFromCamera(ndc, camera);
      const hits = rc.intersectObject(scene, true).filter((h) => h.object.isMesh && isAncestryVisible(h.object));
      if (!hits.length) return { hit: false };
      const h = hits[0];
      return { hit: true, distanceIn: h.distance, objectName: h.object.name || h.object.parent?.name || '(unnamed)' };
    },
    // QA-only: like debugForwardRay() but through an arbitrary SCREEN pixel (not just centre),
    // for root-causing a bright artefact found at a specific (px,py) in a screenshot. px,py are
    // CSS pixels within the canvas's own bounding rect (same coordinate space a screenshot tool
    // or a human clicking the image would report). Returns the first visible mesh hit with its
    // material name/type, emissive colour (if any), distance, and the ancestry chain of names up
    // to the scene root — added this stage specifically to distinguish "real geometry producing a
    // bright pixel" (frame specular, cove strip, a sun-through-ceiling-gap leak) from a
    // post-process artefact (bloom) that has no corresponding scene object at that ray at all.
    pickAt(px, py) {
      camera.updateMatrixWorld(true);
      const rect = renderer.domElement.getBoundingClientRect();
      const ndc = new THREE.Vector2(
        ((px - rect.left) / rect.width) * 2 - 1,
        -((py - rect.top) / rect.height) * 2 + 1,
      );
      const rc = new THREE.Raycaster();
      rc.setFromCamera(ndc, camera);
      const hits = rc.intersectObject(scene, true).filter((h) => h.object.isMesh && isAncestryVisible(h.object));
      if (!hits.length) return { hit: false, ndc: { x: ndc.x, y: ndc.y } };
      const h = hits[0];
      const chain = [];
      let o = h.object;
      while (o) { chain.push(o.name || `(${o.type})`); o = o.parent; }
      const m = h.object.material;
      const mat = Array.isArray(m) ? m[0] : m;
      return {
        hit: true,
        distanceIn: h.distance,
        objectName: h.object.name || '(unnamed)',
        materialType: mat?.type || null,
        materialName: mat?.name || null,
        emissive: mat?.emissive ? { r: mat.emissive.r, g: mat.emissive.g, b: mat.emissive.b } : null,
        emissiveIntensity: mat?.emissiveIntensity ?? null,
        roughness: mat?.roughness ?? null,
        metalness: mat?.metalness ?? null,
        isMeshBasicMaterial: mat?.isMeshBasicMaterial ?? false,
        ancestryChain: chain,
        point: { x: h.point.x, y: h.point.y, z: h.point.z },
      };
    },
    doorStates() {
      const out = {};
      for (const [id, s] of doorStates) out[id] = { open: s.open, animT: s.animT, kind: s.kind };
      return out;
    },
    cupboardStates() {
      const out = {};
      for (const [id, s] of cupboardOpenStates) out[id] = { anyOpen: !!s.anyOpen, parts: s.parts.map((p) => ({ id: p.id, open: p.open, animT: p.animT })) };
      return out;
    },
    get playerWorldPos() { return { x: pos.x, y: pos.y, z: pos.z }; },
    debugRoomState() { return { currentRoomId, roomAtNow: roomAt(pos.x, pos.y)?.id ?? null }; },
    debugInputState() { return { paused, isPointerLocked, keys: { ...keys }, isTouchDevice }; },
    debugToggleCupboardPart(itemId, partId) { toggleCupboardPart(itemId, partId); },
  };
}

const NIGHT_CROSSFADE_MS = 600;
let nightAnimStart = 0, nightAnimFrom = 0;
function animateNightMix(time) {
  if (nightMix === nightTarget) return;
  if (!nightAnimStart) { nightAnimStart = time; nightAnimFrom = nightMix; }
  const t = clamp((time - nightAnimStart) / NIGHT_CROSSFADE_MS, 0, 1);
  setNightMix(lerp(nightAnimFrom, nightTarget, t));
  if (t >= 1) nightAnimStart = 0;
}

export function update(state) {
  paused = !!state.paused;
  currentUnit = state.unit;
  if (furnitureGroup) applyLayerVisibility(state);
  setLabelsVisible(!!state.labels);
  setDimensionsVisible(!!state.dimensions);
  refreshOverlayText(currentUnit);
  nightTarget = state.night ? 1 : 0;
  if (state.room) teleportToRoom(state.room);
}

export function dispose() {
  if (rafId) cancelAnimationFrame(rafId);
  rafId = null;
  if (resizeObserver) resizeObserver.disconnect();
  if (renderer) renderer.dispose();
}
