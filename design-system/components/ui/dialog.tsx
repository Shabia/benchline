"use client";

import type { ComponentProps } from "react";
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { cn } from "../cn";
import { XIcon } from "../icons";
import { Button } from "./button";

export const DialogRoot = DialogPrimitive.Root;

export function DialogContent({ className, children, ...props }: Omit<DialogPrimitive.Popup.Props, "className"> & { className?: string }) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop
        data-slot="dialog-overlay"
        className="fixed inset-0 z-50 bg-surface-overlay transition-opacity data-ending-style:opacity-0 data-starting-style:opacity-0"
      />
      <DialogPrimitive.Viewport className="fixed inset-0 z-50 flex overflow-y-auto p-4">
        <DialogPrimitive.Popup
          data-slot="dialog-content"
          className={cn(
            "relative m-auto w-full max-w-lg rounded-lg border border-line-default bg-surface-raised text-fg-primary shadow-overlay transition-opacity data-ending-style:opacity-0 data-starting-style:opacity-0",
            className,
          )}
          {...props}
        >
          {children}
          <DialogPrimitive.Close
            aria-label="Close dialog"
            render={<Button variant="ghost" size="icon" className="absolute top-3 right-3" />}
          >
            <XIcon />
          </DialogPrimitive.Close>
        </DialogPrimitive.Popup>
      </DialogPrimitive.Viewport>
    </DialogPrimitive.Portal>
  );
}

export function DialogHeader({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="dialog-header" className={cn("border-b border-line-default py-4 pr-14 pl-5", className)} {...props} />;
}

export function DialogTitle(props: Omit<DialogPrimitive.Title.Props, "className">) {
  return <DialogPrimitive.Title data-slot="dialog-title" className="text-lg font-semibold" {...props} />;
}

export function DialogDescription(props: Omit<DialogPrimitive.Description.Props, "className">) {
  return <DialogPrimitive.Description data-slot="dialog-description" className="mt-1 text-sm text-fg-muted" {...props} />;
}

export function DialogFooter({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="dialog-footer" className={cn("flex flex-wrap justify-end gap-2 border-t border-line-default px-5 py-3", className)} {...props} />;
}
