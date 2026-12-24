import type { Metadata } from "next";
import { PeopleTabs, PersonText } from "@/components/Controls";
import { Step, TurnTo } from "@/components/Step";
import { Paper } from "@/components/Paper";
import { address, hours, people } from "@/data/people";
export const metadata: Metadata = { title: "People", description: "Meet the five people who cook, grow, bake and carry at Foldaway, then find us." };
const tone = ["bg-sun", "bg-sky", "bg-red text-white", "bg-[#a9d63f]", "bg-pink"];
export default function People() {
  return (
    <><TurnTo id="people" /><Step as="h1" id="people" title="Meet the cast" blurb={<PersonText />}><PeopleTabs /></Step>
      <section data-sheet className="sheet bg-paper "><h2 className="big max-w-[9em]">Five people, one small kitchen</h2></section>
      <div>{people.map((p, i) => <article key={p.id} className={`${tone[i]} px-[max(4.4vw,18px)]`}><div className={`flex flex-col items-center gap-x-[6vw] min-[760px]:flex-row min-[760px]:items-end ${i % 2 ? "min-[760px]:flex-row-reverse" : ""}`}><Paper name={`person-${i}`} w={560} h={714} className="fold mt-8 w-[clamp(230px,27vw,400px)] shrink-0 max-[759px]:order-2 max-[759px]:mt-0" /><div className="flex-1 self-center py-[clamp(34px,4vw,60px)]"><div><h3 className="big">{p.name}</h3><p className="mt-2 font-bold">{p.job}</p></div><div className="mt-6"><p className="cut mid">“{p.line}”</p><p className="mt-4 max-w-[36em]">{p.more}</p></div></div></div></article>)}</div>
      <section id="find-us" className="bg-teal px-[max(4.4vw,18px)] py-[clamp(48px,6vw,100px)] text-white on-dark"><div className="grid gap-12 min-[860px]:grid-cols-[1.4fr_1fr_1fr]"><h2 className="big">Find the corner</h2><address className="text-[1.25rem] font-bold not-italic">{address.map((a) => <span key={a} className="block">{a}</span>)}</address><dl className="grid content-start gap-3">{hours.map(([d, h]) => <div key={d}><dt className="font-bold">{d}</dt><dd>{h}</dd></div>)}</dl></div></section></>
  );
}
