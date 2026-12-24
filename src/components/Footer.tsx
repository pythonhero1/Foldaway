import Link from "next/link";
import { address, hours } from "@/data/people";
import { Paper } from "./Paper";
import { links } from "@/lib/links";
export function Footer() {
  return (
    <footer data-sheet className="sheet overflow-x-clip bg-ink text-paper on-dark">
      <div className="grid gap-12 min-[860px]:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div><p className="big max-w-[7em] cut">Come and eat</p><Link href="/book" className="btn mt-8">Book a table</Link></div>
        <nav aria-label="Footer" className="grid content-start justify-items-start gap-1.5">{[["/", "Home"], ...links, ["/how-it-folds", "How it folds"]].map(([h, t]) => <Link key={h} href={h} className="py-1 underline-offset-4 hover:underline">{t}</Link>)}</nav>
        <dl className="grid content-start gap-3">{hours.map(([d, h]) => <div key={d}><dt className="font-bold">{d}</dt><dd>{h}</dd></div>)}</dl>
        <address className="not-italic">{address.map((a) => <span key={a} className="block">{a}</span>)}</address>
      </div>
      <Paper name="street" w={2400} h={514} className="mt-14 w-full min-w-[900px] max-[960px]:-translate-x-[22%]" />
      <p className=" max-w-[46em] pt-8">Foldaway is a concept project. The restaurant, the people and the address are made up, and no booking is real. Designed and built by <a className="link" href="https://oderindestephen.com">Oderinde Stephen</a>.</p>
    </footer>
  );
}
