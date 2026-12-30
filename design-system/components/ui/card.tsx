import type { ComponentProps } from "react";
import { cn } from "../cn";

export function CardRoot({ className, ...props }: ComponentProps<"section">) {
  return <section data-slot="card" className={cn("rounded-lg border border-line-default bg-surface-raised p-4 shadow-raised", className)} {...props} />;
}

/** The action sits beside the title, and drops below it when there isn't room. */
export function CardHeader({ className, ...props }: ComponentProps<"header">) {
  return <header data-slot="card-header" className={cn("mb-3 flex flex-wrap items-start justify-between gap-x-4 gap-y-2", className)} {...props} />;
}

export function CardTitle({ level: Heading, className, ...props }: ComponentProps<"h2"> & { level: "h2" | "h3" | "h4" }) {
  return <Heading data-slot="card-title" className={cn("text-base font-semibold text-fg-primary", className)} {...props} />;
}

export function CardDescription({ className, ...props }: ComponentProps<"p">) {
  return <p data-slot="card-description" className={cn("mt-0.5 text-sm text-fg-muted", className)} {...props} />;
}

export function CardAction({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="card-action" className={cn("shrink-0", className)} {...props} />;
}
