import Link from "next/link";
import { roleLabels } from "@/lib/permissions";
import type { User } from "@/lib/types";

/**
 * Global header from information-architecture.md. Runs and Audit log are added
 * to the navigation when their tickets land (see BL-1 plan, open question 1).
 */
export function AppHeader({ user, current }: { user: User; current: "instruments" }) {
  return (
    <header className="border-b border-line-default bg-surface-raised">
      <div className="mx-auto flex h-14 w-full max-w-7xl items-center justify-between gap-6 px-6">
        <div className="flex items-center gap-8">
          <Link href="/instruments" className="text-base font-semibold text-brand-strong">
            Benchline
          </Link>
          <nav aria-label="Primary">
            <ul className="flex gap-6 text-sm">
              <li>
                <Link
                  href="/instruments"
                  aria-current={current === "instruments" ? "page" : undefined}
                  className="border-b-2 border-transparent py-4 text-fg-secondary hover:text-fg-primary aria-[current=page]:border-brand-default aria-[current=page]:font-semibold aria-[current=page]:text-fg-primary"
                >
                  Instruments
                </Link>
              </li>
            </ul>
          </nav>
        </div>
        <p className="text-sm text-fg-secondary">
          <span className="sr-only">Signed in as </span>
          <span className="font-medium text-fg-primary">{user.name}</span>
          <span aria-hidden="true">, </span>
          <span className="sr-only">, role: </span>
          {roleLabels[user.role]}
        </p>
      </div>
    </header>
  );
}
