// Generates design-system/tokens/tokens.css from tokens.json.
// tokens.json is the single source of truth; tokens.css is what Tailwind reads.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { jobs, toCss } from "../design-system/tokens/colours.mjs";

const dir = join(dirname(fileURLToPath(import.meta.url)), "..", "design-system", "tokens");
const t = JSON.parse(readFileSync(join(dir, "tokens.json"), "utf8"));
const skip = (k) => k.startsWith("$");
const lines = [];
const add = (name, value) => lines.push(`  --${name}: ${value};`);

// Remove Tailwind's default palette, sizes and radii so only our tokens exist.
lines.push("  --color-*: initial;", "  --text-*: initial;", "  --radius-*: initial;", "  --shadow-*: initial;", "  --font-*: initial;");

const dark = new Map(jobs(t, "dark"));
for (const [name, value] of jobs(t)) add(name.startsWith("shadow-") ? name : `color-${name}`, toCss(value, dark.get(name)));
for (const [k, v] of Object.entries(t.font.family)) add(`font-${k}`, v);
for (const [k, v] of Object.entries(t.font.size)) {
  add(`text-${k}`, v.size);
  add(`text-${k}--line-height`, v.lineHeight);
  if (v.letterSpacing) add(`text-${k}--letter-spacing`, v.letterSpacing);
}
for (const [k, v] of Object.entries(t.font.weight)) add(`font-weight-${k}`, v);
add("spacing", t.spacing.unit);
for (const [k, v] of Object.entries(t.radius)) add(`radius-${k}`, v);

for (const [k, v] of Object.entries(t.blur)) if (!skip(k)) add(`blur-${k}`, v);

// The only place a colour value appears in the CSS, light first and then dark. color-scheme in globals.css picks one. Everything in @theme points here.
const palette = Object.entries(t.palette).filter(([k]) => !skip(k)).map(([k, v]) => `  --palette-${k}: ${k in t.dark.palette ? `light-dark(${v}, ${t.dark.palette[k]})` : v};`);

const css = `/* GENERATED FILE. Do not edit. Source: tokens.json. Run \`npm run tokens\`. */\n:root {\n${palette.join("\n")}\n}\n@theme {\n${lines.join("\n")}\n}\n`;
writeFileSync(join(dir, "tokens.css"), css);
console.log(`tokens.css written (${lines.length} declarations)`);
