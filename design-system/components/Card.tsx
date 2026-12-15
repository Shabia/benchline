import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "./cn";

export interface CardProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  title?: ReactNode;
  /** Short supporting text under the title. */
  description?: ReactNode;
  /** Actions shown at the top right, usually one secondary or ghost Button. */
  actions?: ReactNode;
  /** Heading level for the title, so pages keep a logical outline. Defaults to h2. */
  headingLevel?: 2 | 3 | 4;
}

/** A raised surface that groups related content. Do not nest cards. */
export function Card({ title, description, actions, headingLevel = 2, className, children, ...props }: CardProps) {
  const Heading = `h${headingLevel}` as const;
  return (
    <section
      className={cn("rounded-lg border border-line-default bg-surface-raised p-4 shadow-raised", className)}
      {...props}
    >
      {(title || actions) && (
        <header className="mb-3 flex items-start justify-between gap-4">
          <div>
            {title && <Heading className="text-base font-semibold text-fg-primary">{title}</Heading>}
            {description && <p className="mt-0.5 text-sm text-fg-muted">{description}</p>}
          </div>
          {actions && <div className="shrink-0">{actions}</div>}
        </header>
      )}
      {children}
    </section>
  );
}
