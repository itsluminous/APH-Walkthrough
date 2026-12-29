// plan2d.js — SVG 2D floor plan for the APH viewer.
// North up (sheet convention): data x -> east -> SVG x; data y -> south -> SVG y (no flip needed,
// SVG is natively y-down). Units: inches everywhere in FLAT; converted for display only via units.js.
//
// Structure:
//   <svg>
//     <g data-layer="world">      <!-- pan/zoom transform applied here, world-unit coordinates -->
//       <g data-layer="floors">     room floor fills
//       <g data-layer="walls">      wall fills
//       <g data-layer="openings">   door leaves/arcs, sliders, windows, passages
//       <g data-layer="furniture">  furniture footprints (toggle: display none/block)
//       <g data-layer="roomlabels"> invisible anchors consumed by the screen-space label layer
//     <g data-layer="screen">    <!-- NOT scaled by zoom: dimension lines/ticks + text kept to a
//                                     constant on-screen size by counter-scaling per redraw -->
//       <g data-layer="dims">       dimension lines/ticks/text (toggle)
//       <g data-layer="names">      room name + legend labels (always on)
//     <g data-layer="chrome">     scale bar, tooltip (fixed to viewport, not panned/zoomed)
//
// Exports init(container, FLAT, state) and update(state) per the task contract.

import { fmt, fmtDims } from './units.js';
import { planOf } from './layers.js';
import { workOf, FINISHES, label } from './materials.js';

// ---------------------------------------------------------------- module state (per init; single instance expected)
let el = null;        // container element
let FLAT = null;
let svg = null;
let gWorld, gFloors, gWalls, gOpenings, gFurniture, gDims, gNames, gChrome;
let resizeObserver = null;
let currentState = null;

// pan/zoom camera: world (inches) -> screen (px) is `screenX = worldX * scale + tx`, same for y.
let cam = { scale: 1, tx: 0, ty: 0 };
let viewW = 800, viewH = 600; // last known client size of the container

// pointer/gesture tracking
const pointers = new Map(); // pointerId -> {x,y} in client coords
let dragLast = null;        // {x,y} client coords of last single-pointer drag sample
let pinchStartDist = null;
let pinchStartScale = null;
let pinchMidWorld = null;

// tooltip element (plain HTML, positioned over the SVG; simplest cross-platform option for hover+tap)
let tooltipEl = null;

// cache: furniture DOM node -> furniture data, for hit-testing/tooltips
const furnNodeData = new Map();

const PROV_COLOR = { measured: '#3BA55D', brochure: '#E0A526', derived: '#9AA0A6', inferred: '#9AA0A6', estimated: '#9AA0A6' };

// ---------------------------------------------------------------- SVG helpers
const SVGNS = 'http://www.w3.org/2000/svg';
function svgEl(tag, attrs = {}) {
  const n = document.createElementNS(SVGNS, tag);
  for (const k in attrs) {
    if (attrs[k] === undefined || attrs[k] === null) continue;
    n.setAttribute(k, attrs[k]);
  }
  return n;
}
function clear(node) { while (node.firstChild) node.removeChild(node.firstChild); }
function pointsAttr(poly) { return poly.map(([x, y]) => `${x},${y}`).join(' '); }

// ---------------------------------------------------------------- floor finish colours (visual, not spec codes)
function floorColor(room) {
  const f = (room.floorFinish || '').toLowerCase();
  if (f.includes('stone')) return '#B9AFA0';                 // balcony stone
  if (f.includes('walnut') || f.includes('wood')) return '#8A6A4A'; // master wood-look plank
  if (f.includes('marble') || (f.includes('bath') && f.includes('tile'))) return '#D8D9D6'; // bath tile
  if (room.id.startsWith('toilet')) return '#8E9093';         // dark grey bath tile fallback
  return '#CBCBC6';                                           // grey tile default (living/kitchen/bed/foyer)
}

// ---------------------------------------------------------------- geometry helpers
function roomLabelAnchor(room) {
  // Centroid of the polygon (area-weighted), a reasonable label point even for L-shapes.
  const p = room.polygon;
  let a = 0, cx = 0, cy = 0;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const [x0, y0] = p[j], [x1, y1] = p[i];
    const cross = x0 * y1 - x1 * y0;
    a += cross; cx += (x0 + x1) * cross; cy += (y0 + y1) * cross;
  }
  a *= 0.5;
  if (Math.abs(a) < 1e-6) {
    const xs = p.map(pt => pt[0]), ys = p.map(pt => pt[1]);
    return [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2];
  }
  return [cx / (6 * a), cy / (6 * a)];
}

function roomBBox(room) {
  const xs = room.polygon.map(p => p[0]), ys = room.polygon.map(p => p[1]);
  return { x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys) };
}

// Decompose an (possibly L-shaped) room polygon into its constituent axis-aligned rectangles by
// finding each room's distinct rectangular "legs" from horizontal cut lines through the polygon.
// For the rectangular rooms in this model this returns exactly one rect; for the three L-shaped
// rooms (gbd, living, master) it returns 2 (the shapes here are all simple 6-vertex L/staircase polys).
function roomRects(room) {
  const p = room.polygon;
  if (p.length <= 4) return [roomBBox(room)];
  // Use the unique x and y values from the polygon as a grid; test the centre of every grid cell
  // for containment in the polygon, then merge contained cells into maximal rectangles per column band.
  const xs = [...new Set(p.map(pt => pt[0]))].sort((a, b) => a - b);
  const ys = [...new Set(p.map(pt => pt[1]))].sort((a, b) => a - b);
  const cellIn = [];
  for (let iy = 0; iy < ys.length - 1; iy++) {
    const row = [];
    for (let ix = 0; ix < xs.length - 1; ix++) {
      const cx = (xs[ix] + xs[ix + 1]) / 2, cy = (ys[iy] + ys[iy + 1]) / 2;
      row.push(FLAT.helpers.pointInPoly(cx, cy, p));
    }
    cellIn.push(row);
  }
  // Merge into rectangles: greedy row-by-row run merge (sufficient for simple L/staircase shapes).
  const rects = [];
  for (let iy = 0; iy < cellIn.length; iy++) {
    let ix = 0;
    while (ix < xs.length - 1) {
      if (!cellIn[iy][ix]) { ix++; continue; }
      let ix2 = ix;
      while (ix2 + 1 < xs.length - 1 && cellIn[iy][ix2 + 1]) ix2++;
      rects.push({ x0: xs[ix], x1: xs[ix2 + 1], y0: ys[iy], y1: ys[iy + 1] });
      ix = ix2 + 1;
    }
  }
  // Merge vertically-adjacent rects with identical x-span (collapses multi-row bands into one leg).
  let merged = true;
  while (merged) {
    merged = false;
    for (let i = 0; i < rects.length && !merged; i++) {
      for (let j = i + 1; j < rects.length; j++) {
        const a = rects[i], b = rects[j];
        if (a.x0 === b.x0 && a.x1 === b.x1 && Math.abs(a.y1 - b.y0) < 1e-6) {
          rects[i] = { x0: a.x0, x1: a.x1, y0: a.y0, y1: b.y1 };
          rects.splice(j, 1); merged = true; break;
        }
        if (a.x0 === b.x0 && a.x1 === b.x1 && Math.abs(b.y1 - a.y0) < 1e-6) {
          rects[i] = { x0: a.x0, x1: a.x1, y0: b.y0, y1: a.y1 };
          rects.splice(j, 1); merged = true; break;
        }
      }
    }
  }
  return rects.length ? rects : [roomBBox(room)];
}

// ---------------------------------------------------------------- camera / screen<->world transforms
function worldToScreen(x, y) { return [x * cam.scale + cam.tx, y * cam.scale + cam.ty]; }
function screenToWorld(x, y) { return [(x - cam.tx) / cam.scale, (y - cam.ty) / cam.scale]; }

function applyCamera() {
  gWorld.setAttribute('transform', `translate(${cam.tx},${cam.ty}) scale(${cam.scale})`);
  renderScreenLayer(); // dims/labels live in screen space and must be re-laid-out on every camera change
  renderScaleBar();
}

function clampCamera() {
  // Keep zoom within sane bounds; no hard pan clamp (lets the user pan to inspect edges while zoomed).
  cam.scale = Math.max(0.05, Math.min(cam.scale, 40));
}

function fitToScreen(pad = 0.06) {
  const env = FLAT.meta.envelope;
  const w = env.x1 - env.x0, h = env.y1 - env.y0;
  if (viewW <= 0 || viewH <= 0 || w <= 0 || h <= 0) return;
  const availW = viewW * (1 - pad * 2), availH = viewH * (1 - pad * 2);
  const scale = Math.min(availW / w, availH / h);
  cam.scale = scale;
  cam.tx = viewW / 2 - (env.x0 + w / 2) * scale;
  cam.ty = viewH / 2 - (env.y0 + h / 2) * scale;
  clampCamera();
  applyCamera();
}

function zoomTo(rect, pad = 0.12) {
  const w = rect.x1 - rect.x0, h = rect.y1 - rect.y0;
  if (w <= 0 || h <= 0) return;
  const availW = viewW * (1 - pad * 2), availH = viewH * (1 - pad * 2);
  const scale = Math.min(availW / w, availH / h, 40);
  cam.scale = scale;
  cam.tx = viewW / 2 - (rect.x0 + w / 2) * scale;
  cam.ty = viewH / 2 - (rect.y0 + h / 2) * scale;
  clampCamera();
  applyCamera();
}

function zoomToRoom(roomId) {
  const room = FLAT.rooms.find(r => r.id === roomId);
  if (!room) return;
  zoomTo(roomBBox(room));
}

function zoomAtScreenPoint(factor, sx, sy) {
  const [wx, wy] = screenToWorld(sx, sy);
  cam.scale *= factor;
  clampCamera();
  // re-solve tx/ty so that world point (wx,wy) still maps to screen point (sx,sy)
  cam.tx = sx - wx * cam.scale;
  cam.ty = sy - wy * cam.scale;
  applyCamera();
}

function panByScreenDelta(dx, dy) {
  cam.tx += dx; cam.ty += dy;
  applyCamera();
}

// ---------------------------------------------------------------- opening rendering (door swing, sliders, windows, passages)
function wallAxisIsVertical(op) {
  // axis 'y' => opening runs north-south => sits in a vertical (N-S running) wall segment
  return op.axis === 'y';
}

function renderOpening(op) {
  const g = svgEl('g', { 'data-opening': op.id, 'data-provenance': op.provenance });
  const vertical = wallAxisIsVertical(op);
  const half = op.width / 2;
  // Opening gap centreline endpoints (along the wall run)
  const x0 = vertical ? op.x : op.x - half;
  const y0 = vertical ? op.y - half : op.y;
  const x1 = vertical ? op.x : op.x + half;
  const y1 = vertical ? op.y + half : op.y;

  if (op.type === 'window') {
    // thin triple line across the gap, perpendicular hashes at the jambs
    const perp = 3.5;
    const [dx, dy] = vertical ? [perp, 0] : [0, perp];
    for (const m of [-1, 0, 1]) {
      g.appendChild(svgEl('line', { x1: x0 + dx * m, y1: y0 + dy * m, x2: x1 + dx * m, y2: y1 + dy * m, stroke: '#2B6CB0', 'stroke-width': 0.9, 'vector-effect': 'non-scaling-stroke' }));
    }
  } else if (op.type === 'shutter') {
    // solid shutter on the room face of the wall
    g.appendChild(svgEl('line', { x1: x0, y1: y0 - 3.5, x2: x1, y2: y1 - 3.5, stroke: '#6B7280', 'stroke-width': 2, 'vector-effect': 'non-scaling-stroke' }));
  } else if (op.type === 'sliding') {
    // double line (two overlapping leaves) across the gap
    const perp = 2.2;
    const [dx, dy] = vertical ? [perp, 0] : [0, perp];
    g.appendChild(svgEl('line', { x1: x0 - dx, y1: y0 - dy, x2: x1 - dx, y2: y1 - dy, stroke: '#2B6CB0', 'stroke-width': 1.4, 'vector-effect': 'non-scaling-stroke' }));
    g.appendChild(svgEl('line', { x1: x0 + dx, y1: y0 + dy, x2: x1 + dx, y2: y1 + dy, stroke: '#2B6CB0', 'stroke-width': 1.4, 'vector-effect': 'non-scaling-stroke' }));
  } else if (op.type === 'opening') {
    // doorless gap: dashed line across the span
    g.appendChild(svgEl('line', { x1: x0, y1: y0, x2: x1, y2: y1, stroke: '#9AA0A6', 'stroke-width': 1.2, 'stroke-dasharray': '4,3', 'vector-effect': 'non-scaling-stroke' }));
  } else if (op.type === 'door') {
    // hinge jamb point + leaf line + quarter-circle swing arc
    const hinge = op.hinge || (vertical ? 'N' : 'W');
    // hinge end is whichever endpoint corresponds to the compass side given
    let hx, hy, fx, fy; // hinge point, far (free) point
    if (vertical) {
      // endpoints are at op.y-half (north) and op.y+half (south)
      if (hinge === 'N') { hx = x0; hy = y0; fx = x1; fy = y1; } else { hx = x1; hy = y1; fx = x0; fy = y0; }
    } else {
      if (hinge === 'W') { hx = x0; hy = y0; fx = x1; fy = y1; } else { hx = x1; hy = y1; fx = x0; fy = y0; }
    }
    const swingRoom = op.swingInto;
    const roomObj = FLAT.rooms.find(r => r.id === swingRoom);
    // pick swing direction (into which half-plane) from the room's centroid relative to the wall line
    let sweepSign = 1;
    if (roomObj) {
      const [cxr, cyr] = roomLabelAnchor(roomObj);
      if (vertical) sweepSign = (cxr > op.x) ? 1 : -1; // swings toward +x if room centroid is east
      else sweepSign = (cyr > op.y) ? 1 : -1;           // swings toward +y if room centroid is south
    }
    const leafLen = op.width;
    // leaf closed-position end point, rotated 90 deg from the wall line into the room
    let lx, ly;
    if (vertical) { lx = hx + sweepSign * leafLen; ly = hy; } else { lx = hx; ly = hy + sweepSign * leafLen; }
    g.appendChild(svgEl('line', { x1: hx, y1: hy, x2: lx, y2: ly, stroke: '#5A3A26', 'stroke-width': 2.2, 'vector-effect': 'non-scaling-stroke', 'stroke-linecap': 'round' }));
    // arc from leaf tip (lx,ly) to far jamb (fx,fy), centred at hinge (hx,hy), radius leafLen
    const sweepFlag = sweepSign > 0 ? 1 : 0;
    g.appendChild(svgEl('path', {
      d: `M ${lx} ${ly} A ${leafLen} ${leafLen} 0 0 ${sweepFlag} ${fx} ${fy}`,
      fill: 'none', stroke: '#9AA0A6', 'stroke-width': 0.7, 'stroke-dasharray': '2,2', 'vector-effect': 'non-scaling-stroke',
    }));
  }
  return g;
}

// ---------------------------------------------------------------- furniture plan symbols
// Each renderer receives the normalised item ({x,y,w,d,h,rotation,facing,material,details,...}) and
// draws into LOCAL footprint space: front-relative width along local X (-w/2..w/2), depth along local Y
// (0 = back, d = front, i.e. the item's front edge is at local y=d). The caller wraps the returned <g>
// in a transform that places local (0,0) at the bbox centre... actually simpler: we draw directly in a
// coordinate frame where local origin = footprint centre, local +Y = toward the front (matches `facing`
// after rotation), local X = width axis. The wrapping <g> applies `rotate(rotation) translate` already
// via the caller (see renderFurnitureItem).
function rectPath(x0, y0, x1, y1) { return `M ${x0} ${y0} L ${x1} ${y0} L ${x1} ${y1} L ${x0} ${y1} Z`; }

function addShutterDivisions(g, w, d, count, bodyColor, lineColor) {
  // vertical divider lines across the footprint width, local frame (-w/2..w/2, -d/2..d/2)
  if (!count || count < 2) return;
  const x0 = -w / 2, x1 = w / 2;
  for (let i = 1; i < count; i++) {
    const x = x0 + (w * i) / count;
    g.appendChild(svgEl('line', { x1: x, y1: -d / 2, x2: x, y2: d / 2, stroke: lineColor, 'stroke-width': 0.6, 'vector-effect': 'non-scaling-stroke' }));
  }
}

function handleDots(g, w, count, color, yFrac = 0.0) {
  // small handle marks near the front edge, evenly spaced per shutter bay
  const n = Math.max(1, count || 1);
  const y = (yFrac) * 1; // placeholder for future handle offset tuning
  for (let i = 0; i < n; i++) {
    const cx = -w / 2 + (w * (i + 0.5)) / n;
    g.appendChild(svgEl('circle', { cx, cy: 0, r: 0.8, fill: color }));
  }
}

const FURNITURE_RENDERERS = {
  wardrobe(g, it) {
    const { w, d, material, details } = it;
    g.appendChild(svgEl('path', { d: rectPath(-w / 2, -d / 2, w / 2, d / 2), fill: material.body, stroke: '#00000040', 'stroke-width': 0.5 }));
    const shutters = details?.shutters || Math.max(2, Math.round(w / 20));
    addShutterDivisions(g, w, d, shutters, material.body, '#00000055');
    handleDots(g, w, shutters, material.handles);
  },
  loft(g, it) {
    const { w, d, material, details } = it;
    g.appendChild(svgEl('path', { d: rectPath(-w / 2, -d / 2, w / 2, d / 2), fill: material.body, stroke: '#00000030', 'stroke-width': 0.5 }));
    // lighter hatch fill to distinguish loft from body wardrobes below
    g.appendChild(svgEl('path', { d: rectPath(-w / 2, -d / 2, w / 2, d / 2), fill: 'url(#hatchLoft)' }));
    addShutterDivisions(g, w, d, details?.shutters || 4, material.body, '#00000030');
  },
  bed(g, it) {
    const { w, d, material } = it;
    // mattress
    g.appendChild(svgEl('path', { d: rectPath(-w / 2, -d / 2, w / 2, d / 2), fill: material.top || '#D8D5CE', stroke: '#00000030', 'stroke-width': 0.5, rx: 2 }));
    // headboard band along the back edge (local y = -d/2, since front faces +y)
    const hbDepth = Math.min(4, d * 0.08);
    g.appendChild(svgEl('rect', { x: -w / 2, y: -d / 2, width: w, height: hbDepth, fill: material.body }));
    // two pillows near the back
    const pillowW = w * 0.32, pillowH = d * 0.18, gap = w * 0.04;
    for (const side of [-1, 1]) {
      const cx = side * (pillowW / 2 + gap / 2);
      g.appendChild(svgEl('rect', { x: cx - pillowW / 2, y: -d / 2 + hbDepth + 1, width: pillowW, height: pillowH, rx: pillowH * 0.3, fill: '#F2F0EC', stroke: '#00000020', 'stroke-width': 0.4 }));
    }
    // folded throw near the front
    g.appendChild(svgEl('rect', { x: -w / 2, y: d / 2 - d * 0.14, width: w, height: d * 0.1, fill: material.top ? '#5A5A5C' : '#5A5A5C', opacity: 0.6 }));
  },
  sofa(g, it) {
    const { w, d, material, type } = it;
    g.appendChild(svgEl('path', { d: rectPath(-w / 2, -d / 2, w / 2, d / 2), fill: material.body, stroke: '#00000030', 'stroke-width': 0.5, rx: 2 }));
    // back cushion band along the back edge
    const backDepth = d * 0.22;
    g.appendChild(svgEl('rect', { x: -w / 2, y: -d / 2, width: w, height: backDepth, fill: '#00000018' }));
    // seat cushions as vertical divisions across the remaining depth
    const seatCount = Math.max(1, Math.round(w / 24));
    for (let i = 1; i < seatCount; i++) {
      const x = -w / 2 + (w * i) / seatCount;
      g.appendChild(svgEl('line', { x1: x, y1: -d / 2 + backDepth, x2: x, y2: d / 2, stroke: '#00000022', 'stroke-width': 0.6 }));
    }
    // rolled arms at both ends
    const armW = Math.min(6, w * 0.08);
    g.appendChild(svgEl('rect', { x: -w / 2, y: -d / 2, width: armW, height: d, fill: '#00000014' }));
    g.appendChild(svgEl('rect', { x: w / 2 - armW, y: -d / 2, width: armW, height: d, fill: '#00000014' }));
  },
  table(g, it) {
    const { w, d, material, details } = it;
    if (details?.shape === 'round') {
      const r = Math.max(w, d) / 2;
      g.appendChild(svgEl('circle', { cx: 0, cy: 0, r, fill: material.top || material.body, stroke: '#00000040', 'stroke-width': 0.6 }));
      g.appendChild(svgEl('circle', { cx: 0, cy: 0, r: r * 0.15, fill: material.body, opacity: 0.5 }));
    } else {
      g.appendChild(svgEl('path', { d: rectPath(-w / 2, -d / 2, w / 2, d / 2), fill: material.top || material.body, stroke: '#00000040', 'stroke-width': 0.6 }));
      if (details?.drawers) addShutterDivisions(g, w, d, details.drawers.length + 1, material.body, '#00000030');
    }
  },
  counter(g, it) {
    const { w, d, material, details } = it;
    g.appendChild(svgEl('path', { d: rectPath(-w / 2, -d / 2, w / 2, d / 2), fill: material.top || material.body, stroke: '#00000050', 'stroke-width': 0.6, rx: details?.roundedEnd ? 2 : 0 }));
    // thin highlight edge along the front (customer-facing) edge
    g.appendChild(svgEl('line', { x1: -w / 2, y1: d / 2, x2: w / 2, y2: d / 2, stroke: '#ffffff40', 'stroke-width': 0.8 }));
    const isKitchenCounter = it.room === 'kitchen';
    if (isKitchenCounter && it.id === 'kit_counter_hob') {
      // overlay 4 hob rings + sink-free — hob is its own appliance item but if this counter segment IS the
      // hob run we still draw rings only when the 'kit_hob' item itself renders separately; skip here.
    }
  },
  sink(g, it) {
    const { w, d, details } = it;
    const bowls = details?.bowls || 1;
    g.appendChild(svgEl('path', { d: rectPath(-w / 2, -d / 2, w / 2, d / 2), fill: '#CFCFCF', stroke: '#8A8A8A', 'stroke-width': 0.6 }));
    const bowlW = w / bowls;
    for (let i = 0; i < bowls; i++) {
      const cx = -w / 2 + bowlW * (i + 0.5);
      g.appendChild(svgEl('rect', { x: cx - bowlW * 0.38, y: -d * 0.35, width: bowlW * 0.76, height: d * 0.7, rx: 2, fill: '#B9B9B9', stroke: '#8A8A8A', 'stroke-width': 0.4 }));
    }
    if (details?.drainboard) {
      g.appendChild(svgEl('line', { x1: w / 2 - 2, y1: -d / 2 + 2, x2: w / 2 - 2, y2: d / 2 - 2, stroke: '#8A8A8A', 'stroke-width': 0.5, 'stroke-dasharray': '1.5,1.5' }));
    }
    // tap mark at the back centre
    g.appendChild(svgEl('circle', { cx: 0, cy: -d / 2 + 1.5, r: 1, fill: '#8A8A8A' }));
  },
  appliance(g, it) {
    const { w, d, material, type, id, details } = it;
    if (id === 'kit_hob' || details?.burners) {
      g.appendChild(svgEl('path', { d: rectPath(-w / 2, -d / 2, w / 2, d / 2), fill: material.body, stroke: '#00000060', 'stroke-width': 0.6 }));
      const rings = [[-w * 0.25, -d * 0.2], [w * 0.25, -d * 0.2], [-w * 0.25, d * 0.2], [w * 0.25, d * 0.2]];
      const r = Math.min(w, d) * 0.16;
      for (const [cx, cy] of rings) g.appendChild(svgEl('circle', { cx, cy, r, fill: 'none', stroke: '#555', 'stroke-width': 0.8 }));
      return;
    }
    g.appendChild(svgEl('path', { d: rectPath(-w / 2, -d / 2, w / 2, d / 2), fill: material.body, stroke: '#00000040', 'stroke-width': 0.6 }));
    if (/fridge/i.test(it.name)) {
      g.appendChild(svgEl('line', { x1: 0, y1: -d / 2, x2: 0, y2: d / 2, stroke: '#00000055', 'stroke-width': 0.7 }));
    }
  },
  wc(g, it) {
    const { w, d, material } = it;
    // cistern block at the back, bowl oval toward the front
    const cisternDepth = d * 0.32;
    g.appendChild(svgEl('rect', { x: -w / 2, y: -d / 2, width: w, height: cisternDepth, fill: material.body, stroke: '#8A8A8A', 'stroke-width': 0.4 }));
    g.appendChild(svgEl('ellipse', { cx: 0, cy: -d / 2 + cisternDepth + (d - cisternDepth) / 2, rx: w / 2 * 0.9, ry: (d - cisternDepth) / 2, fill: material.body, stroke: '#8A8A8A', 'stroke-width': 0.6 }));
    g.appendChild(svgEl('ellipse', { cx: 0, cy: -d / 2 + cisternDepth + (d - cisternDepth) / 2, rx: w / 2 * 0.55, ry: (d - cisternDepth) / 2 * 0.5, fill: '#ffffff80' }));
  },
  shower(g, it) {
    const { w, d, material } = it;
    g.appendChild(svgEl('path', { d: rectPath(-w / 2, -d / 2, w / 2, d / 2), fill: material.body, opacity: 0.35, stroke: '#2B6CB0', 'stroke-width': 0.8, 'stroke-dasharray': '3,2' }));
    // drain mark
    g.appendChild(svgEl('circle', { cx: 0, cy: 0, r: Math.min(w, d) * 0.06, fill: 'none', stroke: '#2B6CB0', 'stroke-width': 0.6 }));
    // diagonal hatch to suggest a wet zone without implying a real floor change
    for (let i = -3; i <= 3; i++) {
      const off = i * Math.max(w, d) / 7;
      g.appendChild(svgEl('line', { x1: -w / 2 + off, y1: -d / 2, x2: -w / 2 + off + Math.min(w, d) * 0.3, y2: d / 2, stroke: '#2B6CB030', 'stroke-width': 0.5 }));
    }
  },
  vanity(g, it) {
    const { w, d, material, details } = it;
    g.appendChild(svgEl('path', { d: rectPath(-w / 2, -d / 2, w / 2, d / 2), fill: material.body, stroke: '#00000040', 'stroke-width': 0.6 }));
    g.appendChild(svgEl('rect', { x: -w / 2, y: -d / 2, width: w, height: d * 0.18, fill: material.top || '#F2F0EC' }));
    // basin near the front
    g.appendChild(svgEl('ellipse', { cx: 0, cy: d * 0.18, rx: Math.min(w * 0.3, 10), ry: d * 0.28, fill: '#ffffffb0', stroke: '#8A8A8A', 'stroke-width': 0.5 }));
  },
  ledge(g, it) {
    const { w, d, material } = it;
    g.appendChild(svgEl('path', { d: rectPath(-w / 2, -d / 2, w / 2, d / 2), fill: material.body, stroke: '#00000040', 'stroke-width': 0.5 }));
  },
  ponyWall(g, it) {
    const { w, d, material } = it;
    g.appendChild(svgEl('path', { d: rectPath(-w / 2, -d / 2, w / 2, d / 2), fill: material.body, stroke: '#00000050', 'stroke-width': 0.6 }));
  },
  pooja(g, it) {
    const { w, d, material, details } = it;
    g.appendChild(svgEl('path', { d: rectPath(-w / 2, -d / 2, w / 2, d / 2), fill: material.body, stroke: '#00000040', 'stroke-width': 0.6 }));
    // niche outline near the back, centred
    const nw = details?.niche?.w ? Math.min(details.niche.w, w * 0.8) : w * 0.6;
    g.appendChild(svgEl('rect', { x: -nw / 2, y: -d / 2, width: nw, height: d * 0.35, fill: '#ffffff30', stroke: material.front, 'stroke-width': 0.5 }));
    handleDots(g, w, 1, material.handles);
  },
  stool(g, it) {
    const { w, d, material } = it;
    g.appendChild(svgEl('path', { d: rectPath(-w / 2, -d / 2, w / 2, d / 2), fill: material.body, opacity: 0.85, stroke: '#00000040', 'stroke-width': 0.5 }));
  },
  dresser(g, it) {
    const { w, d, material, details } = it;
    g.appendChild(svgEl('path', { d: rectPath(-w / 2, -d / 2, w / 2, d / 2), fill: material.body, stroke: '#00000040', 'stroke-width': 0.5 }));
    const drawers = details?.drawers?.length || 2;
    for (let i = 1; i < drawers; i++) {
      g.appendChild(svgEl('line', { x1: -w / 2, y1: -d / 2 + (d * i) / drawers, x2: w / 2, y2: -d / 2 + (d * i) / drawers, stroke: '#00000040', 'stroke-width': 0.5 }));
    }
    handleDots(g, w, drawers, material.handles);
  },
  mirror(g, it) {
    const { w, d, material } = it;
    g.appendChild(svgEl('rect', { x: -w / 2, y: -d / 2, width: w, height: Math.max(d, 0.6), fill: material.front || material.body, opacity: 0.8, stroke: '#00000030', 'stroke-width': 0.4 }));
  },
  console(g, it) {
    const { w, d, material } = it;
    g.appendChild(svgEl('path', { d: rectPath(-w / 2, -d / 2, w / 2, d / 2), fill: material.body, stroke: '#00000040', 'stroke-width': 0.5 }));
  },
  tvUnit(g, it) {
    const { w, d, material, details } = it;
    g.appendChild(svgEl('path', { d: rectPath(-w / 2, -d / 2, w / 2, d / 2), fill: material.body, stroke: '#00000040', 'stroke-width': 0.6 }));
    if (details?.drawers) addShutterDivisions(g, w, d, details.drawers.length + 2, material.body, '#00000030');
    if (details?.roundedEnd) {
      const rx = details.roundedEndW || 10;
      const sign = details.roundedEnd === 'E' ? 1 : -1;
      g.appendChild(svgEl('path', { d: `M ${sign * w / 2 - sign * rx} ${-d / 2} A ${rx} ${d} 0 0 1 ${sign * w / 2 - sign * rx} ${d / 2}`, fill: material.body }));
    }
  },
  shoeRack(g, it) {
    const { w, d, material, details } = it;
    g.appendChild(svgEl('path', { d: rectPath(-w / 2, -d / 2, w / 2, d / 2), fill: material.body, stroke: '#00000040', 'stroke-width': 0.6 }));
    const bays = details?.bays?.length || 2;
    addShutterDivisions(g, w, d, bays, material.body, '#00000040');
  },
  bench(g, it) {
    const { w, d, material } = it;
    g.appendChild(svgEl('path', { d: rectPath(-w / 2, -d / 2, w / 2, d / 2), fill: material.body, stroke: '#00000040', 'stroke-width': 0.5 }));
    g.appendChild(svgEl('rect', { x: -w / 2 + 2, y: -d / 2 + 2, width: w - 4, height: d * 0.4, fill: material.front || '#00000020' }));
  },
  tallUnit(g, it) {
    const { w, d, material, details } = it;
    g.appendChild(svgEl('path', { d: rectPath(-w / 2, -d / 2, w / 2, d / 2), fill: material.body, stroke: '#00000040', 'stroke-width': 0.6 }));
    addShutterDivisions(g, w, d, Math.max(1, details?.compartments?.length || 1) >= 2 ? 2 : 1, material.body, '#00000030');
  },
  baseUnit(g, it) {
    const { w, d, material, details } = it;
    g.appendChild(svgEl('path', { d: rectPath(-w / 2, -d / 2, w / 2, d / 2), fill: material.body, stroke: '#00000040', 'stroke-width': 0.5 }));
    const shutters = details?.shutters || 1;
    if (shutters > 1) addShutterDivisions(g, w, d, shutters, material.body, '#00000030');
    handleDots(g, w, shutters, material.handles || '#1A1A1A');
  },
  wallUnit(g, it) {
    const { w, d, material, details } = it;
    g.appendChild(svgEl('path', { d: rectPath(-w / 2, -d / 2, w / 2, d / 2), fill: material.body, opacity: 0.92, stroke: '#00000030', 'stroke-width': 0.5 }));
    const sections = details?.sections?.length;
    if (sections) addShutterDivisions(g, w, d, sections, material.body, '#00000030');
  },
  shelf(g, it) {
    const { w, d, material } = it;
    g.appendChild(svgEl('path', { d: rectPath(-w / 2, -d / 2, w / 2, d / 2), fill: material.body, opacity: 0.85, stroke: '#00000030', 'stroke-width': 0.4 }));
  },
  wallPanel(g, it) {
    const { w, d, material } = it;
    g.appendChild(svgEl('path', { d: rectPath(-w / 2, -d / 2, w / 2, d / 2), fill: material.body, opacity: 0.7 }));
  },
  decal(g, it) {
    const { w, d, material } = it;
    g.appendChild(svgEl('ellipse', { cx: 0, cy: 0, rx: w / 2, ry: Math.max(d / 2, 1), fill: material.body, opacity: 0.5 }));
  },
  panel(g, it) {
    const { w, d, material } = it;
    g.appendChild(svgEl('path', { d: rectPath(-w / 2, -d / 2, w / 2, d / 2), fill: material.body }));
  },
  plant(g, it) {
    const { w, d } = it;
    const r = Math.max(w, d) / 2;
    g.appendChild(svgEl('circle', { cx: 0, cy: 0, r: r * 0.6, fill: '#1A1A1A' }));
    g.appendChild(svgEl('circle', { cx: 0, cy: 0, r, fill: '#4E7A3C', opacity: 0.55 }));
  },
  rug(g, it) {
    const { w, d, material } = it;
    g.appendChild(svgEl('rect', { x: -w / 2, y: -d / 2, width: w, height: d, rx: 4, fill: material.body, opacity: 0.6, stroke: '#00000020', 'stroke-width': 0.5 }));
  },
  ac(g, it) {
    const { w, d, material } = it;
    g.appendChild(svgEl('rect', { x: -w / 2, y: -d / 2, width: w, height: d, rx: 1.5, fill: material.body, stroke: '#8A8A8A', 'stroke-width': 0.6 }));
    g.appendChild(svgEl('line', { x1: -w / 2 + 2, y1: 0, x2: w / 2 - 2, y2: 0, stroke: '#8A8A8A', 'stroke-width': 0.4 }));
  },
  light(g, it) {
    const { w, d, material } = it;
    g.appendChild(svgEl('circle', { cx: 0, cy: 0, r: Math.max(w, d) / 2, fill: material.body, stroke: '#00000030', 'stroke-width': 0.4 }));
  },
  post(g, it) {
    const { w, d, material, details } = it;
    if (details?.shape === 'round') g.appendChild(svgEl('circle', { cx: 0, cy: 0, r: Math.max(w, d) / 2, fill: material.body }));
    else g.appendChild(svgEl('path', { d: rectPath(-w / 2, -d / 2, w / 2, d / 2), fill: material.body }));
  },
  doorLeaf(g, it) {
    // door leaves are also modelled as furniture (per spec notes: "visual only; geometry in openings[]").
    // The opening layer already draws the swing graphic; render the leaf itself as a thin plan sliver
    // so toggling furniture off hides this redundant leaf while keeping the opening's swing arc visible.
    const { w, d, material } = it;
    g.appendChild(svgEl('rect', { x: -w / 2, y: -d / 2, width: w, height: Math.max(d, 1.5), fill: material.body, opacity: 0.9 }));
  },
};

function defaultRenderer(g, it) {
  const { w, d, material } = it;
  g.appendChild(svgEl('path', { d: rectPath(-w / 2, -d / 2, w / 2, d / 2), fill: material?.body || '#AAAAAA', stroke: '#00000030', 'stroke-width': 0.5 }));
}

function renderFurnitureItem(it) {
  const g = svgEl('g', { 'data-furn': it.id, transform: `translate(${it.x},${it.y}) rotate(${it.rotation})` });
  const draw = FURNITURE_RENDERERS[it.type] || defaultRenderer;
  try { draw(g, it); } catch (e) { defaultRenderer(g, it); }
  g.style.cursor = 'pointer';
  furnNodeData.set(g, it);
  return g;
}

// ---------------------------------------------------------------- dimension layer (screen-space, counter-scaled)
// Dimension line with ticks, drawn directly in SCREEN space (already projected), with a text label.
function drawDimLine(parent, sx0, sy0, sx1, sy1, label, color, tickLen = 5, offsetPerp = 0) {
  const dx = sx1 - sx0, dy = sy1 - sy0;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len, uy = dy / len;
  const px = -uy, py = ux; // unit perpendicular
  const ox0 = sx0 + px * offsetPerp, oy0 = sy0 + py * offsetPerp;
  const ox1 = sx1 + px * offsetPerp, oy1 = sy1 + py * offsetPerp;
  const g = svgEl('g', { 'data-dim': '1' });
  g.appendChild(svgEl('line', { x1: ox0, y1: oy0, x2: ox1, y2: oy1, stroke: color, 'stroke-width': 1 }));
  // ticks at both ends, perpendicular to the dimension line
  for (const [tx, ty] of [[ox0, oy0], [ox1, oy1]]) {
    g.appendChild(svgEl('line', { x1: tx - px * tickLen, y1: ty - py * tickLen, x2: tx + px * tickLen, y2: ty + py * tickLen, stroke: color, 'stroke-width': 1 }));
  }
  const midx = (ox0 + ox1) / 2, midy = (oy0 + oy1) / 2;
  // keep label text upright regardless of line direction
  let angle = Math.atan2(uy, ux) * 180 / Math.PI;
  if (angle > 90 || angle < -90) angle += 180;
  const text = svgEl('text', {
    x: midx, y: midy, 'text-anchor': 'middle', 'dominant-baseline': angle === 0 || Math.abs(angle) < 1 ? 'auto' : 'middle',
    fill: color, 'font-size': 11, 'font-family': 'inherit', transform: `rotate(${angle} ${midx} ${midy}) translate(0,-4)`,
  });
  text.textContent = label;
  g.appendChild(text);
  parent.appendChild(g);
}

function renderRoomDimensions(room, unit) {
  if (room.exterior) return;
  const rects = roomRects(room);
  for (const r of rects) {
    const color = PROV_COLOR[room.provenance] || PROV_COLOR.derived;
    const ewIn = r.x1 - r.x0, nsIn = r.y1 - r.y0;
    // E-W dimension along the room's north edge (offset outward/up)
    const [sx0, sy0] = worldToScreen(r.x0, r.y0);
    const [sx1, sy1] = worldToScreen(r.x1, r.y0);
    drawDimLine(gDims, sx0, sy0, sx1, sy1, fmt(ewIn, unit), color, 5, -10);
    // N-S dimension along the room's west edge (offset outward/left)
    const [sx2, sy2] = worldToScreen(r.x0, r.y0);
    const [sx3, sy3] = worldToScreen(r.x0, r.y1);
    drawDimLine(gDims, sx2, sy2, sx3, sy3, fmt(nsIn, unit), color, 5, -10);
  }
}

function renderOverallDimensions(unit) {
  const env = FLAT.meta.envelope;
  const color = PROV_COLOR.derived;
  const w = env.x1 - env.x0, h = env.y1 - env.y0;
  const [sx0, sy0] = worldToScreen(env.x0, env.y0);
  const [sx1, sy1] = worldToScreen(env.x1, env.y0);
  drawDimLine(gDims, sx0, sy0, sx1, sy1, `Overall W ${fmt(w, unit)}`, color, 6, -22);
  const [sx2, sy2] = worldToScreen(env.x0, env.y0);
  const [sx3, sy3] = worldToScreen(env.x0, env.y1);
  drawDimLine(gDims, sx2, sy2, sx3, sy3, `Overall D ${fmt(h, unit)}`, color, 6, -22);
}

// ---------------------------------------------------------------- room name / legend labels (screen-space, always on)
function renderRoomNames() {
  clear(gNames);
  for (const room of FLAT.rooms) {
    if (room.exterior) continue;
    const [wx, wy] = roomLabelAnchor(room);
    const [sx, sy] = worldToScreen(wx, wy);
    const g = svgEl('g', { transform: `translate(${sx},${sy})`, 'data-room-label': room.id, style: 'cursor:pointer' });
    const name = svgEl('text', { 'text-anchor': 'middle', y: -3, fill: '#1c1f24', 'font-size': 13, 'font-weight': 600, 'font-family': 'inherit', 'paint-order': 'stroke', stroke: '#ffffffcc', 'stroke-width': 3 });
    name.textContent = room.name;
    const label = svgEl('text', { 'text-anchor': 'middle', y: 12, fill: '#5a5f66', 'font-size': 10, 'font-family': 'inherit', 'paint-order': 'stroke', stroke: '#ffffffcc', 'stroke-width': 3 });
    label.textContent = room.archLabel || '';
    g.appendChild(name);
    g.appendChild(label);
    g.addEventListener('dblclick', () => zoomToRoom(room.id));
    g.addEventListener('click', (e) => { if (e.detail >= 2) zoomToRoom(room.id); });
    gNames.appendChild(g);
  }
}

// ---------------------------------------------------------------- screen-space layer master redraw
function renderScreenLayer() {
  clear(gDims);
  renderRoomNames();
  if (currentState?.dimensions) {
    for (const room of FLAT.rooms) renderRoomDimensions(room, currentState.unit);
    renderOverallDimensions(currentState.unit);
  }
}

// ---------------------------------------------------------------- scale bar
function renderScaleBar() {
  clear(gChrome);
  const unit = currentState?.unit || 'ftin';
  // choose a "nice" world length (in inches) for the bar: 1 ft (12") for ft-in/in, 1 m (39.37") for mm
  const niceIn = unit === 'mm' ? 39.3701 : 12;
  const pxLen = niceIn * cam.scale;
  // if too small/large, scale up/down by a power of 2 so the bar stays a reasonable on-screen size
  let mult = 1;
  let shown = pxLen;
  while (shown < 40) { mult *= 2; shown = pxLen * mult; }
  while (shown > 180) { mult /= 2; shown = pxLen * mult; }
  const x0 = 16, y0 = viewH - 28;
  const g = svgEl('g');
  g.appendChild(svgEl('line', { x1: x0, y1: y0, x2: x0 + shown, y2: y0, stroke: '#1c1f24', 'stroke-width': 2 }));
  g.appendChild(svgEl('line', { x1: x0, y1: y0 - 5, x2: x0, y2: y0 + 5, stroke: '#1c1f24', 'stroke-width': 2 }));
  g.appendChild(svgEl('line', { x1: x0 + shown, y1: y0 - 5, x2: x0 + shown, y2: y0 + 5, stroke: '#1c1f24', 'stroke-width': 2 }));
  const label = unit === 'mm' ? `${mult} m` : `${mult} ft`;
  const text = svgEl('text', { x: x0, y: y0 - 8, fill: '#1c1f24', 'font-size': 11, 'font-family': 'inherit', 'paint-order': 'stroke', stroke: '#ffffffcc', 'stroke-width': 3 });
  text.textContent = label;
  g.appendChild(text);
  gChrome.appendChild(g);
}

// ---------------------------------------------------------------- walls / floors
function renderFloorsAndWalls() {
  clear(gFloors);
  clear(gWalls);
  for (const room of FLAT.rooms) {
    if (room.exterior) continue;
    const poly = svgEl('polygon', { points: pointsAttr(room.polygon), fill: floorColor(room), stroke: 'none', 'data-room': room.id });
    gFloors.appendChild(poly);
  }
  // duct / AC ledge drawn as light hatched exterior voids, still useful visual context
  for (const room of FLAT.rooms) {
    if (!room.exterior) continue;
    const poly = svgEl('polygon', { points: pointsAttr(room.polygon), fill: '#00000010', stroke: '#00000030', 'stroke-width': 0.5, 'stroke-dasharray': '2,2' });
    gFloors.appendChild(poly);
  }
  for (const wall of FLAT.walls) {
    const rect = svgEl('rect', {
      x: Math.min(wall.x0, wall.x1), y: Math.min(wall.y0, wall.y1),
      width: Math.abs(wall.x1 - wall.x0), height: Math.abs(wall.y1 - wall.y0),
      fill: wall.exterior ? '#2A2D31' : '#4A4D52', stroke: 'none', 'data-wall': wall.id,
    });
    gWalls.appendChild(rect);
  }
}

function renderOpenings() {
  clear(gOpenings);
  for (const op of FLAT.openings) gOpenings.appendChild(renderOpening(op));
}

function renderFurniture() {
  clear(gFurniture);
  furnNodeData.clear();
  const showInterior = currentState?.interior !== false; // default true if the caller hasn't set it
  const showLoose = currentState?.furniture !== false;
  for (const it of FLAT.furniture) {
    // layer:'structure' items (doors, WC/shower/pony-wall fixtures) always render — no toggle for
    // them, matching the 3D engine and the brief's "'structure' items always on". 'builtin' is
    // gated by the Interior toggle, 'loose' by the Furniture toggle — independently, per brief #8
    // ("make plan2d honour the Interior/Furniture layers... filter by item.layer").
    if (it.layer === 'builtin' && !showInterior) continue;
    if (it.layer === 'loose' && !showLoose) continue;
    if (it.plan && it.plan !== planOf({ interior: showInterior, proposed: currentState?.proposed })) continue;
    gFurniture.appendChild(renderFurnitureItem(it));
  }
  gFurniture.style.display = '';
}

// ---------------------------------------------------------------- tooltip
function ensureTooltip() {
  if (tooltipEl) return tooltipEl;
  tooltipEl = document.createElement('div');
  tooltipEl.setAttribute('data-plan2d-tooltip', '1');
  tooltipEl.style.cssText = [
    'position:absolute', 'pointer-events:none', 'z-index:20', 'max-width:260px',
    'background:rgba(28,31,36,0.95)', 'color:#e8e8e8', 'font-size:12px', 'line-height:1.4',
    'padding:8px 10px', 'border-radius:8px', 'box-shadow:0 2px 10px rgba(0,0,0,0.35)',
    'display:none', 'font-family:inherit',
  ].join(';');
  el.appendChild(tooltipEl);
  return tooltipEl;
}

function showTooltipFor(it, clientX, clientY) {
  const tip = ensureTooltip();
  const rect = el.getBoundingClientRect();
  const provColor = PROV_COLOR[it.provenance] || PROV_COLOR.derived;
  tip.innerHTML = `
    <div style="font-weight:600;margin-bottom:3px;">${it.name}</div>
    <div>${fmtDims(it.dims?.w ?? it.w, it.dims?.d ?? it.d, it.dims?.h ?? it.h, currentState.unit)}</div>
    <div style="margin:3px 0;"><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${provColor};margin-right:5px;"></span>${it.provenance}</div>
    ${(workOf(it.id)?.parts || []).map(([p, f]) => `<div style="color:#cfcac3;">${p}: ${label(FINISHES[f])}</div>`).join('')}
  `;
  let x = clientX - rect.left + 14;
  let y = clientY - rect.top + 14;
  tip.style.display = 'block';
  // clamp inside container after sizing
  const tw = tip.offsetWidth, th = tip.offsetHeight;
  if (x + tw > rect.width) x = clientX - rect.left - tw - 14;
  if (y + th > rect.height) y = clientY - rect.top - th - 14;
  tip.style.left = `${Math.max(0, x)}px`;
  tip.style.top = `${Math.max(0, y)}px`;
}

function hideTooltip() {
  if (tooltipEl) tooltipEl.style.display = 'none';
}

function furnitureAtClientPoint(clientX, clientY) {
  const nodes = document.elementsFromPoint ? document.elementsFromPoint(clientX, clientY) : [document.elementFromPoint(clientX, clientY)];
  for (const n of nodes) {
    let node = n;
    while (node && node !== svg) {
      if (furnNodeData.has(node)) return furnNodeData.get(node);
      node = node.parentNode;
    }
  }
  return null;
}

// ---------------------------------------------------------------- pointer / gesture handling
function clientToLocal(clientX, clientY) {
  const rect = el.getBoundingClientRect();
  return [clientX - rect.left, clientY - rect.top];
}

function onPointerDown(e) {
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  svg.setPointerCapture?.(e.pointerId);
  if (pointers.size === 1) {
    dragLast = { x: e.clientX, y: e.clientY };
  } else if (pointers.size === 2) {
    const pts = [...pointers.values()];
    pinchStartDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
    pinchStartScale = cam.scale;
    const midClientX = (pts[0].x + pts[1].x) / 2, midClientY = (pts[0].y + pts[1].y) / 2;
    const [lx, ly] = clientToLocal(midClientX, midClientY);
    pinchMidWorld = screenToWorld(lx, ly);
    dragLast = null;
  }
}

function onPointerMove(e) {
  if (!pointers.has(e.pointerId)) return;
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

  if (pointers.size === 1 && dragLast) {
    const dx = e.clientX - dragLast.x, dy = e.clientY - dragLast.y;
    dragLast = { x: e.clientX, y: e.clientY };
    panByScreenDelta(dx, dy);
    hideTooltip();
  } else if (pointers.size === 2) {
    const pts = [...pointers.values()];
    const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
    if (pinchStartDist && dist > 0) {
      const factor = dist / pinchStartDist;
      cam.scale = pinchStartScale * factor;
      clampCamera();
      const [sx, sy] = worldToScreen(pinchMidWorld[0], pinchMidWorld[1]);
      const midClientX = (pts[0].x + pts[1].x) / 2, midClientY = (pts[0].y + pts[1].y) / 2;
      const [lx, ly] = clientToLocal(midClientX, midClientY);
      cam.tx += lx - sx;
      cam.ty += ly - sy;
      applyCamera();
    }
  } else if (pointers.size === 1 && !dragLast) {
    // hover tooltip (mouse, no button held) — only when not dragging
    const it = furnitureAtClientPoint(e.clientX, e.clientY);
    if (it) showTooltipFor(it, e.clientX, e.clientY);
    else hideTooltip();
  }
}

function onPointerUp(e) {
  pointers.delete(e.pointerId);
  svg.releasePointerCapture?.(e.pointerId);
  if (pointers.size < 2) { pinchStartDist = null; pinchMidWorld = null; }
  if (pointers.size === 1) {
    const [p] = [...pointers.values()];
    dragLast = { x: p.x, y: p.y };
  } else if (pointers.size === 0) {
    dragLast = null;
  }
}

function onPointerLeave(e) {
  // keep drag state if captured; just hide hover tooltip for mouse
  if (e.pointerType === 'mouse') hideTooltip();
}

// plain mousemove hover for non-pointer-capturing browsers / simple hover without any button
function onMouseMoveHover(e) {
  if (pointers.size > 0) return; // dragging handled by pointer events
  const it = furnitureAtClientPoint(e.clientX, e.clientY);
  if (it) showTooltipFor(it, e.clientX, e.clientY);
  else hideTooltip();
}

function onWheel(e) {
  e.preventDefault();
  const [lx, ly] = clientToLocal(e.clientX, e.clientY);
  const factor = Math.exp(-e.deltaY * 0.0015);
  zoomAtScreenPoint(factor, lx, ly);
}

function onDblClick(e) {
  // double-click on a room's floor/wall also zooms to it. e.target is unreliable here: while a
  // pointer is captured (see onPointerDown), the browser routes target resolution for subsequent
  // mouse/click events to the capturing element (the <svg> root), not the element under the cursor.
  // Resolve the real element at the click point directly instead.
  const nodes = document.elementsFromPoint ? document.elementsFromPoint(e.clientX, e.clientY) : [e.target];
  for (const n of nodes) {
    const roomId = n?.getAttribute?.('data-room');
    if (roomId) { zoomToRoom(roomId); return; }
  }
}

// tap-to-show-tooltip on touch (no hover available)
function onClick(e) {
  if (e.pointerType === 'touch' || e.detail === 0) {
    const it = furnitureAtClientPoint(e.clientX, e.clientY);
    if (it) { showTooltipFor(it, e.clientX, e.clientY); el.dispatchEvent(new CustomEvent('plan-item', { detail: it })); return; }
  }
  // tapping empty space dismisses tooltip
  const it = furnitureAtClientPoint(e.clientX, e.clientY);
  if (it) el.dispatchEvent(new CustomEvent('plan-item', { detail: it }));
  if (!it) hideTooltip();
}

function onKeyDown(e) {
  // Only act when the plan view's container (or something inside it) has focus-ish context; since the
  // app has a single active view at a time, listen globally but ignore when typing in a form control.
  const tag = (document.activeElement?.tagName || '').toLowerCase();
  if (tag === 'input' || tag === 'select' || tag === 'textarea') return;
  if (el.offsetParent === null) return; // view not visible
  const panStep = 60;
  switch (e.key) {
    case 'ArrowLeft': panByScreenDelta(panStep, 0); e.preventDefault(); break;
    case 'ArrowRight': panByScreenDelta(-panStep, 0); e.preventDefault(); break;
    case 'ArrowUp': panByScreenDelta(0, panStep); e.preventDefault(); break;
    case 'ArrowDown': panByScreenDelta(0, -panStep); e.preventDefault(); break;
    case '+': case '=': zoomAtScreenPoint(1.2, viewW / 2, viewH / 2); e.preventDefault(); break;
    case '-': case '_': zoomAtScreenPoint(1 / 1.2, viewW / 2, viewH / 2); e.preventDefault(); break;
    case '0': fitToScreen(); e.preventDefault(); break;
  }
}

// ---------------------------------------------------------------- resize handling
function handleResize() {
  const rect = el.getBoundingClientRect();
  viewW = Math.max(1, Math.round(rect.width));
  viewH = Math.max(1, Math.round(rect.height - (parseFloat(getComputedStyle(el).paddingTop) || 0)));
  svg.setAttribute('width', viewW);
  svg.setAttribute('height', viewH);
  svg.setAttribute('viewBox', `0 0 ${viewW} ${viewH}`);
  fitToScreen();
}

// ---------------------------------------------------------------- init / update
export function init(containerEl, flatData, state) {
  el = containerEl;
  FLAT = flatData;
  // app.js mutates its one `state` object in place (never passes a new object reference), so to detect
  // *what changed* between init/update calls we must keep our own snapshot rather than aliasing `state`.
  currentState = { ...state };

  el.innerHTML = '';
  // Do NOT force position here: index.html's stylesheet already sets #view2d to
  // `position: absolute; inset: 0` so it fills #viewport under the toolbar. An inline
  // style always wins over a stylesheet rule regardless of specificity, so setting
  // `position: relative` here (even as a `|| 'relative'` fallback, since el.style.position
  // reads back as '' for a value set only in CSS) silently clobbers that and collapses the
  // container to its content's auto height. The SVG inside is created with width/height
  // '100%', which against a height-less `relative` parent resolves to the UA default
  // replaced-element size (300x150 clamped to the available 150px here), so the whole
  // plan rendered inside a 150px-tall strip with the rest of the viewport black/blank.
  el.style.touchAction = 'none';
  el.style.background = '#F4F4F2';
  el.style.userSelect = 'none';

  svg = svgEl('svg', { width: '100%', height: '100%', style: 'display:block;touch-action:none;' });

  const defs = svgEl('defs');
  const hatch = svgEl('pattern', { id: 'hatchLoft', width: 6, height: 6, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' });
  hatch.appendChild(svgEl('rect', { width: 6, height: 6, fill: '#ffffff00' }));
  hatch.appendChild(svgEl('line', { x1: 0, y1: 0, x2: 0, y2: 6, stroke: '#ffffff', 'stroke-width': 2, opacity: 0.35 }));
  defs.appendChild(hatch);
  svg.appendChild(defs);

  gWorld = svgEl('g', { 'data-layer': 'world' });
  gFloors = svgEl('g', { 'data-layer': 'floors' });
  gWalls = svgEl('g', { 'data-layer': 'walls' });
  gOpenings = svgEl('g', { 'data-layer': 'openings' });
  gFurniture = svgEl('g', { 'data-layer': 'furniture' });
  gWorld.appendChild(gFloors);
  gWorld.appendChild(gWalls);
  gWorld.appendChild(gOpenings);
  gWorld.appendChild(gFurniture);
  svg.appendChild(gWorld);

  const gScreen = svgEl('g', { 'data-layer': 'screen' });
  gDims = svgEl('g', { 'data-layer': 'dims' });
  gNames = svgEl('g', { 'data-layer': 'names' });
  gScreen.appendChild(gDims);
  gScreen.appendChild(gNames);
  svg.appendChild(gScreen);

  gChrome = svgEl('g', { 'data-layer': 'chrome' });
  svg.appendChild(gChrome);

  el.appendChild(svg);
  ensureTooltip();

  renderFloorsAndWalls();
  renderOpenings();
  renderFurniture();

  // events
  svg.addEventListener('pointerdown', onPointerDown);
  svg.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('pointercancel', onPointerUp);
  svg.addEventListener('pointerleave', onPointerLeave);
  svg.addEventListener('mousemove', onMouseMoveHover);
  svg.addEventListener('wheel', onWheel, { passive: false });
  svg.addEventListener('dblclick', onDblClick);
  svg.addEventListener('click', onClick);
  window.addEventListener('keydown', onKeyDown);

  resizeObserver = new ResizeObserver(() => handleResize());
  resizeObserver.observe(el);

  handleResize(); // sets viewW/viewH and fits

  if (state.room) zoomToRoom(state.room);
}

export function update(state) {
  if (!el) return;
  const prev = currentState;
  const roomChanged = prev.room !== state.room;
  const layersChanged = prev.furniture !== state.furniture || prev.interior !== state.interior || prev.proposed !== state.proposed;
  currentState = { ...state }; // fresh snapshot for the next diff; see note in init()

  if (layersChanged) renderFurniture();
  if (!state.furniture && !state.interior) hideTooltip();

  // dims/labels are cheap to re-render (small DOM); covers dimensions toggle + unit change
  renderScreenLayer();

  if (roomChanged) {
    if (state.room) zoomToRoom(state.room);
    else fitToScreen();
  }
}
