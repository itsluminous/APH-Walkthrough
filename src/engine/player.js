// First-person walker: circle against rectangles, eased motion, mouse / touch / keys.
import { M, yawFacing, headingFromYaw } from './coords.js';
import { layerOn } from '../data/layers.js';
import { canFly, landing } from './fly.js';
const R = 9 * M, EYE = 1.55, LOW = 0.6, HIGH = 104 * M, WALK = 1.55, RUN = 3.1;
export class Player {
  constructor(cam, kit) { this.cam = cam; this.kit = kit; this.x = 0; this.z = 0; this.yaw = 0; this.pitch = 0; this.vx = 0; this.vz = 0; this.keys = new Set(); this.joy = [0, 0]; this.bob = 0; this.ty = 0; this.tp = 0; this.duck = false; this.fly = false; this.down = null; this.eye = EYE; }
  place(px, py, lx, ly, pitch = -0.04) { this.x = px * M; this.z = py * M; this.yaw = this.ty = yawFacing(lx - px, ly - py); this.pitch = this.tp = pitch; this.vx = this.vz = 0; this.apply(); }
  // fly just under the ceiling, over furniture and through inner walls; coming down glides to the nearest free floor first
  setFly(on, now) {
    if (on) { this.fly = true; this.down = null; this.duck = false; if (this.tp > -0.45) this.tp = -0.5; return; } if (!this.fly || this.down) return;
    const q = landing(this.kit.flat, this.kit.colliders, this.vis, this.open, this.x / M, this.z / M, R / M); this.down = q ? [q[0] * M, q[1] * M] : [this.x, this.z]; this.vx = this.vz = 0; this.tp = Math.max(this.tp, -0.12);
    if (now) { [this.x, this.z] = this.down; this.eye = EYE; this.fly = false; this.down = null; }
  }
  glide(dt) { // over to the spot, then straight down
    const dx = this.down[0] - this.x, dz = this.down[1] - this.z, l = Math.hypot(dx, dz), s = Math.min(l, Math.max(0.6, l * 5) * dt); if (l > 1e-4) { this.x += dx / l * s; this.z += dz / l * s; } const near = l < 0.06;
    this.eye += ((near ? EYE : HIGH) - this.eye) * (1 - Math.exp(-dt * 6)); if (near && this.eye - EYE < 0.02) { [this.x, this.z] = this.down; this.fly = false; this.down = null; }
  }
  drift(dx, dz) { const ok = (x, z) => canFly(this.kit.flat, x / M, z / M), x = this.x, z = this.z; if (ok(x + dx, z + dz)) { this.x += dx; this.z += dz; } else if (ok(x + dx, z)) this.x += dx; else if (ok(x, z + dz)) this.z += dz; else if (!ok(x, z)) { this.x += dx; this.z += dz; [this.x, this.z] = this.resolve(this.x, this.z); } }
  settle() { if (!this.fly) [this.x, this.z] = this.resolve(this.x, this.z); else if (this.down) { this.down = null; this.setFly(false); } } // after the rooms change around the visitor
  look(dx, dy) { this.ty -= dx; this.tp = Math.max(-1.35, Math.min(1.35, this.tp - dy)); }
  blocked(c) { if (!layerOn(c.layer, this.vis)) return false; if (c.part && this.open[c.part] > 0.5) return false; return true; }
  resolve(x, z) { for (let it = 0; it < 3; it++) for (const c of this.kit.colliders) { if (!this.blocked(c)) continue; const a = c.x0 * M, b = c.x1 * M, d = c.y0 * M, e = c.y1 * M, qx = Math.max(a, Math.min(b, x)), qz = Math.max(d, Math.min(e, z)); let dx = x - qx, dz = z - qz; const l = Math.hypot(dx, dz); if (l >= R) continue; if (l > 1e-5) { x = qx + dx / l * R; z = qz + dz / l * R; } else { const s = [[x - a, -1, 0], [b - x, 1, 0], [z - d, 0, -1], [e - z, 0, 1]].sort((p, q) => p[0] - q[0])[0]; x += s[1] * (s[0] + R); z += s[2] * (s[0] + R); } } return [x, z]; }
  update(dt) {
    const k = this.keys, has = (...a) => a.some((c) => k.has(c)); let f = (has('KeyW', 'ArrowUp') ? 1 : 0) - (has('KeyS', 'ArrowDown') ? 1 : 0) - this.joy[1], s = (has('KeyD') ? 1 : 0) - (has('KeyA') ? 1 : 0) + this.joy[0]; if (has('ArrowLeft')) this.ty += 1.9 * dt; if (has('ArrowRight')) this.ty -= 1.9 * dt;
    const l = Math.hypot(f, s); if (l > 1) { f /= l; s /= l; } const sp = has('ShiftLeft', 'ShiftRight') || Math.hypot(...this.joy) > 0.97 && this.joyRun ? RUN : WALK, sy = Math.sin(this.yaw), cy = Math.cos(this.yaw), tx = (-sy * f + cy * s) * sp, tz = (-cy * f - sy * s) * sp, e = 1 - Math.exp(-dt * 11);
    this.vx += (tx - this.vx) * e; this.vz += (tz - this.vz) * e; const g = 1 - Math.exp(-dt * 28); this.yaw += (this.ty - this.yaw) * g; this.pitch += (this.tp - this.pitch) * g;
    if (this.fly) { if (this.down) this.glide(dt); else { this.drift(this.vx * dt, this.vz * dt); this.eye += (HIGH - this.eye) * (1 - Math.exp(-dt * 5)); } this.moving = false; this.apply(); return; }
    const n = Math.max(1, Math.ceil(Math.hypot(this.vx, this.vz) * dt / (R * 0.5))); for (let i = 0; i < n; i++) { const ox = this.x, oz = this.z;[this.x, this.z] = this.resolve(ox + this.vx * dt / n, oz + this.vz * dt / n); if (i === n - 1 && dt > 0) { const ax = (this.x - ox) * n / dt, az = (this.z - oz) * n / dt; if (Math.hypot(ax, az) < Math.hypot(this.vx, this.vz)) { this.vx = ax; this.vz = az; } } }
    this.eye += ((this.duck ? LOW : EYE) - this.eye) * (1 - Math.exp(-dt * 12)); this.moving = Math.hypot(this.vx, this.vz) > 0.05; this.bob += Math.hypot(this.vx, this.vz) * dt; this.apply();
  }
  apply() { this.cam.position.set(this.x, this.eye + (this.moving ? Math.sin(this.bob * 4.6) * 0.006 : 0), this.z); this.cam.rotation.set(this.pitch, this.yaw, 0, 'YXZ'); }
  get plan() { return [this.x / M, this.z / M, headingFromYaw(this.yaw)]; }
}
