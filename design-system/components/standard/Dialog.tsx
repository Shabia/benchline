"use client";

import type { ReactNode } from "react";
import { DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogRoot, DialogTitle } from "../ui/dialog";

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  /** One sentence on what this dialog is for or what will happen. */
  description?: ReactNode;
  children?: ReactNode;
  /** Buttons, primary last. Confirmation dialogs name the action ("Revoke access"), not "OK". */
  footer?: ReactNode;
  /** "alertdialog" for destructive or irreversible confirmations. */
  role?: "dialog" | "alertdialog";
  className?: string;
}

/**
 * Asks for a decision or an edit. Focus stays inside, Escape closes it, and focus returns to the
 * control that opened it (accessibility.md A9). Clicking outside doesn't close it, so work isn't lost.
 */
export function Dialog({ open, onClose, title, description, children, footer, role = "dialog", className }: DialogProps) {
  return (
    <DialogRoot open={open} onOpenChange={(next) => !next && onClose()} disablePointerDismissal>
      <DialogContent role={role} className={className}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        {children && <div className="px-5 py-4 text-sm">{children}</div>}
        {footer && <DialogFooter>{footer}</DialogFooter>}
      </DialogContent>
    </DialogRoot>
  );
}
