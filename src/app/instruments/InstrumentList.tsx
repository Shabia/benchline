import Link from "next/link";
import { Button, Card, EmptyState, StatusBadge, Table, type TableColumn } from "@ds/components";
import { daysUntil, formatDate, formatDateTime, formatRelative, formatTime } from "@/lib/format";
import {
  badgeStatus,
  countByState,
  isCalibrationDueSoon,
  isInstrumentState,
  sortByPriority,
  stateLabels,
  statePriority,
  toRows,
  typeLabels,
  type InstrumentRow,
} from "@/lib/instruments";
import type { InstrumentState, Site } from "@/lib/types";
import { instruments } from "@/mocks/instruments";
import { sites } from "@/mocks/sites";

const linkClass = "text-fg-link underline underline-offset-2 hover:text-brand-hover";
const fieldClass =
  "h-10 rounded-md border border-line-input bg-surface-raised px-3 text-sm text-fg-primary";

function href(params: { site?: string; state?: InstrumentState }) {
  const q = new URLSearchParams();
  if (params.site) q.set("site", params.site);
  if (params.state) q.set("state", params.state);
  const s = q.toString();
  return s ? `/instruments?${s}` : "/instruments";
}

export async function InstrumentList({ searchParams }: { searchParams: PageProps<"/instruments">["searchParams"] }) {
  const params = await searchParams;
  const siteParam = typeof params.site === "string" ? params.site : undefined;
  const stateParam = typeof params.state === "string" ? params.state : undefined;

  const site = sites.find((s) => s.id === siteParam);
  const state = isInstrumentState(stateParam) ? stateParam : undefined;
  const filtered = Boolean(site || state);

  const allRows = toRows(instruments, sites);
  const siteRows = site ? allRows.filter((r) => r.site.id === site.id) : allRows;
  const rows = sortByPriority(state ? siteRows.filter((r) => r.state === state) : siteRows);
  const counts = countByState(siteRows);
  const offlineSites = (site ? [site] : sites).filter((s) => s.connectivity === "offline");

  return (
    <>
      <OfflineSites sites={offlineSites} />

      <Card
        title="Fleet health"
        description={`${siteRows.length} instruments ${site ? `at ${site.name}` : `across ${sites.length} sites`}. Select a state to filter the list.`}
      >
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {statePriority.map((s) => (
            <li key={s}>
              <Link
                href={href({ site: site?.id, state: s })}
                aria-current={state === s ? "true" : undefined}
                className="flex h-full flex-wrap items-center gap-x-3 gap-y-2 rounded-md sm:flex-col sm:flex-nowrap sm:items-start border border-line-default p-3 hover:border-line-strong hover:bg-surface-page aria-[current=true]:border-brand-default aria-[current=true]:bg-brand-subtle"
              >
                <span className="text-2xl font-semibold text-fg-primary">{counts[s]}</span>
                <StatusBadge status={badgeStatus[s]} label={stateLabels[s]} className="sm:self-start" />
                {state === s && <span className="text-xs font-medium text-fg-secondary">Filter applied</span>}
              </Link>
            </li>
          ))}
        </ul>
      </Card>

      <section aria-labelledby="list-heading" className="flex flex-col gap-4">
        <h2 id="list-heading" className="sr-only">
          Instrument list
        </h2>
        <form action="/instruments" method="get" className="flex flex-wrap items-end gap-3">
          <div className="flex flex-col gap-1">
            <label htmlFor="site" className="text-sm font-medium text-fg-primary">
              Site
            </label>
            <select id="site" name="site" defaultValue={site?.id ?? ""} className={fieldClass}>
              <option value="">All sites</option>
              {sites.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                  {s.connectivity === "offline" ? " (offline)" : ""}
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
            <Link href="/instruments" className={`${linkClass} self-center text-sm`}>
              Clear filters
            </Link>
          )}
          <p role="status" className="ml-auto self-center text-sm text-fg-muted">
            Showing {rows.length} of {allRows.length} instruments
          </p>
        </form>

        <Table<InstrumentRow>
          caption="Instruments, most urgent first"
          captionHidden
          columns={columns}
          rows={rows}
          rowKey={(r) => r.instrument.id}
          empty={
            <EmptyState
              title="No instruments match these filters"
              description="Try another site or clear the state filter."
              action={
                <Link href="/instruments" className={`${linkClass} text-sm font-medium`}>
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

function OfflineSites({ sites }: { sites: Site[] }) {
  if (sites.length === 0) return null;
  return (
    <Card aria-label="Offline sites">
      <ul className="flex flex-col gap-2">
        {sites.map((s) => (
          <li key={s.id} className="flex flex-wrap items-center gap-2 text-sm">
            <StatusBadge status="offline" />
            <span>
              <strong className="font-semibold">{s.name} is offline.</strong> Showing data from{" "}
              <time dateTime={s.lastSyncedAt} title={formatDateTime(s.lastSyncedAt, s.timezone)}>
                {formatTime(s.lastSyncedAt, s.timezone)} {s.name} time
              </time>
              . Instruments there cannot be used until it reconnects.
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function Details({ row }: { row: InstrumentRow }) {
  const { instrument: i, site, state } = row;
  const tz = site.timezone;

  if (state === "offline") {
    if (site.connectivity === "offline") {
      return (
        <span className="text-fg-secondary">
          Site offline. Last known: {stateLabels[i.state]}
          {i.currentRun && i.state === "running" ? ` (run ${i.currentRun.id})` : ""}
        </span>
      );
    }
    return <span className="text-fg-secondary">No signal since {formatTime(i.lastSeenAt, tz)} {site.name} time</span>;
  }
  if (state === "error") return <span className="text-fg-primary">{i.faultMessage ?? "Fault reported"}</span>;
  if (state === "running" && i.currentRun) {
    return (
      <span className="text-fg-primary">
        Run {i.currentRun.id}, {i.currentRun.progress}% complete
        <span className="text-fg-muted"> ({i.currentRun.sampleCount} samples)</span>
      </span>
    );
  }
  if (state === "needs_calibration") {
    return <span className="text-fg-primary">Calibration overdue since {formatDate(i.calibrationDueAt, tz)}</span>;
  }
  if (isCalibrationDueSoon(i, state)) {
    const days = daysUntil(i.calibrationDueAt);
    return (
      <span className="font-medium text-status-calibration-fg">
        Calibration due {days === 0 ? "today" : `in ${days} ${days === 1 ? "day" : "days"}`} ({formatDate(i.calibrationDueAt, tz)})
      </span>
    );
  }
  return <span className="text-fg-muted">Calibrated until {formatDate(i.calibrationDueAt, tz)}</span>;
}

const columns: TableColumn<InstrumentRow>[] = [
  {
    key: "name",
    header: "Instrument",
    isRowHeader: true,
    cell: (r) => (
      <Link href={`/instruments/${r.instrument.id}`} className={linkClass}>
        {r.instrument.name}
      </Link>
    ),
  },
  { key: "type", header: "Type", cell: (r) => typeLabels[r.instrument.type] },
  { key: "site", header: "Site", cell: (r) => r.site.name },
  { key: "state", header: "State", cell: (r) => <StatusBadge status={badgeStatus[r.state]} label={stateLabels[r.state]} /> },
  { key: "details", header: "Details", cell: (r) => <Details row={r} /> },
  {
    key: "updated",
    header: "Last updated",
    align: "end",
    cell: (r) => {
      const at = r.site.connectivity === "offline" ? r.site.lastSyncedAt : r.instrument.lastSeenAt;
      return (
        <time dateTime={at} title={`${formatDateTime(at, r.site.timezone)} ${r.site.name} time`} className="whitespace-nowrap text-fg-secondary">
          {formatRelative(at, r.site.timezone)}
        </time>
      );
    },
  },
];
