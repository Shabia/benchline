import type { ReactNode } from "react";
import { InboxIcon } from "../icons";
import { Empty, EmptyContent, EmptyDescription, EmptyMedia, EmptyTitle } from "../ui/empty";

export interface EmptyStateProps {
  /** What is empty, stated plainly: "No biomarkers match these filters". */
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
    <Empty className={className}>
      <EmptyMedia>{icon ?? <InboxIcon />}</EmptyMedia>
      <EmptyTitle>{title}</EmptyTitle>
      {description && <EmptyDescription>{description}</EmptyDescription>}
      {action && <EmptyContent>{action}</EmptyContent>}
    </Empty>
  );
}
