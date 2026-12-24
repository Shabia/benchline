import Link from "next/link";
import type { Person } from "@/lib/types";

/**
 * Global header (information-architecture.md). Only pages that exist appear in
 * the navigation; Biological age, Results and Sharing arrive with their tickets.
 */
export function AppHeader({ person, current }: { person: Person; current: "biomarkers" }) {
  return (
    <header className="border-b border-line-default bg-surface-raised">
      <div className="mx-auto flex min-h-14 w-full max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-6 py-2 sm:py-0">
        <div className="flex items-center gap-8">
          <Link href="/biomarkers" className="text-base font-semibold text-brand-strong">
            Optimal
          </Link>
          <nav aria-label="Primary">
            <ul className="flex gap-6 text-sm">
              <li>
                <Link
                  href="/biomarkers"
                  aria-current={current === "biomarkers" ? "page" : undefined}
                  className="block border-b-2 border-transparent py-1 text-fg-secondary hover:text-fg-primary sm:py-4 aria-[current=page]:border-brand-default aria-[current=page]:font-semibold aria-[current=page]:text-fg-primary"
                >
                  Biomarkers
                </Link>
              </li>
            </ul>
          </nav>
        </div>
        <p className="text-sm font-medium text-fg-primary">
          <span className="sr-only">Results for </span>
          {person.displayName}
        </p>
      </div>
    </header>
  );
}
