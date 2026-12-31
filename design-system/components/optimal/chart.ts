import type { Range } from "@/lib/types";

/** A linear scale that fits every value and range limit, returning 0 to 1. */
export function fitScale(values: number[], ranges: (Range | undefined)[]) {
  const lows = ranges.flatMap((r) => (r?.low === undefined ? [] : [r.low]));
  const highs = ranges.flatMap((r) => (r?.high === undefined ? [] : [r.high]));
  const all = [...values, ...lows, ...highs];
  // A range open at one end needs room on that side: down to zero, or up past the highest value.
  const min = ranges[0]?.low === undefined ? 0 : Math.min(...all);
  const max = Math.max(...all) * (ranges[0]?.high === undefined ? 1.2 : 1);
  const pad = (max - min) * 0.12;
  const from = Math.max(0, min - pad);
  const to = max + pad;
  return (v: number) => (v - from) / (to - from);
}

/** Both ends of a range on a scale. An open end runs to the edge. */
export const bandOn = (scale: (v: number) => number, { low, high }: Range) => ({
  start: low === undefined ? 0 : scale(low),
  end: high === undefined ? 1 : scale(high),
});

/** SVG percentage from a 0 to 1 fraction. */
export const pct = (fraction: number) => `${Math.round(fraction * 10000) / 100}%`;

/** Keeps a text label inside the chart near its edges. */
export const anchorAt = (fraction: number) => (fraction < 0.35 ? "start" : fraction > 0.65 ? "end" : "middle");
