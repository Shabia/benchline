import type { Metadata } from "next";
import { Suspense } from "react";
import { AppHeader } from "@/components/AppHeader";
import { can } from "@/lib/permissions";
import { currentUser } from "@/mocks/users";
import { Button } from "@ds/components";
import { InstrumentList } from "./InstrumentList";

export const metadata: Metadata = { title: "Instruments" };

export default function InstrumentsPage(props: PageProps<"/instruments">) {
  return (
    <>
      <AppHeader user={currentUser} current="instruments" />
      <main id="main" className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-6 py-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold">Instruments</h1>
            <p className="mt-1 text-sm text-fg-muted">Every instrument across your sites, most urgent first.</p>
          </div>
          {can(currentUser.role, "run.prepare") && (
            <div className="flex flex-col items-end gap-1">
              {/* Disabled until BL-3. Button has no link variant yet: see plan, proposed design-system changes. */}
              <Button disabled aria-describedby="start-run-note">
                Start sample run
              </Button>
              <p id="start-run-note" className="text-xs text-fg-muted">
                Coming soon
              </p>
            </div>
          )}
        </div>
        <Suspense fallback={<p className="text-sm text-fg-muted">Loading instruments</p>}>
          <InstrumentList searchParams={props.searchParams} />
        </Suspense>
      </main>
    </>
  );
}
