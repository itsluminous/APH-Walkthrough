import * as THREE from 'three';
// Sun from the west-north-west, low enough to reach through the balcony doors.
export const SUN_DIR = new THREE.Vector3(-11, 7.2, -3.5).normalize();
export const SKY_GLSL = /* glsl */`
float skHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float skNoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(skHash(i),skHash(i+vec2(1,0)),f.x),mix(skHash(i+vec2(0,1)),skHash(i+vec2(1,1)),f.x),f.y); }
float skFbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*skNoise(p); p=p*2.03+17.1; a*=.5; } return s; }
vec3 skyColor(vec3 d, float night){
  float h=max(d.y,0.); vec3 zen=vec3(.30,.50,.86), hor=vec3(.86,.92,.99);
  vec3 c=mix(hor,zen,1.-exp(-h*3.2));
  vec2 q=d.xz/(h+.16); float cl=smoothstep(.46,.78,skFbm(q*.75+3.)); c=mix(c,vec3(1.02,1.01,1.),cl*.75*smoothstep(0.,.16,h));
  vec3 n=mix(vec3(.075,.085,.13),vec3(.012,.018,.045),1.-exp(-h*4.)); c=mix(c,n,night);
  float az=atan(d.z,d.x); float ridge=.012+.02*skFbm(vec2(az*9.,1.))+.018*skNoise(vec2(az*46.,4.))+.006*skNoise(vec2(az*210.,2.));
  vec3 tree=mix(vec3(.36,.46,.40),vec3(.02,.026,.03),night), ground=mix(vec3(.47,.50,.44),vec3(.016,.018,.022),night);
  float t=smoothstep(ridge+.002,ridge-.002,d.y); tree*=.72+.56*skFbm(vec2(az*95.,d.y*190.)); hor=mix(hor,vec3(.72,.80,.82),t); c=mix(c,mix(tree,hor*.8*(1.-night)+n*night*.6,.35),t);
  c=mix(c,ground,smoothstep(-.01,-.35,d.y));
  if(night>.5 && d.y<ridge && d.y>-.16){ vec2 g=vec2(az*150.,d.y*170.); float w=step(.93,skHash(floor(g)))*smoothstep(.5,.2,length(fract(g)-.5)); c+=w*vec3(1.,.72,.38)*.7; }
  return c;
}`;
export function makeSky() {
  const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: { night: { value: 0 } },
    vertexShader: 'varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }',
    fragmentShader: `varying vec3 vD; uniform float night; ${SKY_GLSL}\nvoid main(){ gl_FragColor=vec4(skyColor(normalize(vD),night),1.); #include <tonemapping_fragment>\n#include <colorspace_fragment>\n}`.replace('1.); #include', '1.);\n#include') });
  const s = new THREE.Mesh(new THREE.SphereGeometry(50, 48, 24), m); s.frustumCulled = false; s.renderOrder = -10; return s;
}
