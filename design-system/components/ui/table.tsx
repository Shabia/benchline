import type { ComponentProps } from "react";
import { cn } from "../cn";

export function TableRoot({ className, containerClassName, ...props }: ComponentProps<"table"> & { containerClassName?: string }) {
  return (
    <div data-slot="table-container" className={cn("overflow-x-auto bg-surface-raised", containerClassName)}>
      <table data-slot="table" className={cn("w-full border-collapse text-left text-sm", className)} {...props} />
    </div>
  );
}

export function TableCaption({ className, ...props }: ComponentProps<"caption">) {
  return <caption data-slot="table-caption" className={cn("px-4 py-3 text-left text-sm font-semibold text-fg-primary", className)} {...props} />;
}

export function TableHeader(props: ComponentProps<"thead">) {
  return <thead data-slot="table-header" {...props} />;
}

export function TableBody(props: ComponentProps<"tbody">) {
  return <tbody data-slot="table-body" {...props} />;
}

export function TableRow({ className, ...props }: ComponentProps<"tr">) {
  return <tr data-slot="table-row" className={cn("border-t border-line-default hover:bg-surface-page", className)} {...props} />;
}

export function TableHead({ className, ...props }: ComponentProps<"th">) {
  return <th data-slot="table-head" scope="col" className={cn("px-4 py-2 font-mono text-xs font-medium text-fg-primary", className)} {...props} />;
}

/** `rowHeader` names the row for screen readers, usually the first cell. */
export function TableCell({ rowHeader, className, ...props }: ComponentProps<"td"> & { rowHeader?: boolean }) {
  const Cell = rowHeader ? "th" : "td";
  return (
    <Cell
      data-slot="table-cell"
      scope={rowHeader ? "row" : undefined}
      className={cn("px-4 py-3 align-middle text-fg-primary", rowHeader && "font-medium", className)}
      {...props}
    />
  );
}
