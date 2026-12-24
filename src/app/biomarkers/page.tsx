import type { Metadata } from "next";
import { Suspense } from "react";
import { HelixArt } from "@ds/components";
import { AppHeader } from "@/components/AppHeader";
import { countByState, toRows } from "@/lib/biomarkers";
import { formatDate } from "@/lib/format";
import { biomarkers } from "@/mocks/biomarkers";
import { measurements } from "@/mocks/results";
import { person } from "@/mocks/person";
import { BiomarkerList } from "./BiomarkerList";

export const metadata: Metadata = { title: "Biomarkers" };

const latestResult = measurements.reduce((a, b) => (a.takenAt > b.takenAt ? a : b));

const rows = toRows(biomarkers, measurements, person.sex);
const counts = countByState(rows);
/** Values outside the reference range or near its edge. Old results are about age of data, so they are not counted. */
const closerLook = counts.above_range + counts.below_range + counts.borderline;

export default function BiomarkersPage(props: PageProps<"/biomarkers">) {
  return (
    <div className="relative flex-1 overflow-clip">
      <HelixArt variant="backdrop" className="top-72" />
      <AppHeader person={person} current="biomarkers" />
      <main id="main" className="relative mx-auto w-full max-w-7xl px-3 pt-8 pb-12 sm:px-6">
        <div className="flex flex-col items-center gap-4 px-3 pb-28 text-center">
          <h1 className="text-display font-regular text-balance">
            {rows.length} {rows.length === 1 ? "biomarker" : "biomarkers"}.{" "}
            {closerLook > 0 && <span className="block">{closerLook} worth a closer look.</span>}
          </h1>
          <p className="font-serif text-xl">Most recent result {formatDate(latestResult.takenAt)}</p>
        </div>
        <Suspense fallback={<p className="text-center text-base">Loading biomarkers</p>}>
          <BiomarkerList searchParams={props.searchParams} />
        </Suspense>
      </main>
    </div>
  );
}
