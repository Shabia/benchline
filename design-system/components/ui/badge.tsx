import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../cn";

const badgeVariants = cva("inline-flex w-fit shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-medium whitespace-nowrap", {
  variants: {
    tone: {
      success: "border-transparent bg-status-success-bg text-status-success-fg",
      info: "border-transparent bg-status-info-bg text-status-info-fg",
      warning: "border-transparent bg-status-warning-bg text-status-warning-fg",
      danger: "border-transparent bg-status-danger-bg text-status-danger-fg",
      neutral: "border-line-default bg-status-neutral-bg text-status-neutral-fg",
    },
  },
  defaultVariants: { tone: "neutral" },
});

export type BadgeTone = NonNullable<VariantProps<typeof badgeVariants>["tone"]>;

/** A small label. For a biomarker or source state, use StatusBadge, which adds the icon and exact words. */
export function Badge({ tone, className, ...props }: ComponentProps<"span"> & { tone?: BadgeTone }) {
  return <span data-slot="badge" className={cn(badgeVariants({ tone }), className)} {...props} />;
}
