import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "./cn";
import { SpinnerIcon } from "./icons";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Shows a spinner, sets aria-busy and blocks clicks. Keep the label visible. */
  loading?: boolean;
  /** Optional leading icon. Decorative only: the label must describe the action. */
  icon?: ReactNode;
}

const variants: Record<ButtonVariant, string> = {
  primary: "bg-brand-default text-fg-inverse hover:bg-brand-hover",
  secondary: "bg-surface-raised text-fg-primary border border-brand-default hover:bg-brand-subtle",
  ghost: "bg-transparent text-fg-link hover:bg-brand-subtle",
  danger: "bg-danger-default text-fg-inverse hover:bg-danger-hover",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-8 px-4 text-xs gap-1.5",
  md: "h-10 px-5 text-sm gap-2",
};

/**
 * The only way to trigger an action. One primary button per view or dialog.
 * Labels are verbs that say what happens ("Start run", not "OK").
 */
export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  icon,
  disabled,
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(
        "inline-flex items-center justify-center rounded-full font-mono font-semibold whitespace-nowrap transition-colors",
        "disabled:cursor-not-allowed disabled:opacity-50",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {loading ? <SpinnerIcon /> : icon}
      {children}
    </button>
  );
}
