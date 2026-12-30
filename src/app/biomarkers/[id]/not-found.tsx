import type { Metadata } from "next";
import Link from "next/link";
import { EmptyState, GlassPanel, HelixArt } from "@ds/components";
import { AppHeader } from "@/components/AppHeader";
import { person } from "@/mocks/person";

export const metadata: Metadata = { title: "Biomarker not found" };

export default function BiomarkerNotFound() {
  return (
    <div className="relative flex-1 overflow-clip">
      <HelixArt variant="backdrop" className="top-72" />
      <AppHeader person={person} current="biomarkers" isSubpage />
      <main id="main" className="relative mx-auto w-full max-w-7xl px-3 pt-8 pb-12 sm:px-6">
        <h1 className="px-3 pb-10 text-center text-display font-regular text-balance">Biomarker not found</h1>
        <GlassPanel>
          <EmptyState
            className="rounded-xl bg-surface-raised"
            title="This link doesn't match a biomarker"
            description="The address may be mistyped or out of date. Choose a biomarker from the full list."
            action={
              <Link href="/biomarkers" className="text-sm font-medium text-fg-primary underline underline-offset-2 hover:text-brand-dark">
                View all biomarkers
              </Link>
            }
          />
        </GlassPanel>
      </main>
    </div>
  );
}
