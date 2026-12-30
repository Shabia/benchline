import Link from "next/link";
import { HelixMark } from "@ds/components";
import { ThemeSwitch } from "@/components/ThemeSwitch";
import type { Person } from "@/lib/types";

const pages = [
  { id: "biomarkers", href: "/biomarkers", label: "Biomarkers" },
  { id: "biological-age", href: "/biological-age", label: "Biological age" },
] as const;

/**
 * Global header (information-architecture.md). Only pages that exist appear in
 * the navigation; Results and Sharing arrive with their tickets.
 * On a page below a section, the section is marked current but not as the page itself.
 * Leave `current` out on a page outside the navigation, such as the design system.
 */
export function AppHeader({ person, current, isSubpage }: { person: Person; current?: (typeof pages)[number]["id"]; isSubpage?: boolean }) {
  return (
    <header className="relative">
      <div className="mx-auto flex min-h-18 w-full max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-6 py-3 lg:px-10">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-1">
          <Link href="/biomarkers" className="flex items-center gap-2 text-2xl font-semibold tracking-tight text-fg-primary">
            <HelixMark />
            Optimal
          </Link>
          <nav aria-label="Primary">
            <ul className="flex gap-6 text-base">
              {pages.map(({ id, href, label }) => (
                <li key={id}>
                  <Link
                    href={href}
                    aria-current={current === id ? (isSubpage ? "true" : "page") : undefined}
                    className="block border-b-2 border-transparent py-1 text-fg-primary hover:text-brand-dark aria-[current]:border-brand-default aria-[current]:font-semibold"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="flex flex-wrap items-center gap-x-6">
          <ThemeSwitch />
          <p className="text-base font-medium text-fg-primary">
            <span className="sr-only">Results for </span>
            {person.displayName}
          </p>
        </div>
      </div>
    </header>
  );
}
