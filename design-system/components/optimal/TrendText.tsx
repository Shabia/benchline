import type { TrendInfo } from "@/lib/biomarkers";
import { formatDate } from "@/lib/format";

const arrows = { up: "↑", down: "↓", stable: "→" } as const;

/**
 * Trend as an arrow AND words (accessibility.md A33). Never says better or worse
 * (object-model.md, Trend). The arrow is decorative; the words carry the meaning.
 */
export function TrendText({ trend }: { trend?: TrendInfo }) {
  if (!trend) return <span className="text-fg-muted">No earlier result</span>;
  const words = trend.direction === "stable" ? "Stable" : `${trend.direction === "up" ? "Up" : "Down"} ${trend.percent}%`;
  return (
    <span className="flex flex-col">
      <span className="whitespace-nowrap text-fg-primary">
        <span aria-hidden="true" className="mr-1 text-fg-muted">
          {arrows[trend.direction]}
        </span>
        {words}
      </span>
      <span className="text-xs whitespace-nowrap text-fg-muted">since {formatDate(trend.since)}</span>
    </span>
  );
}
