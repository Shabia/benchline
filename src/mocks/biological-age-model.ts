import type { BiologicalAgeModel, InputCoefficients } from "@/lib/types";

const populationAverage = 50;

/** Written as the value at the population average, which is easier to check than the value at age 0. */
const input = (biomarkerId: string, atAverage: number, slope: number, spread: number, log?: boolean): InputCoefficients => ({
  biomarkerId,
  intercept: atAverage - slope * populationAverage,
  slope,
  spread,
  log,
});

/**
 * ILLUSTRATIVE coefficients for the biomarker-only Klemera-Doubal method (biomarker-reference.md).
 * Invented for this demo: not fitted to any population and not for real use. The spreads are
 * narrower than real ones, to give a range about 6 years wide like the knowledge base examples.
 */
export const biologicalAgeModel: BiologicalAgeModel = {
  populationAverage,
  inputs: [
    input("albumin", 43, -0.1, 0.9),
    input("alp", 76, 0.3, 3.6),
    input("creatinine", 80, 0.3, 3.2),
    input("glucose", 5.3, 0.015, 0.13),
    input("hba1c", 37, 0.2, 1.5),
    input("hscrp", Math.log(1.9), 0.02, 0.18, true),
    input("lymph", 30, -0.12, 1.4),
    input("mcv", 90, 0.08, 0.9),
    input("rdw", 13.2, 0.02, 0.18),
  ],
};
