"use client";

import { Toast as ToastPrimitive } from "@base-ui/react/toast";
import { cn } from "../cn";
import { XIcon } from "../icons";
import { Button } from "./button";

export const createToastManager = ToastPrimitive.createToastManager;
export const useToastManager = ToastPrimitive.useToastManager;
export const ToastProvider = ToastPrimitive.Provider;

export function ToastViewport(props: Omit<ToastPrimitive.Viewport.Props, "className">) {
  return (
    <ToastPrimitive.Portal>
      <ToastPrimitive.Viewport
        data-slot="toast-viewport"
        className="pointer-events-none fixed inset-x-4 bottom-4 z-50 mx-auto max-w-sm sm:right-4 sm:left-auto sm:mx-0 sm:w-full"
        {...props}
      />
    </ToastPrimitive.Portal>
  );
}

/** How toasts stack, open up and swipe away. Kept as shadcn/ui wrote it: these set movement, not look. */
const stacking = [
  "z-[calc(1000-var(--toast-index))] will-change-transform",
  "[--gap:0.75rem] [--height:var(--toast-frontmost-height,var(--toast-height))] [--offset-y:calc(var(--toast-offset-y)*-1+calc(var(--toast-index)*var(--gap)*-1)+var(--toast-swipe-movement-y))] [--peek:0.75rem] [--scale:calc(max(0,1-(var(--toast-index)*0.1)))] [--shrink:calc(1-var(--scale))]",
  "h-(--height) [transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--peek))-(var(--shrink)*var(--height))))_scale(var(--scale))] [transition:transform_500ms_cubic-bezier(0.22,1,0.36,1),opacity_500ms,height_150ms]",
  "after:absolute after:top-full after:left-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-['']",
  "data-expanded:h-(--toast-height) data-expanded:[transform:translateX(var(--toast-swipe-movement-x))_translateY(var(--offset-y))]",
  "data-limited:opacity-0 data-starting-style:[transform:translateY(150%)]",
  "[&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateY(150%)]",
  "data-ending-style:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))]",
  "data-ending-style:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))]",
  "data-ending-style:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))]",
  "data-ending-style:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))]",
  "data-expanded:data-ending-style:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))]",
  "data-expanded:data-ending-style:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))]",
  "data-expanded:data-ending-style:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))]",
  "data-expanded:data-ending-style:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))]",
];

export function ToastRoot({ className, ...props }: Omit<ToastPrimitive.Root.Props, "className"> & { className?: string }) {
  return (
    <ToastPrimitive.Root
      data-slot="toast"
      className={cn(
        "pointer-events-auto absolute right-0 bottom-0 w-full origin-bottom rounded-lg border border-l-4 border-line-default bg-surface-raised text-fg-primary shadow-overlay select-none",
        ...stacking,
        className,
      )}
      {...props}
    />
  );
}

export function ToastContent(props: Omit<ToastPrimitive.Content.Props, "className">) {
  return (
    <ToastPrimitive.Content
      data-slot="toast-content"
      className="flex h-full items-start gap-3 overflow-hidden p-3 transition-opacity data-behind:opacity-0 data-expanded:opacity-100"
      {...props}
    />
  );
}

export function ToastTitle(props: Omit<ToastPrimitive.Title.Props, "className">) {
  return <ToastPrimitive.Title data-slot="toast-title" className="text-sm font-semibold" {...props} />;
}

export function ToastDescription(props: Omit<ToastPrimitive.Description.Props, "className">) {
  return <ToastPrimitive.Description data-slot="toast-description" className="mt-0.5 text-sm" {...props} />;
}

export function ToastClose() {
  return (
    <ToastPrimitive.Close aria-label="Dismiss message" render={<Button variant="ghost" size="icon" />}>
      <XIcon />
    </ToastPrimitive.Close>
  );
}
