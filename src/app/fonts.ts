import { Figtree, Geist_Mono, Newsreader } from "next/font/google";

/** Self-hosted by Next.js at build time. tokens.json refers to these variables in font.family. */
const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });
const newsreader = Newsreader({ subsets: ["latin"], variable: "--font-newsreader" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export const fontVariables = `${figtree.variable} ${newsreader.variable} ${geistMono.variable}`;
