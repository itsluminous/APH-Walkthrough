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
  // openable part ranges must lie within the item's own w/h (or w for a drawer-stack-along-width case).
  if (it.openable) {
    const ok = it.openable.kind;
    if (ok === 'hinged') {
      for (const p of it.openable.parts) {
        if (!(p.x0 >= -0.01 && p.x1 <= it.w + 0.01 && p.x0 < p.x1)) { console.log('OPENABLE RANGE OUT OF BOUNDS (hinged)', it.id, p, 'w=', it.w); bad++; }
      }
    } else if (ok === 'drawer') {
      for (const p of it.openable.parts) {
        // drawer y0/y1 is a local stack coordinate: for a single-column unit it runs along h (drawer
        // front heights stacked bottom-up); for a wide multi-drawer front (shoe rack, console, nested
        // stools laid out side-by-side) it runs along w. Accept either axis bound, since the authoring
        // convention varies by unit shape (see flat-furniture.js comments on each openable block).
        const withinH = p.y0 >= -0.01 && p.y1 <= it.h + 0.5;
        const withinW = p.y0 >= -0.01 && p.y1 <= it.w + 0.5;
        if (!(p.y0 < p.y1 && (withinH || withinW))) { console.log('OPENABLE RANGE OUT OF BOUNDS (drawer)', it.id, p, 'w=', it.w, 'h=', it.h); bad++; }
      }
    } else if (ok === 'door') {
      // door kind has no parts array (single leaf == the whole item); nothing further to range-check.
    } else {
      console.log('UNKNOWN OPENABLE KIND', it.id, ok); bad++;
    }
  }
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
  if (out.length) { console.log('OUTSIDE', it.id, 'room', it.room, 'corners outside:', JSON.stringify(out)); bad++; }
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
  if (!onWall) { console.log('OPENING NOT ON WALL', op.id, 'axis', op.axis, 'at', op.x, op.y, 'width', op.width); bad++; }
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
const openableItems = f.furniture.filter(i => i.openable);
let openableParts = 0; openableItems.forEach(i => { openableParts += i.openable.parts ? i.openable.parts.length : 1; });
console.log('furniture with openable parts:', openableItems.length, 'total openable parts:', openableParts);
console.log('rooms with openToSky:', f.rooms.filter(r => r.openToSky).map(r => r.id));
console.log('exterior walls with exteriorFace:', f.walls.filter(w => w.exterior && w.exteriorFace).length, 'of', f.walls.filter(w => w.exterior).length);
if (bad) { console.log('FAILURES:', bad); process.exit(1); } else console.log('ALL CHECKS PASSED');
