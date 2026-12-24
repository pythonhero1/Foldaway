"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { get, set, subscribe, theme, useBook } from "@/engine/state";
/** The book lives here once, behind every page, so moving between pages really turns them. */
export function Stage() {
  const ref = useRef<HTMLCanvasElement>(null), ready = useBook((s) => s.ready), id = useBook((s) => theme(s).id), [flat, setFlat] = useState(false), path = usePathname();
  useEffect(() => { const paint = () => { const t = theme(get()), r = document.documentElement; r.style.setProperty("--bg", t.bg); r.dataset.dark = String(t.dark); }; paint(); return subscribe(paint); }, []);
  useEffect(() => {
    let stop: (() => void) | undefined, gone = false; const q = matchMedia("(prefers-reduced-motion: reduce)"), calm = () => set({ still: q.matches }); calm(); q.addEventListener("change", calm);
    const can = () => { try { const c = document.createElement("canvas").getContext("webgl2"); c?.getExtension("WEBGL_lose_context")?.loseContext(); return !!c; } catch { return false; } };
    if (!can()) queueMicrotask(() => setFlat(true)); else import("@/engine/book").then((m) => { if (gone) return; try { stop = m.openBook(ref.current!); } catch { setFlat(true); } }).catch(() => setFlat(true));
    return () => { gone = true; stop?.(); q.removeEventListener("change", calm); };
  }, []);
  // eslint-disable-next-line @next/next/no-img-element -- a plain still, only used without WebGL
  return <div className="stage" data-stage data-ready={ready} data-page={id} data-path={path} aria-hidden="true"><canvas ref={ref} />{flat && <img className="poster" src={`/posters/${id}.webp`} alt="" />}</div>;
}
