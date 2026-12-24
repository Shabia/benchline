import type { HTMLAttributes } from "react";
import { cn } from "./cn";

export interface GlassPanelProps extends HTMLAttributes<HTMLDivElement> {
  /** "window" frames a whole screen; "card" floats on artwork inside it. */
  variant?: "window" | "card";
}

/**
 * Frosted glass that blurs the artwork behind it. Place it over HelixArt: on a
 * plain background it is only a pale panel. Text on it uses fg-primary, never
 * fg-muted, so it stays readable over the strongest colours.
 */
export function GlassPanel({ variant = "window", className, children, ...props }: GlassPanelProps) {
  return (
    <div
      className={cn(
        "border shadow-glass backdrop-blur-glass backdrop-saturate-150",
        variant === "window" && "rounded-2xl border-glass-edge bg-glass-panel p-2 sm:p-3",
        variant === "card" && "rounded-xl border-glass-highlight bg-glass-card p-2",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
