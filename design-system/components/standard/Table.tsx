import type { ReactNode } from "react";
import { cn } from "../cn";
import { TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRoot, TableRow } from "../ui/table";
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
  const align = (col: TableColumn<Row>) => cn(col.align === "end" && "text-right", col.className);
  return (
    <TableRoot containerClassName={cn(!flush && "rounded-lg border border-line-default", className)}>
      <TableCaption className={captionHidden ? "sr-only" : undefined}>{caption}</TableCaption>
      <TableHeader className={flush ? undefined : "bg-surface-page"}>
        <tr>
          {columns.map((col) => (
            <TableHead key={col.key} className={align(col)}>
              {col.header}
            </TableHead>
          ))}
        </tr>
      </TableHeader>
      <TableBody>
        {rows.length === 0 ? (
          <tr>
            <td colSpan={columns.length}>{empty ?? <EmptyState title="Nothing to show yet" />}</td>
          </tr>
        ) : (
          rows.map((row) => (
            <TableRow key={rowKey(row)}>
              {columns.map((col) => (
                <TableCell key={col.key} rowHeader={col.isRowHeader} className={align(col)}>
                  {col.cell(row)}
                </TableCell>
              ))}
            </TableRow>
          ))
        )}
      </TableBody>
    </TableRoot>
  );
}
