import assert from "node:assert/strict";
import { test } from "node:test";
import { colourProblems, lookalikes, toCss } from "../../design-system/tokens/colours.mjs";

/** A small, valid design system. Each test breaks one thing. */
const tokens = (palette = {}, colour = {}, dark = {}) => ({
  palette: { green: "#00625E", white: "#FFFFFF", ...palette },
  color: { fg: { primary: "{green}" }, surface: { raised: "{white}", ...colour } },
  status: {},
  shadow: {},
  dark: { palette: { green: "#B4F0DF", white: "#13293D" }, jobs: {}, ...dark },
});
const file = (text: string) => [{ path: "Page.tsx", text: `<p className="text-fg-primary bg-surface-raised">\n${text}` }];

test("a tidy design system has no problems", () => {
  assert.deepEqual(colourProblems(tokens(), file('<a href="#main">')), []);
});

test("the greens that looked the same before BL-17 are caught", () => {
  for (const old of ["#00625E", "#00615D", "#1F6662", "#376E6B"]) assert.equal(lookalikes({ green: "#00625E", old }).length, 1, old);
  assert.equal(lookalikes({ hover: "#004A47", strong: "#003D3A" }).length, 1);
  assert.equal(lookalikes({ line: "#D6E6E3", tint: "#DDF1EC" }).length, 1);
});

test("a colour nothing points to is caught", () => {
  assert.match(colourProblems(tokens({ red: "#B42318" }), file("")).join(), /"red" has no job/);
});

test("a colour written outside the palette is caught", () => {
  assert.match(colourProblems(tokens({}, { raised: "#FFFFFF" }), file("")).join(), /Point it to a palette colour/);
  for (const value of ["#004A47", "#fff", "rgb(0 98 94)"]) assert.match(colourProblems(tokens(), file(`<rect fill="${value}" />`)).join(), /Page.tsx:2 has a hard-coded colour/);
});

test("names that don't exist, and names nobody uses, are caught", () => {
  assert.match(colourProblems(tokens(), file('<p className="hover:text-fg-secondary">')).join(), /"fg-secondary", which doesn't exist/);
  assert.match(colourProblems(tokens({}, { page: "{white}" }), file("")).join(), /"surface-page" isn't used/);
  assert.match(colourProblems(tokens({}, { page: "{cream}" }), file("")).join(), /"cream", which isn't in the palette/);
});

test("shades are worked out from the palette", () => {
  assert.equal(toCss("{green}"), "var(--palette-green)");
  assert.equal(toCss("0 1px {green}/10%"), "0 1px color-mix(in srgb, var(--palette-green) 10%, transparent)");
  assert.equal(toCss("{coral}+15%"), "color-mix(in srgb, var(--palette-coral), black 15%)");
});

test("a job that points elsewhere in the dark has both colours", () => {
  assert.equal(toCss("{white}", "{cream}"), "light-dark(var(--palette-white), var(--palette-cream))");
  assert.equal(
    toCss("0 1px {green}/10%", "0 1px {cream}/40%"),
    "0 1px light-dark(color-mix(in srgb, var(--palette-green) 10%, transparent), color-mix(in srgb, var(--palette-cream) 40%, transparent))",
  );
});

test("the dark theme follows the same rules", () => {
  const problems = (dark: object) => colourProblems(tokens({}, {}, dark), file("")).join();
  assert.match(problems({ palette: { green: "#13293D", white: "#152B3F" } }), /Dark theme: "green" and "white" look alike/);
  assert.match(problems({ palette: { navy: "#13293D" } }), /"navy" isn't a colour in the light theme/);
  assert.match(problems({ palette: { green: "#00625E" } }), /"green" is the same as the light theme/);
  assert.match(problems({ jobs: { "fg-primary": "{white}", "fg-other": "{white}" } }), /"fg-other" isn't a job/);
  assert.match(problems({ jobs: { "fg-primary": "2px {white}" } }), /can only change its colours/);
});
