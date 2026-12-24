// Things that appear on more than one page.
import { C, Cut, THREE } from "../paper";
export const W = C.white;
export const scallop = (c: Cut, z: number, x: number, y: number, w: number, n: number, h: number, a: number, b: number) => { const d = w / n; for (let i = 0; i < n; i++) c.r(i % 2 ? b : a, z, x + i * d, y, d * 1.002, h, 0).c(i % 2 ? b : a, z, x + (i + 0.5) * d, y, d / 2, d * 0.42); };
export function win(c: Cut, x: number, y: number, w: number, h: number, frame: number = W, o: { arch?: unknown; shut?: number; box?: unknown } = {}) {
  c.r(frame, 1, x - 0.05, y - 0.05, w + 0.1, h + 0.1, o.arch ? w / 2 : 0.03, true).r(C.glass, 2, x, y, w, h, o.arch ? w / 2 : 0.01, true);
  c.r(frame, 3, x + w / 2 - 0.016, y, 0.032, h * 0.98).r(frame, 3, x, y + h * 0.52, w, 0.03);
  if (o.shut) for (const k of [-1, 1]) { const sx = k < 0 ? x - 0.05 - w * 0.42 : x + w + 0.05; c.r(o.shut, 2, sx, y - 0.03, w * 0.42, h + 0.06, 0.02); for (let i = 0; i < 5; i++) c.r(W, 3, sx + 0.03, y + 0.04 + (i * h) / 5, w * 0.42 - 0.06, 0.018); }
  if (o.box) { c.r(C.brown, 3, x - 0.07, y - 0.13, w + 0.14, 0.09, 0.02); for (let i = 0; i < 5; i++) c.c(i % 2 ? C.leaf : C.bloom, 4 + (i % 2), x + (w * (i + 0.5)) / 5, y - 0.02, 0.055); }
}
export function house(col: number, w: number, h: number, roof: "gable" | "step" | "round", o: { trim?: number; n?: number; ww?: number; shut?: number; arch?: unknown; box?: unknown; door?: number } = {}) {
  const c = new Cut(), x = -w / 2; c.r(col, 0, x, 0, w, h);
  if (roof === "gable") { c.p(C.roof, 1, [[x - 0.08, h - 0.03], [x + w + 0.08, h - 0.03], [0, h + w * 0.62]]).p(C.snow, 2, [[-w * 0.3, h + w * 0.3], [-w * 0.12, h + w * 0.25], [0, h + w * 0.32], [w * 0.14, h + w * 0.24], [w * 0.3, h + w * 0.3], [0, h + w * 0.68]]).c(W, 2, 0, h + w * 0.13, 0.08); }
  if (roof === "step") { for (let i = 0; i < 4; i++) c.r(col, 0, x + (i * w) / 9, h + i * 0.13 - 0.01, w - (i * w * 2) / 9, 0.14); c.r(W, 1, x + w / 3 - 0.02, h + 0.51, w / 3 + 0.04, 0.05).c(C.glass, 1, 0, h + 0.2, 0.1); }
  if (roof === "round") { const s = new THREE.Shape(); s.moveTo(x, h - 0.01); s.absarc(0, h, w / 2, Math.PI, 0, true); c.s(col, 0, s).c(W, 1, 0, h + w * 0.2, 0.17).c(C.ink, 2, 0, h + w * 0.2, 0.13).r(W, 3, -0.01, h + w * 0.2, 0.02, 0.1).r(W, 3, 0, h + w * 0.2 - 0.01, 0.07, 0.02); }
  const rows = Math.floor((h - 0.62) / 0.5), n = o.n ?? 2, ww = o.ww ?? 0.2; for (let r = 0; r < rows; r++) for (let i = 0; i < n; i++) win(c, x + ((i + 0.5) * w) / n - ww / 2, 0.78 + r * 0.5, ww, 0.28, o.trim ?? W, { shut: o.shut, arch: o.arch, box: o.box && r === 0 });
  c.r(o.door ?? C.ink, 1, x + w * 0.16, 0, 0.24, 0.46, 0.12, true).c(C.sun, 2, x + w * 0.16 + 0.19, 0.2, 0.018).r(W, 1, x + w * 0.5, 0.14, w * 0.36, 0.3, 0.02).r(C.glass, 2, x + w * 0.5 + 0.03, 0.17, w * 0.36 - 0.06, 0.24);
  return c;
}
export function tree(h = 1, kind = 0, seed = 1) {
  const c = new Cut(); c.p(C.brown, 0, [[-0.05, 0], [0.05, 0], [0.03, h * 0.7], [-0.03, h * 0.7]]);
  if (kind === 1) { for (let i = 0; i < 3; i++) c.p(C.fir, 1 + i, [[-0.34 * h + i * 0.07, h * (0.25 + i * 0.24)], [0.34 * h - i * 0.07, h * (0.25 + i * 0.24)], [0, h * (0.72 + i * 0.22)]]); return c.p(C.leaf, 4, [[-0.1 * h, h * 0.98], [0.1 * h, h * 0.98], [0, h * 1.18]]); }
  c.blob(C.fir, 0, 0, h * 0.86, h * 0.36, 9, 0.12, seed).blob(C.leaf, 1, -h * 0.05, h * 0.9, h * 0.29, 8, 0.14, seed + 1);
  for (let i = 0; i < 7; i++) { const a = i * 2.4 + seed, r = h * 0.09 * Math.sqrt(i + 0.6); c.c(C.bloom, 2 + (i % 2), Math.cos(a) * r - h * 0.03, h * 0.9 + Math.sin(a) * r, h * 0.035); }
  return c;
}
export function person(o: { top: number; leg?: number; hair?: number; skin?: number; apron?: unknown; tray?: unknown; wave?: unknown; hat?: unknown; bag?: unknown }) {
  const c = new Cut(), { top, leg = C.ink, hair = C.ink, skin = C.skin } = o;
  c.r(leg, 0, -0.075, 0, 0.06, 0.3).r(leg, 0, 0.015, 0, 0.06, 0.3).r(C.ink, 1, -0.1, 0, 0.09, 0.04, 0.02).r(C.ink, 1, 0.01, 0, 0.09, 0.04, 0.02);
  c.r(top, 1, -0.11, 0.26, 0.22, 0.32, 0.08).c(skin, 1, 0, 0.67, 0.085).p(hair, 2, [[-0.09, 0.68], [-0.08, 0.76], [0, 0.785], [0.085, 0.75], [0.09, 0.68], [0.04, 0.71], [-0.03, 0.72]]);
  if (o.apron) c.r(W, 2, -0.075, 0.2, 0.15, 0.24, 0.03);
  if (o.tray) c.p(top, 2, [[0.06, 0.5], [0.1, 0.55], [0.3, 0.7], [0.27, 0.74]]).r(C.shade, 3, 0.14, 0.74, 0.32, 0.03).p(C.red, 4, [[0.2, 0.77], [0.4, 0.77], [0.36, 0.86], [0.24, 0.86]]).c(C.sun, 4, 0.3, 0.88, 0.03);
  if (o.wave) c.p(top, 2, [[-0.07, 0.5], [-0.1, 0.55], [-0.25, 0.75], [-0.2, 0.77]]).c(skin, 2, -0.235, 0.79, 0.035);
  if (o.hat) c.r(C.sun, 3, -0.14, 0.72, 0.28, 0.025, 0.01).r(C.sun, 3, -0.075, 0.73, 0.15, 0.09, 0.03);
  if (o.bag) c.r(C.sun, 3, 0.09, 0.14, 0.13, 0.15, 0.02).p(C.leaf, 2, [[0.12, 0.28], [0.1, 0.4], [0.16, 0.34], [0.2, 0.42], [0.2, 0.28]]);
  return c;
}
export const lampPost = () => { const c = new Cut(); c.r(C.ink, 0, -0.022, 0, 0.044, 1.2).r(C.ink, 1, -0.07, 0, 0.14, 0.07, 0.02).p(C.ink, 1, [[-0.1, 1.18], [0.1, 1.18], [0.14, 1.42], [-0.14, 1.42]]).p(C.bulb, 2, [[-0.07, 1.2], [0.07, 1.2], [0.1, 1.4], [-0.1, 1.4]]).p(C.ink, 2, [[-0.17, 1.42], [0.17, 1.42], [0, 1.54]]); return c; };
export const cafe = (cloth: number) => { const c = new Cut(); c.r(C.ink, 0, -0.02, 0, 0.04, 0.3).r(C.ink, 0, -0.1, 0, 0.2, 0.03).r(cloth, 1, -0.24, 0.28, 0.48, 0.05, 0.02); for (let i = 0; i < 5; i++) c.p(i % 2 ? W : cloth, 1, [[-0.24 + i * 0.096, 0.29], [-0.144 + i * 0.096, 0.29], [-0.192 + i * 0.096, 0.18]]); return c.r(C.teal, 2, 0.06, 0.33, 0.05, 0.15, 0.02).r(C.teal, 2, 0.075, 0.45, 0.02, 0.08).c(C.white, 2, -0.09, 0.35, 0.07, 0.025).c(C.red, 3, -0.09, 0.375, 0.04, 0.03); };

