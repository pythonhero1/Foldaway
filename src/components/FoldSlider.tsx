"use client";
import { useEffect, useState } from "react";
import { set } from "@/engine/state";
/** Folds the real book by hand. */
export function FoldSlider() {
  const [v, setV] = useState(0);
  useEffect(() => () => set({ fold: null }), []);
  return <label className="block w-full max-w-[560px] pb-4"><span className="cut mid">{v < 3 ? "Wide open" : v > 96 ? "Nearly shut" : `Folded ${Math.round(v * 0.8)} degrees`}</span><input type="range" min="0" max="100" value={v} aria-label="Fold the book" aria-valuetext={`${Math.round(v * 0.8)} degrees`} className="range mt-2.5" onChange={(e) => { setV(+e.target.value); set({ fold: (+e.target.value / 100) * 2.7 }); }} /></label>;
}
