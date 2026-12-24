import Link from "next/link";
import { TurnTo } from "@/components/Step";
export default function NotFound() { return <section className="step" data-touch><TurnTo id="street" /><div data-head><h1 className="huge max-w-[8em]">That page fell out</h1></div><div data-dock className="pb-8"><p className="blurb !pb-0">There’s nothing at this address, but the book is still open.</p><Link href="/" className="btn">Back to the start</Link></div></section>; }
