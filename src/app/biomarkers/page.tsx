import type { Metadata } from "next";
import { Suspense } from "react";
import { AppHeader } from "@/components/AppHeader";
import { formatDate } from "@/lib/format";
import { measurements } from "@/mocks/results";
import { person } from "@/mocks/person";
import { BiomarkerList } from "./BiomarkerList";

export const metadata: Metadata = { title: "Biomarkers" };

const latestResult = measurements.reduce((a, b) => (a.takenAt > b.takenAt ? a : b));

export default function BiomarkersPage(props: PageProps<"/biomarkers">) {
  return (
    <>
      <AppHeader person={person} current="biomarkers" />
      <main id="main" className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-8">
        <div>
          <h1 className="text-2xl font-semibold">Biomarkers</h1>
          <p className="mt-1 text-sm text-fg-muted">
            Every marker you track, the ones worth a closer look first. Most recent result {formatDate(latestResult.takenAt)}.
          </p>
        </div>
        <Suspense fallback={<p className="text-sm text-fg-muted">Loading biomarkers</p>}>
          <BiomarkerList searchParams={props.searchParams} />
        </Suspense>
      </main>
    </>
  );
}
