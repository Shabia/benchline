import { formatNumber } from "@/lib/format";

/**
 * A value with its unit. Sighted users see "3.6 mmol/L"; screen readers hear
 * "3.6 millimoles per litre" (accessibility.md A34).
 * Proposed design-system component: see docs/tickets/BL-1/plan.md.
 */
export function Value({ value, unit, unitSpoken, decimals }: { value: number; unit: string; unitSpoken: string; decimals?: number }) {
  return (
    <>
      <span aria-hidden="true" className="whitespace-nowrap">
        {formatNumber(value, decimals)} <span className="text-fg-muted">{unit}</span>
      </span>
      <span className="sr-only">
        {formatNumber(value, decimals)} {unitSpoken}
      </span>
    </>
  );
}
