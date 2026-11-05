// minimap.js — bottom-right SVG minimap for the APH 3D walkthrough.
// Self-contained: builds its own small SVG from FLAT room polygons (inches), independent of
// plan2d.js's heavier pan/zoom/tooltip plan renderer. North stays up; the view pans (via a CSS
// transform on an inner <g>) so the player marker stays centred in the fixed-size viewport.
//
// Exports createMinimap(container, FLAT) -> { setPlayer(x, y, yawRad), setRoom(id), destroy }

const SVGNS = 'http://www.w3.org/2000/svg';
const SCALE = 0.55; // px per inch

function svgEl(tag, attrs = {}) {
  const n = document.createElementNS(SVGNS, tag);
  for (const k in attrs) {
    if (attrs[k] === undefined || attrs[k] === null) continue;
    n.setAttribute(k, attrs[k]);
  }
  return n;
}
function pointsAttr(poly) { return poly.map(([x, y]) => `${x},${y}`).join(' '); }

function roomLabelAnchor(room) {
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

/**
 * @param {HTMLElement} container — the fixed-size element the minimap fills (e.g. #minimapWrap).
 * @param {object} FLAT — the canonical flat-data.js FLAT object (rooms, walls, meta.envelope).
 * @returns {{ setPlayer(x:number,y:number,yaw:number):void, setRoom(id:string|null):void, destroy():void }}
 */
export function createMinimap(container, FLAT) {
  let viewW = container.clientWidth || 210;
  let viewH = container.clientHeight || 210;

  const svg = svgEl('svg', {
    width: '100%', height: '100%',
    class: 'plan', // matches reference.css's ".minimap .plan" / ".plan text.here" selectors
    viewBox: `0 0 ${viewW} ${viewH}`,
    style: 'display:block;', 'aria-hidden': 'true',
  });

  const gPan = svgEl('g'); // translated every setPlayer() call so the player stays centred
  const gRooms = svgEl('g');
  const gWalls = svgEl('g');
  const gNames = svgEl('g');
  const gPlayer = svgEl('g'); // NOT inside gPan — stays fixed at viewport centre

  gPan.appendChild(gRooms);
  gPan.appendChild(gWalls);
  gPan.appendChild(gNames);
  svg.appendChild(gPan);
  svg.appendChild(gPlayer);

  // ---- static geometry (built once; FLAT does not change at runtime) ----
  let currentRoomId = null;
  const nameNodes = new Map(); // roomId -> <text>

  for (const room of FLAT.rooms) {
    if (room.exterior) continue;
    gRooms.appendChild(svgEl('polygon', {
      points: pointsAttr(room.polygon),
      fill: '#fbfaf6', stroke: 'rgba(42,44,48,.22)', 'stroke-width': 1 / SCALE,
    }));
  }
  for (const wall of FLAT.walls) {
    gWalls.appendChild(svgEl('rect', {
      x: Math.min(wall.x0, wall.x1), y: Math.min(wall.y0, wall.y1),
      width: Math.max(Math.abs(wall.x1 - wall.x0), 0.1),
      height: Math.max(Math.abs(wall.y1 - wall.y0), 0.1),
      fill: wall.exterior ? '#1c1d1f' : '#3a3c3f',
    }));
  }
  for (const room of FLAT.rooms) {
    if (room.exterior) continue;
    const [cx, cy] = roomLabelAnchor(room);
    const t = svgEl('text', {
      x: cx, y: cy,
      'text-anchor': 'middle', 'dominant-baseline': 'middle',
      'font-size': 14, 'font-family': "'Inter', sans-serif", 'font-weight': 600,
      class: 'room-label', 'data-room': room.id,
    });
    t.textContent = room.name;
    gNames.appendChild(t);
    nameNodes.set(room.id, t);
  }

  // player marker: accent triangle with a soft glow, pointing in the walk direction (+y = south = yaw 0 convention
  // matches walk3d's yaw-about-Y; rotation is applied live in setPlayer).
  const playerGroup = svgEl('g');
  const glow = svgEl('circle', { cx: 0, cy: 0, r: 13, fill: '#e0552d', opacity: 0.22 });
  const tri = svgEl('path', {
    d: 'M 0 -9 L 7 7 L 0 3 L -7 7 Z',
    fill: '#e0552d', stroke: '#fff8f4', 'stroke-width': 1,
  });
  playerGroup.appendChild(glow);
  playerGroup.appendChild(tri);
  gPlayer.appendChild(playerGroup);

  // container (#minimapWrap) already holds a `.room` label div in the reference DOM structure
  // (spec/72 §7: `.minimap` > `.room` text child + `svg.plan` + ... ) — preserve it rather than
  // wiping it out, so main.js's room-bar text (written into that div) survives this init.
  const existingRoomLabel = container.querySelector('.room');
  container.innerHTML = '';
  if (existingRoomLabel) container.appendChild(existingRoomLabel);
  container.appendChild(svg);

  function resize() {
    viewW = container.clientWidth || viewW;
    viewH = container.clientHeight || viewH;
    svg.setAttribute('viewBox', `0 0 ${viewW} ${viewH}`);
    playerGroup.setAttribute('transform', `translate(${viewW / 2}, ${viewH / 2})`);
  }

  const ro = new ResizeObserver(resize);
  ro.observe(container);
  resize();

  let lastX = null, lastY = null, lastYaw = 0;

  function setPlayer(x, y, yawRad) {
    lastX = x; lastY = y; lastYaw = yawRad || 0;
    // Pan so world point (x,y) lands at viewport centre; north stays up (no camera-yaw rotation
    // of the map itself — only the player marker rotates to show heading).
    const tx = viewW / 2 - x * SCALE;
    const ty = viewH / 2 - y * SCALE;
    gPan.setAttribute('transform', `translate(${tx}, ${ty}) scale(${SCALE})`);
    const deg = (lastYaw * 180) / Math.PI;
    playerGroup.setAttribute('transform', `translate(${viewW / 2}, ${viewH / 2}) rotate(${deg})`);
  }

  function setRoom(id) {
    if (id === currentRoomId) return;
    if (currentRoomId && nameNodes.has(currentRoomId)) {
      nameNodes.get(currentRoomId).classList.remove('here');
    }
    currentRoomId = id;
    if (id && nameNodes.has(id)) {
      nameNodes.get(id).classList.add('here');
    }
  }

  function destroy() {
    ro.disconnect();
    container.innerHTML = '';
  }

  // Centre on the flat's envelope initially, before the first real position arrives.
  const env = FLAT.meta && FLAT.meta.envelope;
  if (env) setPlayer((env.x0 + env.x1) / 2, (env.y0 + env.y1) / 2, 0);

  return { setPlayer, setRoom, destroy };
}

export default createMinimap;
