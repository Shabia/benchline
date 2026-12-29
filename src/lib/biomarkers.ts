import type { Status } from "@ds/components";
import { DEMO_NOW } from "@/mocks/clock";
import { daysSince } from "./format";
import type { Biomarker, BiomarkerState, Category, Measurement, Range, Sex, Trend } from "./types";

/** Display priority from object-model.md: most attention first. */
export const statePriority: BiomarkerState[] = ["above_range", "below_range", "borderline", "no_recent_data", "in_range", "optimal"];

/** Exact UI labels from object-model.md. */
export const stateLabels: Record<BiomarkerState, string> = {
  optimal: "In optimal range",
  in_range: "In range",
  borderline: "Borderline",
  above_range: "Above range",
  below_range: "Below range",
  no_recent_data: "No recent data",
};

/** Biomarker states map one to one onto StatusBadge statuses. */
export const badgeStatus = (state: BiomarkerState): Status => state;

export const categoryLabels: Record<Category, string> = {
  metabolic: "Metabolic",
  lipids: "Lipids",
  inflammation: "Inflammation",
  blood_count: "Blood count",
  liver: "Liver",
  kidney: "Kidney",
  cardiovascular: "Cardiovascular",
  vitamins_minerals: "Vitamins and minerals",
  hormones: "Hormones",
};

const BORDERLINE_FRACTION = 0.1;
const STABLE_PERCENT = 3;

type SexRanges = { female: Range; male: Range };
const isSexRanges = (r: Range | SexRanges): r is SexRanges => "female" in r;

/** Picks the range for the person's sex; with sex not set, the wider of the two (biomarker-reference.md). */
export function resolveRange(range: Range | SexRanges | undefined, sex: Sex): Range | undefined {
  if (!range || !isSexRanges(range)) return range;
  if (sex === "female") return range.female;
  if (sex === "male") return range.male;
  const { female: f, male: m } = range;
  return {
    low: f.low === undefined || m.low === undefined ? undefined : Math.min(f.low, m.low),
    high: f.high === undefined || m.high === undefined ? undefined : Math.max(f.high, m.high),
  };
}

const inside = (v: number, r: Range) => (r.low === undefined || v >= r.low) && (r.high === undefined || v <= r.high);

/**
 * Borderline: within 10% of the range width from a limit. For one-sided ranges,
 * 10% of the limit (assumption, see docs/tickets/BL-1/plan.md open question 1).
 */
function nearLimit(v: number, r: Range): boolean {
  const width = r.low !== undefined && r.high !== undefined ? r.high - r.low : undefined;
  if (r.high !== undefined && v >= r.high - (width ?? r.high) * BORDERLINE_FRACTION) return true;
  if (r.low !== undefined && v <= r.low + (width ?? r.low) * BORDERLINE_FRACTION) return true;
  return false;
}

/** Results for one biomarker, newest first. */
export function resultsFor(biomarkerId: string, measurements: Measurement[]): Measurement[] {
  return measurements
    .filter((m) => m.biomarkerId === biomarkerId)
    .sort((a, b) => new Date(b.takenAt).getTime() - new Date(a.takenAt).getTime());
}

/** Derives the state from the latest result, following the rules and priorities in object-model.md. */
export function deriveState(biomarker: Biomarker, latest: Measurement | undefined, sex: Sex, now: Date = DEMO_NOW): BiomarkerState {
  if (!latest || daysSince(latest.takenAt, now) > biomarker.retestIntervalDays) return "no_recent_data";
  return valueState(biomarker, latest.value, sex);
}

/**
 * Where one value sits against the ranges, whatever its age. "No recent data" describes
 * a biomarker, not one result, so it is left out (docs/tickets/BL-2/plan.md, object-model change 1).
 */
export function valueState(biomarker: Biomarker, v: number, sex: Sex): Exclude<BiomarkerState, "no_recent_data"> {
  const ref = resolveRange(biomarker.referenceRange, sex)!;
  if (ref.high !== undefined && v > ref.high) return "above_range";
  if (ref.low !== undefined && v < ref.low) return "below_range";
  if (nearLimit(v, ref)) return "borderline";
  const opt = resolveRange(biomarker.optimalRange, sex);
  return opt && inside(v, opt) ? "optimal" : "in_range";
}

/** One precision for a biomarker's ranges and results, so "3" reads as "3.0" beside "3.6". */
export function decimalsFor(ranges: (Range | undefined)[], results: Measurement[]): number {
  const values = [...ranges.flatMap((r) => [r?.low, r?.high]), ...results.map((m) => m.value)];
  return Math.max(0, ...values.map((v) => (v === undefined ? 0 : (String(v).split(".")[1]?.length ?? 0))));
}

export interface TrendInfo {
  direction: Trend;
  percent: number;
  since: string;
}

/** Compares the latest two results. Stable under 3% change. Never "better" or "worse". */
export function deriveTrend(results: Measurement[]): TrendInfo | undefined {
  const [latest, previous] = results;
  if (!latest || !previous || previous.value === 0) return undefined;
  const percent = Math.round(((latest.value - previous.value) / previous.value) * 100);
  const direction: Trend = Math.abs(percent) < STABLE_PERCENT ? "stable" : percent > 0 ? "up" : "down";
  return { direction, percent: Math.abs(percent), since: previous.takenAt };
}

export interface BiomarkerRow {
  biomarker: Biomarker;
  latest?: Measurement;
  state: BiomarkerState;
  trend?: TrendInfo;
}

export function toRows(biomarkers: Biomarker[], measurements: Measurement[], sex: Sex): BiomarkerRow[] {
  return biomarkers.map((biomarker) => {
    const results = resultsFor(biomarker.id, measurements);
    return { biomarker, latest: results[0], state: deriveState(biomarker, results[0], sex), trend: deriveTrend(results) };
  });
}

export function sortByPriority(rows: BiomarkerRow[]): BiomarkerRow[] {
  return [...rows].sort(
    (a, b) =>
      statePriority.indexOf(a.state) - statePriority.indexOf(b.state) ||
      a.biomarker.name.localeCompare(b.biomarker.name, "en-GB"),
  );
}

export function countByState(rows: BiomarkerRow[]): Record<BiomarkerState, number> {
  const counts = Object.fromEntries(statePriority.map((s) => [s, 0])) as Record<BiomarkerState, number>;
  for (const r of rows) counts[r.state] += 1;
  return counts;
}

export const isBiomarkerState = (v: unknown): v is BiomarkerState =>
  typeof v === "string" && (statePriority as string[]).includes(v);

export const isCategory = (v: unknown): v is Category => typeof v === "string" && v in categoryLabels;
