import type { Metadata } from "next";
import Link from "next/link";
import { MonthSlider } from "@/components/Controls";
import { Step, TurnTo } from "@/components/Step";
import { Ready, Row, Year } from "@/components/Year";
export const metadata: Metadata = { title: "Garden", description: "Slide through the year and see what comes up in the four beds behind the kitchen." };
export default function Garden() {
  return (
    <><TurnTo id="garden" /><Step as="h1" id="garden" title="Turn the year" blurb={<Ready />}><MonthSlider /></Step>
      <section data-sheet className="sheet bg-paper"><h2 className="big max-w-[11em]">The garden writes the menu</h2><p className="mt-5 max-w-[34em]">Four beds feed one small kitchen. When something stops growing, it comes off the menu until next year. Pick a month to see it above.</p><Year /></section>
      <section className="overflow-hidden bg-sky px-[max(4.4vw,18px)] pt-[clamp(48px,6vw,100px)]"><h2 className="big">Up this month</h2><div className="mt-6"><Row /></div></section>
      <section className="bg-[#1f7a43] px-[max(4.4vw,18px)] py-[clamp(48px,6vw,100px)] text-white on-dark"><div className="flex flex-wrap items-end justify-between gap-8"><div><h2 className="big max-w-[9em]">Come and see it before dinner</h2><p className="mt-5 max-w-[34em]">The gate is open from an hour before each service. Dev will show you round, and the hen will follow you.</p></div><Link href="/book" className="btn btn-paper">Book a table</Link></div></section></>
  );
}
