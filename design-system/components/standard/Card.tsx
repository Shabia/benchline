import type { HTMLAttributes, ReactNode } from "react";
import { CardAction, CardDescription, CardHeader, CardRoot, CardTitle } from "../ui/card";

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
export function Card({ title, description, actions, headingLevel = 2, children, ...props }: CardProps) {
  return (
    <CardRoot {...props}>
      {(title || actions) && (
        <CardHeader>
          <div>
            {title && <CardTitle level={`h${headingLevel}`}>{title}</CardTitle>}
            {description && <CardDescription>{description}</CardDescription>}
          </div>
          {actions && <CardAction>{actions}</CardAction>}
        </CardHeader>
      )}
      {children}
    </CardRoot>
  );
}
