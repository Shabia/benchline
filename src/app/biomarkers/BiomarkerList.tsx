import Link from "next/link";
import { Button, CategoryIcon, EmptyState, GlassPanel, HelixArt, StatusBadge, Table, type TableColumn } from "@ds/components";
import { CategoryDisclosure } from "./CategoryDisclosure";
import { EditedMark } from "@/components/EditedMark";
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

const linkClass = "text-fg-primary underline underline-offset-2 hover:text-brand-dark";
const fieldClass = "h-10 rounded-full border border-brand-default bg-surface-raised px-4 text-sm text-fg-primary";
const categoryClass =
  "flex min-h-9 items-center gap-2 rounded-full px-3 text-sm hover:bg-glass-fill aria-[current=true]:bg-surface-raised aria-[current=true]:font-semibold";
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

  const categoryCount = (c: Category) => allRows.filter((r) => r.biomarker.category === c).length;

  const categoryLinks = (
    <ul className="flex flex-col gap-1">
      <li>
        <Link href={href({ state })} aria-current={category ? undefined : "true"} className={categoryClass}>
          <span className="flex-1">All categories</span>
          <span className="text-xs">{allRows.length}</span>
        </Link>
      </li>
      {usedCategories.map((c) => (
        <li key={c}>
          <Link href={href({ category: c, state })} aria-current={category === c ? "true" : undefined} className={categoryClass}>
            <CategoryIcon category={c} size="sm" />
            <span className="flex-1">{categoryLabels[c]}</span>
            <span className="text-xs">{categoryCount(c)}</span>
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <GlassPanel className="flex flex-col gap-3 lg:flex-row">
      <CategoryDisclosure current={category ? categoryLabels[category] : "All categories"}>
        {categoryLinks}
      </CategoryDisclosure>
      <nav aria-labelledby="categories-heading" className="hidden w-56 shrink-0 self-start p-1 lg:sticky lg:top-3 lg:block">
        <h2 id="categories-heading" className="px-3 pt-2 pb-3 font-mono text-xs font-semibold">
          Categories
        </h2>
        {categoryLinks}
      </nav>

      <div className="min-w-0 flex-1 overflow-hidden rounded-xl border border-glass-edge bg-surface-raised">
        <section aria-labelledby="summary-heading" className="relative overflow-hidden px-3 pt-8 pb-13 sm:px-8">
          <HelixArt variant="band" />
          <GlassPanel variant="card" className="relative">
            <div className="flex flex-wrap items-baseline gap-x-3 px-2 pt-1 pb-3">
              <h2 id="summary-heading" className="text-base font-semibold">
                Summary
              </h2>
              <p className="text-sm">
                {categoryRows.length} {categoryRows.length === 1 ? "biomarker" : "biomarkers"}
                {category ? ` in the ${categoryLabels[category]} category` : ""}. Select a state to see only those.
              </p>
            </div>
            <ul className="grid grid-cols-1 gap-1 sm:grid-cols-3 sm:gap-2 xl:grid-cols-6">
              {statePriority.map((s) => (
                <li key={s}>
                  <Link
                    href={href({ category, state: s })}
                    aria-current={state === s ? "true" : undefined}
                    className="flex h-full flex-wrap items-center justify-between gap-x-2 rounded-lg border border-transparent bg-glass-fill px-2.5 py-1 sm:flex-col sm:flex-nowrap sm:items-start sm:justify-start sm:gap-2 sm:py-2.5 hover:bg-surface-raised aria-[current=true]:border-brand-default aria-[current=true]:bg-surface-raised"
                  >
                    <span className="text-2xl sm:text-3xl">{counts[s]}</span>
                    <StatusBadge status={badgeStatus(s)} label={stateLabels[s]} />
                    {state === s && <span className="text-xs font-medium">Filter applied</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </GlassPanel>
        </section>

        <section aria-labelledby="list-heading" className="relative -mt-5 rounded-t-xl bg-surface-raised">
          <h2 id="list-heading" className="sr-only">
            Biomarker list
          </h2>
          <form action="/biomarkers" method="get" className="flex flex-wrap items-center gap-3 p-4">
            {category && <input type="hidden" name="category" value={category} />}
            <label htmlFor="state" className="text-sm font-semibold">
              State
            </label>
            {/* The key resets the choice when a link changes the state. */}
            <select key={state ?? "all"} id="state" name="state" defaultValue={state ?? ""} className={fieldClass}>
              <option value="">All states</option>
              {statePriority.map((s) => (
                <option key={s} value={s}>
                  {stateLabels[s]}
                </option>
              ))}
            </select>
            <Button type="submit">Apply filters</Button>
            {filtered && (
              <Link href="/biomarkers" className={`${linkClass} text-sm`}>
                Clear filters
              </Link>
            )}
            <p role="status" className="text-sm text-fg-muted sm:ml-auto">
              Showing {rows.length} of {allRows.length} biomarkers
            </p>
          </form>

          <Table<BiomarkerRow>
            flush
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
      </div>
    </GlassPanel>
  );
}

function LatestDate({ row }: { row: BiomarkerRow }) {
  if (!row.latest) return <span className="text-fg-muted">Never measured</span>;
  const stale = row.state === "no_recent_data";
  return (
    <span className="flex min-w-44 flex-col">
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
      <span className="flex items-center gap-3">
        <CategoryIcon category={r.biomarker.category} />
        <span className="flex flex-col">
          <Link href={`/biomarkers/${r.biomarker.id}`} className={linkClass}>
            {r.biomarker.name}
          </Link>
          {r.biomarker.shortName !== r.biomarker.name && (
            <span className="text-xs font-regular text-fg-muted">{r.biomarker.shortName}</span>
          )}
        </span>
      </span>
    ),
  },
  { key: "category", header: "Category", cell: (r) => categoryLabels[r.biomarker.category] },
  {
    key: "value",
    header: "Latest result",
    cell: (r) =>
      r.latest ? (
        <>
          <Value value={r.latest.value} unit={r.biomarker.unit} unitSpoken={r.biomarker.unitSpoken} />
          <EditedMark result={r.latest} unit={r.biomarker.unit} unitSpoken={r.biomarker.unitSpoken} editor={person.displayName} />
        </>
      ) : (
        <span className="text-fg-muted">No results yet</span>
      ),
  },
  { key: "state", header: "State", cell: (r) => <StatusBadge status={badgeStatus(r.state)} label={stateLabels[r.state]} /> },
  { key: "trend", header: "Trend", cell: (r) => <TrendText trend={r.trend} /> },
  { key: "date", header: "Date and source", cell: (r) => <LatestDate row={r} /> },
];
