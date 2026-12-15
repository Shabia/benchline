"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { cn } from "./cn";
import { XIcon } from "./icons";

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  /** One sentence on what this dialog is for or what will happen. */
  description?: ReactNode;
  children?: ReactNode;
  /** Buttons, primary last. Confirmation dialogs name the action ("Override QC"), not "OK". */
  footer?: ReactNode;
  /** "alertdialog" for destructive or irreversible confirmations. */
  role?: "dialog" | "alertdialog";
  className?: string;
}

/**
 * Modal built on the native <dialog> element: focus is trapped and returned,
 * Escape closes it, and the page behind is inert.
 */
export function Dialog({ open, onClose, title, description, children, footer, role = "dialog", className }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descId = useId();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      role={role}
      aria-labelledby={titleId}
      aria-describedby={description ? descId : undefined}
      onClose={onClose}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      className={cn(
        "m-auto w-full max-w-lg rounded-lg border border-line-default bg-surface-raised p-0 text-fg-primary shadow-overlay",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-4 border-b border-line-default px-5 py-4">
        <div>
          <h2 id={titleId} className="text-lg font-semibold">
            {title}
          </h2>
          {description && (
            <p id={descId} className="mt-1 text-sm text-fg-muted">
              {description}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="rounded-md p-1 text-fg-muted hover:bg-surface-sunken hover:text-fg-primary"
        >
          <XIcon />
        </button>
      </div>
      {children && <div className="px-5 py-4 text-sm">{children}</div>}
      {footer && <div className="flex justify-end gap-2 border-t border-line-default px-5 py-3">{footer}</div>}
    </dialog>
  );
}
