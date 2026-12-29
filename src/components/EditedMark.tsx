import { ChevronDownIcon } from "@ds/components";
import { formatDate, formatDateTime } from "@/lib/format";
import type { Measurement } from "@/lib/types";
import { Value } from "./Value";

/**
 * Marks a value that was changed by hand, with the original one click away
 * (privacy-and-data.md, UI rule 2). Renders nothing for an unedited result.
 * Proposed design-system component: see docs/tickets/BL-2/plan.md.
 */
export function EditedMark({ result, unit, unitSpoken, editor }: {
  result: Measurement;
  unit: string;
  unitSpoken: string;
  /** Only the owner can edit a value (object-model.md, Permissions). */
  editor: string;
}) {
  if (result.originalValue === undefined || !result.editedAt) return null;
  return (
    <details className="group">
      <summary className="inline-flex min-h-6 cursor-pointer list-none items-center gap-1 text-xs font-medium text-fg-primary underline underline-offset-2 hover:text-brand-dark [&::-webkit-details-marker]:hidden">
        Edited
        <span className="sr-only">, show the original value for {formatDate(result.takenAt)}</span>
        <ChevronDownIcon className="group-open:rotate-180" />
      </summary>
      <dl className="grid max-w-xs min-w-52 gap-1 py-1 text-left text-xs">
        <div>
          <dt className="inline font-semibold">Original value: </dt>
          <dd className="inline">
            <Value value={result.originalValue} unit={unit} unitSpoken={unitSpoken} />
          </dd>
        </div>
        <div>
          <dt className="inline font-semibold">Reason: </dt>
          <dd className="inline">{result.editReason}</dd>
        </div>
        <div>
          <dt className="inline font-semibold">Edited by: </dt>
          <dd className="inline">
            {editor}, {formatDateTime(result.editedAt)}
          </dd>
        </div>
      </dl>
    </details>
  );
}
