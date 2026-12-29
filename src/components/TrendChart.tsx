import { anchorAt, bandOn, fitScale, pct } from "@/lib/chart";
import { formatDate, formatNumber } from "@/lib/format";
import type { Range } from "@/lib/types";
import { ChartMarker } from "./ChartMarker";

export interface TrendPoint {
  id: string;
  value: number;
  takenAt: string;
  outside: boolean;
  edited: boolean;
}

export interface TrendChartProps {
  /** Oldest first. */
  points: TrendPoint[];
  unit: string;
  reference: Range;
  optimal?: Range;
  decimals: number;
}

/** Plot area in px. The space above it holds the label that appears on hover; dates sit below. */
const TOP = 28;
const BOTTOM = 212;
const LABEL_GAP = 14;

const bandClass = {
  reference: { fill: "fill-surface-sunken", line: "stroke-fg-muted", dash: "4 4" },
  optimal: { fill: "fill-brand-subtle", line: "stroke-fg-muted", dash: undefined },
};

/**
 * Results over time on their range bands. Everything is placed in percentages, so the chart
 * fits any width while its text keeps its size. Hidden from screen readers: always give it a
 * summary sentence and a table with the same results (accessibility.md A30, A31).
 * Proposed design-system component: see docs/tickets/BL-2/plan.md.
 */
export function TrendChart({ points, unit, reference, optimal, decimals }: TrendChartProps) {
  const scale = fitScale(points.map((p) => p.value), [reference, optimal]);
  const y = (fraction: number) => BOTTOM - fraction * (BOTTOM - TOP);
  const times = points.map((p) => new Date(p.takenAt).getTime());
  const first = times[0];
  const span = times[times.length - 1] - first;
  const xs = times.map((t) => (span === 0 ? 0.5 : 0.04 + (0.92 * (t - first)) / span));

  const bands = [
    { kind: "reference" as const, label: "Reference range", range: reference },
    ...(optimal ? [{ kind: "optimal" as const, label: "Optimal range", range: optimal }] : []),
  ].map((b) => {
    const { start, end } = bandOn(scale, b.range);
    return { ...b, top: y(end), bottom: y(start) };
  });

  // Label every limit once, reference limits first, and skip one that would overlap another.
  const limits: number[] = [];
  for (const v of bands.flatMap((b) => [b.range.low, b.range.high])) {
    if (v !== undefined && limits.every((l) => Math.abs(y(scale(l)) - y(scale(v))) >= LABEL_GAP)) limits.push(v);
  }

  // The reference label sits in the larger part of its band that the optimal band leaves free.
  const [ref, opt] = bands;
  const above = opt ? { top: ref.top, bottom: opt.top } : ref;
  const below = opt ? { top: opt.bottom, bottom: ref.bottom } : ref;
  const free = above.bottom - above.top >= below.bottom - below.top ? above : below;
  const names = [{ label: ref.label, y: (free.top + free.bottom) / 2 }, ...(opt ? [{ label: opt.label, y: (opt.top + opt.bottom) / 2 }] : [])];

  return (
    <div aria-hidden="true">
      <div className="flex">
        <svg className="h-62 w-9 shrink-0">
          {limits.map((v) => (
            <text key={v} x="28" y={y(scale(v)) + 4} textAnchor="end" className="fill-fg-secondary text-xs">
              {formatNumber(v, decimals)}
            </text>
          ))}
        </svg>
        <svg className="h-62 min-w-0 flex-1 overflow-visible">
          {bands.map((b) => (
            <g key={b.kind}>
              <rect y={b.top} width="100%" height={b.bottom - b.top} className={bandClass[b.kind].fill} />
              {[b.range.low, b.range.high].map(
                (v) =>
                  v !== undefined && (
                    <line
                      key={v}
                      x2="100%"
                      y1={y(scale(v))}
                      y2={y(scale(v))}
                      strokeDasharray={bandClass[b.kind].dash}
                      className={bandClass[b.kind].line}
                    />
                  ),
              )}
            </g>
          ))}
          {points.slice(1).map((p, i) => (
            <line
              key={p.id}
              x1={pct(xs[i])}
              y1={y(scale(points[i].value))}
              x2={pct(xs[i + 1])}
              y2={y(scale(p.value))}
              strokeWidth="2"
              strokeLinecap="round"
              className="stroke-brand-default"
            />
          ))}
          {points.map((p, i) => {
            const from = i === 0 ? 0 : (xs[i - 1] + xs[i]) / 2;
            const to = i === points.length - 1 ? 1 : (xs[i] + xs[i + 1]) / 2;
            const atEnd = i === 0 || i === points.length - 1;
            const cy = y(scale(p.value));
            // The value goes above its point, or below when a limit line would run through it.
            const crossed = limits.some((l) => cy - y(scale(l)) > 6 && cy - y(scale(l)) < 28);
            return (
              <g key={p.id} className="group">
                <rect x={pct(from)} width={pct(to - from)} height="100%" fill="none" pointerEvents="all" />
                <g className="opacity-0 group-hover:opacity-100">
                  <line x1={pct(xs[i])} x2={pct(xs[i])} y1="18" y2={BOTTOM} className="stroke-fg-muted" />
                  <text x={pct(xs[i])} y="12" textAnchor={anchorAt(xs[i])} className="fill-fg-primary text-xs font-medium">
                    {formatNumber(p.value, decimals)} {unit} on {formatDate(p.takenAt)}
                    {p.edited && ", edited"}
                  </text>
                </g>
                <line x1={pct(xs[i])} x2={pct(xs[i])} y1={BOTTOM} y2={BOTTOM + 5} className="stroke-fg-muted" />
                <ChartMarker x={pct(xs[i])} y={cy} outside={p.outside} />
                {atEnd && (
                  <>
                    <text x={pct(xs[i])} y={crossed ? cy + 22 : cy - 13} textAnchor="middle" className="fill-fg-primary text-sm font-semibold">
                      {formatNumber(p.value, decimals)}
                    </text>
                    <text x={pct(xs[i])} y={BOTTOM + 22} textAnchor={anchorAt(xs[i])} className="fill-fg-secondary text-xs">
                      {formatDate(p.takenAt)}
                    </text>
                  </>
                )}
              </g>
            );
          })}
        </svg>
        <svg className="hidden h-62 w-28 shrink-0 sm:block">
          {names.map((n) => (
            <text key={n.label} x="10" y={n.y + 4} className="fill-fg-secondary text-xs">
              {n.label}
            </text>
          ))}
        </svg>
      </div>

      <ul className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-fg-secondary">
        {bands.map((b) => (
          <li key={b.kind} className="flex items-center gap-2 sm:hidden">
            <svg className="h-3 w-5">
              <rect width="100%" height="100%" className={bandClass[b.kind].fill} />
              <line x2="100%" y1="1" y2="1" strokeDasharray={bandClass[b.kind].dash} className={bandClass[b.kind].line} />
              <line x2="100%" y1="11" y2="11" strokeDasharray={bandClass[b.kind].dash} className={bandClass[b.kind].line} />
            </svg>
            {b.label}
          </li>
        ))}
        {[false, true].map(
          (outside) =>
            points.some((p) => p.outside === outside) && (
              <li key={String(outside)} className="flex items-center gap-2">
                <svg className="h-4 w-4">
                  <ChartMarker x="50%" y="50%" outside={outside} />
                </svg>
                {outside ? "Outside the reference range" : "Inside the reference range"}
              </li>
            ),
        )}
      </ul>
    </div>
  );
}
