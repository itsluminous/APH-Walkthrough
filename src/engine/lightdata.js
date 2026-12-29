// Baked light file: gzip of [atlas RGB9E5 texels][vertex RGB9E5], read by both the page and the baker.
import * as THREE from 'three';
export const lightName = (night, interior, furniture, proposed) => `${night ? 'night' : 'day'}-${interior ? 1 : 0}${furniture ? 1 : 0}${interior && proposed ? 'p' : ''}.lm`;
export function encode9e5(r, g, b) { const m = Math.max(r, g, b, 1e-9), e = Math.max(-16, Math.floor(Math.log2(m))) + 1, d = 2 ** (e - 9), q = (v) => Math.min(511, Math.round(v / d)); return ((e + 15) << 27 | q(b) << 18 | q(g) << 9 | q(r)) >>> 0; }
export function decode9e5(v, out, i) { const s = 2 ** ((v >>> 27) - 24); out[i] = (v & 511) * s; out[i + 1] = (v >>> 9 & 511) * s; out[i + 2] = (v >>> 18 & 511) * s; }
export async function loadLight(url, kit) {
  const r = await fetch(url); if (!r.ok) throw new Error(`light ${r.status}`);
  const buf = new Uint32Array(await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()), { w, h } = kit.atlas, n = w * h;
  let total = 0; for (const b of kit.buckets.values()) total += b.pos.length / 3; if (buf.length !== n + total) throw new Error(`light file does not match the model (${buf.length} vs ${n + total}); run npm run bake`);
  const map = new THREE.DataTexture(buf.slice(0, n), w, h, THREE.RGBFormat, THREE.UnsignedInt5999Type); map.minFilter = map.magFilter = THREE.LinearFilter; map.generateMipmaps = false; map.channel = 1; map.needsUpdate = true;
  const verts = new Float32Array(total * 3); for (let i = 0; i < total; i++) decode9e5(buf[n + i], verts, i * 3); return { map, verts };
}
