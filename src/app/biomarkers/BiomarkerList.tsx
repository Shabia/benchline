import Link from "next/link";
import { Button, Card, EmptyState, StatusBadge, Table, type TableColumn } from "@ds/components";
import { TrendText } from "@/components/TrendText";
import { Value } from "@/components/Value";
import {
  badgeStatus,
  categoryLabels,
  countByState,
  isBiomarkerState,
  isCategory,
  sortByPriority,
  stateLabels,
  statePriority,
  toRows,
  type BiomarkerRow,
} from "@/lib/biomarkers";
import { formatDate, formatRelative } from "@/lib/format";
import type { BiomarkerState, Category } from "@/lib/types";
import { biomarkers } from "@/mocks/biomarkers";
import { person } from "@/mocks/person";
import { measurements } from "@/mocks/results";
import { sources } from "@/mocks/sources";

const linkClass = "text-fg-link underline underline-offset-2 hover:text-brand-hover";
const fieldClass = "h-10 rounded-md border border-line-input bg-surface-raised px-3 text-sm text-fg-primary";
const sourceNames = new Map(sources.map((s) => [s.id, s.name]));
const usedCategories = (Object.keys(categoryLabels) as Category[]).filter((c) => biomarkers.some((b) => b.category === c));

function href(params: { category?: Category; state?: BiomarkerState }) {
  const q = new URLSearchParams();
  if (params.category) q.set("category", params.category);
  if (params.state) q.set("state", params.state);
  const s = q.toString();
  return s ? `/biomarkers?${s}` : "/biomarkers";
}

export async function BiomarkerList({ searchParams }: { searchParams: PageProps<"/biomarkers">["searchParams"] }) {
  const params = await searchParams;
  const category = isCategory(params.category) ? params.category : undefined;
  const state = isBiomarkerState(params.state) ? params.state : undefined;
  const filtered = Boolean(category || state);

  const allRows = toRows(biomarkers, measurements, person.sex);
  const categoryRows = category ? allRows.filter((r) => r.biomarker.category === category) : allRows;
  const rows = sortByPriority(state ? categoryRows.filter((r) => r.state === state) : categoryRows);
  const counts = countByState(categoryRows);

  return (
    <>
      <Card
        title="Summary"
        description={`${categoryRows.length} ${categoryRows.length === 1 ? "biomarker" : "biomarkers"}${category ? ` in the ${categoryLabels[category]} category` : ""}. Select a state to see only those.`}
      >
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {statePriority.map((s) => (
            <li key={s}>
              <Link
                href={href({ category, state: s })}
                aria-current={state === s ? "true" : undefined}
                className="flex h-full flex-wrap items-center gap-x-3 gap-y-2 rounded-md border border-line-default p-3 hover:border-line-strong hover:bg-surface-page sm:flex-col sm:flex-nowrap sm:items-start aria-[current=true]:border-brand-default aria-[current=true]:bg-brand-subtle"
              >
                <span className="text-2xl font-semibold text-fg-primary">{counts[s]}</span>
                <StatusBadge status={badgeStatus(s)} label={stateLabels[s]} />
                {state === s && <span className="text-xs font-medium text-fg-secondary">Filter applied</span>}
              </Link>
            </li>
          ))}
        </ul>
      </Card>

      <section aria-labelledby="list-heading" className="flex flex-col gap-4">
        <h2 id="list-heading" className="sr-only">
          Biomarker list
        </h2>
        <form action="/biomarkers" method="get" className="flex flex-wrap items-end gap-3">
          <div className="flex flex-col gap-1">
            <label htmlFor="category" className="text-sm font-medium text-fg-primary">
              Category
            </label>
            <select id="category" name="category" defaultValue={category ?? ""} className={fieldClass}>
              <option value="">All categories</option>
              {usedCategories.map((c) => (
                <option key={c} value={c}>
                  {categoryLabels[c]}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="state" className="text-sm font-medium text-fg-primary">
              State
            </label>
            <select id="state" name="state" defaultValue={state ?? ""} className={fieldClass}>
              <option value="">All states</option>
              {statePriority.map((s) => (
                <option key={s} value={s}>
                  {stateLabels[s]}
                </option>
              ))}
            </select>
          </div>
          <Button type="submit" variant="secondary">
            Apply filters
          </Button>
          {filtered && (
            <Link href="/biomarkers" className={`${linkClass} self-center text-sm`}>
              Clear filters
            </Link>
          )}
          <p role="status" className="ml-auto self-center text-sm text-fg-muted">
            Showing {rows.length} of {allRows.length} biomarkers
          </p>
        </form>

        <Table<BiomarkerRow>
          caption="Biomarkers, those worth a closer look first"
          captionHidden
          columns={columns}
          rows={rows}
          rowKey={(r) => r.biomarker.id}
          empty={
            <EmptyState
              title="No biomarkers match these filters"
              description="Try another category or clear the state filter."
              action={
                <Link href="/biomarkers" className={`${linkClass} text-sm font-medium`}>
                  Clear filters
                </Link>
              }
            />
          }
        />
      </section>
    </>
  );
}

function LatestDate({ row }: { row: BiomarkerRow }) {
  if (!row.latest) return <span className="text-fg-muted">Never measured</span>;
  const stale = row.state === "no_recent_data";
  return (
    <span className="flex flex-col">
      <time dateTime={row.latest.takenAt} className={stale ? "font-medium text-fg-primary" : "text-fg-primary"}>
        {stale ? `Last result ${formatRelative(row.latest.takenAt)}` : formatDate(row.latest.takenAt)}
      </time>
      <span className="text-xs text-fg-muted">
        {stale ? `${formatDate(row.latest.takenAt)}, ` : ""}
        {sourceNames.get(row.latest.sourceId)}
      </span>
    </span>
  );
}

const columns: TableColumn<BiomarkerRow>[] = [
  {
    key: "name",
    header: "Biomarker",
    isRowHeader: true,
    cell: (r) => (
      <span className="flex flex-col">
        <Link href={`/biomarkers/${r.biomarker.id}`} className={linkClass}>
          {r.biomarker.name}
        </Link>
        {r.biomarker.shortName !== r.biomarker.name && (
          <span className="text-xs font-regular text-fg-muted">{r.biomarker.shortName}</span>
        )}
      </span>
    ),
  },
  { key: "category", header: "Category", cell: (r) => categoryLabels[r.biomarker.category] },
  {
    key: "value",
    header: "Latest result",
    cell: (r) =>
      r.latest ? (
        <Value value={r.latest.value} unit={r.biomarker.unit} unitSpoken={r.biomarker.unitSpoken} />
      ) : (
        <span className="text-fg-muted">No results yet</span>
      ),
  },
  { key: "state", header: "State", cell: (r) => <StatusBadge status={badgeStatus(r.state)} label={stateLabels[r.state]} /> },
  { key: "trend", header: "Trend", cell: (r) => <TrendText trend={r.trend} /> },
  { key: "date", header: "Date and source", cell: (r) => <LatestDate row={r} /> },
];
