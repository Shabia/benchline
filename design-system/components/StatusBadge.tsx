import type { ReactNode } from "react";
import { cn } from "./cn";
import { AlertIcon, ArrowDownIcon, ArrowUpIcon, CheckCircleIcon, CheckIcon, ClockIcon, LinkBrokenIcon } from "./icons";

/** Biomarker states from knowledge-base/object-model.md. */
export type BiomarkerStatus = "optimal" | "in_range" | "borderline" | "above_range" | "below_range" | "no_recent_data";
/** Source sync states from knowledge-base/object-model.md. */
export type SourceStatus = "synced" | "stale" | "failed";
export type Status = BiomarkerStatus | SourceStatus;

type Tone = "success" | "info" | "warning" | "danger" | "neutral" | "inactive";

const tones: Record<Tone, string> = {
  success: "bg-status-success-bg text-status-success-fg border-status-success-border",
  info: "bg-status-info-bg text-status-info-fg border-status-info-border",
  warning: "bg-status-warning-bg text-status-warning-fg border-status-warning-border",
  danger: "bg-status-danger-bg text-status-danger-fg border-status-danger-border",
  neutral: "bg-status-neutral-bg text-status-neutral-fg border-status-neutral-border",
  inactive: "bg-status-inactive-bg text-status-inactive-fg border-status-inactive-border",
};

const config: Record<Status, { label: string; icon: ReactNode; tone: Tone }> = {
  optimal: { label: "In optimal range", icon: <CheckCircleIcon />, tone: "success" },
  in_range: { label: "In range", icon: <CheckIcon />, tone: "info" },
  borderline: { label: "Borderline", icon: <AlertIcon />, tone: "warning" },
  above_range: { label: "Above range", icon: <ArrowUpIcon />, tone: "danger" },
  below_range: { label: "Below range", icon: <ArrowDownIcon />, tone: "danger" },
  no_recent_data: { label: "No recent data", icon: <ClockIcon />, tone: "neutral" },
  synced: { label: "Up to date", icon: <CheckCircleIcon />, tone: "success" },
  stale: { label: "Stale", icon: <ClockIcon />, tone: "inactive" },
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
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-medium whitespace-nowrap",
        tones[c.tone],
        className,
      )}
    >
      {c.icon}
      {label ?? c.label}
    </span>
  );
}

/** Default text label for each status, for filters and summaries. */
export const statusLabels = Object.fromEntries(
  Object.entries(config).map(([k, v]) => [k, v.label]),
) as Record<Status, string>;
