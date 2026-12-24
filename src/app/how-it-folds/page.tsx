import type { Metadata } from "next";
import { FoldSlider } from "@/components/FoldSlider";
import { Folds } from "@/components/Folds";
import { Paper } from "@/components/Paper";
import { Step, TurnTo } from "@/components/Step";
export const metadata: Metadata = { title: "How it folds", description: "How the Foldaway pop-up book works: real paper folds, worked out from one angle." };
const parts = [["One angle moves everything", "A pop-up has no motor. Opening the page is the only thing that lifts it. The same is true here: the site knows one number, the angle between two pages, and works out where every wall, tree and pie must be.", "bg-sun"], ["Two kinds of fold", "The restaurant, the hills and the kitchen walls are V-folds, glued across the spine so that the crease pushes them upright. People, plants and plates are parallel folds, which stay level with a wall as it rises.", "bg-pink"], ["Cut, not drawn", "Every window, leaf and carrot in the book is a shape cut from the same thirty-one sheets of coloured card, each with its own thickness, so the shadows between the layers are real.", "bg-sky"], ["A season is a change of paper", "Choosing autumn swaps a few colours in one short list. Every page is repainted in the same moment, and nothing has to be drawn again.", "bg-orange"]];
export default function How() {
  return (
    <><TurnTo id="street" /><Step as="h1" id="street" title="How it folds" blurb={<p>Move the slider and fold the street by hand.</p>}><FoldSlider /></Step>
      <div data-sheet className="sheet !p-0 bg-sun"><div className="grid min-[860px]:grid-cols-2">{parts.map(([h, t, c], i) => <section key={h} className={`${c} px-[max(4.4vw,18px)] py-[clamp(48px,6vw,100px)]`}><h2 className="text-[clamp(2rem,3.4vw,3.4rem)]">{h}</h2><p className="mt-5 max-w-[32em]">{t}</p><div className="mt-9 flex items-end gap-2">{i === 0 ? <Folds /> : i === 1 ? <Paper name="vfold" w={1200} h={345} className="fold w-full" /> : i === 2 ? <Paper name="layers" w={1000} h={575} className="fold w-full max-w-[640px]" /> : ["spring", "summer", "autumn", "winter"].map((s) => <Paper key={s} name={`tree-${s}`} w={340} h={488} className="fold min-w-0 flex-1" />)}</div></section>)}</div></div></>
  );
}
