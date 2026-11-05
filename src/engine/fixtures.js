// fixtures.js — switchboard plates, knobs, fire/gas pipe runs, metal clamp straps, gas meter box,
// and pipe-wall holes for the Type 3D clone (spec/72 §4, spec/73-fixtures-type3d.json/.md).
//
// Consumed by scene.js's attachFixtures() hook as:
//   buildFixtures(scene, FLAT, { pbrMaterial, simpleMat, metalMat, graniteMaterial, furnMat, HEX }, INCHES_PER_METRE)
// scene.js passes INCHES_PER_METRE (inches per metre, i.e. 39.3701), NOT a metres-per-inch
// fraction — see scene.js's own call site and spec/72 §1's `inches = px/69*39.3701` convention.
// Returns a THREE.Group (or null) added under the 'structure' layer by the caller.
//
// Coordinate convention (matches scene.js's toScene(), re-derived here since fixtures.js has no
// access to scene.js's internals): world is INCHES, x = east, y = south, z = up. Scene units = 1
// inch. scene.X = world.x, scene.Y = world.z (up), scene.Z = -world.y. We work in world inches
// throughout and convert to scene space only when positioning the final meshes/groups.
//
// Geometry constants are the spec/72 §4 / spec/73 §7 bundle literals, converted metres->inches via
// inchesPerMetre so the module system (YP=0.025m unit) lines up with our own inch-scale geometry.

import * as THREE from 'three';
// Vite supports a direct JSON import (parsed at build time into a plain object) — no wrapper
// module needed; spec/73-fixtures-type3d.json is the fixtures-data stage's extraction output.
import FIXTURES_DATA from '../../spec/73-fixtures-type3d.json';

const DARK = 0x3a3a3a;
const PLATE = 0xf4f3ef;
const MODULE = 0xe4e2dc;
const METAL = 0xd9d8d3;
const METER_BLUE = 0x2f6db3;
const GAS_YELLOW = 0xe9b51f;
const FIRE_ORANGE = 0xe2672a;

// Compass facing -> outward normal in world (x east, y south) and the in-plane "along" axis.
const FACING_NORMAL = {
  N: [0, -1], S: [0, 1], E: [1, 0], W: [-1, 0],
};

export function buildFixtures(scene, FLAT, materials, inchesPerMetre) {
  const { metalMat, simpleMat } = materials;
  const toIn = (m) => m * inchesPerMetre;

  const group = new THREE.Group();
  group.name = 'fixtures';

  const darkMat = simpleMat(DARK, { roughness: 0.6, metalness: 0.1 });
  const plateMat = simpleMat(PLATE, { roughness: 0.55, metalness: 0.05 });
  const moduleMat = simpleMat(MODULE, { roughness: 0.5, metalness: 0.08 });
  const clampMat = metalMat(METAL, { roughness: 0.5, metalness: 0.2 });
  const meterMat = simpleMat(METER_BLUE, { roughness: 0.45, metalness: 0.15 });
  const gasMat = simpleMat(GAS_YELLOW, { roughness: 0.4, metalness: 0.1 });
  const fireMat = simpleMat(FIRE_ORANGE, { roughness: 0.4, metalness: 0.1 });

  const wallIndex = buildWallIndex(FLAT.walls);
  let meshCount = 0;
  const countMeshes = (obj) => obj.traverse((o) => { if (o.isMesh) meshCount++; });

  for (const fixture of FIXTURES_DATA.fixtures) {
    const anchor = resolveAnchor(fixture, wallIndex);
    if (!anchor) continue;
    let obj = null;
    switch (fixture.kind) {
      case 'switchplate':
        obj = buildSwitchplate(fixture, anchor, toIn, { plateMat, moduleMat, darkMat, clampMat });
        break;
      case 'knob':
        obj = buildKnob(fixture, anchor, toIn, clampMat);
        break;
      case 'meter':
        obj = buildMeterBox(fixture, anchor, toIn, { meterMat, clampMat, darkMat });
        break;
      case 'hole':
        obj = buildHole(fixture, anchor, toIn, darkMat);
        break;
      case 'clamp':
        obj = buildClampPair(fixture, anchor, toIn, clampMat);
        break;
      default:
        break;
    }
    if (obj) { applyShadowFlags(obj); countMeshes(obj); group.add(obj); }
  }

  const pipesGroup = buildPipes(FIXTURES_DATA.pipes, toIn, { gasMat, fireMat, clampMat });
  applyShadowFlags(pipesGroup);
  countMeshes(pipesGroup);
  group.add(pipesGroup);

  group.userData.fixtureMeshCount = meshCount;
  return group;
}

// ---------------------------------------------------------------- world <-> scene
function toScene(x, y, z) { return new THREE.Vector3(x, z, -y); }

function applyShadowFlags(obj) {
  obj.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
}

// ---------------------------------------------------------------- wall resolution
// Index FLAT.walls by room id, split into horizontal (y0===y1 span, N/S-facing) and vertical
// (x0===x1 span, E/W-facing) so a fixture's own room + facing can prefer a matching-orientation
// wall, matching spec/73 §5's resolution rule (same-room, orientation match, else nearest).
function buildWallIndex(walls) {
  const byRoom = new Map();
  for (const w of walls) {
    const horizontal = Math.abs(w.y1 - w.y0) <= Math.abs(w.x1 - w.x0);
    for (const roomId of w.rooms) {
      if (!byRoom.has(roomId)) byRoom.set(roomId, []);
      byRoom.get(roomId).push({ ...w, horizontal });
    }
  }
  return byRoom;
}

// Resolve a fixture's (x_in,y_in,z_in,facing) to a wall face: project the anchor onto the nearest
// wall of the fixture's own room whose orientation matches its facing, falling back to any wall of
// that room, then any wall at all. Returns { x, y, z, nx, ny, wall } in world inches, where (x,y)
// is the point ON the wall FACE (so plates/knobs sit flush rather than floating mid-room, per
// spec/73 §6's own recommendation to re-anchor visually rather than trust the raw offset), z is
// kept as authored (height is high-confidence; only the in-plane position is uncertain), and
// (nx,ny) is the wall's outward normal at that face (falls back to the fixture's own stored facing
// if the matched wall has no clean axis-aligned normal).
function resolveAnchor(fixture, wallIndex) {
  const o = fixture.ours;
  if (!o) return null;
  const [fnx, fny] = FACING_NORMAL[o.facing] || [0, -1];
  const wantHorizontal = o.facing === 'N' || o.facing === 'S';
  const candidates = wallIndex.get(fixture.room) || [];
  let best = null, bestScore = Infinity;
  for (const w of candidates) {
    const orientMatch = w.horizontal === wantHorizontal;
    const d = pointToWallDistance(o.x_in, o.y_in, w);
    const score = d + (orientMatch ? 0 : 1000); // orientation match strongly preferred, else nearest
    if (score < bestScore) { bestScore = score; best = w; }
  }
  if (!best) {
    // fall back to nearest wall of ANY room (still better than leaving the fixture unplaced)
    for (const list of wallIndex.values()) {
      for (const w of list) {
        const d = pointToWallDistance(o.x_in, o.y_in, w);
        if (d < bestScore) { bestScore = d; best = w; }
      }
    }
  }
  if (!best) return null;

  const projected = projectOntoWallFace(o.x_in, o.y_in, best, fnx, fny);
  return {
    x: projected.x, y: projected.y, z: o.z_in,
    nx: projected.nx, ny: projected.ny,
    w_in: o.w_in, h_in: o.h_in, facing: o.facing, wall: best,
  };
}

function pointToWallDistance(x, y, w) {
  const cx = (w.x0 + w.x1) / 2, cy = (w.y0 + w.y1) / 2;
  if (w.horizontal) {
    const clampedX = Math.max(Math.min(w.x0, w.x1), Math.min(Math.max(w.x0, w.x1), x));
    return Math.hypot(x - clampedX, y - cy);
  }
  const clampedY = Math.max(Math.min(w.y0, w.y1), Math.min(Math.max(w.y0, w.y1), y));
  return Math.hypot(x - cx, y - clampedY);
}

// Project (x,y) onto the given wall's face on the side the fixture's own stored facing points to
// (so a fixture facing "N" lands on the wall's north-facing surface), clamped to the wall's span.
function projectOntoWallFace(x, y, w, fnx, fny) {
  if (w.horizontal) {
    const lo = Math.min(w.x0, w.x1), hi = Math.max(w.x0, w.x1);
    const px = Math.max(lo + 0.5, Math.min(hi - 0.5, x));
    const faceY = fny < 0 ? Math.min(w.y0, w.y1) : Math.max(w.y0, w.y1);
    return { x: px, y: faceY, nx: 0, ny: fny || -1 };
  }
  const lo = Math.min(w.y0, w.y1), hi = Math.max(w.y0, w.y1);
  const py = Math.max(lo + 0.5, Math.min(hi - 0.5, y));
  const faceX = fnx < 0 ? Math.min(w.x0, w.x1) : Math.max(w.x0, w.x1);
  return { x: faceX, y: py, nx: fnx || -1, ny: 0 };
}

// Local frame on the wall face: "along" unit vector (horizontal travel along the face, screen-ish
// convention) and the face normal, both in world (x,y). Used to lay out side-by-side modules and
// to orient a plate/box flush against the wall (face normal = local +Z, along = local +X).
function wallLocalBasis(nx, ny) {
  // along = normal rotated 90° so modules lay out left-to-right when viewed from in front of the
  // wall (facing into the normal direction).
  const alongX = -ny, alongY = nx;
  return { alongX, alongY };
}

function yawFromNormal(nx, ny) {
  // Scene +Z (toScene) = -world.y, scene +X = world.x. A flat plate's face should look along
  // (nx,ny) in world space => scene look dir = (nx, -ny). atan2 gives the Y-rotation to apply to a
  // mesh whose default orientation faces scene +Z.
  return Math.atan2(nx, -ny);
}

// ---------------------------------------------------------------- switchboard plates
// Module geometry per spec/73 §7 (verbatim bundle constants, converted m->in via toIn).
const MODULE_COUNTS = { switch: 1, dimmer: 1, tv: 1, data: 1, knob: 2, grille: 2, socket: 2 };

function buildSwitchplate(fixture, anchor, toIn, mats) {
  const modules = (fixture.ref && fixture.ref.modules) || ['switch'];
  const unitIn = toIn(0.025);
  const bezelIn = toIn(0.01);
  const g = new THREE.Group();
  g.name = `switchplate_${fixture.id}`;

  const totalUnits = modules.reduce((s, t) => s + (MODULE_COUNTS[t] || 1), 0);
  const plateW = Math.max(anchor.w_in || totalUnits * unitIn, totalUnits * unitIn);
  const plateH = Math.max(anchor.h_in || toIn(0.1), toIn(0.1));
  const plateDepth = toIn(0.012);

  const plate = new THREE.Mesh(new THREE.BoxGeometry(plateW, plateH, plateDepth), mats.plateMat);
  g.add(plate);

  // lay modules left-to-right across the plate width, each sized to its own unit count
  let cursor = -plateW / 2 + bezelIn;
  for (const type of modules) {
    const units = MODULE_COUNTS[type] || 1;
    const w = units * unitIn - bezelIn * 0.4;
    const cx = cursor + w / 2;
    buildModule(g, type, cx, 0, plateDepth / 2, w, plateH - bezelIn * 2, toIn, mats);
    cursor += units * unitIn;
  }

  placeFlushOnWall(g, anchor);
  return g;
}

function buildModule(parent, type, cx, cy, frontZ, w, h, toIn, mats) {
  switch (type) {
    case 'switch': {
      const rocker = new THREE.Mesh(new THREE.BoxGeometry(w * 0.6, h * 0.5, toIn(0.004)), mats.moduleMat);
      rocker.position.set(cx, cy, frontZ);
      parent.add(rocker);
      break;
    }
    case 'dimmer': {
      const knob = new THREE.Mesh(new THREE.CylinderGeometry(toIn(0.012), toIn(0.012), toIn(0.008), 16), mats.darkMat);
      knob.rotation.x = Math.PI / 2;
      knob.position.set(cx, cy, frontZ + toIn(0.004));
      parent.add(knob);
      break;
    }
    case 'tv': {
      const hole = new THREE.Mesh(new THREE.CylinderGeometry(toIn(0.005), toIn(0.005), toIn(0.006), 12), mats.darkMat);
      hole.rotation.x = Math.PI / 2;
      hole.position.set(cx, cy, frontZ);
      parent.add(hole);
      break;
    }
    case 'data': {
      const slot = new THREE.Mesh(new THREE.BoxGeometry(w * 0.4, h * 0.25, toIn(0.004)), mats.darkMat);
      slot.position.set(cx, cy, frontZ);
      parent.add(slot);
      break;
    }
    case 'knob': {
      const knob = new THREE.Mesh(new THREE.CylinderGeometry(toIn(0.012), toIn(0.012), toIn(0.016), 16), mats.darkMat);
      knob.rotation.x = Math.PI / 2;
      knob.position.set(cx, cy, frontZ + toIn(0.006));
      parent.add(knob);
      break;
    }
    case 'grille': {
      // 5 horizontal slots, 0.02m wide x 0.003m tall, stepped 0.008m apart (spec/73 §7).
      const slotW = toIn(0.02), slotH = toIn(0.003), step = toIn(0.008);
      for (let i = 0; i < 5; i++) {
        const slot = new THREE.Mesh(new THREE.BoxGeometry(Math.min(w * 0.7, slotW), slotH, toIn(0.003)), mats.darkMat);
        slot.position.set(cx, cy + (i - 2) * step, frontZ);
        parent.add(slot);
      }
      break;
    }
    case 'socket': {
      // 3 round pin holes: 1 top (r 0.0045m), 2 bottom (r 0.0035m) offset +-0.011m (spec/73 §7).
      const rTop = toIn(0.0045), rBot = toIn(0.0035), off = toIn(0.011);
      const top = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rTop, toIn(0.006), 12), mats.darkMat);
      top.rotation.x = Math.PI / 2;
      top.position.set(cx, cy + off * 0.6, frontZ);
      parent.add(top);
      for (const sx of [-1, 1]) {
        const bot = new THREE.Mesh(new THREE.CylinderGeometry(rBot, rBot, toIn(0.006), 12), mats.darkMat);
        bot.rotation.x = Math.PI / 2;
        bot.position.set(cx + sx * off, cy - off * 0.5, frontZ);
        parent.add(bot);
      }
      break;
    }
    default:
      break;
  }
}

// ---------------------------------------------------------------- knob-only fittings
function buildKnob(fixture, anchor, toIn, mat) {
  const r = toIn(0.012);
  const h = toIn(0.016);
  const g = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 16), mat);
  g.rotation.x = Math.PI / 2;
  placeFlushOnWall(g, anchor, h / 2);
  return g;
}

// ---------------------------------------------------------------- gas meter box
function buildMeterBox(fixture, anchor, toIn, mats) {
  const w = anchor.w_in || toIn(0.61);
  const h = anchor.h_in || toIn(1.1);
  const depth = toIn(0.12);
  const g = new THREE.Group();
  g.name = `meter_${fixture.id}`;
  const box = new THREE.Mesh(new THREE.BoxGeometry(w, h, depth), mats.meterMat);
  g.add(box);
  // 6 horizontal rib bands
  for (let i = 0; i < 6; i++) {
    const ribY = -h / 2 + (h / 7) * (i + 1);
    const rib = new THREE.Mesh(new THREE.BoxGeometry(w * 0.94, toIn(0.015), depth * 0.5), mats.clampMat);
    rib.position.set(0, ribY, depth / 4);
    g.add(rib);
  }
  // bezel trim
  const trim = new THREE.Mesh(new THREE.BoxGeometry(w + toIn(0.02), h + toIn(0.02), toIn(0.01)), mats.darkMat);
  trim.position.set(0, 0, -depth / 2 - toIn(0.005));
  g.add(trim);
  placeFlushOnWall(g, anchor, depth / 2);
  return g;
}

// ---------------------------------------------------------------- pipe-wall holes
function buildHole(fixture, anchor, toIn, darkMat) {
  const r = (anchor.w_in || toIn(0.07)) / 2;
  const g = new THREE.Mesh(new THREE.CylinderGeometry(r, r, toIn(0.04), 16), darkMat);
  g.rotation.x = Math.PI / 2;
  placeFlushOnWall(g, anchor, toIn(0.02));
  return g;
}

// ---------------------------------------------------------------- metal clamp/strap pairs
// A clamp entry's w_in/h_in spans the strap run, not a single plate — render as 2 strap bands
// (top/bottom of the span) wrapping an implied pipe centred on the fixture's anchor, per spec/73
// §4's "vertical metal pipe straps at 3 heights" / "2x metal clamp bands" description. Two bands
// (not 3) is a deliberate approximation: the JSON records one clamp *pair* per id, matching the
// "10 metal clamp/strap pairs" count in spec/73 §3.
function buildClampPair(fixture, anchor, toIn, mat) {
  const span = anchor.h_in || toIn(0.3);
  const strapW = Math.max(anchor.w_in || toIn(0.08), toIn(0.06));
  const strapH = toIn(0.02);
  const strapDepth = toIn(0.03);
  const g = new THREE.Group();
  g.name = `clamp_${fixture.id}`;
  for (const dz of [-span / 2 + strapH, span / 2 - strapH]) {
    const strap = new THREE.Mesh(new THREE.BoxGeometry(strapW, strapH, strapDepth), mat);
    strap.position.set(0, dz, 0);
    g.add(strap);
  }
  placeFlushOnWall(g, anchor, strapDepth / 2);
  return g;
}

// Orient+position a local-space object (built with local +Z = outward face normal, local X =
// along-wall, local Y = up) onto the wall anchor in scene space, offset outward by `standoff`
// inches (defaults to a thin plate's half-depth so nothing z-fights the wall).
function placeFlushOnWall(obj, anchor, standoff = 0.5) {
  const yaw = yawFromNormal(anchor.nx, anchor.ny);
  obj.rotation.y = yaw;
  const sx = anchor.x + anchor.nx * standoff;
  const sy = anchor.y + anchor.ny * standoff;
  const scenePos = toScene(sx, sy, anchor.z);
  obj.position.copy(scenePos);
}

// ---------------------------------------------------------------- pipes (fire/gas)
// TubeGeometry along each segment's points_our polyline; a degenerate (zero-length) segment is
// rendered as a small sphere "elbow joint" instead, matching pipeType:'elbow' entries whose two
// points coincide (quarter-torus elbows are approximated by a sphere knuckle — visually
// equivalent at this pipe radius and far simpler than a true parametrized torus per segment).
function buildPipes(pipes, toIn, mats) {
  const g = new THREE.Group();
  g.name = 'pipes';
  for (const pipe of pipes) {
    const pts = (pipe.points_our || []).map((p) => toScene(p.x_in, p.y_in, p.z_in));
    if (pts.length < 2) continue;
    const mat = pipe.colour === 'orange' ? mats.fireMat : mats.gasMat;
    const radius = toIn(pipe.radius_m || (pipe.colour === 'orange' ? 0.025 : 0.012));
    const dist = pts[0].distanceTo(pts[1]);
    if (dist < 0.25) {
      // degenerate run / elbow marker -> knuckle sphere
      const joint = new THREE.Mesh(new THREE.SphereGeometry(radius * 1.15, 12, 12), mat);
      joint.position.copy(pts[0]);
      g.add(joint);
      continue;
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const tubularSegments = Math.max(4, Math.round(dist / 6));
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, tubularSegments, radius, 10, false), mat);
    g.add(tube);
    // end caps so open tube ends don't show a hollow interior at elbows/drops
    for (const p of [pts[0], pts[pts.length - 1]]) {
      const cap = new THREE.Mesh(new THREE.SphereGeometry(radius, 10, 10), mat);
      cap.position.copy(p);
      g.add(cap);
    }
  }
  return g;
}
