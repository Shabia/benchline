import type { ComponentProps } from "react";
import { cn } from "../cn";

export function Empty({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="empty" className={cn("flex flex-col items-center justify-center gap-2 px-6 py-10 text-center", className)} {...props} />;
}

export function EmptyMedia({ className, ...props }: ComponentProps<"span">) {
  return <span data-slot="empty-media" className={cn("text-fg-muted [&>svg]:size-6", className)} {...props} />;
}

export function EmptyTitle({ className, ...props }: ComponentProps<"p">) {
  return <p data-slot="empty-title" className={cn("text-base font-semibold text-fg-primary", className)} {...props} />;
}

export function EmptyDescription({ className, ...props }: ComponentProps<"p">) {
  return <p data-slot="empty-description" className={cn("max-w-sm text-sm text-fg-muted", className)} {...props} />;
}

export function EmptyContent({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="empty-content" className={cn("mt-2", className)} {...props} />;
}
