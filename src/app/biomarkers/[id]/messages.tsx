import { Value } from "@/components/Value";
import type { TrendInfo } from "@/lib/biomarkers";
import { deriveTrend } from "@/lib/biomarkers";
import { formatDate, formatNumber, formatRange, formatRelative } from "@/lib/format";
import type { Biomarker, BiomarkerState, Measurement, Range, Source } from "@/lib/types";

/** "Fasting glucose" becomes "fasting glucose" mid-sentence; "LDL cholesterol" stays as it is. */
const inSentence = (name: string) => (/^[A-Z][a-z]/.test(name) ? name[0].toLowerCase() + name.slice(1) : name);

/** One plain sentence on the latest result (content-guidelines.md, Out-of-range results). */
export function ResultMessage({ biomarker, latest, state, reference, optimal, decimals }: {
  biomarker: Biomarker;
  latest?: Measurement;
  state: BiomarkerState;
  reference: Range;
  optimal?: Range;
  decimals: number;
}) {
  const name = inSentence(biomarker.name);
  if (!latest) return <p>There are no results for {name} yet. These are the ranges a result would be compared with.</p>;
  if (state === "no_recent_data") {
    return (
      <p>
        There is no recent data for {name}. The last result was {formatRelative(latest.takenAt)} ({formatDate(latest.takenAt)}), and the
        retest interval is {biomarker.retestIntervalDays} days, so it may not show where you are now.
      </p>
    );
  }

  const value = <Value value={latest.value} unit={biomarker.unit} unitSpoken={biomarker.unitSpoken} decimals={decimals} />;
  const inOptimal = state === "optimal" && optimal;
  const detail = (
    <>
      ({value}; range {formatRange(inOptimal ? optimal : reference, decimals)})
    </>
  );
  const nearHigh =
    reference.high !== undefined && (reference.low === undefined || reference.high - latest.value < latest.value - reference.low);
  const where: Record<Exclude<BiomarkerState, "no_recent_data">, string> = {
    above_range: "is above the reference range",
    below_range: "is below the reference range",
    borderline: `is inside the reference range, close to its ${nearHigh ? "upper" : "lower"} limit`,
    in_range: optimal ? "is inside the reference range and outside the optimal range" : "is inside the reference range",
    optimal: "is in your optimal range",
  };
  const outside = state === "above_range" || state === "below_range";
  return (
    <p>
      Your {name} result {where[state]} {detail}.
      {outside && " One result on its own doesn't tell the whole story. If you're unsure what it means for you, talk to a clinician."}
    </p>
  );
}

const verbs: Record<TrendInfo["direction"], string> = { up: "rose", down: "fell", stable: "stayed about the same," };

/** The chart in one or two sentences (accessibility.md A30). Never "better" or "worse". */
export function TrendSummary({ biomarker, results, state, decimals }: {
  biomarker: Biomarker;
  results: Measurement[];
  state: BiomarkerState;
  decimals: number;
}) {
  const latest = results[0];
  const oldest = results[results.length - 1];
  const overall = deriveTrend([latest, oldest]);
  if (!overall) return null;
  const now: Record<BiomarkerState, string> = {
    above_range: "The latest result is above the reference range.",
    below_range: "The latest result is below the reference range.",
    borderline: "The latest result is Borderline.",
    in_range: "The latest result is in range.",
    optimal: "The latest result is in the optimal range.",
    no_recent_data: `The last result was ${formatRelative(latest.takenAt)}.`,
  };
  return (
    <p>
      {biomarker.shortName} {verbs[overall.direction]} from {formatNumber(oldest.value, decimals)} to{" "}
      <Value value={latest.value} unit={biomarker.unit} unitSpoken={biomarker.unitSpoken} decimals={decimals} /> between{" "}
      {formatDate(oldest.takenAt)} and {formatDate(latest.takenAt)}. {now[state]}
    </p>
  );
}

/** Stale and failed sources: what happened, why, what next (content-guidelines.md, Error message pattern). */
export function SourceMessage({ source }: { source: Source }) {
  const since = formatDate(source.lastSyncedAt);
  return (
    <p className="mb-3 text-sm">
      {source.syncState === "failed"
        ? `We couldn't import results from ${source.name}. The connection expired. The last import was on ${since}. Reconnect it to bring in new results.`
        : `${source.name} has sent no new results since ${since}. New results are expected every ${source.expectedIntervalDays} days.`}
    </p>
  );
}
