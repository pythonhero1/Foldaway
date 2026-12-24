import type { Metadata } from "next";
import { DinnerTabs, DinnerText } from "@/components/Controls";
import { MenuList } from "@/components/MenuList";
import { Step, TurnTo } from "@/components/Step";
export const metadata: Metadata = { title: "Menu", description: "Choose a starter, a main and a pudding, and watch each dish pop up on a paper table." };
export default function Menu() { return <><TurnTo id="table" /><Step as="h1" id="table" title="Fold up your supper" blurb={<DinnerText link={false} />}><DinnerTabs /></Step><MenuList /></>; }
