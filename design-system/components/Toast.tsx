import type { ReactNode } from "react";
import { cn } from "./cn";
import { AlertIcon, CheckCircleIcon, InfoIcon, XIcon } from "./icons";

export type ToastTone = "info" | "success" | "error";

export interface ToastProps {
  tone?: ToastTone;
  title: string;
  description?: string;
  onDismiss?: () => void;
  className?: string;
}

const tones: Record<ToastTone, { icon: ReactNode; className: string; label: string }> = {
  info: { icon: <InfoIcon />, className: "border-status-running-border border-l-status-running-fg text-status-running-fg", label: "Information" },
  success: { icon: <CheckCircleIcon />, className: "border-status-success-border border-l-status-success-fg text-status-success-fg", label: "Success" },
  error: { icon: <AlertIcon />, className: "border-status-error-border border-l-status-error-fg text-status-error-fg", label: "Error" },
};

/**
 * Short, non-blocking feedback after an action ("Run started"). Errors use
 * role="alert" so they are announced at once; others are polite. Never put the
 * only copy of important information in a toast: it disappears.
 */
export function Toast({ tone = "info", title, description, onDismiss, className }: ToastProps) {
  const t = tones[tone];
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={cn(
        "flex w-full max-w-sm items-start gap-3 rounded-lg border-l-4 border bg-surface-raised p-3 shadow-overlay",
        t.className,
        className,
      )}
    >
      <span className="mt-0.5 shrink-0">{t.icon}</span>
      <div className="flex-1">
        <p className="text-sm font-semibold text-fg-primary">
          <span className="sr-only">{t.label}: </span>
          {title}
        </p>
        {description && <p className="mt-0.5 text-sm text-fg-secondary">{description}</p>}
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="rounded-md p-1 text-fg-muted hover:bg-surface-sunken hover:text-fg-primary"
        >
          <XIcon />
        </button>
      )}
    </div>
  );
}

/** Fixed region where toasts stack. Render once per page. */
export function ToastRegion({ children }: { children: ReactNode }) {
  return (
    <div aria-live="polite" className="fixed right-4 bottom-4 z-50 flex flex-col gap-2">
      {children}
    </div>
  );
}
