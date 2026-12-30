import type { ReactNode } from "react";
import { AlertIcon, ArrowDownIcon, ArrowUpIcon, CheckCircleIcon, CheckIcon, ClockIcon, LinkBrokenIcon } from "../icons";
import { Badge, type BadgeTone } from "../ui/badge";

/** Biomarker states from knowledge-base/object-model.md. */
export type BiomarkerStatus = "optimal" | "in_range" | "borderline" | "above_range" | "below_range" | "no_recent_data";
/** Source sync states from knowledge-base/object-model.md. */
export type SourceStatus = "synced" | "stale" | "failed";
export type Status = BiomarkerStatus | SourceStatus;

const config: Record<Status, { label: string; icon: ReactNode; tone: BadgeTone }> = {
  optimal: { label: "In optimal range", icon: <CheckCircleIcon />, tone: "success" },
  in_range: { label: "In range", icon: <CheckIcon />, tone: "info" },
  borderline: { label: "Borderline", icon: <AlertIcon />, tone: "warning" },
  above_range: { label: "Above range", icon: <ArrowUpIcon />, tone: "danger" },
  below_range: { label: "Below range", icon: <ArrowDownIcon />, tone: "danger" },
  no_recent_data: { label: "No recent data", icon: <ClockIcon />, tone: "neutral" },
  synced: { label: "Up to date", icon: <CheckCircleIcon />, tone: "success" },
  stale: { label: "Stale", icon: <ClockIcon />, tone: "neutral" },
  failed: { label: "Needs reconnecting", icon: <LinkBrokenIcon />, tone: "danger" },
};

export interface StatusBadgeProps {
  status: Status;
  /** Override the default label. Must still name the state exactly as content-guidelines.md says. */
  label?: string;
  className?: string;
}

/**
 * Shows a state with an icon AND a text label, never colour alone
 * (accessibility.md A4). Use it everywhere a biomarker or source state appears.
 */
export function StatusBadge({ status, label, className }: StatusBadgeProps) {
  const c = config[status];
  return (
    <Badge tone={c.tone} className={className}>
      {c.icon}
      {label ?? c.label}
    </Badge>
  );
}

/** Default text label for each status, for filters and summaries. */
export const statusLabels = Object.fromEntries(
  Object.entries(config).map(([k, v]) => [k, v.label]),
) as Record<Status, string>;
