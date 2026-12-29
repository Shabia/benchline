import type { BiologicalAgeEstimate, BiologicalAgeModel, Measurement } from "./types";

/** Minimum data from biomarker-reference.md. */
export const MIN_INPUTS = 7;
export const MAX_INPUT_AGE_DAYS = 365;

const DAY_MS = 86_400_000;

/** Latest result per biomarker, among those taken by `asOf`. */
function latestResults(measurements: Measurement[], asOf: Date): Map<string, Measurement> {
  const latest = new Map<string, Measurement>();
  for (const m of measurements) {
    const time = new Date(m.takenAt).getTime();
    const current = latest.get(m.biomarkerId);
    if (time <= asOf.getTime() && (!current || time > new Date(current.takenAt).getTime())) latest.set(m.biomarkerId, m);
  }
  return latest;
}

/**
 * Biological age from biomarkers only: the Klemera-Doubal method without chronological age
 * (biomarker-reference.md). It takes results and coefficients, and nothing about the person.
 *
 *   estimate = sum of (x - q) * k / s^2, divided by the sum of (k / s)^2
 *
 * That equals the population average plus one driver per input, which is how it is worked out
 * here, so the drivers always add up to the estimate. The interval is one standard error either
 * side, so it widens when inputs are missing.
 */
export function estimateBiologicalAge(model: BiologicalAgeModel, measurements: Measurement[], asOf: Date): BiologicalAgeEstimate {
  const latest = latestResults(measurements, asOf);
  const used = model.inputs.flatMap((input) => {
    const result = latest.get(input.biomarkerId);
    const isRecent = result && asOf.getTime() - new Date(result.takenAt).getTime() <= MAX_INPUT_AGE_DAYS * DAY_MS;
    return isRecent ? [{ input, result }] : [];
  });
  const usedIds = new Set(used.map(({ input }) => input.biomarkerId));
  const inputs = {
    method: "kdm_biomarker_only" as const,
    inputsUsed: used.map(({ result }) => result.id),
    inputsMissing: model.inputs.map((i) => i.biomarkerId).filter((id) => !usedIds.has(id)),
  };
  if (used.length < MIN_INPUTS) return { ...inputs, state: "insufficient_data" };

  const precision = used.reduce((sum, { input }) => sum + (input.slope / input.spread) ** 2, 0);
  const drivers = used
    .map(({ input, result }) => {
      const x = input.log ? Math.log(result.value) : result.value;
      const atAverage = input.intercept + input.slope * model.populationAverage;
      return { biomarkerId: input.biomarkerId, years: ((x - atAverage) * input.slope) / input.spread ** 2 / precision };
    })
    .sort((a, b) => Math.abs(b.years) - Math.abs(a.years));
  const estimate = model.populationAverage + drivers.reduce((sum, d) => sum + d.years, 0);
  const error = 1 / Math.sqrt(precision);

  return {
    ...inputs,
    state: "available",
    value: Math.round(estimate * 10) / 10,
    interval: { low: estimate - error, high: estimate + error },
    drivers,
  };
}
