// The book itself: covers, page turning, camera and touch.
import { seasonOf } from "@/data/garden";
import { C, Cut, easePalette, PD, PW, setPalette, THREE } from "./paper";
import { makers } from "./scenes";
import type { Item, Scene } from "./spread";
import { get, PAGES, set, subscribe, theme } from "./state";
const { clamp, lerp, smoothstep } = THREE.MathUtils;
/** Starts the book on a canvas. Returns a function that stops it. */
export function openBook(canvas: HTMLCanvasElement) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" }); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.shadowMap.autoUpdate = false; r.toneMapping = THREE.NoToneMapping;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(26, 1, 1, 70), sun = new THREE.DirectionalLight("#fff", 2.5), hemi = new THREE.HemisphereLight("#fff", "#ffe2c0", 1.75), lamp = new THREE.PointLight("#ffab4a", 0, 9, 1.6);
  sun.position.set(-5.5, 9.5, 7); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 7, bottom: -7, near: 2, far: 26 }); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.012; sun.shadow.radius = 3; sun.shadow.intensity = 0.62; lamp.position.set(0, 1.5, 1.4); scene.add(sun, sun.target, hemi, lamp);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ color: "#3a0a28", opacity: 0.3 })); floor.rotation.x = -Math.PI / 2; floor.position.y = -0.42; floor.receiveShadow = true; scene.add(floor);
  // ---------- covers, with the edges of the other pages
  const cover = (k: number) => { const g = new THREE.Group(), c = new Cut(); c.r(C.red, 0, k < 0 ? -PW - 0.14 : 0, -PD / 2 - 0.14, PW + 0.14, PD + 0.28, 0.08); for (let i = 1; i < 5; i++) c.r(i % 2 ? C.shade : C.white, i * 1.25, k < 0 ? -PW - 0.05 + i * 0.012 : 0, -PD / 2 - 0.02, PW + 0.05 - i * 0.012, PD + 0.04); const m = c.mesh(); m.rotation.x = -Math.PI / 2; m.position.y = -0.235; g.add(m); scene.add(g); return g; }, cl = cover(-1), cr = cover(1);
  const back = (g: THREE.Group, c: Cut) => { const m = c.mesh(); m.rotation.set(Math.PI / 2, Math.PI, 0, "YXZ"); m.position.y = -0.24; g.add(m); };
  back(cl, new Cut().r(C.sun, 0, 0.6, -1.2, 3.3, 2.9).text(C.white, 1, "FOLD", 0.86, 0.4, 0.74).text(C.white, 1, "AWAY", 0.86, -0.62, 0.65));
  back(cr, new Cut().r(C.sun, 0, -3.95, -1.3, 3.4, 2.9).text(C.white, 1, "COME", -3.7, 0.62, 0.56).text(C.white, 1, "AND", -3.7, -0.15, 0.56).text(C.red, 1, "EAT", -3.7, -0.92, 0.56).c(C.red, 1, -1.35, -0.12, 0.62, 0.62).c(C.white, 2, -1.35, -0.12, 0.46).c(C.red, 3, -1.35, -0.12, 0.13));
  { const m = new Cut().r(C.wine, 0, -0.16, -PD / 2 - 0.14, 0.32, PD + 0.28, 0.02).mesh(); m.rotation.x = -Math.PI / 2; m.position.y = -0.262; scene.add(m); }
  // ---------- petals, leaves and snow
  const N = 60, bits = new THREE.InstancedMesh(new THREE.CircleGeometry(0.045, 6), new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }), N), B = Array.from({ length: N }, (_, i) => ({ x: Math.sin(i * 91.7) * 5.2, z: Math.sin(i * 47.3) * 2.8, y: ((i * 0.618) % 1) * 5, s: 0.5 + ((i * 0.37) % 1) * 0.5, a: i })), O = new THREE.Object3D(); scene.add(bits);
  const bitCol = new THREE.Color("#fff"), bitTo = new THREE.Color("#fff"), fall = { spring: "#ffe3ea", summer: "#ffffff", autumn: "#ffc61a", winter: "#ffffff" };
  // ---------- pages are drawn when they are first needed, the rest while the browser is idle
  const S: (Scene | null)[] = PAGES.map(() => null), need = (i: number) => { if (i < 0 || i >= S.length) return null; if (!S[i]) { S[i] = makers[i](); scene.add(S[i]!.S.group); S[i]!.S.group.visible = false; } return S[i]; };
  let alive = true, raf = 0, idle = 0; const later = () => { if (!alive) return; const i = [0, 1, 2, 3, 4, 5].map((d) => (Math.round(pos) + d) % 6).find((q) => !S[q]); if (i === undefined) return; need(i); idle = window.setTimeout(later, 120); };
  // ---------- size: the book is fitted into the space the words leave free
  const box = { w: 1, h: 1, top: 0, bottom: 0, right: 0, panel: false }; let narrow = false, level = 0, dpr = 1;
  // At most about four million pixels, so a big sharp screen stays smooth on built-in graphics.
  const sharp = () => Math.max(1, Math.min(devicePixelRatio, 2, Math.sqrt(4.2e6 / (box.w * box.h))) - level * 0.5);
  const size = () => { box.w = canvas.clientWidth || 1; box.h = canvas.clientHeight || 1; narrow = box.w / box.h < 0.85; dpr = sharp(); r.setPixelRatio(dpr); r.setSize(box.w, box.h, false); cam.aspect = box.w / box.h; awake = performance.now() + 1500; };
  const room = () => { const e = document.querySelector<HTMLElement>(`[data-step="${theme(get()).id}"]`), d = e?.querySelector<HTMLElement>("[data-dock]"), h = e?.querySelector<HTMLElement>("[data-head]"); box.bottom = d ? d.offsetHeight : 0; box.top = narrow && h ? h.offsetHeight + h.offsetTop : 0; box.right = 0; box.panel = false; if (document.querySelector("[data-withpanel]") && e) { box.right = innerWidth > 1080 ? innerWidth - e.offsetWidth : 0; if (!box.right) { box.bottom = box.h - e.offsetHeight; box.panel = true; } } };
  const ro = new ResizeObserver(() => { size(); room(); }); ro.observe(canvas);
  let pos = get().page, open = get().still || get().shut ? 1 : 0, fold = 0, drag = 0, E = 0, end = 0, t = 0, last = 0, tick = 0, awake = 0, still = 0, slow = 0, seen = 0, first = true; const eyeTo = { x: 0, y: 0 }, eye = { x: 0, y: 0 }, look = { el: 0.5, ty: 1.2, w: 10.9, top: 0, bottom: 0, right: 0 };
  const dayC = new THREE.Color("#fffaf0"), eveC = new THREE.Color("#7f86ff"), hD = new THREE.Color("#ffffff"), hE = new THREE.Color("#5a55c8"), gD = new THREE.Color("#ffdcb0"), gE = new THREE.Color("#5b2f6e");
  const evening = () => { const s = get(), id = theme(s).id; return (id === "street" && s.eve) || (id === "room" && s.late); };
  const wake = (ms = 2400) => { awake = Math.max(awake, performance.now() + ms); };
  const repaint = () => { wake(); const s = get(); setPalette(seasonOf(s.month), evening()); bitTo.set(fall[seasonOf(s.month)]); room(); }; const off = subscribe(repaint);
  const hidden = () => document.hidden || (scrollY > innerHeight * 1.05 && !document.querySelector("[data-story],[data-withpanel]"));
  const frame = (now: number) => {
    raf = requestAnimationFrame(frame); const gap = (now - tick) / 1000; tick = now; if (hidden()) return;
    // Drop to fewer pixels on a machine that can't keep up.
    if (gap > 0.034 && gap < 1) slow++; else slow = Math.max(0, slow - 0.4); if (slow > 20 && t > 1.5 && level < 3) { level++; slow = 0; size(); if (level === 1) { sun.shadow.mapSize.set(1024, 1024); sun.shadow.map?.dispose(); sun.shadow.map = null; } }
    // When only the trees are swaying, half the frames are enough. With reduced motion, or on a very slow machine, the book is drawn only when something changes.
    const busy = now < awake || !!grab || (Math.abs(eyeTo.x - eye.x) + Math.abs(eyeTo.y - eye.y) > 0.02 && level < 3), raw = (now - last) / 1000; if (!busy && (get().still || level > 2 || raw < 0.03)) return; last = now; r.shadowMap.needsUpdate = busy || ++still % 3 === 0; const dt = Math.min(0.05, raw || 0.016), s = get(), ease = (v: number) => (s.still ? 1 : 1 - Math.exp(-dt * v)); t += dt;
    if (s.still) pos = Math.round(s.page); else if (s.scrub) pos += (s.page - pos) * (Math.abs(s.page - pos) < 0.002 ? 1 : 1 - Math.exp(-dt * 14)); else { const d = s.page - pos, step = Math.max(1.05, Math.abs(d) * 1.9) * dt; pos = Math.abs(d) < step ? s.page : pos + Math.sign(d) * step; }
    const E1 = evening() ? 1 : 0; E += (E1 - E) * ease(5); easePalette(first ? 1 : ease(5), E1); bitCol.lerp(bitTo, ease(5)); first = false; open += ((s.shut ? 0 : 1) - open) * ease(1.9); fold += ((s.fold ?? drag) - fold) * ease(9); end += ((s.still ? Math.round(s.end) : s.end) - end) * (s.still ? 1 : 1 - Math.exp(-dt * 14));
    const i = clamp(Math.floor(pos + 1e-4), 0, 5), f = i === 5 ? 0 : smoothstep(pos - i, 0.02, 0.98), o = clamp(open * 1.004, 0, 1), lift = (1 - o) * Math.PI * 0.985, shut = end * Math.PI * 0.985, left = lift + fold * 0.5, right = fold * 0.5 + shut;
    if (f > 0.001 || Math.abs(s.page - pos) > 0.001 || o < 0.998 || fold > 0.004 || (end > 0.002 && end < 0.998)) wake(300); cl.rotation.z = -left; cr.rotation.z = right; const A = need(i)!, Z = f > 0.001 ? need(i + 1) : null; S.forEach((q) => { if (q && q !== A && q !== Z) q.S.group.visible = false; });
    const leaf = right + f * (Math.PI - left - right); A.S.pose(left, leaf, t, dt, s); A.update?.(s, dt, t, Math.cos((left + leaf) / 2)); if (Z) { Z.S.pose(Math.PI - leaf, right, t, dt, s); Z.update?.(s, dt, t, Math.cos((Math.PI - leaf + right) / 2)); }
    const op = Math.cos(clamp((left + right) / 2, 0, 1.57)); sun.color.lerpColors(dayC, eveC, E); sun.intensity = 2.5 - E * 1.45; hemi.color.lerpColors(hD, hE, E); hemi.groundColor.lerpColors(gD, gE, E); hemi.intensity = 1.75 - E * 0.45; lamp.intensity = E * 16;
    const air = Math.max(i === 0 ? 1 - f : f && i + 1 === 3 ? f : 0, i === 3 ? 1 - f : 0) * op; bits.visible = air > 0.02 && !s.still; if (bits.visible) { bits.material.color.copy(bitCol); B.forEach((b, n) => { let y = b.y - ((t * 0.35 * b.s) % 5); if (y < 0) y += 5; O.position.set(b.x + Math.sin(t * 0.7 + b.a) * 0.25, y * 1.05 + 0.05, b.z); O.rotation.set(t * b.s + b.a, t * 0.6 + b.a, 0); O.scale.setScalar(Math.max(0.001, b.s * air * Math.min(1, y * 2, (5 - y) * 2))); O.updateMatrix(); bits.setMatrixAt(n, O.matrix); }); bits.instanceMatrix.needsUpdate = true; }
    // ---------- camera
    const g = Z ?? A, k = seen ? ease(4) : 1; for (const q of ["el", "ty", "w"] as const) { const to = lerp(A[q], g[q], f); look[q] = Z ? to : look[q] + (to - look[q]) * k; } look.top += (box.top - look.top) * k; look.bottom += (box.bottom - look.bottom) * k; look.right += (box.right - look.right) * k; eye.x += (eyeTo.x - eye.x) * ease(3); eye.y += (eyeTo.y - eye.y) * ease(3); seen = 1;
    const push = box.panel ? 1 : narrow ? 0.86 : 0.72, shy = Math.max(1 - o, end), free = Math.max(0.35, 1 - (look.top + look.bottom * push) / box.h), wide = narrow ? look.w * 0.75 : look.w, D = Math.max(wide / (((box.w - look.right) / box.h) * 0.4617), (narrow ? 5.6 : 7.3) / 0.4617 / Math.min(1, narrow ? free : free * 1.13)) * (1 + 0.2 * Math.sin(Math.min(1, f + end + 1 - o) * Math.PI)), cx = (1 - o) * 2.1 * (1 - Math.sin(o * Math.PI) * 0.3) - end * 2.15, el = look.el + (narrow ? 0.24 : 0) + eye.y * 0.06 + shy * 0.3, az = eye.x * 0.16 * (1 - end), ty = lerp(narrow ? look.ty * 0.75 : look.ty, 0, shy);
    cam.position.set(cx + Math.sin(az) * Math.cos(el) * D, ty + Math.sin(el) * D, Math.cos(az) * Math.cos(el) * D); cam.lookAt(cx, ty, 0); cam.setViewOffset(box.w, box.h, look.right / 2, (look.bottom * push - look.top) / 2, box.w, box.h); r.render(scene, cam); if (!get().ready) set({ ready: true });
  };
  // ---------- touch
  const ray = new THREE.Raycaster(), pt = new THREE.Vector2(); let grab: { x: number; y: number; moved: boolean; it?: Item } | null = null, over: Item | undefined, hov = 0;
  const on = (e: Event) => { const q = e.target as Element; return !!q.closest?.("[data-touch]") && !q.closest("a,button,input,select,label,[data-panel]"); };
  const hit = (e: PointerEvent) => { const b = canvas.getBoundingClientRect(); pt.set(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1); ray.setFromCamera(pt, cam); const g = S[clamp(Math.round(pos), 0, 5)]?.S.group; if (!g?.visible) return; let m: THREE.Object3D | null = ray.intersectObjects(g.children, true).find((h) => h.object.visible && h.object.parent?.visible)?.object ?? null; while (m && !m.userData.it) m = m.parent; return m?.userData.it as Item | undefined; };
  const move = (e: PointerEvent) => {
    if (e.pointerType === "mouse") { eyeTo.x = (e.clientX / innerWidth) * 2 - 1; eyeTo.y = (e.clientY / innerHeight) * 2 - 1; }
    if (grab) { const dx = Math.abs(e.clientX - grab.x); if (dx > 8) grab.moved = true; if (grab.moved && !get().still) drag = clamp((dx - 8) / (box.w * 0.32), 0, 1) * 1.35; return; }
    if (e.pointerType !== "mouse" || performance.now() - hov < 60) return; hov = performance.now(); const it = on(e) ? hit(e) : undefined; if (it !== over) { document.documentElement.dataset.over = it?.tap ? "tap" : ""; if (it?.poke && !get().still) { it.wv += (e.movementX > 0 ? 1 : -1) * 1.5; wake(); } } over = it;
  };
  const down = (e: PointerEvent) => { if (e.button || !on(e)) return; wake(); const it = hit(e); grab = { x: e.clientX, y: e.clientY, moved: false, it }; if (it?.poke && !get().still) it.wv -= 5; if (e.pointerType === "mouse") e.preventDefault(); };
  const up = (e: PointerEvent) => { if (grab && !grab.moved && Math.abs(e.clientY - grab.y) < 10) grab.it?.tap?.(); grab = null; drag = 0; wake(); }, cancel = () => { wake(); grab = null; drag = 0; };
  addEventListener("pointermove", move); addEventListener("pointerdown", down); addEventListener("pointerup", up); addEventListener("pointercancel", cancel);
  const lost = (e: Event) => { e.preventDefault(); set({ ready: false }); }, found = () => size(); canvas.addEventListener("webglcontextlost", lost); canvas.addEventListener("webglcontextrestored", found);
  size(); repaint(); raf = requestAnimationFrame((n) => { last = tick = n; wake(4000); frame(n); }); idle = window.setTimeout(later, 900);
  return () => { alive = false; cancelAnimationFrame(raf); clearTimeout(idle); off(); ro.disconnect(); removeEventListener("pointermove", move); removeEventListener("pointerdown", down); removeEventListener("pointerup", up); removeEventListener("pointercancel", cancel); canvas.removeEventListener("webglcontextlost", lost); canvas.removeEventListener("webglcontextrestored", found); r.dispose(); };
}
