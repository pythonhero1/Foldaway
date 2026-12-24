// The folding. Every standing piece is a real V-fold or a parallel fold, so its place is worked out
// from one number: how far apart the two pages are. Nothing is animated by hand.
import { THREE, V, type Cut } from "./paper";
import type { State } from "./state";
export type Item = {
  m: THREE.Object3D; side: number; a: number; s: number; x: number; z: number; down: number; vel: number; wob: number; wv: number;
  /** Stands up while this is true. */ up?: (s: State) => boolean; /** Waits this long before it moves. */ wait?: number; held?: number;
  poke?: boolean; sway?: number; tap?: () => void; lift?: number; ph?: number;
};
export type Scene = { S: Spread; el: number; ty: number; w: number; update?: (s: State, dt: number, t: number, open: number) => void };
type Opts = Partial<Pick<Item, "up" | "wait" | "poke" | "sway" | "tap">>;
const ex = V(), ey = V(), ez = V();
export class Spread {
  group = new THREE.Group(); items: Item[] = []; pages: THREE.Group[];
  constructor() { this.pages = [-1, 1].map(() => { const g = new THREE.Group(); this.group.add(g); return g; }); }
  /** Flat art on a page, drawn as if seen from above: x to the right, y away from you. */
  flat(side: number, cut: Cut) { const m = cut.mesh(); m.rotation.x = -Math.PI / 2; m.castShadow = false; this.pages[(side + 1) / 2].add(m); return m; }
  /** A standing piece. deg: angle between its base and the spine. s: 1 opens towards you, -1 away. x, z: where its base sits on the page. */
  stand(side: number, deg: number, s: number, x: number, z: number, cut: Cut | THREE.Object3D, o: Opts = {}) {
    const m = cut instanceof THREE.Object3D ? cut : cut.mesh(); m.matrixAutoUpdate = false; this.group.add(m);
    const it: Item = { m, side, a: (deg * Math.PI) / 180, s, x, z, down: o.up ? 1 : 0, vel: 0, wob: 0, wv: 0, ph: x * 3 + z, ...o }; this.items.push(it); m.userData.it = it; return it;
  }
  /** left, right: how far each page is lifted from flat, in radians. */
  pose(left: number, right: number, t: number, dt: number, st: State) {
    const f = Math.max(0, (left + right) / 2); this.group.visible = f < 1.56; if (!this.group.visible) return;
    this.group.rotation.z = (right - left) / 2; this.pages[0].rotation.z = -f; this.pages[1].rotation.z = f;
    const cf = Math.cos(f), sf = Math.sin(f), shut = THREE.MathUtils.smoothstep(f, 1.3, 1.55);
    for (const q of this.items) {
      if (q.up) {
        const want = q.up(st) ? 0 : 1; if (st.still) { q.down = want; q.vel = 0; } else {
          q.held = want === 0 && q.down > 0.97 ? (q.held ?? 0) + dt : 9; if (q.held > (q.wait ?? 0)) { q.vel += ((want - q.down) * 95 - q.vel * 11) * dt; q.down += q.vel * dt; if (q.down > 1) { q.down = 1; q.vel = 0; } }
        }
      }
      if (q.wv || q.wob) { q.wv += (-q.wob * 90 - q.wv * 5) * dt; q.wob += q.wv * dt; if (Math.abs(q.wob) + Math.abs(q.wv) < 0.002) q.wob = q.wv = 0; }
      q.m.visible = q.down < 0.985; if (!q.m.visible) continue;
      const sa = Math.sin(q.a), ca = Math.cos(q.a), k = q.side;
      ex.set(sa * cf, k * sa * sf, k * q.s * ca); ey.set(0, ca, -q.s * sa * sf).normalize(); ez.crossVectors(ex, ey);
      const lean = -q.down * 1.5 + q.wob + (q.sway && !st.still ? Math.sin(t * q.sway + (q.ph ?? 0)) * 0.02 : 0); if (lean) { ey.applyAxisAngle(ex, lean); ez.crossVectors(ex, ey); }
      q.m.matrix.makeBasis(ex, ey.multiplyScalar(Math.max(0.001, (1 - shut) * (1 - Math.max(0, q.down) * 0.25))), ez); q.m.matrix.setPosition(q.x * cf, k * q.x * sf + 0.02 + (q.lift ?? 0), q.z); q.m.matrixWorldNeedsUpdate = true;
    }
  }
}
