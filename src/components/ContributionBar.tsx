import { pct } from "@/lib/chart";

/**
 * Years added (right of the centre line) or subtracted (left of it), on a scale shared by every
 * row. Hidden from screen readers: always put the same number in words beside it
 * (accessibility.md A30, A33).
 * Proposed design-system component: see docs/tickets/BL-3/plan.md.
 */
export function ContributionBar({ years, max }: { years: number; max: number }) {
  const length = max === 0 ? 0 : (Math.abs(years) / max) * 0.5;
  const adds = years > 0;
  return (
    <svg aria-hidden="true" className="h-6 w-full">
      <rect
        x={pct(adds ? 0.5 : 0.5 - length)}
        y="5"
        width={pct(length)}
        height="14"
        rx="2"
        className={adds ? "fill-brand-default" : "fill-line-default stroke-fg-muted"}
      />
      <line x1="50%" x2="50%" y2="100%" className="stroke-fg-muted" />
    </svg>
  );
}
