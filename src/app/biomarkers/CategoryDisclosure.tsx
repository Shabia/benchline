"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import { ChevronDownIcon } from "@ds/components";

/**
 * Small screens: the category links sit behind one button, so results come first.
 * Choosing a category closes it and returns focus to the button, so keyboard users keep their place.
 */
export function CategoryDisclosure({ current, children }: { current: string; children: ReactNode }) {
  const details = useRef<HTMLDetailsElement>(null);
  const button = useRef<HTMLElement>(null);

  function closeAfterChoice(event: MouseEvent) {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    if (!(event.target as Element).closest("a") || !details.current) return;
    details.current.open = false;
    button.current?.focus();
  }

  return (
    <details ref={details} className="group lg:hidden">
      <summary
        ref={button}
        className="flex min-h-10 cursor-pointer list-none items-center gap-2 rounded-full bg-glass-tile px-4 text-sm [&::-webkit-details-marker]:hidden"
      >
        <span className="font-semibold">Categories</span>
        <span className="flex-1">{current}</span>
        <ChevronDownIcon className="group-open:rotate-180" />
      </summary>
      <nav aria-label="Categories" className="pt-2" onClick={closeAfterChoice}>
        {children}
      </nav>
    </details>
  );
}
