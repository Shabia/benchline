import assert from "node:assert/strict";
import { test } from "node:test";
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
