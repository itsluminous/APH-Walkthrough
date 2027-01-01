// Flying: how far the camera may go above the open flat, and where a landing touches down (one-inch grid over the plan).
import { layerOn } from '../data/layers.js';
const W = 440, N = 575, AROUND = 60;
let roomOf = null;
function grids(flat) {
  const rooms = flat.rooms.filter((r) => !r.exterior); roomOf = new Uint8Array(W * N);
  rooms.forEach((r, i) => { const xs = r.polygon.map((p) => p[0]), ys = r.polygon.map((p) => p[1]); for (let y = Math.floor(Math.min(...ys)); y <= Math.max(...ys); y++) for (let x = Math.floor(Math.min(...xs)); x <= Math.max(...xs); x++) if (flat.helpers.pointInPoly(x + 0.01, y + 0.01, r.polygon)) roomOf[y * W + x] = i + 1; });
  grids.out = rooms.map((r) => /^balcony/.test(r.id));
}
export const inAir = (x, y) => [Math.max(-AROUND, Math.min(W + AROUND, x)), Math.max(-AROUND, Math.min(N + AROUND, y))];
// Nearest free spot [x,y] in inches: clear of walls, furniture and shut doors, and with a way out on foot (doors can be opened).
// Balconies count only when hovering over one.
export function landing(flat, colliders, vis, open, x, y, R) {
  if (!roomOf) grids(flat); const shut = new Uint8Array(W * N), stuck = new Uint8Array(W * N), r = R + 0.2, r2 = r * r;
  for (const c of colliders) { if (!layerOn(c.layer, vis) || (c.part && open[c.part] > 0.5)) continue; for (let j = Math.max(0, Math.ceil(c.y0 - r)); j <= Math.min(N - 1, c.y1 + r); j++) for (let i = Math.max(0, Math.ceil(c.x0 - r)); i <= Math.min(W - 1, c.x1 + r); i++) { const dx = i - Math.max(c.x0, Math.min(c.x1, i)), dy = j - Math.max(c.y0, Math.min(c.y1, j)); if (dx * dx + dy * dy < r2) { shut[j * W + i] = 1; if (!c.part) stuck[j * W + i] = 1; } } }
  const seen = new Uint8Array(W * N), q = new Int32Array(W * N); let n = 0; const go = (p) => { if (p >= 0 && p < seen.length && !seen[p] && !stuck[p]) { seen[p] = 1; q[n++] = p; } }; go(178 * W + 380); // from the foyer floor
  for (let h = 0; h < n; h++) { const p = q[h], i = p % W; if (i) go(p - 1); if (i < W - 1) go(p + 1); go(p - W); go(p + W); }
  const [hx, hy] = [Math.round(x), Math.round(y)], here = hx >= 0 && hy >= 0 && hx < W && hy < N && roomOf[hy * W + hx], over = here && grids.out[here - 1]; let best = null, bd = Infinity;
  for (let h = 0; h < n; h++) { const p = q[h], m = roomOf[p]; if (!m || shut[p] || (grids.out[m - 1] && !over)) continue; const i = p % W, j = (p - i) / W, d = (i - x) ** 2 + (j - y) ** 2; if (d < bd) { bd = d; best = [i, j]; } }
  return best;
}
