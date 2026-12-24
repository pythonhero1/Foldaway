import type { Metadata } from "next";
import { BookTable } from "@/components/BookTable";
export const metadata: Metadata = { title: "Book a table", description: "Choose a day, a time and a paper table, and watch a card with your name fold up on it. A working demo." };
export default function Book() { return <BookTable />; }
