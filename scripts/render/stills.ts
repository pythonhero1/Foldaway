// Lays single paper pieces in front of a camera, so the pages can use the same art as the book.
import { type Season } from "../../src/data/garden";
import { C, Cut, easePalette, setPalette, THREE } from "../../src/engine/paper";
import { grow } from "../../src/engine/scenes/garden";
import { cafe, house, lampPost, person, tree, W } from "../../src/engine/scenes/kit";
import { figure, looks } from "../../src/engine/scenes/people";
import { dish } from "../../src/engine/scenes/table";
type Shot = { make: () => THREE.Object3D; w: number; h: number; y?: number; px: number; season?: Season; eve?: boolean; turn?: number; tilt?: number };
const one = (c: () => Cut) => () => { const g = new THREE.Group(); g.add(c().mesh()); return g; };
const spices = [C.red, C.sun, C.lime, C.wine, C.orange, C.ink];
const jar = (i: number) => { const c = new Cut(); c.r(C.sky, 0, -0.3, 0, 0.6, 0.78, 0.09).r(spices[i], 1, -0.25, 0.05, 0.5, 0.5, 0.06).r(C.brown, 1, -0.24, 0.76, 0.48, 0.17, 0.04).r(W, 2, -0.19, 0.16, 0.38, 0.27, 0.03).c(spices[i], 3, 0, 0.295, 0.09); for (let j = 0; j < 7; j++) c.c(j % 2 ? W : C.cream, 2, -0.2 + j * 0.066, 0.5 + (j % 3) * 0.02, 0.014); return c; };
const row = () => {
  const g = new THREE.Group(), put = (c: Cut, x: number, z = 0, s = 1) => { const m = c.mesh(); m.position.set(x, 0, z); m.scale.setScalar(s); g.add(m); };
  const kinds = ["gable", "step", "round"] as const, cols = [C.pink, C.sun, C.teal, C.orange, C.sky, C.red];
  for (let i = 0; i < 13; i++) put(house(cols[(i * 5) % 6], 0.86 + (i % 3) * 0.12, 1.32 + ((i * 7) % 4) * 0.26, kinds[(i * 2) % 3], { n: 2, ww: 0.21, arch: i % 2, box: i % 3 === 0, shut: i % 4 === 1 ? C.teal : undefined, door: [C.wine, C.fir, C.ink][i % 3] }), -6.6 + i * 1.1, i % 2 ? -0.35 : 0);
  for (let i = 0; i < 9; i++) put(i % 3 === 1 ? lampPost() : tree(0.8 + (i % 2) * 0.25, i % 2, i), -6.1 + i * 1.52, 0.4);
  const who = [{ top: C.red, bag: 1 }, { top: C.sun, wave: 1, skin: C.brown }, { top: C.wine, apron: 1, tray: 1 }, { top: C.pink, hat: 1 }, { top: C.teal, skin: C.brown }, { top: C.orange, bag: 1 }]; who.forEach((o, i) => put(person(o), -5.4 + i * 2.1, 0.7)); for (const x of [-1.6, 0.6, 3.7]) put(cafe(C.red), x, 0.65);
  return g;
};
/** A page pulled apart, so the sheets of card can be seen one behind the other. */
const layers = () => { const g = new THREE.Group(), m = dish.pie().mesh(); m.scale.set(1, 1, 7); g.add(m); return g; };
/** Two walls joined at a crease: the V-fold, at three stages of opening. */
const vfold = () => { const g = new THREE.Group(); [0.35, 0.8, 1.25].forEach((a, i) => { for (const k of [-1, 1]) { const c = new Cut(), X = (x: number, w: number) => (k < 0 ? -x - w : x); c.r(C.red, 0, X(0, 1), 0, 1, 1.05); for (const x of [0.14, 0.58]) c.r(W, 1, X(x, 0.3), 0.5, 0.3, 0.42, 0.15, true).r(C.glass, 2, X(x + 0.04, 0.22), 0.54, 0.22, 0.34, 0.11, true); for (let j = 0; j < 5; j++) c.r(j % 2 ? C.red : W, 3, X(j * 0.2, 0.2), 0.2, 0.2, 0.2, 0); c.r(W, 2, X(0, 1), 1.02, 1, 0.07); const m = c.mesh(); m.rotation.y = -k * -(Math.PI / 2 - a); m.position.x = -2.35 + i * 2.3; g.add(m); } }); return g; };
const shots: Record<string, Shot> = { street: { make: row, w: 14, h: 3, px: 2400, eve: true }, layers: { make: layers, w: 4, h: 2.3, y: -0.62, px: 1000, turn: -0.62, tilt: 0.24 }, vfold: { make: vfold, w: 6.6, h: 1.9, y: -0.35, px: 1200, tilt: 0.35 } };
for (const id of Object.keys(dish)) shots[`dish-${id}`] = { make: one(dish[id]), w: 2.24, h: 1.62, y: -0.13, px: 760 };
looks.forEach((l, i) => { shots[`person-${i}`] = { make: one(() => figure(l)), w: 1.96, h: 2.5, px: 560 }; });
for (const [name, q] of Object.entries(grow)) shots[`crop-${name.toLowerCase()}`] = { make: one(() => { const c = new Cut(); for (let i = 0; i < Math.min(3, q.n); i++) q.d(c, (i - (Math.min(3, q.n) - 1) / 2) * 0.5, i); return c; }), w: 2, h: 1.7, px: 460 };
for (let i = 0; i < 6; i++) shots[`spice-${i}`] = { make: one(() => jar(i)), w: 0.8, h: 1.05, px: 260 };
for (const s of ["spring", "summer", "autumn", "winter"] as const) shots[`tree-${s}`] = { make: one(() => tree(1.5, 0, 3)), w: 1.36, h: 1.95, px: 340, season: s };
export async function take(name: string) {
  const o = shots[name], w = o.px, h = Math.round((o.px * o.h) / o.w), r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); r.setSize(w, h); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.toneMapping = THREE.NoToneMapping;
  setPalette(o.season ?? "summer", !!o.eve); easePalette(1, o.eve ? 1 : 0); const S = new THREE.Scene(), a = new THREE.Group(), m = o.make(); a.add(m); a.rotation.set(o.tilt ?? 0, o.turn ?? 0, 0); S.add(a);
  const sun = new THREE.DirectionalLight(o.eve ? "#7f86ff" : "#fffaf0", o.eve ? 1.3 : 2.5), R = Math.max(o.w, o.h); sun.position.set(-3, 5, 7); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -R, right: R, top: R, bottom: -R, near: 0.5, far: 20 }); sun.shadow.normalBias = 0.008; sun.shadow.bias = -0.0005; sun.shadow.radius = 3; S.add(sun, new THREE.HemisphereLight(o.eve ? "#6a64d8" : "#ffffff", o.eve ? "#5b2f6e" : "#ffdcb0", o.eve ? 1.5 : 1.75));
  const y = o.y ?? -0.05, cam = new THREE.OrthographicCamera(-o.w / 2, o.w / 2, y + o.h, y, 0.1, 40); cam.position.z = 15; r.render(S, cam); const u = r.domElement.toDataURL("image/png"); r.dispose(); r.forceContextLoss(); return u;
}
Object.assign(window, { take, names: Object.keys(shots) });
