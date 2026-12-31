import type { ComponentProps } from "react";
import { cn } from "../cn";

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "field-sizing-content min-h-20 w-full rounded-lg border border-brand-default bg-surface-raised px-3 py-2 text-base text-fg-primary disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-danger-default sm:text-sm",
        className,
      )}
      {...props}
    />
  );
}
