/** Types mirror knowledge-base/object-model.md. Do not add states here without updating it. */

export type Sex = "female" | "male" | "not_set";

/** No date of birth or age, ever (privacy-and-data.md). */
export interface Person {
  id: string;
  displayName: string;
  sex: Sex;
  unitSystem: "si" | "conventional";
}

export type Category =
  | "metabolic"
  | "lipids"
  | "inflammation"
  | "blood_count"
  | "liver"
  | "kidney"
  | "cardiovascular"
  | "vitamins_minerals"
  | "hormones";

/** Either limit may be open. */
export interface Range {
  low?: number;
  high?: number;
}

export interface Biomarker {
  id: string;
  name: string;
  shortName: string;
  category: Category;
  unit: string;
  /** Unit written out for screen readers (accessibility.md A34). */
  unitSpoken: string;
  referenceRange: Range | { female: Range; male: Range };
  optimalRange?: Range | { female: Range; male: Range };
  retestIntervalDays: number;
  description: string;
  usedInBiologicalAge: boolean;
}

export type SourceType = "lab_report" | "device" | "manual";
export type SourceSyncState = "synced" | "stale" | "failed";

export interface Source {
  id: string;
  name: string;
  type: SourceType;
  expectedIntervalDays: number;
  syncState: SourceSyncState;
  lastSyncedAt: string;
}

export interface Measurement {
  id: string;
  biomarkerId: string;
  sourceId: string;
  value: number;
  takenAt: string;
  originalValue?: number;
  editedAt?: string;
  editReason?: string;
}

export type BiomarkerState = "optimal" | "in_range" | "borderline" | "above_range" | "below_range" | "no_recent_data";

export type Trend = "up" | "down" | "stable";

export type Role = "owner" | "viewer";

/** One input to the biological age estimate: a straight-line fit of the marker against age (biomarker-reference.md). */
export interface InputCoefficients {
  biomarkerId: string;
  /** q: the fitted value at age 0. */
  intercept: number;
  /** k: change per year of age. */
  slope: number;
  /** s: how far people of the same age spread around the line. */
  spread: number;
  /** Take the natural logarithm of the result first (hs-CRP). */
  log?: boolean;
}

export interface BiologicalAgeModel {
  /** Average age of the reference population, never the person's age. Drivers are measured from it. */
  populationAverage: number;
  inputs: InputCoefficients[];
}

export interface Driver {
  biomarkerId: string;
  /** Positive adds, negative subtracts. */
  years: number;
}

interface EstimateInputs {
  method: "kdm_biomarker_only";
  /** Measurement IDs, one per input biomarker. */
  inputsUsed: string[];
  /** Input biomarkers with no measurement in the last 365 days. */
  inputsMissing: string[];
}

/** With too few inputs there is no value to read, so a page cannot show one by mistake. */
export type BiologicalAgeEstimate =
  | (EstimateInputs & { state: "insufficient_data" })
  | (EstimateInputs & {
      state: "available";
      /** Years, one decimal place. */
      value: number;
      interval: { low: number; high: number };
      /** Largest effect first. */
      drivers: Driver[];
    });

/** When an estimate was calculated. */
export interface EstimateEvent {
  id: string;
  calculatedAt: string;
}
