/** The same page at four angles, drawn from the sums the book uses. */
export function Folds() {
  return <>{[80, 55, 28, 0].map((deg) => {
    const f = (deg * Math.PI) / 180, c = Math.cos(f), s = Math.sin(f), pt = (x: number, y: number, z: number) => `${(100 + x * 78 + z * 14).toFixed(1)},${(128 - y * 78 - z * 34).toFixed(1)}`;
    // A V-fold: the crease leans back as the pages close.
    const a = 0.95, up = [0, c, -Math.sin(a) * s], n = Math.hypot(up[1], up[2]), Y = up.map((v) => (v / n) * 0.85), wall = (k: number) => { const e = [Math.sin(a) * c * k, Math.sin(a) * s, Math.cos(a)].map((v) => v * 0.8); return [pt(0, 0, 0), pt(e[0], e[1], e[2]), pt(e[0] + Y[0], e[1] + Y[1], e[2] - Y[2]), pt(Y[0], Y[1], -Y[2])].join(" "); };
    const page = (k: number) => [pt(0, 0, -0.75), pt(k * c, s, -0.75), pt(k * c, s, 0.95), pt(0, 0, 0.95)].join(" ");
    return <svg key={deg} viewBox="8 18 184 150" className="fold min-w-0 flex-1" aria-hidden="true">{[-1, 1].map((k) => <polygon key={k} points={page(k)} fill={k < 0 ? "#fffaf0" : "#f1e6d6"} stroke="#d42714" strokeWidth="5" strokeLinejoin="round" />)}<polygon points={wall(-1)} fill="#d42714" /><polygon points={wall(1)} fill="#ff4a35" /></svg>;
  })}</>;
}
