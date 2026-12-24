"use client";
// The visitor's own date. Empty on the server, so every page can be static.
import { useSyncExternalStore } from "react";
import { startOfDay } from "./dates";
let day: Date | null = null;
const read = () => { const d = startOfDay(); if (!day || +d !== +day) day = d; return day; };
const listen = (f: () => void) => { const i = setInterval(f, 60_000); return () => clearInterval(i); };
export const useToday = () => useSyncExternalStore(listen, read, () => null);
