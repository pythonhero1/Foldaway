// Coloured card. Shapes are cut, given a paper's thickness, and stacked. The colours live in one small
// list in the shader, so a change of season repaints every page without touching a single shape.
import * as THREE from "three";
import type { Season } from "@/data/garden";
import raw from "./glyphs.js";
type Cmd = [string, ...number[]];
const glyphs = raw as unknown as Record<string, { w: number; d: Cmd[] }>;
type P2 = [number, number];
export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const T = 0.03, PW = 4.5, PD = 5.4;
export const C = { white: 0, shade: 1, red: 2, wine: 3, ink: 4, leaf: 5, fir: 6, sky: 7, sun: 8, pink: 9, orange: 10, teal: 11, glass: 12, ground: 13, road: 14, bloom: 15, snow: 16, far: 17, mid: 18, skin: 19, brown: 20, moon: 21, bulb: 22, sign: 23, roof: 24, lilac: 25, cream: 26, lime: 27, soil: 28, blue: 29, crust: 30 } as const;
const base = ["#fffaf0", "#eadfce", "#e8321f", "#a3172c", "#2a1230", "#2f9e4f", "#14663f", "#57b8ee", "#ffc61a", "#ff9fb5", "#ff7a1f", "#0c8a8a", "#24506e", "#f6ead4", "#4a3b5c", "#ffffff", "#c22417", "#8fd3f4", "#4fa9d8", "#c9794f", "#8a4b2a", "#fff3c4", "#fff0b0", "#fffaf0", "#c22417", "#b79cf0", "#ffe39a", "#a9d63f", "#6e3f2c", "#2f62c9", "#e0a04a"];
const seasons: Record<Season, Record<number | string, string>> = {
  spring: { 5: "#6cc04a", 6: "#2f8f4e", 15: "#ff8fb0", 13: "#e3f0c8", 17: "#c6e8f7", 18: "#7cc6e8" },
  summer: { 5: "#2f9e4f", 6: "#14663f", 15: "#ff5a3c", 13: "#f6ead4", 17: "#a5dcf5", 18: "#4fb0dd" },
  autumn: { 5: "#e8571a", 6: "#a8321a", 15: "#ffc61a", 13: "#f7dfb8", 17: "#ffd9a0", 18: "#f0a85c" },
  winter: { 5: "#e9f6ff", 6: "#2a7a6a", 15: "#ffffff", 13: "#ffffff", 14: "#7d8fb5", 16: "#ffffff", 17: "#e2f3fd", 18: "#8cbfe3" },
};
const pal = base.map((c) => new THREE.Color(c)), palTo = base.map((c) => new THREE.Color(c));
const U = { uPal: { value: pal }, uEve: { value: 0 } };
function paper() {
  const m = new THREE.MeshStandardMaterial({ roughness: 0.94, metalness: 0 });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute float pal;attribute float edge;varying float vP;varying float vE;varying vec3 vL;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvP=pal;vE=edge;vL=position;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
uniform vec3 uPal[31];uniform float uEve;varying float vP;varying float vE;varying vec3 vL;
float h2(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float grain(vec2 p){return ns(p*38.)*.45+ns(p*vec2(95.,60.)+7.)*.35+ns(p*9.)*.35;}`)
      .replace("#include <color_fragment>", `int pi=int(vP+.5);vec3 pc=uPal[pi];float g=grain(vL.xy+vL.zx*.7);diffuseColor.rgb=mix(pc,mix(pc,vec3(1.),.55),vE)*(.95+.09*g);`)
      .replace("#include <normal_fragment_maps>", `{vec2 q=vL.xy+vL.zx*.7;float e=.012,a=grain(q);vec3 gx=dFdx(-vViewPosition),gy=dFdy(-vViewPosition);normal=normalize(normal+(grain(q+vec2(e,0))-a)*.16*normalize(gx)+(grain(q+vec2(0,e))-a)*.16*normalize(gy));}`)
      .replace("#include <emissivemap_fragment>", `if(pi==12)totalEmissiveRadiance+=vec3(1.,.62,.2)*uEve*1.15*(1.-vE);if(pi==22)totalEmissiveRadiance+=vec3(1.,.72,.3)*uEve*1.5;if(pi==23)totalEmissiveRadiance+=vec3(1.,.8,.42)*uEve*(vE>.5?.3:.62);if(pi==21)totalEmissiveRadiance+=vec3(.9,.85,.7)*uEve*.6;`);
  };
  return m;
}
let mat: THREE.MeshStandardMaterial | null = null;
/** Collects cut shapes, each lying a paper's thickness above the last, and joins them in one mesh. */
export class Cut {
  g: THREE.BufferGeometry[] = [];
  s(col: number, z: number, shape: THREE.Shape, depth = T) {
    const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 14 }), n = g.attributes.position.count, p = new Float32Array(n).fill(col), e = new Float32Array(n);
    for (const k of g.groups) if (k.materialIndex === 1) for (let i = k.start; i < k.start + k.count; i++) e[i] = 1;
    g.translate(0, 0, z * T * 1.15); g.setAttribute("pal", new THREE.BufferAttribute(p, 1)); g.setAttribute("edge", new THREE.BufferAttribute(e, 1)); g.deleteAttribute("uv"); this.g.push(g); return this;
  }
  p(col: number, z: number, pts: P2[], hole?: THREE.Path) { const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))); if (hole) s.holes.push(hole); return this.s(col, z, s); }
  r(col: number, z: number, x: number, y: number, w: number, h: number, r = 0, top = false) {
    const s = new THREE.Shape(), b = top ? 0 : r; r = Math.min(r, w / 2, h);
    s.moveTo(x + b, y); s.lineTo(x + w - b, y); if (b) s.quadraticCurveTo(x + w, y, x + w, y + b); s.lineTo(x + w, y + h - r); if (r) s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2); s.lineTo(x + r, y + h); if (r) s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI); s.lineTo(x, y + b); if (b) s.quadraticCurveTo(x, y, x + b, y);
    return this.s(col, z, s);
  }
  c(col: number, z: number, x: number, y: number, r: number, ry = r, turn = 0) { const s = new THREE.Shape(); s.absellipse(x, y, r, ry, 0, Math.PI * 2, false, turn); return this.s(col, z, s); }
  blob(col: number, z: number, x: number, y: number, r: number, n = 10, wob = 0.16, seed = 1) { const P: P2[] = []; for (let i = 0; i < n; i++) { const a = (i / n) * 6.283, k = r * (1 + wob * (i % 2 ? 0.55 : -0.35) + wob * 0.4 * Math.sin(seed * 7.3 + i * 1.7)); P.push([x + Math.cos(a) * k, y + Math.sin(a) * k]); } return this.b(col, z, P); }
  /** A smooth closed shape through a few points. */
  b(col: number, z: number, pts: P2[]) { const q = new THREE.CatmullRomCurve3(pts.map(([x, y]) => V(x, y)), true, "centripetal").getPoints(Math.max(24, pts.length * 7)); return this.s(col, z, new THREE.Shape(q.map((v) => new THREE.Vector2(v.x, v.y)))); }
  /** A strip of paper following a line. */
  l(col: number, z: number, pts: P2[], w: number, curved = true) {
    const q = curved && pts.length > 2 ? new THREE.CatmullRomCurve3(pts.map(([x, y]) => V(x, y))).getPoints(pts.length * 7) : pts.map(([x, y]) => V(x, y)), a: P2[] = [], b: P2[] = [];
    q.forEach((v, i) => { const d = q[Math.min(q.length - 1, i + 1)].clone().sub(q[Math.max(0, i - 1)]).normalize().multiplyScalar(w / 2); a.push([v.x - d.y, v.y + d.x]); b.unshift([v.x + d.y, v.y - d.x]); }); return this.p(col, z, [...a, ...b]);
  }
  /** A ring, or part of a pie. */
  ring(col: number, z: number, x: number, y: number, r: number, w: number, from = 0, to = Math.PI * 2) { const s = new THREE.Shape(); if (to - from > 6.28) { s.absarc(x, y, r, 0, Math.PI * 2, false); const h = new THREE.Path(); h.absarc(x, y, r - w, 0, Math.PI * 2, false); s.holes.push(h); } else { s.absarc(x, y, r, from, to, false); s.absarc(x, y, r - w, to, from, true); } return this.s(col, z, s); }
  text(col: number, z: number, str: string, x: number, y: number, h: number, depth?: number) {
    for (const ch of str) { if (!glyphs[ch]) { x += h * 0.35; continue; } const g = glyphs[ch], k = h / 0.74, sp = new THREE.ShapePath(); for (const [t, ...a] of g.d) { const q = (a as number[]).map((v, i) => v * k + (i % 2 ? y : x)); if (t === "M") sp.moveTo(q[0], q[1]); else if (t === "L") sp.lineTo(q[0], q[1]); else if (t === "Q") sp.quadraticCurveTo(q[0], q[1], q[2], q[3]); else if (t === "C") sp.bezierCurveTo(q[0], q[1], q[2], q[3], q[4], q[5]); } for (const s of toShapes(sp)) this.s(col, z, s, depth); x += g.w * k; }
    return this;
  }
  mesh() {
    let n = 0; for (const g of this.g) n += g.attributes.position.count; const out = new THREE.BufferGeometry();
    for (const [k, d] of [["position", 3], ["normal", 3], ["pal", 1], ["edge", 1]] as const) { const a = new Float32Array(n * d); let o = 0; for (const g of this.g) { a.set(g.attributes[k].array, o); o += g.attributes[k].array.length; } out.setAttribute(k, new THREE.BufferAttribute(a, d)); }
    const m = new THREE.Mesh(out, (mat ??= paper())); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; this.g = []; return m;
  }
}
// Outer outlines and their holes, whichever way the font winds them.
function toShapes(sp: THREE.ShapePath) {
  const A = sp.subPaths.map((p) => ({ pts: p.getPoints(8), in: [] as unknown[] })).filter((a) => a.pts.length > 3), inside = (q: THREE.Vector2, pts: THREE.Vector2[]) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) if (pts[i].y > q.y !== pts[j].y > q.y && q.x < ((pts[j].x - pts[i].x) * (q.y - pts[i].y)) / (pts[j].y - pts[i].y) + pts[i].x) c = !c; return c; };
  const out: THREE.Shape[] = []; for (const a of A) a.in = A.filter((b) => b !== a && inside(a.pts[0], b.pts)); for (const a of A) if (a.in.length % 2 === 0) { const s = new THREE.Shape(a.pts); s.holes = A.filter((b) => b.in.includes(a) && b.in.length === a.in.length + 1).map((b) => new THREE.Path(b.pts)); out.push(s); } return out;
}
export const textWidth = (str: string, h: number) => [...str].reduce((w, c) => w + (glyphs[c] ? (glyphs[c].w * h) / 0.74 : h * 0.35), 0);


export function setPalette(season: Season, eve: boolean) {
  const s = seasons[season]; base.forEach((c, i) => palTo[i].set(s[i] ?? c));
  if (eve) { palTo[C.far].lerp(new THREE.Color("#4b45a8"), 0.86); palTo[C.mid].lerp(new THREE.Color("#33307f"), 0.86); palTo[C.glass].set("#ffb43c"); }
}
export function easePalette(k: number, eve: number) { pal.forEach((c, i) => c.lerp(palTo[i], k)); U.uEve.value += (eve - U.uEve.value) * k; }
export { THREE };
