import type { ReactNode } from "react";
import { cn } from "./cn";
import { InboxIcon } from "./icons";

export interface EmptyStateProps {
  /** What is empty, stated plainly: "No instruments match these filters". */
  title: string;
  /** Why it is empty or what to do next. */
  description?: ReactNode;
  /** Optional single action, usually a secondary Button. */
  action?: ReactNode;
  icon?: ReactNode;
  className?: string;
}

/** Shown whenever a list, table or panel has nothing to display. Never leave a blank area. */
export function EmptyState({ title, description, action, icon, className }: EmptyStateProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center gap-2 px-6 py-10 text-center", className)}>
      <span className="text-fg-muted [&>svg]:h-6 [&>svg]:w-6">{icon ?? <InboxIcon />}</span>
      <p className="text-base font-semibold text-fg-primary">{title}</p>
      {description && <p className="max-w-sm text-sm text-fg-muted">{description}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
