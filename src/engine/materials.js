// Standard PBR materials whose diffuse light is entirely baked (lightmap or per vertex), with
// box-projected room reflections, planar floor reflections and GPU-animated doors/shutters.
import * as THREE from 'three';
import { PALETTE } from './build/palette.js';
import { getTexture, TEX } from './textures.js';

const PARS_V = `
#ifdef HAS_PART
attribute float aPart; uniform highp sampler2D uParts;
mat4 partM(){ int i=int(aPart+.5)*4; return mat4(texelFetch(uParts,ivec2(i,0),0),texelFetch(uParts,ivec2(i+1,0),0),texelFetch(uParts,ivec2(i+2,0),0),texelFetch(uParts,ivec2(i+3,0),0)); }
#endif`;
const DEPTH = { on: false };
export function partDepthMaterial(u) {
  const m = new THREE.MeshDepthMaterial({ side: THREE.DoubleSide }); m.onBeforeCompile = (s) => { s.uniforms.uParts = u.uParts; s.vertexShader = s.vertexShader.replace('void main() {', '#define HAS_PART\n' + PARS_V + '\nvoid main() {').replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed=(partM()*vec4(transformed,1.)).xyz;'); }; m.customProgramCacheKey = () => 'partdepth'; return m;
}
export class Materials {
  constructor(base, aniso, onTex) { this.base = base; this.aniso = aniso; this.onTex = onTex; this.map = new Map(); this.u = { uParts: { value: null }, uRefl: { value: null }, uRes: { value: new THREE.Vector2() }, uReflOn: { value: 0 }, uLamp: { value: 0 }, uSpecSun: { value: 0.25 } }; }
  get(mat, room, lm, parts, box) {
    const key = [mat, room, lm, parts].join('|'); if (this.map.has(key)) return this.map.get(key);
    const d = PALETTE[mat]; if (!d) throw new Error('material ' + mat);
    const m = new THREE.MeshStandardMaterial({ color: d.tint ?? d.color, roughness: d.rough, metalness: d.metal || 0, side: d.side ? THREE.DoubleSide : THREE.FrontSide });
    if (d.tex) { m.map = getTexture(d.tex, this.base, this.aniso, this.onTex); if (TEX[d.tex].bump) { m.bumpMap = m.map; m.bumpScale = TEX[d.tex].bump; } }
    if (d.glass) { m.transparent = true; m.opacity = d.opacity; m.depthWrite = false; m.side = mat === 'sheer' ? THREE.DoubleSide : THREE.FrontSide; }
    const u = this.u, bmin = { value: box.min }, bmax = { value: box.max }, bpos = { value: box.probe }, defs = { ...(parts && { HAS_PART: '' }), ...(!lm && { VX_LIGHT: '' }), ...(d.reflect && { PLANAR: '' }), ...(d.lamp && { LAMP: mat === 'led' ? '1' : '0' }), ...(d.glass && mat !== 'sheer' && { GLASSY: '' }) };
    m.defines = { ...m.defines, ...defs }; const planar = { value: d.reflect || 0 };
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, u, { uBmin: bmin, uBmax: bmax, uBpos: bpos, uPlanar: planar });
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${PARS_V}\nvarying vec3 vWp;\n#ifdef VX_LIGHT\nattribute vec3 aLight; varying vec3 vLight;\n#endif`)
        .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n#ifdef HAS_PART\nmat4 pM=partM(); objectNormal=mat3(pM)*objectNormal;\n#endif')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\n#ifdef HAS_PART\ntransformed=(pM*vec4(transformed,1.)).xyz;\n#endif\nvWp=transformed;\n#ifdef VX_LIGHT\nvLight=aLight;\n#endif');
      let env = THREE.ShaderChunk.envmap_physical_pars_fragment.replace('vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec', `vec3 bA=(uBmax-vWp)/reflectVec, bB=(uBmin-vWp)/reflectVec, bC=max(bA,bB); float bT=min(min(bC.x,bC.y),bC.z); reflectVec=normalize(vWp+reflectVec*max(bT,.05)-uBpos);\n vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec`);
      const maps = THREE.ShaderChunk.lights_fragment_maps.replace('iblIrradiance += getIBLIrradiance( geometryNormal );', '')
        + `\n#ifdef VX_LIGHT\n irradiance += vLight;\n#endif
#ifdef PLANAR
 if(uReflOn>.5 && geometryNormal.y*0.+1.>0.){ vec2 q=gl_FragCoord.xy/uRes; q.x=1.-q.x; float dist=length(vViewPosition); vec3 r0=textureLod(uRefl,q,1.2+material.roughness*4.).rgb; vec3 r1=textureLod(uRefl,q,2.6+material.roughness*4.).rgb; radiance=mix(r0,r1,.45)*uPlanar; }
#endif
#ifndef PLANAR
 radiance*=mix(1.,clamp(dot(irradiance,vec3(.333))*.6,.25,1.),.6);
#endif`;
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp; uniform vec3 uBmin,uBmax,uBpos; uniform sampler2D uRefl; uniform vec2 uRes; uniform float uReflOn,uPlanar,uLamp,uSpecSun;\n#ifdef VX_LIGHT\nvarying vec3 vLight;\n#endif')
        .replace('#include <envmap_physical_pars_fragment>', env).replace('#include <lights_fragment_maps>', maps)
        .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\nreflectedLight.directSpecular*=uSpecSun;')
        .replace('#include <opaque_fragment>', '#ifdef LAMP\n outgoingLight=mix(outgoingLight,diffuseColor.rgb*(LAMP==1?1.15:1.6),LAMP==1?max(uLamp,.8):uLamp);\n#endif\n#ifdef GLASSY\n diffuseColor.a=clamp(diffuseColor.a+dot(totalSpecular,vec3(.4)),0.,.96);\n#endif\n#include <opaque_fragment>');
    };
    m.customProgramCacheKey = () => 'aph' + JSON.stringify(defs) + !!m.map + !!m.bumpMap; m.userData = { mat, room }; this.map.set(key, m); return m;
  }
}
