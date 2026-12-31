"use client";

import type { ReactNode } from "react";
import { cn } from "../cn";
import { AlertIcon, CheckCircleIcon, InfoIcon } from "../icons";
import { createToastManager, ToastClose, ToastContent, ToastDescription, ToastProvider, ToastRoot, ToastTitle, ToastViewport, useToastManager } from "../ui/toast";

export type ToastTone = "info" | "success" | "error";

export interface ToastMessage {
  tone?: ToastTone;
  title: string;
  description?: string;
}

const tones: Record<ToastTone, { icon: ReactNode; edge: string; colour: string; label: string }> = {
  info: { icon: <InfoIcon />, edge: "border-l-status-info-fg", colour: "text-status-info-fg", label: "Information" },
  success: { icon: <CheckCircleIcon />, edge: "border-l-status-success-fg", colour: "text-status-success-fg", label: "Success" },
  error: { icon: <AlertIcon />, edge: "border-l-status-danger-fg", colour: "text-status-danger-fg", label: "Error" },
};

const manager = createToastManager<{ tone: ToastTone }>();

/**
 * Short feedback after an action ("12 results added"). An error is announced at once and stays until
 * it is dismissed; the others leave after a few seconds. Never put the only copy of important
 * information in a toast.
 */
export function showToast({ tone = "info", title, description }: ToastMessage) {
  const urgent = tone === "error";
  manager.add({ title, description, data: { tone }, priority: urgent ? "high" : "low", ...(urgent && { timeout: 0 }) });
}

/** Where toasts appear. Render once per page. */
export function Toaster() {
  return (
    <ToastProvider toastManager={manager}>
      <ToastViewport>
        <Toasts />
      </ToastViewport>
    </ToastProvider>
  );
}

function Toasts() {
  const { toasts } = useToastManager<{ tone: ToastTone }>();
  return toasts.map((toast) => {
    const tone = tones[toast.data?.tone ?? "info"];
    return (
      <ToastRoot key={toast.id} toast={toast} className={tone.edge}>
        <ToastContent>
          <span className={cn("mt-0.5 shrink-0", tone.colour)}>{tone.icon}</span>
          <div className="min-w-0 flex-1">
            <ToastTitle>
              <span className="sr-only">{tone.label}: </span>
              {toast.title}
            </ToastTitle>
            <ToastDescription />
          </div>
          <ToastClose />
        </ToastContent>
      </ToastRoot>
    );
  });
}
