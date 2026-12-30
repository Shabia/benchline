// Stops the build when a colour is a lookalike, unused, hard-coded or named but not defined.
// The rules are in design-system/tokens/colours.mjs and design-system/README.md.
import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { colourProblems } from "../design-system/tokens/colours.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (path) => readFileSync(join(root, path), "utf8");
const tokens = JSON.parse(read("design-system/tokens/tokens.json"));

const files = ["src", "design-system/components"]
  .flatMap((dir) => readdirSync(join(root, dir), { recursive: true }).map((f) => join(dir, String(f))))
  .filter((path) => /\.(tsx?|css)$/.test(path) && !/\.(test|stories)\.tsx?$/.test(path))
  .map((path) => ({ path, text: read(path) }));

const problems = colourProblems(tokens, files);
if (problems.length > 0) {
  console.error(`Colour check failed:\n${problems.map((p) => `- ${p}`).join("\n")}`);
  process.exit(1);
}
const count = Object.keys(tokens.palette).filter((k) => !k.startsWith("$")).length;
console.log(`Colour check passed (${count} colours, ${files.length} files)`);
