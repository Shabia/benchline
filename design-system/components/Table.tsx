import type { ReactNode } from "react";
import { cn } from "./cn";
import { EmptyState } from "./EmptyState";

export interface TableColumn<Row> {
  key: string;
  header: ReactNode;
  /** Cell renderer. Put links or buttons here; never make a whole row clickable. */
  cell: (row: Row) => ReactNode;
  align?: "start" | "end";
  /** Marks this column's cell as the row header for screen readers (usually the name). */
  isRowHeader?: boolean;
  className?: string;
}

export interface TableProps<Row> {
  /** Describes the table for screen readers. Required. Hide visually with captionHidden. */
  caption: string;
  captionHidden?: boolean;
  columns: TableColumn<Row>[];
  rows: Row[];
  rowKey: (row: Row) => string;
  /** Shown instead of rows when the list is empty. Defaults to a generic EmptyState. */
  empty?: ReactNode;
  /** No frame of its own, for a table that already sits inside a panel. */
  flush?: boolean;
  className?: string;
}

/** Data table for lists of objects (biomarkers, results, events). Semantic HTML table. */
export function Table<Row>({ caption, captionHidden, columns, rows, rowKey, empty, flush, className }: TableProps<Row>) {
  return (
    <div className={cn("overflow-x-auto bg-surface-raised", !flush && "rounded-lg border border-line-default", className)}>
      <table className="w-full border-collapse text-left text-sm">
        <caption className={cn("px-4 py-3 text-left text-sm font-semibold text-fg-primary", captionHidden && "sr-only")}>
          {caption}
        </caption>
        <thead className={cn(!flush && "bg-surface-sunken")}>
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                className={cn(
                  "px-4 py-2 font-mono text-xs font-medium text-fg-secondary",
                  col.align === "end" && "text-right",
                  col.className,
                )}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length}>{empty ?? <EmptyState title="Nothing to show yet" />}</td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr key={rowKey(row)} className="border-t border-line-default hover:bg-surface-sunken">
                {columns.map((col) => {
                  const Cell = col.isRowHeader ? "th" : "td";
                  return (
                    <Cell
                      key={col.key}
                      scope={col.isRowHeader ? "row" : undefined}
                      className={cn(
                        "px-4 py-3 align-middle text-fg-primary",
                        col.isRowHeader && "font-medium",
                        col.align === "end" && "text-right",
                        col.className,
                      )}
                    >
                      {col.cell(row)}
                    </Cell>
                  );
                })}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
