import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap { return ["", "/menu", "/kitchen", "/garden", "/book", "/people", "/how-it-folds"].map((p) => ({ url: siteUrl + p })); }
