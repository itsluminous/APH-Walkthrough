// GPU path tracer (runs in headless Chromium, see run.mjs). Output: irradiance for every lightmap texel and vertex.
import * as THREE from 'three';
import { layerOn } from '../../src/data/layers.js';
import { MeshBVH, MeshBVHUniformStruct, BVHShaderGLSL, FloatVertexAttributeTexture, SAH } from 'three-mesh-bvh';
import { buildHome } from '../../src/engine/build/index.js';
import { partMatrix } from '../../src/engine/build/kit.js';
import { PALETTE } from '../../src/engine/build/palette.js';
import { SKY_GLSL, SUN_DIR } from '../../src/engine/sky.js';
import { encode9e5 } from '../../src/engine/lightdata.js';

const kit = buildHome(), renderer = new THREE.WebGLRenderer({ powerPreference: 'high-performance' }), gl = renderer.getContext(); gl.getExtension('EXT_color_buffer_float');
const mats = kit.parts.map((p) => (p ? partMatrix(p, p.open0) : new THREE.Matrix4())), nms = mats.map((m) => new THREE.Matrix3().getNormalMatrix(m));
const NOHIT = new Set(['glass', 'panelGlass', 'smoke', 'sheer', 'frosted']);
const on = layerOn;
const p = new THREE.Vector3(), n = new THREE.Vector3(), col = new THREE.Color();
function world(b, i) { p.fromArray(b.pos, i * 3); n.fromArray(b.nor, i * 3); const q = b.part[i]; if (q) { p.applyMatrix4(mats[q]); n.applyMatrix3(nms[q]).normalize(); } }
function occluders(v, noFronts) {
  const pos = [], al = [], idx = [];
  for (const b of kit.buckets.values()) { if (!on(b.layer, v) || NOHIT.has(b.mat)) continue; const d = PALETTE[b.mat], base = pos.length / 3; col.setHex(d.albedo ?? d.color).multiplyScalar(d.lamp ? 0.8 : 1); for (let i = 0; i < b.pos.length / 3; i++) { world(b, i); pos.push(p.x, p.y, p.z); al.push(col.r, col.g, col.b, 1); } for (let i = 0; i < b.idx.length; i += 3) { const q = b.part[b.idx[i]]; if (noFronts && q && !kit.parts[q].door) continue; idx.push(base + b.idx[i], base + b.idx[i + 1], base + b.idx[i + 2]); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('al', new THREE.Float32BufferAttribute(al, 4)); g.setIndex(idx);
  const bvh = new MeshBVH(g, { strategy: SAH, maxLeafSize: 3 }), s = new MeshBVHUniformStruct(); s.updateFrom(bvh); const at = new FloatVertexAttributeTexture(); at.updateFrom(g.attributes.al); return { s, at };
}
const NP = kit.portals.length;
const frag = (NL) => `precision highp float; precision highp int; precision highp isampler2D; precision highp usampler2D;
${BVHShaderGLSL.common_functions}\n${BVHShaderGLSL.bvh_struct_definitions}\n${BVHShaderGLSL.bvh_ray_functions}\n${SKY_GLSL}
uniform BVH bvh; uniform sampler2D albedo,tP,tN,prev; uniform int frame; uniform float night; uniform vec3 sun; uniform vec4 Lp[${NL}],Ln[${NL}],Lc[${NL}]; uniform int nL; uniform vec3 Pc[${NP}],Pu[${NP}],Pv[${NP}],Pn[${NP}]; out vec4 o;
uvec4 st; uint pcg(){ st=st*1664525u+1013904223u; st.x+=st.y*st.w; st.y+=st.z*st.x; st.z+=st.x*st.y; st.w+=st.y*st.z; st^=st>>16u; st.x+=st.y*st.w; st.y+=st.z*st.x; st.z+=st.x*st.y; st.w+=st.y*st.z; return st.x; } float R(){ return float(pcg()>>8u)/16777216.; }
vec3 cosDir(vec3 n){ float a=R()*6.2831853,z=R()*2.-1.,r=sqrt(max(0.,1.-z*z)); return normalize(n*1.0001+vec3(r*cos(a),r*sin(a),z)); }
float pw[${NP}]; float pSum;
void portals(vec3 x,vec3 n){ pSum=0.; for(int i=0;i<${NP};i++){ vec3 d=Pc[i]-x; float ar=length(Pu[i])*length(Pv[i]),q=dot(d,d); vec3 e=d/sqrt(q); float up=max(dot(e,n)+.35,.0); pw[i]=up*(abs(dot(e,Pn[i]))+.05)*ar/(q+ar*.3); if(q>64.) pw[i]*=.25; pSum+=pw[i]; } }
float portalPdf(vec3 x,vec3 d){ float s=0.; for(int i=0;i<${NP};i++){ float c=dot(d,Pn[i]); if(abs(c)<1e-4||pw[i]<=0.) continue; float t=dot(Pc[i]-x,Pn[i])/c; if(t<=0.) continue; vec3 r=x+d*t-Pc[i]; float lu=length(Pu[i]),lv=length(Pv[i]); if(abs(dot(r,Pu[i]))>lu*lu*.5||abs(dot(r,Pv[i]))>lv*lv*.5) continue; s+=pw[i]/pSum*t*t/(abs(c)*lu*lv); } return s; }
vec3 sampleDir(vec3 x,vec3 n,out float wt){ portals(x,n); vec3 d; float a=pSum>1e-5?.5:0.; if(R()<a){ float r=R()*pSum; int k=0; for(int i=0;i<${NP};i++){ r-=pw[i]; if(r<=0.){k=i;break;} } d=normalize(Pc[k]+Pu[k]*(R()-.5)+Pv[k]*(R()-.5)-x); } else d=cosDir(n); float c=dot(n,d); if(c<=0.){ wt=0.; return d; } float pc=c/3.14159265; wt=pc/((1.-a)*pc+(a>0.?a*portalPdf(x,d):0.)); return d; }
bool hit(vec3 ro,vec3 rd,out vec3 nn,out vec3 al,out float side,out float dist){ uvec4 fi=uvec4(0u); vec3 fn=vec3(0,0,1),bc=vec3(0); side=1.; dist=0.; bool h=bvhIntersectFirstHit(bvh,ro,rd,fi,fn,bc,side,dist); nn=fn; if(h) al=texelFetch1D(albedo,fi.x).rgb; return h; }
bool occ(vec3 ro,vec3 rd,float mx){ vec3 a,b; float s,d; return hit(ro,rd,a,b,s,d)&&d<mx; }
vec3 lamps(vec3 x,vec3 n){ float w[${NL}]; float sum=0.; for(int i=0;i<nL;i++){ vec3 d=Lp[i].xyz-x; float q=dot(d,d); d/=sqrt(q); float c=max(dot(d,n),0.)*max(dot(-d,Ln[i].xyz),0.); w[i]=c*Lp[i].w*Ln[i].w/(q+.02); sum+=w[i]; } if(sum<=0.) return vec3(0); float r=R()*sum; int k=0; for(int i=0;i<nL;i++){ r-=w[i]; if(r<=0.){k=i;break;} } vec3 d=Lp[k].xyz-x; float l=length(d); d/=l; if(occ(x,d,l-.03)) return vec3(0); return Lc[k].rgb*sum; }
vec3 direct(vec3 x,vec3 n,bool first){ if(night>.5) return lamps(x,n); if(first) return vec3(0); float c=dot(n,sun); if(c<=0.||occ(x,sun,1e3)) return vec3(0); return vec3(1.,.93,.82)*5.5*c; }
void main(){ ivec2 px=ivec2(gl_FragCoord.xy); vec4 P=texelFetch(tP,px,0),N=texelFetch(tN,px,0),old=texelFetch(prev,px,0); if(P.w<.5){ o=vec4(0); return; }
 st=uvec4(uint(px.x),uint(px.y),uint(frame),uint(px.x*7919+px.y*104729)); pcg(); vec3 n=N.xyz,x=P.xyz+n*.004; float bad=0.; vec3 E=direct(x,n,true),thr=vec3(3.14159265);
 for(int b=0;b<6;b++){ float wt; vec3 d=sampleDir(x,n,wt),nn,al; float s,t; if(wt<=0.) break;  if(!hit(x,d,nn,al,s,t)){ { vec3 q=thr*wt*skyColor(d,night)*(night>.5?1.:1.25); E+=b==0?q:min(q,vec3(1.6)); } break; } if(b==0&&s<0.&&t<.35){ bad=1.; break; } thr*=wt; x+=d*t; n=dot(nn,d)>0.?-nn:nn; x+=n*.002; thr*=al; E+=min(thr*direct(x,n,false)/3.14159265,vec3(night>.5?4.:1.6)); if(b==5) E+=thr*.02; }
 o=old+vec4(min(E,vec3(60.)),bad); }`;
const tri = new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3))), scn = new THREE.Scene(); tri.frustumCulled = false; scn.add(tri); const cam = new THREE.Camera();
async function trace(P, N, occl, v, spp) {
  const cnt = P.length / 4, W = 1024, H = Math.ceil(cnt / W), pad = (a) => { const o = new Float32Array(W * H * 4); o.set(a); return o; }, T = (a) => { const t = new THREE.DataTexture(pad(a), W, H, THREE.RGBAFormat, THREE.FloatType); t.needsUpdate = true; return t; };
  const L = kit.lights.filter((l) => on(l.layer, v)), NL = Math.max(1, L.length), v4 = (f) => (L.length ? L.map(f) : [new THREE.Vector4()]);
  const m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: 'void main(){ gl_Position=vec4(position,1.); }', fragmentShader: frag(NL), depthTest: false, depthWrite: false,
    uniforms: { bvh: { value: occl.s }, albedo: { value: occl.at }, tP: { value: T(P) }, tN: { value: T(N) }, prev: { value: null }, frame: { value: 0 }, night: { value: v.night ? 1 : 0 }, sun: { value: SUN_DIR }, nL: { value: L.length }, Pc: { value: kit.portals.map((q) => q.c) }, Pu: { value: kit.portals.map((q) => q.u) }, Pv: { value: kit.portals.map((q) => q.v) }, Pn: { value: kit.portals.map((q) => q.n) },
      Lp: { value: v4((l) => new THREE.Vector4(l.p.x, l.p.y, l.p.z, l.area)) }, Ln: { value: v4((l) => new THREE.Vector4(l.n.x, l.n.y, l.n.z, l.pow)) }, Lc: { value: v4((l) => new THREE.Vector4(...l.col, 1)) } } });
  const rt = () => new THREE.WebGLRenderTarget(W, H, { type: THREE.FloatType, format: THREE.RGBAFormat, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: false }); let a = rt(), b = rt(); renderer.setRenderTarget(a); renderer.clear(); tri.material = m; renderer.autoClear = false;
  const out = new Float32Array(W * H * 4);
  for (let i = 0; i < spp; i++) { m.uniforms.frame.value = i; m.uniforms.prev.value = a.texture; b.scissorTest = true; const rows = 64; for (let y = 0; y < H; y += rows) { b.scissor.set(0, y, W, Math.min(rows, H - y)); renderer.setRenderTarget(b); renderer.render(scn, cam); } [a, b] = [b, a]; if (i % 8 === 7) { renderer.readRenderTargetPixels(a, 0, 0, 1, 1, out); await new Promise((r) => setTimeout(r)); } }
  renderer.readRenderTargetPixels(a, 0, 0, W, H, out); a.dispose(); b.dispose(); m.dispose(); return out;
}
// an L-shaped floor or ceiling has map points beyond its walls, out in the daylight; those are filled from inside instead
const within = (c, x, y) => { if (!c.rings) return true; let t = false; for (const r of c.rings) for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const [a, b] = r[i], [d, e] = r[j]; if (b > y !== e > y && x < (d - a) * (y - b) / (e - b) + a) t = !t; } return t; };
window.bakeVariant = async (v, spp) => {
  const t0 = performance.now(), { w, h } = kit.atlas, nA = w * h, bs = [...kit.buckets.values()], total = bs.reduce((s, b) => s + b.pos.length / 3, 0), A = nA + total, P = new Float32Array(A * 4), N = new Float32Array(A * 4), inner = new Uint8Array(A);
  kit.charts.forEach((c) => { if (!on(c.layer, v)) return; for (let j = 0; j < c.ch; j++) for (let i = 0; i < c.cw; i++) { const s = Math.min(Math.max(i / (c.cw - 1) * c.w, 0.004), c.w - 0.004), t = Math.min(Math.max(j / (c.ch - 1) * c.h, 0.004), c.h - 0.004), q = ((c.y + j) * w + c.x + i) * 4; p.copy(c.p0).addScaledVector(c.eU, s).addScaledVector(c.eV, t); P.set([p.x, p.y, p.z, within(c, s, t) ? 1 : 0], q); N.set([c.n.x, c.n.y, c.n.z, 0], q); } });
  let at = nA; for (const b of bs) for (let i = 0; i < b.pos.length / 3; i++, at++) { if (b.kind !== 'vx' || !on(b.layer, v)) continue; world(b, i); P.set([p.x, p.y, p.z, 1], at * 4); N.set([n.x, n.y, n.z, 0], at * 4); inner[at] = b.inner[i]; }
  const acc = await trace(P, N, occluders(v, false), v, spp);
  const ids = []; for (let i = nA; i < A; i++) if (inner[i]) ids.push(i);
  if (ids.length) { const p2 = new Float32Array(ids.length * 4), n2 = p2.slice(); ids.forEach((i, j) => { p2.set(P.subarray(i * 4, i * 4 + 4), j * 4); n2.set(N.subarray(i * 4, i * 4 + 4), j * 4); }); const r = await trace(p2, n2, occluders(v, true), v, spp); ids.forEach((i, j) => acc.set(r.subarray(j * 4, j * 4 + 4), i * 4)); }
  // normalise by valid samples; E rgb + validity
  const E = new Float32Array(A * 3), ok = new Uint8Array(A); for (let i = 0; i < A; i++) { if (P[i * 4 + 3] < 0.5) continue; const bad = acc[i * 4 + 3], good = spp - bad; if (good < spp * 0.6) continue; ok[i] = 1; for (let k = 0; k < 3; k++) E[i * 3 + k] = acc[i * 4 + k] / good; }
  for (const c of kit.charts) { // fill hidden texels from neighbours, then a light blur inside the chart
    if (!on(c.layer, v)) continue; const at2 = (i, j) => (c.y + j) * w + c.x + i;
    for (let it = 0; it < 200; it++) { const add = []; for (let j = 0; j < c.ch; j++) for (let i = 0; i < c.cw; i++) { const q = at2(i, j); if (ok[q]) continue; let s = [0, 0, 0], m = 0; for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1], [1, 1], [-1, -1], [1, -1], [-1, 1]]) { const x = i + a, y = j + b; if (x < 0 || y < 0 || x >= c.cw || y >= c.ch) continue; const r = at2(x, y); if (!ok[r]) continue; m++; for (let k = 0; k < 3; k++) s[k] += E[r * 3 + k]; } if (m) add.push([q, s.map((z) => z / m)]); } if (!add.length) break; for (const [q, s] of add) { ok[q] = 1; E.set(s, q * 3); } }
    const K = [1, 2 / 3, 1 / 6], lm = (q) => 0.21 * E[q * 3] + 0.72 * E[q * 3 + 1] + 0.07 * E[q * 3 + 2];
    for (const [st, sg] of [[1, 0.9], [2, 0.5], [4, 0.24], [1, 0.35]]) { const tmp = new Float32Array(c.cw * c.ch * 3); for (let j = 0; j < c.ch; j++) for (let i = 0; i < c.cw; i++) { const q0 = at2(i, j), l0 = lm(q0); let W2 = 0; const s = [0, 0, 0]; for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) { const x = i + a * st, y = j + b * st; if (x < 0 || y < 0 || x >= c.cw || y >= c.ch) continue; const r = at2(x, y); if (!ok[r]) continue; const l = lm(r), e = (l - l0) / (sg * (Math.max(l, l0) + 1e-4)), g = K[Math.abs(a)] * K[Math.abs(b)] * Math.exp(-e * e); W2 += g; for (let k = 0; k < 3; k++) s[k] += g * E[r * 3 + k]; } for (let k = 0; k < 3; k++) tmp[(j * c.cw + i) * 3 + k] = W2 ? s[k] / W2 : 0; } for (let j = 0; j < c.ch; j++) E.set(tmp.subarray(j * c.cw * 3, (j + 1) * c.cw * 3), at2(0, j) * 3); }
  }
  { let o = nA; for (const b of bs) { const m = b.pos.length / 3; if (b.kind === 'vx' && on(b.layer, v)) for (let it = 0; it < 12; it++) { const S = new Map(); let left = false; for (let i = 0; i < b.idx.length; i += 3) { const t = [b.idx[i], b.idx[i + 1], b.idx[i + 2]]; const g = t.filter((q) => ok[o + q]); if (g.length === 3) continue; left = true; if (g.length) for (const q of t) if (!ok[o + q]) { const s = S.get(q) || [0, 0, 0, 0]; for (const r of g) { for (let k = 0; k < 3; k++) s[k] += E[(o + r) * 3 + k]; s[3]++; } S.set(q, s); } } if (!left || !S.size) break; for (const [q, s] of S) { ok[o + q] = 1; for (let k = 0; k < 3; k++) E[(o + q) * 3 + k] = s[k] / s[3]; } } o += m; } }
  { let o = nA; for (const b of bs) { const m = b.pos.length / 3; if (b.kind === 'vx' && on(b.layer, v)) for (let it = 0; it < 2; it++) { const S = new Float32Array(m * 4); for (let i = 0; i < b.idx.length; i += 3) for (let e = 0; e < 3; e++) { const x = b.idx[i + e], y = b.idx[i + (e + 1) % 3]; if (b.nor[x * 3] * b.nor[y * 3] + b.nor[x * 3 + 1] * b.nor[y * 3 + 1] + b.nor[x * 3 + 2] * b.nor[y * 3 + 2] < 0.85) continue; for (const [p1, q1] of [[x, y], [y, x]]) { for (let k = 0; k < 3; k++) S[p1 * 4 + k] += E[(o + q1) * 3 + k]; S[p1 * 4 + 3]++; } } for (let i = 0; i < m; i++) { const c = S[i * 4 + 3]; if (c) for (let k = 0; k < 3; k++) E[(o + i) * 3 + k] = E[(o + i) * 3 + k] * 0.45 + S[i * 4 + k] / c * 0.55; } } o += m; } }
  { const G = new Map(); let o = nA; for (const b of bs) { const m = b.pos.length / 3; if (b.kind === 'vx' && on(b.layer, v)) for (let i = 0; i < m; i++) { const key = [0, 1, 2].map((k) => Math.round(b.pos[i * 3 + k] * 500)).join() + '|' + [0, 1, 2].map((k) => Math.round(b.nor[i * 3 + k] * 3)).join() + b.inner[i]; const g = G.get(key); if (g) g.push(o + i); else G.set(key, [o + i]); } o += m; } for (const g of G.values()) if (g.length > 1) for (let k = 0; k < 3; k++) { let s = 0; for (const q of g) s += E[q * 3 + k]; for (const q of g) E[q * 3 + k] = s / g.length; } }
  // expose: pull every room towards the same soft level, keep the shape of the light
  const lum = (i) => 0.2126 * E[i * 3] + 0.7152 * E[i * 3 + 1] + 0.0722 * E[i * 3 + 2], ls = []; for (let i = 0; i < nA; i += 3) if (ok[i]) { const l = lum(i); if (l > 0) ls.push(l); } ls.sort((a, b) => a - b); const med = ls[ls.length >> 1], ref = med, target = v.night ? 1.7 : 2.0, pw = v.night ? 0.55 : 0.43;
  const u32 = new Uint32Array(A); for (let i = 0; i < A; i++) { const l = lum(i); if (!(l > 0)) { u32[i] = encode9e5(0.35, 0.35, 0.36); continue; } let t = target * (l / ref) ** pw; const kn = 2.0, mx = 2.75; if (t > kn) t = kn + (mx - kn) * (1 - Math.exp(-(t - kn) / (mx - kn))); const ds = v.night ? 0.45 : 0.65, f = t / l; const c = [0, 1, 2].map((k) => (E[i * 3 + k] * (1 - ds) + l * ds) * f); u32[i] = encode9e5(...c); }
  const gz = new Uint8Array(await new Response(new Blob([u32]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer()); let s = ''; for (let i = 0; i < gz.length; i += 32768) s += String.fromCharCode(...gz.subarray(i, i + 32768));
  return { b64: btoa(s), info: { pts: A, med, p10: ls[ls.length / 10 | 0], p90: ls[ls.length * 0.9 | 0], secs: ((performance.now() - t0) / 1000).toFixed(1), kb: gz.length >> 10, inner: ids.length } };
};
window.ready = true;
