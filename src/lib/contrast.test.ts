import assert from "node:assert/strict";
import { test } from "node:test";
import { jobs, paletteIn, references } from "../../design-system/tokens/colours.mjs";
import tokens from "../../design-system/tokens/tokens.json" with { type: "json" };
import { contrast, formatContrast } from "./contrast.ts";

test("matches the WCAG reference values", () => {
  assert.equal(contrast("#000000", "#FFFFFF"), 21);
  assert.equal(contrast("#FFFFFF", "#FFFFFF"), 1);
  assert.equal(contrast("#777777", "#FFFFFF").toFixed(2), "4.48");
});

test("the order of the two colours does not matter", () => {
  assert.equal(contrast("#00625E", "#FCF9F4"), contrast("#FCF9F4", "#00625E"));
});

test("a near miss is rounded down", () => {
  assert.equal(formatContrast(4.48), "4.4:1");
  assert.equal(formatContrast(3), "3.0:1");
});

test("a see-through colour is refused, because its contrast depends on what is behind it", () => {
  assert.throws(() => contrast("#FFFFFFAD", "#000000"));
});

test("text is easy to read in both themes (accessibility.md A1)", () => {
  const pairs = [
    ["fg-primary", "surface-page"], ["fg-primary", "surface-raised"], ["fg-primary", "brand-light"],
    ["fg-muted", "surface-page"], ["fg-muted", "surface-raised"],
    ["fg-inverse", "brand-default"], ["fg-inverse", "brand-dark"], ["fg-inverse", "danger-default"],
    ...Object.keys(tokens.status).filter((tone) => !tone.startsWith("$")).map((tone) => [`status-${tone}-fg`, `status-${tone}-bg`]),
  ];
  for (const theme of ["light", "dark"] as const) {
    const [colours, job] = [paletteIn(tokens, theme), new Map(jobs(tokens, theme))];
    const hex = (name: string) => colours[references(job.get(name)!)[0].name];
    for (const [text, behind] of pairs) assert.ok(contrast(hex(text), hex(behind)) >= 4.5, `${text} on ${behind}, ${theme} theme`);
  }
});
