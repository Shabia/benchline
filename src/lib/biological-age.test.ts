import assert from "node:assert/strict";
import { test } from "node:test";
import { biologicalAgeModel } from "../mocks/biological-age-model.ts";
import { exampleTooFewResults, measurements } from "../mocks/results.ts";
import { estimateBiologicalAge } from "./biological-age.ts";
import type { BiologicalAgeEstimate, BiologicalAgeModel, Measurement } from "./types.ts";

const NOW = new Date("2026-12-15T09:30:00Z");
const daysAgo = (days: number) => new Date(NOW.getTime() - days * 86_400_000).toISOString();
const result = (biomarkerId: string, value: number, days = 10): Measurement => ({
  id: `${biomarkerId}-${days}`,
  biomarkerId,
  sourceId: "test",
  value,
  takenAt: daysAgo(days),
});

/** Nine inputs a to i: each is 100 at age 50 and rises by 1 a year, with the same spread. */
const ids = [..."abcdefghi"];
const model: BiologicalAgeModel = {
  populationAverage: 50,
  inputs: ids.map((biomarkerId) => ({ biomarkerId, intercept: 50, slope: 1, spread: 6 })),
};
const all = (value: number, days?: number) => ids.map((id) => result(id, value, days));

function available(e: BiologicalAgeEstimate) {
  assert.equal(e.state, "available");
  return e as Extract<BiologicalAgeEstimate, { state: "available" }>;
}
const near = (actual: number, expected: number) => assert.ok(Math.abs(actual - expected) < 1e-9, `${actual} is not ${expected}`);

test("average results give the population average", () => {
  const e = available(estimateBiologicalAge(model, all(100), NOW));
  assert.equal(e.value, 50);
  assert.ok(e.drivers.every((d) => d.years === 0));
});

test("results typical of a 60-year-old give 60", () => {
  assert.equal(available(estimateBiologicalAge(model, all(110), NOW)).value, 60);
});

test("matches the published formula on the demo data", () => {
  const e = available(estimateBiologicalAge(biologicalAgeModel, measurements, NOW));
  let top = 0;
  let bottom = 0;
  for (const { biomarkerId, intercept, slope, spread, log } of biologicalAgeModel.inputs) {
    const { value } = measurements.find((m) => m.biomarkerId === biomarkerId && m.takenAt.startsWith("2026-12-03"))!;
    top += (((log ? Math.log(value) : value) - intercept) * slope) / spread ** 2;
    bottom += (slope / spread) ** 2;
  }
  assert.equal(e.value, Math.round((top / bottom) * 10) / 10);
});

test("drivers add up to the estimate and come largest first", () => {
  const e = available(estimateBiologicalAge(biologicalAgeModel, measurements, NOW));
  const sum = e.drivers.reduce((total, d) => total + d.years, biologicalAgeModel.populationAverage);
  assert.equal(Math.round(sum * 10) / 10, e.value);
  const sizes = e.drivers.map((d) => Math.abs(d.years));
  assert.deepEqual(sizes, [...sizes].sort((a, b) => b - a));
});

test("a marker that falls with age adds years when it is low", () => {
  const falling = { ...model, inputs: [{ biomarkerId: "a", intercept: 150, slope: -1, spread: 6 }, ...model.inputs.slice(1)] };
  const e = available(estimateBiologicalAge(falling, [result("a", 91), ...all(100).slice(1)], NOW));
  near(e.drivers[0].years, 1);
});

test("a tighter marker gets a bigger vote", () => {
  const tight = { ...model, inputs: model.inputs.map((i) => (i.biomarkerId === "a" ? { ...i, spread: 3 } : i)) };
  const results = all(100).map((m) => (m.biomarkerId === "a" || m.biomarkerId === "b" ? { ...m, value: 112 } : m));
  const e = available(estimateBiologicalAge(tight, results, NOW));
  assert.equal(e.drivers[0].biomarkerId, "a");
  near(e.drivers[0].years, e.drivers[1].years * 4);
});

test("log inputs are transformed first", () => {
  const logged = { ...model, inputs: [{ biomarkerId: "a", intercept: Math.log(2) - 50, slope: 1, spread: 6, log: true }, ...model.inputs.slice(1)] };
  assert.equal(available(estimateBiologicalAge(logged, [result("a", 2), ...all(100).slice(1)], NOW)).value, 50);
});

test("7 inputs are enough, with a wider range; 6 give no number", () => {
  const width = (e: BiologicalAgeEstimate) => available(e).interval.high - available(e).interval.low;
  const seven = estimateBiologicalAge(model, all(100).slice(0, 7), NOW);
  assert.deepEqual(seven.inputsMissing, ["h", "i"]);
  assert.ok(width(seven) > width(estimateBiologicalAge(model, all(100), NOW)));

  const six = estimateBiologicalAge(model, all(100).slice(0, 6), NOW);
  assert.equal(six.state, "insufficient_data");
  assert.equal("value" in six || "interval" in six || "drivers" in six, false);
});

test("a result counts for 365 days", () => {
  assert.equal(estimateBiologicalAge(model, all(100, 365), NOW).state, "available");
  assert.equal(estimateBiologicalAge(model, all(100, 366), NOW).inputsMissing.length, 9);
});

test("uses the latest result by date, and none taken after the calculation", () => {
  const e = available(estimateBiologicalAge(model, [...all(110, 10), ...all(100, 100), ...all(130, -5)], NOW));
  assert.equal(e.value, 60);
});

test("the example with too few results has 5 of 9 inputs", () => {
  const e = estimateBiologicalAge(biologicalAgeModel, exampleTooFewResults, NOW);
  assert.equal(e.state, "insufficient_data");
  assert.equal(e.inputsUsed.length, 5);
  assert.deepEqual(e.inputsMissing, ["albumin", "hscrp", "mcv", "rdw"]);
});
