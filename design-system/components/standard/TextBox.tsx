import { useId, type ComponentProps } from "react";
import { AlertIcon } from "../icons";
import { Textarea } from "../ui/textarea";

export interface TextBoxProps extends Omit<ComponentProps<"textarea">, "id"> {
  /** Always visible, above the box. "(required)" is added for you. */
  label: string;
  hint?: string;
  /** What is wrong and how to fix it. */
  error?: string;
}

/** Longer text, such as the reason for an edit. Grows as the person types. */
export function TextBox({ label, hint, error, required, ...props }: TextBoxProps) {
  const id = useId();
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
        {required && " (required)"}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="text-sm text-fg-muted">
          {hint}
        </p>
      )}
      <Textarea id={id} required={required} aria-describedby={describedBy} aria-invalid={error ? true : undefined} {...props} />
      {error && (
        <p id={`${id}-error`} className="flex items-start gap-1.5 text-sm text-status-danger-fg">
          <AlertIcon className="mt-0.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}
