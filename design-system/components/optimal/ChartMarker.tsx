/**
 * One result on a chart. A diamond means outside the reference range and a circle means
 * inside it, so the difference never relies on colour (accessibility.md A32).
 */
export function ChartMarker({ x, y, outside }: { x: string; y: string | number; outside: boolean }) {
  return (
    <svg x={x} y={y} className="overflow-visible stroke-surface-raised" strokeWidth="2">
      {outside ? <path d="M0 -8L8 0L0 8L-8 0Z" className="fill-status-danger-fg" /> : <circle r="6" className="fill-brand-default" />}
    </svg>
  );
}
