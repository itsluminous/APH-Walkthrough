// Flying: where the camera may go under the ceiling, and where a landing touches down. One-inch grids over the plan.
import { layerOn } from '../data/layers.js';
const W = 440, N = 575, EDGE = 5, WALL = 10;
let roomOf = null, air = null;
function grids(flat) {
  const rooms = flat.rooms.filter((r) => !r.exterior); roomOf = new Uint8Array(W * N); air = new Uint8Array(W * N);
  rooms.forEach((r, i) => { const xs = r.polygon.map((p) => p[0]), ys = r.polygon.map((p) => p[1]); for (let y = Math.floor(Math.min(...ys)); y <= Math.max(...ys); y++) for (let x = Math.floor(Math.min(...xs)); x <= Math.max(...xs); x++) if (flat.helpers.pointInPoly(x + 0.01, y + 0.01, r.polygon)) roomOf[y * W + x] = i + 1; });
  // open air: every room, plus the walls between two rooms (they can be flown through); outer walls stay shut
  const open = roomOf.map((v) => (v ? 1 : 0)), bridge = (at, n, step) => { for (let i = 0, last = -1e9; i < n; i++) { const q = at + i * step; if (!roomOf[q]) continue; if (i - last > 1 && i - last <= WALL) for (let j = last + 1; j < i; j++) open[at + j * step] = 1; last = i; } };
  for (let y = 0; y < N; y++) bridge(y * W, W, 1); for (let x = 0; x < W; x++) bridge(x, N, W);
  for (let y = EDGE; y < N - EDGE; y++) for (let x = EDGE; x < W - EDGE; x++) { let ok = open[y * W + x]; for (let a = 0; ok && a < 16; a++) ok = open[Math.round(y + Math.sin(a * 0.3927) * EDGE) * W + Math.round(x + Math.cos(a * 0.3927) * EDGE)]; air[y * W + x] = ok ? 1 : 0; }
  grids.out = rooms.map((r) => /^balcony/.test(r.id));
}
export function canFly(flat, x, y) { if (!air) grids(flat); x = Math.round(x); y = Math.round(y); return x >= 0 && y >= 0 && x < W && y < N && !!air[y * W + x]; }
// Nearest free spot [x,y] in inches: clear of walls, furniture and shut doors, and with a way out on foot (doors can be opened).
// Balconies count only when hovering over one.
export function landing(flat, colliders, vis, open, x, y, R) {
  if (!air) grids(flat); const shut = new Uint8Array(W * N), stuck = new Uint8Array(W * N), r = R + 0.2, r2 = r * r;
  for (const c of colliders) { if (!layerOn(c.layer, vis) || (c.part && open[c.part] > 0.5)) continue; for (let j = Math.max(0, Math.ceil(c.y0 - r)); j <= Math.min(N - 1, c.y1 + r); j++) for (let i = Math.max(0, Math.ceil(c.x0 - r)); i <= Math.min(W - 1, c.x1 + r); i++) { const dx = i - Math.max(c.x0, Math.min(c.x1, i)), dy = j - Math.max(c.y0, Math.min(c.y1, j)); if (dx * dx + dy * dy < r2) { shut[j * W + i] = 1; if (!c.part) stuck[j * W + i] = 1; } } }
  const seen = new Uint8Array(W * N), q = new Int32Array(W * N); let n = 0; const go = (p) => { if (p >= 0 && p < seen.length && !seen[p] && !stuck[p]) { seen[p] = 1; q[n++] = p; } }; go(178 * W + 380); // from the foyer floor
  for (let h = 0; h < n; h++) { const p = q[h], i = p % W; if (i) go(p - 1); if (i < W - 1) go(p + 1); go(p - W); go(p + W); }
  const here = roomOf[Math.round(y) * W + Math.round(x)], over = here && grids.out[here - 1]; let best = null, bd = Infinity;
  for (let h = 0; h < n; h++) { const p = q[h], m = roomOf[p]; if (!m || shut[p] || (grids.out[m - 1] && !over)) continue; const i = p % W, j = (p - i) / W, d = (i - x) ** 2 + (j - y) ** 2; if (d < bd) { bd = d; best = [i, j]; } }
  return best;
}
