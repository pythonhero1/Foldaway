import { tables } from "@/data/room";
import { C, Cut, textWidth, THREE } from "../paper";
import { Spread, type Item, type Scene } from "../spread";
import { get, set } from "../state";
import { person, scallop, W } from "./kit";
const chair = (c: Cut, x: number, k: number, col: number) => c.r(col, 0, x - 0.14, 0.24, 0.28, 0.06, 0.02).r(col, 0, x + (k > 0 ? 0.09 : -0.14), 0.24, 0.05, 0.44, 0.02).r(col, 0, x - 0.12, 0, 0.04, 0.26).r(col, 0, x + 0.08, 0, 0.04, 0.26);
/** The dining room. Free tables carry their number; the one you choose stands up a card with your name. */
export function room(): Scene {
  const S = new Spread(); let card: { g: THREE.Group; m: THREE.Mesh | null; name: string }[] = [];
  for (const k of [-1, 1]) {
    const X = (a: number, b = 0) => (k < 0 ? -a - b : a), x0 = k < 0 ? -4.5 : 0, f = new Cut(); f.r(C.cream, 0, x0, -2.7, 4.5, 5.4); const n = 0.5;
    for (let i = 0; i < 9; i++) for (let j = 0; j < 11; j++) if ((i + j + (k < 0 ? 0 : 1)) % 2) f.p(C.pink, 1, [[x0 + i * n + 0.25, -2.7 + j * n], [x0 + i * n + 0.5, -2.45 + j * n], [x0 + i * n + 0.25, -2.2 + j * n], [x0 + i * n, -2.45 + j * n]]);
    for (const t of tables) if (Math.sign(t.x) === k) f.c(C.wine, 2, t.x, -t.z, t.seats > 4 ? 1.0 : 0.62, 0.34).c(C.red, 3, t.x, -t.z, t.seats > 4 ? 0.92 : 0.55, 0.28); S.flat(k, f);
    const w = new Cut(); w.p(C.orange, 0, [[0, 0], [X(4.1), 0], [X(4.1), 1.5], [X(3.1), 1.85], [X(2.0), 2.45], [0, 2.75]]).r(C.wine, 1, X(0, 4.1), 0, 4.1, 0.5); for (let i = 0; i < 9; i++) w.r(C.red, 2, X(0.08 + i * 0.45, 0.36), 0.08, 0.36, 0.34, 0.02); w.r(W, 2, X(0, 4.1), 0.5, 4.1, 0.05);
    if (k < 0) { for (const x of [0.35, 1.45]) { w.r(W, 1, X(x, 0.86), 0.78, 0.86, 1.4, 0.43, true).r(C.glass, 2, X(x + 0.07, 0.72), 0.85, 0.72, 1.25, 0.36, true).r(W, 3, X(x + 0.41, 0.04), 0.85, 0.04, 1.24).r(W, 3, X(x + 0.07, 0.72), 1.42, 0.72, 0.04); } w.r(C.sun, 2, X(2.75, 0.5), 0.95, 0.5, 0.56, 0.02).r(C.sky, 3, X(2.81, 0.38), 1.01, 0.38, 0.44).c(C.red, 4, X(3.0), 1.2, 0.12).p(C.leaf, 4, [[X(2.81), 1.01], [X(3.19), 1.01], [X(3.05), 1.15]]).c(W, 2, X(3.65), 1.12, 0.22).c(C.pink, 3, X(3.65), 1.12, 0.16).c(C.wine, 4, X(3.65), 1.12, 0.07); }
    else { w.r(C.brown, 2, 0.25, 0.72, 2.0, 1.45, 0.04).r(C.ink, 3, 0.31, 0.78, 1.88, 1.33); for (let r = 0; r < 3; r++) { w.r(C.crust, 4, 0.31, 0.82 + r * 0.43, 1.88, 0.05); for (let i = 0; i < 8; i++) { const col = [C.red, C.teal, C.sun, C.pink, C.lime, C.sky, C.orange][(i * 3 + r) % 7], h = 0.2 + ((i + r) % 3) * 0.035; w.r(col, 4, 0.38 + i * 0.225, 0.87 + r * 0.43, 0.12, h, 0.03).r(col, 4, 0.415 + i * 0.225, 0.87 + r * 0.43 + h - 0.02, 0.05, 0.09); } } w.r(W, 1, 2.6, 0, 0.94, 1.5, 0.47, true).r(C.teal, 2, 2.66, 0, 0.82, 1.43, 0.41, true).c(C.glass, 3, 3.07, 1.02, 0.2).c(C.sun, 3, 3.33, 0.55, 0.045); scallop(w, 3, 0.18, 2.13, 2.14, 12, 0.16, C.red, W); }
    S.stand(k, 66, 1, 0, -1.6, w);
    // paper garlands and lamps, hung on their own fold
    const g = new Cut(); for (let i = 0; i < 11; i++) { const u = i / 10, y = 2.62 - Math.sin(u * Math.PI) * 0.4 - u * 0.62, x = X(u * 3.9); if (i < 10) { const v = (i + 1) / 10, y2 = 2.62 - Math.sin(v * Math.PI) * 0.4 - v * 0.62; g.l(C.ink, 0, [[x, y], [X(v * 3.9), y2]], 0.018, false); } if (i && i < 10) g.p([C.sun, C.red, C.sky, C.lime][i % 4], 1, [[x - 0.12, y], [x + 0.12, y], [x, y - 0.26]]); } S.stand(k, 68, 1, 0, -1.25, g, { sway: 1 });
    if (k < 0) { const p = new Cut(); p.r(C.ink, 0, -0.62, 0, 1.24, 0.95, 0.04).r(C.wine, 1, -0.55, 0.62, 1.1, 0.26, 0.03).r(W, 2, -0.56, 0.44, 1.12, 0.11, 0.01); for (let i = 0; i < 9; i++) p.r(C.ink, 3, -0.49 + i * 0.12, 0.475, 0.045, 0.075); p.r(C.crust, 3, -0.22, 0.68, 0.44, 0.22, 0.01).b(C.leaf, 1, [[-0.5, 0.95], [-0.56, 1.25], [-0.42, 1.42], [-0.28, 1.25], [-0.34, 0.95]]); S.stand(-1, 66, 1, -0.95, -0.78, p); }
    else { const b = new Cut(); b.r(C.teal, 0, -0.95, 0, 1.9, 0.78).r(C.sun, 1, -1.02, 0.74, 2.04, 0.09, 0.02); for (let i = 0; i < 5; i++) b.r(W, 1, -0.87 + i * 0.36, 0.12, 0.29, 0.5, 0.14, true).r(C.teal, 2, -0.83 + i * 0.36, 0.15, 0.21, 0.41, 0.1, true); b.r(C.ink, 1, 0.35, 0.83, 0.05, 0.3).c(C.sun, 2, 0.375, 1.15, 0.07).p(C.sky, 1, [[-0.6, 0.83], [-0.42, 0.83], [-0.38, 1.06], [-0.64, 1.06]]).c(C.lime, 2, -0.5, 1.08, 0.07); S.stand(1, 66, 1, 1.2, -0.75, b); }
  }
  tables.forEach((t) => {
    const k = Math.sign(t.x), long = t.seats > 4, w = long ? 1.36 : t.seats > 2 ? 0.86 : 0.6, i = t.id - 1, take = () => { const s = get(); if (!s.taken.includes(t.id) && t.seats >= s.party) set({ table: s.table === t.id ? 0 : t.id }); };
    const c = new Cut(); for (const q of [-1, 1]) chair(c, q * (w / 2 + 0.13), q, C.brown);
    c.r(C.ink, 0, -0.03, 0, 0.06, 0.4).r(C.ink, 0, -0.14, 0, 0.28, 0.04, 0.02).c(W, 1, 0, 0.45, w / 2 + 0.03, 0.1); const n = long ? 7 : t.seats > 2 ? 5 : 3; for (let j = 0; j < n; j++) c.p(j % 2 ? W : [C.sun, C.sky][i % 2], 2, [[-w / 2 + (j * w) / n, 0.45], [-w / 2 + ((j + 1) * w) / n, 0.45], [-w / 2 + ((j + 0.5) * w) / n, 0.2]]);
    if (long) { for (const x of [-0.42, 0.42]) c.r(C.brown, 0, x - 0.13, 0.05, 0.26, 0.3, 0.03).r(C.brown, 1, x - 0.15, 0.27, 0.3, 0.05, 0.02); }
    c.r(C.fir, 2, w * 0.24, 0.47, 0.07, 0.24, 0.03).c(C.red, 3, w * 0.24 + 0.035, 0.76, 0.055); S.stand(k, 80, 1, t.x, t.z, c, { poke: true, tap: take });
    const free = (s: { taken: number[]; party: number }) => !s.taken.includes(t.id) && t.seats >= s.party;
    { const a = new Cut(); a.r(W, 0, -0.17, 0, 0.34, 0.36, 0.05).r(C.red, 1, -0.14, 0.03, 0.28, 0.3, 0.03).text(W, 2, String(t.id), -0.075, 0.09, 0.17); const it = S.stand(k, 80, 1, t.x - w * 0.12, t.z + 0.05, a, { tap: take, up: (s) => free(s) && s.table !== t.id, wait: 0.1 + i * 0.04 }); it.lift = 0.46; }
    { const g = new THREE.Group(), it: Item = S.stand(k, 80, 1, t.x, t.z + 0.06, g, { tap: take, up: (s) => s.table === t.id, wait: 0.15 }); it.lift = 0.46; card.push({ g, m: null, name: "?" }); }
    { const p = new Cut(); for (const q of [-1, 1]) { const col = [C.teal, C.sun, C.lilac, C.pink][(i + (q > 0 ? 1 : 0)) % 4], x = q * (w / 2 + 0.06); p.r(col, 0, x - 0.11, 0.26, 0.22, 0.34, 0.08).c(q > 0 ? C.brown : C.skin, 1, x, 0.71, 0.1).p(C.ink, 2, [[x - 0.105, 0.71], [x - 0.09, 0.82], [x, 0.845], [x + 0.095, 0.81], [x + 0.105, 0.71], [x + 0.03, 0.76], [x - 0.04, 0.77]]); } S.stand(k, 80, 1, t.x, t.z - 0.06, p, { up: (s) => s.taken.includes(t.id), wait: i * 0.05, poke: true }); }
  });
  S.stand(1, 78, 1, 0.42, 1.55, person({ top: C.wine, apron: 1, tray: 1 }), { poke: true }); S.stand(-1, 78, 1, -3.95, -0.05, (() => { const c = new Cut(); c.p(C.sun, 1, [[-0.18, 0], [0.18, 0], [0.23, 0.32], [-0.23, 0.32]]); for (const a of [0.7, 1.1, 1.57, 2.0, 2.45]) { const l = 0.85, dx = Math.cos(a), dy = Math.sin(a); c.b(a === 1.57 ? C.lime : C.fir, a === 1.57 ? 1 : 0, [[0, 0.3], [dx * l * 0.45 - dy * 0.12, 0.3 + dy * l * 0.45 + dx * 0.12], [dx * l, 0.3 + dy * l], [dx * l * 0.45 + dy * 0.12, 0.3 + dy * l * 0.45 - dx * 0.12]]); } return c; })(), { poke: true, sway: 0.8 });
  return { S, el: 0.72, ty: 0.62, w: 10.4, update(s) {
    const name = (s.name.trim().split(/\s+/)[0] || "YOU").toUpperCase().normalize("NFD").replace(/[^A-Z0-9]/g, "").slice(0, 9) || "YOU";
    card = card.map((q, i) => { if (s.table !== i + 1 || q.name === name) return q; if (q.m) { q.g.remove(q.m); q.m.geometry.dispose(); } const h = 0.24, tw = textWidth(name, h), c = new Cut(); c.r(W, 0, -tw / 2 - 0.13, 0, tw + 0.26, 0.52, 0.05).r(C.bulb, 1, -tw / 2 - 0.09, 0.04, tw + 0.18, 0.44, 0.03).text(C.ink, 2, name, -tw / 2, 0.14, h); const m = c.mesh(); q.g.add(m); return { g: q.g, m, name }; }); } };
}
