// node tools/check-data.mjs — verifies dims > 0, furniture inside its room polygon, wall/opening sanity.
import { FLAT } from '../src/data/flat-data.js';
const f = FLAT, pip = f.helpers.pointInPoly;
console.log('rooms', f.rooms.length, 'walls', f.walls.length, 'openings', f.openings.length, 'furniture', f.furniture.length);
let bad = 0;
const MAX_TOL = 0.3;
const VALID_LAYERS = new Set(['structure', 'builtin', 'loose']);
for (const it of f.furniture) {
  if (!(it.w > 0 && it.d > 0 && it.h > 0)) { console.log('BAD DIMS', it.id, it.w, it.d, it.h); bad++; }
  if (!VALID_LAYERS.has(it.layer)) { console.log('BAD LAYER', it.id, it.layer); bad++; }
  const room = f.rooms.find(r => r.id === it.room);
  if (!room) { console.log('NO ROOM', it.id, it.room); bad++; continue; }
  const [x0, y0, x1, y1] = it.bbox;
  // Shrink the test corners inward by TOL so items flush against a wall still land just inside the
  // polygon face. TOL must never exceed half the item's own footprint on that axis — a thin
  // wall-mounted item (mirror/wallpaper panel/dado, depth ~0.2") would otherwise have its shrunk
  // corner pushed THROUGH the item and out the far side, failing a perfectly valid flush placement.
  const tolX = Math.min(MAX_TOL, Math.max(0, (x1 - x0) / 2 - 0.01));
  const tolY = Math.min(MAX_TOL, Math.max(0, (y1 - y0) / 2 - 0.01));
  const pts = [[x0 + tolX, y0 + tolY], [x1 - tolX, y0 + tolY], [x1 - tolX, y1 - tolY], [x0 + tolX, y1 - tolY]];
  const out = pts.filter(([x, y]) => !pip(x, y, room.polygon));
  if (out.length && !it.spansOpening) { console.log('OUTSIDE', it.id, 'room', it.room, 'corners outside:', JSON.stringify(out)); bad++; }
}
// openings must sit on an actual wall segment (collinear with one of its ends, inside its run).
// A wall record is a thin rectangle (thickness along one axis), not a zero-width line, so classify
// each wall by its LONGER span rather than testing either span against a small absolute tolerance
// (a vertical wall's x0/x1 already differ by the wall thickness, 6-9", which a tight tolerance would
// wrongly read as "not vertical").
const WTOL = 0.75;
for (const op of f.openings) {
  const half = op.width / 2;
  const [ox0, oy0, ox1, oy1] = op.axis === 'x'
    ? [op.x - half, op.y, op.x + half, op.y]
    : [op.x, op.y - half, op.x, op.y + half];
  const onWall = f.walls.some(w => {
    const dx = Math.abs(w.x1 - w.x0), dy = Math.abs(w.y1 - w.y0);
    const vertical = dy >= dx; // wall's long axis is N-S (it runs along y)
    if (op.axis === 'x') {
      // opening runs along x => it is a span of x at fixed y => sits in a HORIZONTAL wall
      if (vertical) return false;
      if (oy0 < Math.min(w.y0, w.y1) - WTOL || oy0 > Math.max(w.y0, w.y1) + WTOL) return false;
      return ox0 >= Math.min(w.x0, w.x1) - WTOL && ox1 <= Math.max(w.x0, w.x1) + WTOL;
    } else {
      // opening runs along y => it is a span of y at fixed x => sits in a VERTICAL wall
      if (!vertical) return false;
      if (ox0 < Math.min(w.x0, w.x1) - WTOL || ox0 > Math.max(w.x0, w.x1) + WTOL) return false;
      return oy0 >= Math.min(w.y0, w.y1) - WTOL && oy1 <= Math.max(w.y0, w.y1) + WTOL;
    }
  });
  const [i, j] = op.rooms.map((id) => f.rooms.find((r) => r.id === id)?.polygon), on = (p) => p?.some(([x, y], n) => { const [u, v] = p[(n + 1) % p.length]; return op.axis === 'x' ? y === v && Math.abs(y - op.y) < 0.01 : x === u && Math.abs(x - op.x) < 0.01; });
  if (!onWall && !(op.type === 'opening' && on(i) && on(j))) { /* rooms that open straight into each other have no wall */ console.log('OPENING NOT ON WALL', op.id, 'axis', op.axis, 'at', op.x, op.y, 'width', op.width); bad++; }
}
// room areas
let total = 0;
for (const r of f.rooms) {
  const p = r.polygon; let a = 0;
  for (let i = 0; i < p.length; i++) { const [x1, y1] = p[i], [x2, y2] = p[(i + 1) % p.length]; a += x1 * y2 - x2 * y1; }
  a = Math.abs(a) / 2 / 144; total += r.exterior ? 0 : a;
  console.log(r.id.padEnd(10), a.toFixed(1).padStart(7), 'sqft', r.provenance);
}
console.log('total inner floor area (excl. duct/ledge):', total.toFixed(0), 'sqft; brochure carpet 1289');
console.log('exterior walls', f.walls.filter(w => w.exterior).length, 'interior', f.walls.filter(w => !w.exterior).length);
const byProv = {}; f.furniture.forEach(i => byProv[i.provenance] = (byProv[i.provenance] || 0) + 1); console.log('furniture provenance', byProv);
const byLayer = {}; f.furniture.forEach(i => byLayer[i.layer] = (byLayer[i.layer] || 0) + 1); console.log('furniture layer', byLayer);
console.log('rooms with openToSky:', f.rooms.filter(r => r.openToSky).map(r => r.id));
console.log('exterior walls with exteriorFace:', f.walls.filter(w => w.exterior && w.exteriorFace).length, 'of', f.walls.filter(w => w.exterior).length);
// ---- layout checks on the real 3D model
const { buildHome } = await import('../src/engine/build/index.js'); const { toScene, yawFacing } = await import('../src/engine/coords.js'); const { VIEWS } = await import('../src/engine/views.js');
const fail = (...a) => { console.log(...a); bad++; };
{ // handedness: facing east (+x plan), the right hand must point south (+y plan)
  const yaw = yawFacing(1, 0), right = [Math.cos(yaw), -Math.sin(yaw)], s = toScene(0, 1), e = toScene(1, 0), fwd = [-Math.sin(yaw), -Math.cos(yaw)];
  if (!(right[0] * s[0] + right[1] * s[2] > 0 && fwd[0] * e[0] + fwd[1] * e[2] > 0)) fail('MIRRORED: right hand does not point south when facing east'); else console.log('handedness ok'); }
const H = f.meta.ceilingHeight.value, over = (a, b) => Math.min(a[2], b[2]) - Math.max(a[0], b[0]) > 0.4 && Math.min(a[3], b[3]) - Math.max(a[1], b[1]) > 0.4;
for (const it of f.furniture) if (it.elevation + it.h > H + 0.1) fail('ABOVE CEILING', it.id);
for (const o of f.openings.filter((q) => q.type === 'door')) { // leaf swing (quarter disc sampled) and the doorway itself stay clear
  const vert = o.axis === 'y', half = o.width / 2, s = o.hinge === 'N' || o.hinge === 'W' ? -1 : 1, r = f.rooms.find((q) => q.id === o.swingInto), hx = vert ? o.x : o.x + s * half, hy = vert ? o.y + s * half : o.y, cen = r.polygon.reduce((a, p) => [a[0] + p[0] / r.polygon.length, a[1] + p[1] / r.polygon.length], [0, 0]);
  const inward = [1, -1].find((q) => pip(vert ? o.x + q * 8 : o.x, vert ? o.y : o.y + q * 8, r.polygon)); if (!inward) { fail('DOOR SWING ROOM', o.id); continue; }
  for (const it of f.furniture) { if (it.elevation > 80 || it.h < 1 || it.type === 'rug') continue; const b = it.bbox; let hit = false; for (let a = 0.12; a <= 1.5; a += 0.1) for (let l = 3; l < o.width - 2; l += 2) { const al = -s * Math.cos(a) * l, dp = inward * (3 + Math.sin(a) * l), x = vert ? hx + dp : hx + al, y = vert ? hy + al : hy + dp; if (x > b[0] + 0.3 && x < b[2] - 0.3 && y > b[1] + 0.3 && y < b[3] - 0.3) hit = true; } if (hit) fail('DOOR HITS', o.id, it.id); } }
{ const L = f.furniture.filter((i) => !/mirror|decal|wallPanel|rug|decor|sink|curtain|shower|glass|stool|counter|table/.test(i.type) && !/^kit_(microwave|hob|chimney)|liv_tv$|liv_sofa/.test(i.id)); for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const a = L[i], b = L[j]; if (a.plan && b.plan && a.plan !== b.plan) continue; if (over(a.bbox, b.bbox) && Math.min(a.elevation + a.h, b.elevation + b.h) - Math.max(a.elevation, b.elevation) > 0.4) fail('OVERLAP', a.id, b.id); } }
const { layerOn } = await import('../src/data/layers.js');
for (const proposed of [true, false]) { // in both designs, every room can be reached on foot from the foyer with all doors open and all furniture in place
  const k = buildHome(), on = { interior: true, furniture: true, proposed }, R = 9, st = 3, W = 150, N = 195, ok = (x, y) => !k.colliders.some((c) => { if (c.part || !layerOn(c.layer, on)) return false; const dx = x - Math.max(c.x0, Math.min(c.x1, x)), dy = y - Math.max(c.y0, Math.min(c.y1, y)); return dx * dx + dy * dy < R * R - 1; }), seen = new Uint8Array(W * N), q = [[Math.round(415 / st), Math.round(178 / st)]]; seen[q[0][1] * W + q[0][0]] = 1; const got = new Set();
  while (q.length) { const [i, j] = q.pop(); const r = f.rooms.find((z) => !z.exterior && pip(i * st, j * st, z.polygon)); if (r) got.add(r.id); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const x = i + a, y = j + b; if (x < 0 || y < 0 || x >= W || y >= N || seen[y * W + x]) continue; seen[y * W + x] = 1; if (ok(x * st, y * st)) q.push([x, y]); } }
  for (const r of f.rooms) if (!r.exterior && !got.has(r.id)) fail('CANNOT WALK INTO', r.id); console.log('walkable rooms', got.size);
  for (const [id, v] of Object.entries(VIEWS)) if (!ok(v.at[0], v.at[1])) fail('VIEWPOINT BLOCKED', id);
  let nan = 0; for (const b of k.buckets.values()) for (const p of b.pos) if (!Number.isFinite(p)) nan++; if (nan) fail('NaN vertices', nan); }
{ // every built-in piece has a material entry, and every finish exists in the 3D palette
  const { WORKS, FINISHES, workOf } = await import('../src/data/materials.js'), { PALETTE } = await import('../src/engine/build/palette.js'), ids = new Set(f.furniture.map((i) => i.id)), skip = /^(kit_(sink|hob|chimney)|utl_sink|utl_sink_new|liv_walllight)$/;
  for (const it of f.furniture) if (it.layer === 'builtin' && !skip.test(it.id) && !workOf(it.id)) fail('NO MATERIAL', it.id);
  for (const w of WORKS) { for (const i of w.items) if (!ids.has(i)) fail('MATERIAL FOR MISSING ITEM', w.id, i); for (const [, k] of w.parts) if (!FINISHES[k]) fail('UNKNOWN FINISH', w.id, k); }
  for (const [k, v] of Object.entries(FINISHES)) if (v.pal && !PALETTE[v.pal]) fail('UNKNOWN PALETTE', k); console.log('material entries', WORKS.length, 'finishes', Object.keys(FINISHES).length); }
{ // printed heights add up to the ceiling
  const g = (i) => f.furniture.find((q) => q.id === i), top = (i) => g(i).elevation + g(i).h; for (const i of ['gbd_loft', 'mas_loft', 'kid_loft', 'kit_loft_hob', 'kit_loft_fridgewall']) if (Math.abs(top(i) - H) > 0.05) fail('LOFT NOT AT CEILING', i); if (Math.abs(top('kit_overhead_left') - top('kit_tallunit')) > 0.05) fail('KITCHEN STACK'); for (const i of ['utl_tallunit_end', 'utl_shelving']) if (g(i)) fail('REMOVED ITEM IS BACK', i); }
{ // every electric point sits on a wall of its room, clear of openings and of its neighbours
  const { ELECTRICAL } = await import('../src/data/electrical.js'), n = { N: [0, -1], S: [0, 1], E: [1, 0], W: [-1, 0] };
  for (const e of ELECTRICAL) { const [nx, ny] = n[e.facing], r = f.rooms.find((q) => q.id === e.room), at = (d) => pip(e.x + nx * d, e.y + ny * d, r.polygon), v = nx !== 0; if (e.layer !== 'builtin' && !(at(0.5) && !at(-0.5))) fail('POINT NOT ON WALL', e.id, e.room, e.x, e.y, e.facing);
    for (const o of f.openings) if (o.rooms.includes(e.room) && (o.axis === 'y') === v && Math.abs((v ? o.x : o.y) - (v ? e.x : e.y)) < 8 && Math.abs((v ? o.y : o.x) - (v ? e.y : e.x)) < o.width / 2 + e.w / 2 + 1.2 && e.z + e.h / 2 > o.sill - 1 && e.z - e.h / 2 < o.sill + o.height + 1) fail('POINT IN OPENING', e.id, e.room, e.name, o.id);
    for (const q of ELECTRICAL) if (q !== e && q.id > e.id && q.room === e.room && q.facing === e.facing && q.layer === e.layer && Math.abs(v ? q.x - e.x : q.y - e.y) < 2 && Math.abs(v ? q.y - e.y : q.x - e.x) < (q.w + e.w) / 2 && Math.abs(q.z - e.z) < (q.h + e.h) / 2) fail('POINTS OVERLAP', e.id, q.id, e.room, e.name, '/', q.name); }
  console.log('electric points', ELECTRICAL.length); }
{ const g = (i) => f.furniture.find((q) => q.id === i).bbox; for (const [m, a, b] of [['shelf box / overhead', g('kit_shelfbox_left')[3], g('kit_overhead_left')[3]], ['tall unit / shoe rack', g('foy_tallunit')[1], g('foy_shoerack')[1]], ['guest wardrobe / wall', g('gbd_wardrobe')[0], 249], ['master wardrobe / wall', g('mas_wardrobe')[0], 221], ['bench / pooja', g('liv_stool_outer')[0], g('liv_pooja')[0]]]) if (Math.abs(a - b) > 0.05) fail('NOT IN LINE', m, a, b); }
if (bad) { console.log('FAILURES:', bad); process.exit(1); } else console.log('ALL CHECKS PASSED');
