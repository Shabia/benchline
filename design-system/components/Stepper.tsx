import { cn } from "./cn";
import { AlertIcon, CheckIcon } from "./icons";

export type StepState = "complete" | "current" | "upcoming" | "error";

export interface Step {
  id: string;
  label: string;
  state: StepState;
}

export interface StepperProps {
  steps: Step[];
  /** Accessible name for the step list, for example "Start sample run progress". */
  label: string;
  className?: string;
}

const stateText: Record<StepState, string> = {
  complete: "completed",
  current: "current step",
  upcoming: "not started",
  error: "has a problem",
};

/**
 * Progress through a multi-step flow. State is shown by number or icon, text
 * weight and a screen-reader label, never colour alone.
 */
export function Stepper({ steps, label, className }: StepperProps) {
  return (
    <nav aria-label={label} className={className}>
      <ol className="flex flex-wrap items-center gap-2">
        {steps.map((step, i) => (
          <li key={step.id} className="flex items-center gap-2" aria-current={step.state === "current" ? "step" : undefined}>
            <span
              className={cn(
                "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-semibold",
                step.state === "complete" && "border-brand-default bg-brand-default text-fg-inverse",
                step.state === "current" && "border-brand-default bg-brand-subtle text-brand-strong",
                step.state === "upcoming" && "border-line-strong bg-surface-raised text-fg-muted",
                step.state === "error" && "border-status-danger-fg bg-status-danger-bg text-status-danger-fg",
              )}
            >
              {step.state === "complete" ? <CheckIcon /> : step.state === "error" ? <AlertIcon /> : i + 1}
            </span>
            <span
              className={cn(
                "text-sm",
                step.state === "current" ? "font-semibold text-fg-primary" : "text-fg-secondary",
                step.state === "error" && "font-semibold text-status-danger-fg",
              )}
            >
              {step.label}
              <span className="sr-only">, {stateText[step.state]}</span>
            </span>
            {i < steps.length - 1 && <span aria-hidden="true" className="mx-1 h-px w-6 bg-line-strong" />}
          </li>
        ))}
      </ol>
    </nav>
  );
}
