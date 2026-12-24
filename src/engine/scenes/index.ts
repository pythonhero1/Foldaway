import type { Scene } from "../spread";
import { street } from "./street";
import { table } from "./table";
import { kitchen } from "./kitchen";
import { garden } from "./garden";
import { room } from "./room";
import { people } from "./people";
export const makers: (() => Scene)[] = [street, table, kitchen, garden, room, people];
