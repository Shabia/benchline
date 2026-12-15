import type { ReactNode } from "react";
import { cn } from "./cn";
import { AlertIcon, CheckCircleIcon, OfflineIcon, PauseIcon, PlayIcon, WrenchIcon } from "./icons";

/** Instrument states from knowledge-base/object-model.md, plus "success" for passed checks. */
export type Status = "idle" | "running" | "calibration" | "error" | "offline" | "success";

const config: Record<Status, { label: string; icon: ReactNode; className: string }> = {
  idle: { label: "Idle", icon: <PauseIcon />, className: "bg-status-idle-bg text-status-idle-fg border-status-idle-border" },
  running: {
    label: "Running",
    icon: <PlayIcon />,
    className: "bg-status-running-bg text-status-running-fg border-status-running-border",
  },
  calibration: {
    label: "Needs calibration",
    icon: <WrenchIcon />,
    className: "bg-status-calibration-bg text-status-calibration-fg border-status-calibration-border",
  },
  error: { label: "Error", icon: <AlertIcon />, className: "bg-status-error-bg text-status-error-fg border-status-error-border" },
  offline: {
    label: "Offline",
    icon: <OfflineIcon />,
    className: "bg-status-offline-bg text-status-offline-fg border-status-offline-border",
  },
  success: {
    label: "Passed",
    icon: <CheckCircleIcon />,
    className: "bg-status-success-bg text-status-success-fg border-status-success-border",
  },
};

export interface StatusBadgeProps {
  status: Status;
  /** Override the default label, for example "QC passed". Must still name the state. */
  label?: string;
  className?: string;
}

/**
 * Shows a state with an icon AND a text label, never colour alone
 * (accessibility.md). Use it everywhere a status appears.
 */
export function StatusBadge({ status, label, className }: StatusBadgeProps) {
  const c = config[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-medium whitespace-nowrap",
        c.className,
        className,
      )}
    >
      {c.icon}
      {label ?? c.label}
    </span>
  );
}

/** Default text label for each status, for use in filters and summaries. */
export const statusLabels = Object.fromEntries(
  Object.entries(config).map(([k, v]) => [k, v.label]),
) as Record<Status, string>;
