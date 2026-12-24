import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Stage } from "@/components/Stage";
import { siteUrl } from "@/lib/site";
import "./globals.css";
const gasoek = localFont({ src: "../fonts/gasoek-one-latin-400-normal.woff2", variable: "--font-gasoek", weight: "400", display: "swap" });
const figtree = localFont({ src: "../fonts/figtree-latin-wght-normal.woff2", variable: "--font-figtree", weight: "300 900", display: "swap" });
const description = "A concept restaurant inside a pop-up book. Turn the pages, fold up your supper, lift the lids in the kitchen and book a paper table.";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl), title: { default: "Foldaway, a restaurant in a pop-up book (concept)", template: "%s | Foldaway concept restaurant" }, description,
  openGraph: { title: "Foldaway, a restaurant in a pop-up book", description, images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "A pop-up book open on a paper street, with a red corner restaurant called Foldaway" }], type: "website" }, twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#ffcb1f" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${gasoek.variable} ${figtree.variable}`}>
      <body className="font-sans antialiased"><a href="#main" className="fixed left-3 top-3 z-50 -translate-y-24 rounded-xl bg-ink px-5 py-3 font-bold text-paper focus:translate-y-0">Skip to content</a><Stage /><Header /><main id="main" tabIndex={-1} className="outline-none">{children}<Footer /></main></body>
    </html>
  );
}
