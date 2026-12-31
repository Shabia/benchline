import type { ReactNode } from "react";
import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../cn";
import { SpinnerIcon } from "../icons";

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center rounded-full border font-mono font-semibold whitespace-nowrap transition-colors data-disabled:cursor-not-allowed data-disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "border-transparent bg-brand-default text-fg-inverse not-data-disabled:hover:bg-brand-dark",
        secondary: "border-brand-default bg-surface-raised text-fg-primary not-data-disabled:hover:bg-brand-light",
        ghost: "border-transparent text-fg-primary not-data-disabled:hover:bg-brand-light",
        danger: "border-transparent bg-danger-default text-fg-inverse not-data-disabled:hover:bg-danger-dark",
      },
      size: {
        sm: "h-8 gap-1.5 px-4 text-xs",
        md: "h-10 gap-2 px-5 text-sm",
        icon: "size-8",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface ButtonProps extends Omit<ButtonPrimitive.Props, "className">, VariantProps<typeof buttonVariants> {
  /** Shows a spinner and blocks clicks. The button keeps keyboard focus. Keep the label visible. */
  loading?: boolean;
  /** Optional leading icon. Decorative only: the label must describe the action. */
  icon?: ReactNode;
  className?: string;
}

/**
 * The only way to trigger an action. One primary button per view or dialog.
 * Labels are verbs that say what happens ("Add results", not "OK").
 */
export function Button({ variant, size, loading = false, icon, disabled, className, children, ...props }: ButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      disabled={disabled || loading}
      focusableWhenDisabled={loading}
      aria-busy={loading || undefined}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {loading ? <SpinnerIcon /> : icon}
      {children}
    </ButtonPrimitive>
  );
}
