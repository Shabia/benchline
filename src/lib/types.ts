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
