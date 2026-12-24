import { C, Cut, textWidth, THREE } from "../paper";
import { Spread, type Scene } from "../spread";
import { get, set } from "../state";
import { cafe, house, lampPost, person, scallop, tree, W, win } from "./kit";
/** A corner restaurant that unfolds with its street. The name splits across the spine: FOLD, AWAY. */
export function street(): Scene {
  const S = new Spread(), awn: THREE.Object3D[] = [], signs: THREE.Object3D[] = []; let turn = 0;
  // ---------- the ground
  for (const k of [-1, 1]) {
    const c = new Cut(), x = k < 0 ? -4.5 : 0; c.r(C.ground, 0, x, -2.7, 4.5, 5.4);
    c.p(C.road, 1, k < 0 ? [[-4.5, -2.25], [0, -1.55], [0, -2.7], [-4.5, -2.7]] : [[4.5, -2.25], [0, -1.55], [0, -2.7], [4.5, -2.7]]);
    for (let i = 0; i < 6; i++) { const u = 0.35 + i * 0.74, y = -1.98 - u * 0.075; c.p(C.sun, 2, [[k * u, y], [k * (u + 0.4), y - 0.035], [k * (u + 0.4), y - 0.095], [k * u, y - 0.06]]); }
    for (let i = 0; i < 7; i++) for (let j = 0; j < 3; j++) { const u = 0.4 + i * 0.6 + (j % 2) * 0.3, y = -1.25 + j * 0.3 - u * 0.1; if (u < 4.2 && !(j === 2 && u < 0.7)) c.r(C.shade, 1, k * u - 0.2, y, 0.42, 0.18, 0.03); }
    S.flat(k, c);
  }
  // ---------- sky wheel, hills and far town
  const wheel = new THREE.Group(); { const c = new Cut(); for (let i = 0; i < 16; i++) { const a = (i / 16) * 6.283, b = a + 0.2; c.p(i % 2 ? C.red : C.orange, 0, [[Math.cos(a) * 0.6, 1.9 + Math.sin(a) * 0.6], [Math.cos(b) * 0.6, 1.9 + Math.sin(b) * 0.6], [Math.cos((a + b) / 2) * 0.86, 1.9 + Math.sin((a + b) / 2) * 0.86]]); } c.r(C.brown, -1, -0.03, 0, 0.06, 1.9).c(C.white, 1, 0, 1.9, 0.6).c(C.orange, 2, 0, 1.9, 0.53).c(C.red, 3, 0, 1.9, 0.36); c.r(C.brown, -1, -0.03, -1.34, 0.06, 1.34); { const m = new THREE.Shape(); m.absarc(0, -1.9, 0.62, -1.05, 1.05, true); m.absarc(0.36, -1.9, 0.54, 1.62, -1.62, false); c.s(C.moon, 1, m); for (const [x, y, q] of [[0.3, -1.95, 0.13], [0.62, -1.5, 0.08], [0.66, -2.25, 0.07]]) { const s: [number, number][] = []; for (let i = 0; i < 10; i++) { const a = i * 0.6283 + 0.3, k = i % 2 ? q * 0.45 : q; s.push([x + Math.cos(a) * k, y + Math.sin(a) * k]); } c.p(C.bulb, 1, s); } } wheel.add(c.mesh()); }
  const holder = new THREE.Group(); holder.add(wheel); wheel.position.set(3.3, 0.62, 0); S.stand(1, 72, -1, 0, -1.5, holder, { tap: () => set({ eve: !get().eve }) });
  for (const k of [-1, 1]) {
    const c = new Cut(), s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(0, 2.5); s.bezierCurveTo(k * 0.8, 3.1, k * 1.5, 2.3, k * 2.1, 2.05); s.bezierCurveTo(k * 2.9, 1.7, k * 3.3, 2.35, k * 4.25, 1.75); s.lineTo(k * 4.25, 0); c.s(C.far, 0, s); S.stand(k, 72, -1, 0, -1.3, c);
    const t = new Cut(); let x = 0; const hs = [1.9, 2.25, 1.75, 2.0, 1.5, 1.85, 1.4, 1.65, 1.25]; hs.forEach((h, i) => { const w = 0.5; if (k > 0) h = hs[(i * 4 + 3) % 9]; const X = k < 0 ? -x - w : x; t.r(C.mid, 0, X, 0, w * 1.01, h); if (i % 3 === 0) t.p(C.mid, 0, [[X - 0.03, h], [X + w + 0.03, h], [X + w / 2, h + 0.35]]); if (i % 3 === 1) t.r(C.mid, 0, X + 0.1, h, 0.1, 0.22); for (let r = 0; r < 4; r++) for (let q = 0; q < 2; q++) if ((i + r + q) % 3) t.r(C.glass, 1, X + 0.1 + q * 0.2, h - 0.3 - r * 0.28, 0.1, 0.14); x += w * 0.94; }); S.stand(k, 73, -1, 0, -1.02, t);
  }
  // ---------- the houses
  const row: [number, number, number, Cut][] = [[-1, -2.75, -0.62, house(C.pink, 1.0, 1.72, "gable", { shut: C.teal, ww: 0.2, box: 1, door: C.wine })], [-1, -3.72, -0.72, house(C.sun, 0.92, 1.35, "step", { arch: 1, door: C.teal, ww: 0.22 })], [1, 2.78, -0.62, house(C.teal, 1.02, 1.62, "round", { trim: W, arch: 1, ww: 0.2, door: C.sun })], [1, 3.76, -0.76, house(C.orange, 0.94, 1.45, "gable", { shut: C.fir, ww: 0.18, box: 1, door: C.fir })]];
  row.forEach(([k, x, z, c]) => S.stand(k, 76, -1, x, z, c, { poke: true }));
  // ---------- the restaurant, folded on its corner
  for (const k of [-1, 1]) {
    const w = 2.62, h = 1.95, X = (a: number, b = 0) => (k < 0 ? -a - b : a), c = new Cut();
    c.r(C.red, 0, X(0, w), 0, w, h).r(C.wine, 1, X(0, w), 0, w, 0.2);
    for (let i = 0; i < 3; i++) win(c, X(0.3 + i * 0.78, 0.44), 1.24, 0.44, 0.42, W, { arch: 1, box: 1 });
    c.r(W, 1, X(0.62, 1.86), 0.26, 1.86, 0.68, 0.04).r(C.glass, 2, X(0.68, 1.74), 0.32, 1.74, 0.56, 0.02); for (let i = 1; i < 4; i++) c.r(W, 3, X(0.68 + i * 0.435, 0.04) , 0.32, 0.04, 0.56);
    c.c(C.ink, 3, X(1.1), 0.44, 0.1).r(C.ink, 3, X(1.0, 0.2), 0.3, 0.2, 0.12).c(C.wine, 3, X(1.98), 0.46, 0.1).r(C.wine, 3, X(1.88, 0.2), 0.3, 0.2, 0.14);
    c.r(W, 1, X(0, 0.46), 0, 0.46, 0.96).r(C.teal, 2, X(0, 0.4), 0, 0.4, 0.9).r(C.glass, 3, X(0, 0.31), 0.36, 0.31, 0.46).c(C.sun, 4, X(0.06), 0.24, 0.03);
    c.r(W, 1, X(0, w + 0.08), h - 0.05, w + 0.08, 0.12, 0.02).r(C.snow, 2, X(0, w + 0.04), h + 0.05, w + 0.04, 0.07, 0.03);
    S.stand(k, 60, -1, 0, 0.98, c);
    const aw = new Cut(); scallop(aw, 0, X(0.02, w - 0.1), -0.5, w - 0.1, 12, 0.5, C.red, W); const A = aw.mesh(), hinge = new THREE.Group(); hinge.add(A); A.position.set(0, 1.08, 0.05); awn.push(A); S.stand(k, 60, -1, 0, 0.98, hinge);
    const L = new Cut(), str = k < 0 ? "FOLD" : "AWAY", lh = 0.72, tw = textWidth(str, lh), sc = 2.42 / tw, H = lh * sc; L.text(C.sign, 0, str, k < 0 ? -2.42 - 0.08 : 0.1, 0.09, H, 0.09); for (let i = 0; i < 6; i++) L.r(C.ink, -1, X(0.25 + i * 0.42, 0.035), -0.02, 0.035, 0.35); L.r(C.ink, -1, X(0.05, 2.5), 0.05, 2.5, 0.035);
    const G = new THREE.Group(), M = L.mesh(); M.position.set(0, h + 0.05, 0.03); G.add(M); signs.push(M); S.stand(k, 60, -1, 0, 0.98, G, {});
    // strings of bulbs from the corner to the lamp posts
    const b = new Cut(); for (let i = 0; i < 9; i++) { const u = i / 8, bx = k * (0.35 + u * 3.1), by = 1.42 - Math.sin(u * Math.PI) * 0.26; b.c([C.bulb, C.sun, C.bulb, C.pink][i % 4], 1, bx, by - 0.05, 0.05); if (i < 8) { const v = (i + 1) / 8, nx = k * (0.35 + v * 3.1), ny = 1.42 - Math.sin(v * Math.PI) * 0.26; b.p(C.ink, 0, k > 0 ? [[bx, by], [nx, ny], [nx, ny + 0.014], [bx, by + 0.014]] : [[nx, ny], [bx, by], [bx, by + 0.014], [nx, ny + 0.014]]); } } S.stand(k, 86, -1, 0, 1.18, b);
  }
  // ---------- the pavement
  const put = (k: number, x: number, z: number, c: Cut, o?: { sway?: number }) => S.stand(k, 74, 1, x, z, c, { poke: true, ...o });
  put(-1, -3.5, 1.05, lampPost()); put(1, 3.45, 1.05, lampPost());
  put(-1, -4.05, 0.35, tree(1.35, 0, 2), { sway: 0.9 }); put(1, 4.1, 0.3, tree(1.45, 0, 5), { sway: 0.8 }); put(-1, -2.45, 0.32, tree(0.95, 1), { sway: 1.1 }); put(1, 2.42, 0.32, tree(1.0, 1), { sway: 1 });
  put(-1, -1.5, 1.05, cafe(C.red)); put(-1, -2.65, 1.0, cafe(C.teal)); put(1, 1.42, 1.05, cafe(C.teal)); put(1, 2.62, 1.0, cafe(C.red));
  put(-1, -2.08, 1.1, person({ top: C.sun, hair: C.brown, wave: 1 })); put(-1, -0.95, 1.25, person({ top: C.teal, hair: C.wine })); put(1, 0.82, 1.35, person({ top: C.wine, apron: 1, tray: 1, skin: C.brown })); put(1, 2.05, 1.1, person({ top: C.pink, hat: 1 })); put(1, 3.15, 1.38, person({ top: C.orange, bag: 1, hair: C.brown, leg: C.teal })); put(-1, -3.25, 1.5, person({ top: C.red, skin: C.brown, leg: C.teal, bag: 1 }));
  { const c = new Cut(); for (const x of [-0.3, 0.3]) c.s(C.ink, 0, (() => { const s = new THREE.Shape(); s.absarc(x, 0.2, 0.2, 0, 6.283); const h = new THREE.Path(); h.absarc(x, 0.2, 0.16, 0, 6.283); s.holes.push(h); return s; })()); c.p(C.red, 1, [[-0.32, 0.19], [-0.28, 0.19], [-0.12, 0.46], [-0.17, 0.46]]).p(C.red, 1, [[-0.17, 0.42], [0.2, 0.46], [0.2, 0.5], [-0.17, 0.46]]).p(C.red, 1, [[0.28, 0.19], [0.32, 0.19], [0.22, 0.6], [0.18, 0.6]]).p(C.red, 1, [[-0.02, 0.18], [0.03, 0.18], [0.2, 0.46], [0.16, 0.48]]).p(C.red, 1, [[-0.14, 0.44], [-0.1, 0.44], [0.02, 0.18], [-0.02, 0.17]]).r(C.ink, 2, -0.24, 0.47, 0.17, 0.04, 0.02).r(C.ink, 2, 0.1, 0.6, 0.16, 0.035, 0.015).r(C.brown, 2, 0.2, 0.42, 0.24, 0.17, 0.03).c(C.bloom, 3, 0.27, 0.62, 0.05).c(C.sun, 3, 0.36, 0.63, 0.05); put(1, 2.1, 1.95, c); }
  { const c = new Cut(); c.r(C.ink, 0, -0.16, 0.08, 0.3, 0.14, 0.06).r(C.ink, 0, -0.14, 0, 0.04, 0.12).r(C.ink, 0, 0.08, 0, 0.04, 0.12).c(C.ink, 1, 0.17, 0.25, 0.085).p(C.ink, 1, [[0.09, 0.28], [0.13, 0.4], [0.17, 0.32]]).p(C.ink, 1, [[0.17, 0.32], [0.22, 0.4], [0.25, 0.28]]).p(C.ink, 0, [[-0.16, 0.18], [-0.3, 0.42], [-0.26, 0.44], [-0.11, 0.2]]).c(C.sun, 2, 0.145, 0.26, 0.014).c(C.sun, 2, 0.2, 0.26, 0.014); put(-1, -1.75, 1.85, c); }
  { const c = new Cut(); c.r(C.brown, 0, -0.22, 0, 0.44, 0.62, 0.05).r(C.ink, 1, -0.17, 0.08, 0.34, 0.48, 0.02).text(C.sun, 2, "MENU", -0.135, 0.41, 0.08).r(W, 2, -0.12, 0.32, 0.24, 0.02).r(W, 2, -0.12, 0.25, 0.18, 0.02).r(W, 2, -0.12, 0.18, 0.22, 0.02); put(-1, -0.62, 1.75, c); }
  for (const [k, x, z] of [[-1, -4.05, 1.95], [1, 3.95, 1.9], [-1, -2.75, 2.05], [1, 3.05, 2.1]]) { const c = new Cut(); c.p(C.teal, 0, [[-0.2, 0], [0.2, 0], [0.26, 0.24], [-0.26, 0.24]]).r(W, 1, -0.24, 0.17, 0.48, 0.03).blob(C.fir, 0, 0, 0.38, 0.26, 8, 0.14, x).blob(C.leaf, 1, 0.02, 0.38, 0.19, 7, 0.16, x + 1); for (let i = 0; i < 6; i++) c.c(i % 2 ? C.bloom : C.sun, 2 + (i % 2), Math.cos(i * 2.2) * 0.13, 0.4 + Math.sin(i * 2.2) * 0.1, 0.04); put(k, x, z, c); }
  return { S, el: 0.5, ty: 1.32, w: 11.2, update(s, dt, t, open) { for (const a of awn) a.rotation.x = -0.95 * open; for (const a of signs) a.rotation.x = -(1 - open) * 0.3; const to = s.eve ? Math.PI : 0; turn = s.still ? to : turn + (to - turn) * (1 - Math.exp(-dt * 2.6)); wheel.rotation.z = -turn; } };
}
