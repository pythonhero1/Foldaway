import type { Metadata } from "next";
import { CookTabs, CookText } from "@/components/Controls";
import { Step, TurnTo } from "@/components/Step";
import { Paper } from "@/components/Paper";
import { recipes, spices } from "@/data/kitchen";
export const metadata: Metadata = { title: "Kitchen", description: "Lift the lids, open the oven and spin the spice wheel to see how three dishes are made." };
const tone = ["bg-red text-white on-dark", "bg-sun", "bg-sky"];
export default function Kitchen() {
  return (
    <><TurnTo id="kitchen" /><Step as="h1" id="kitchen" title="Lift every lid" blurb={<CookText />}><CookTabs /></Step>
      <section data-sheet className="sheet bg-paper"><h2 className="big max-w-[10em]">Three dishes, start to finish</h2><p className="mt-5 max-w-[34em]">Nothing here is secret apart from Ada’s pie seasoning. Cook them at home, then come and tell us yours was better.</p></section>
      <div className="grid min-[960px]:grid-cols-3">{recipes.map((r, i) => <article key={r.id} className={`${tone[i]} px-[max(2.6vw,18px)] py-[clamp(36px,4.4vw,72px)]`}><Paper name={`dish-${r.id}`} w={760} h={550} className="fold mb-6 w-full max-w-[420px]" /><h3 className="text-[clamp(1.8rem,2.7vw,2.7rem)]">{r.name}</h3><ol className="mt-7 grid gap-5">{r.steps.map((s, j) => <li key={s} className="flex gap-4"><span aria-hidden="true" className="cut mid w-[1.1em] shrink-0">{j + 1}</span><p>{s}</p></li>)}</ol></article>)}</div>
      <section className="bg-orange px-[max(4.4vw,18px)] py-[clamp(48px,6vw,100px)]"><h2 className="big">On the spice wheel</h2><ul className="mt-9 grid gap-x-12 gap-y-7 min-[620px]:grid-cols-2 min-[1020px]:grid-cols-3">{spices.map(([n, t], i) => <li key={n} className="flex items-end gap-5"><Paper name={`spice-${i}`} w={260} h={341} className="fold w-[104px] shrink-0" /><div className="pb-2"><h3 className="mid">{n}</h3><p className="mt-1.5">{t}</p></div></li>)}</ul></section></>
  );
}
