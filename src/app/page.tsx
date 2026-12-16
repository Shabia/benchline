import { Card, EmptyState, StatusBadge } from "@ds/components";

/**
 * Placeholder home. Product screens are built ticket by ticket (see /docs/tickets),
 * starting with BL-1 Instrument list.
 */
export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-6 py-10">
      <header>
        <p className="text-sm font-medium text-fg-link">Optimal</p>
        <h1 className="text-2xl font-semibold">Your biomarkers and biological age</h1>
        <p className="mt-1 text-sm text-fg-muted">
          A personal test project by Shabia. Synthetic data only. Not medical advice.
        </p>
      </header>
      <Card title="Design system ready" description="Tokens and components are in place. Features arrive through tickets.">
        <div className="flex flex-wrap gap-2">
          <StatusBadge status="above_range" />
          <StatusBadge status="below_range" />
          <StatusBadge status="borderline" />
          <StatusBadge status="no_recent_data" />
          <StatusBadge status="in_range" />
          <StatusBadge status="optimal" />
        </div>
      </Card>
      <Card>
        <EmptyState title="No features built yet" description="Run ticket BL-1 to build the biomarker list." />
      </Card>
    </main>
  );
}
