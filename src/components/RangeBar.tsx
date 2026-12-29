import { anchorAt, bandOn, fitScale, pct } from "@/lib/chart";
import { formatNumber } from "@/lib/format";
import type { Range } from "@/lib/types";
import { ChartMarker } from "./ChartMarker";

export interface RangeBarProps {
  /** Leave out when there is no result yet: the ranges still show. */
  value?: number;
  unit: string;
  reference: Range;
  optimal?: Range;
  outside: boolean;
  decimals: number;
}

/**
 * A value on its reference and optimal range, one labelled lane each on a shared scale.
 * Hidden from screen readers: always put the text equivalent beside it (accessibility.md A30).
 * Proposed design-system component: see docs/tickets/BL-2/plan.md.
 */
export function RangeBar({ value, unit, reference, optimal, outside, decimals }: RangeBarProps) {
  const scale = fitScale(value === undefined ? [] : [value], [reference, optimal]);
  const at = value === undefined ? undefined : scale(value);
  const lanes = [
    { label: "Reference range", range: reference },
    ...(optimal ? [{ label: "Optimal range", range: optimal }] : []),
  ];

  return (
    <div aria-hidden="true" className="flex flex-col gap-1">
      {value !== undefined && at !== undefined && (
        <svg className="h-6 w-full overflow-visible">
          <text x={pct(at)} y="16" textAnchor={anchorAt(at)} className="fill-fg-primary text-base font-semibold">
            {formatNumber(value, decimals)} {unit}
          </text>
        </svg>
      )}
      {lanes.map(({ label, range }) => {
        const band = bandOn(scale, range);
        return (
          <div key={label}>
            <p className="text-xs font-medium text-fg-secondary">{label}</p>
            <svg className="h-11 w-full overflow-visible">
              <rect y="6" width="100%" height="16" rx="8" className="fill-surface-sunken" />
              <rect
                x={pct(band.start)}
                y="6"
                width={pct(band.end - band.start)}
                height="16"
                rx="8"
                className="fill-line-strong stroke-fg-muted"
              />
              {[range.low, range.high].map(
                (limit) =>
                  limit !== undefined && (
                    <text key={limit} x={pct(scale(limit))} y="38" textAnchor="middle" className="fill-fg-secondary text-xs">
                      {formatNumber(limit, decimals)}
                    </text>
                  ),
              )}
              {at !== undefined && <ChartMarker x={pct(at)} y={14} outside={outside} />}
            </svg>
          </div>
        );
      })}
    </div>
  );
}
