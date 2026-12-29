import Link from "next/link";
import { Card, EmptyState, GlassPanel, HelixArt, StatusBadge, Table, type TableColumn } from "@ds/components";
import { AppHeader } from "@/components/AppHeader";
import { ContributionBar } from "@/components/ContributionBar";
import { EditedMark } from "@/components/EditedMark";
import { Value } from "@/components/Value";
import { estimateBiologicalAge, MAX_INPUT_AGE_DAYS, MIN_INPUTS } from "@/lib/biological-age";
import { badgeStatus, stateLabels, toRows, type BiomarkerRow } from "@/lib/biomarkers";
import { formatDate, formatList, formatNumber, formatRelative, formatYears, inSentence } from "@/lib/format";
import type { BiologicalAgeEstimate, Driver, EstimateEvent, Measurement } from "@/lib/types";
import { biologicalAgeModel } from "@/mocks/biological-age-model";
import { biomarkers } from "@/mocks/biomarkers";
import { DEMO_NOW } from "@/mocks/clock";
import { estimateEvents } from "@/mocks/estimates";
import { person } from "@/mocks/person";
import { Method } from "./Method";

type Available = Extract<BiologicalAgeEstimate, { state: "available" }>;
type PastEstimate = Available & EstimateEvent & { previous?: Available & EstimateEvent };

const linkClass = "inline-flex min-h-6 items-center text-fg-link underline underline-offset-2 hover:text-brand-hover";
const total = biologicalAgeModel.inputs.length;
const inputBiomarkers = biologicalAgeModel.inputs.map((i) => biomarkers.find((b) => b.id === i.biomarkerId)!);
const shortNameOf = (id: string) => inputBiomarkers.find((b) => b.id === id)!.shortName;
const formatInterval = ({ interval }: Available) => `${Math.round(interval.low)} to ${Math.round(interval.high)}`;

/** Every estimate that had enough data, newest first, each with the one before it. */
function pastEstimates(measurements: Measurement[]): PastEstimate[] {
  const available = estimateEvents.flatMap((event) => {
    const estimate = estimateBiologicalAge(biologicalAgeModel, measurements, new Date(event.calculatedAt));
    return estimate.state === "available" ? [{ ...event, ...estimate }] : [];
  });
  return available.map((e, i) => ({ ...e, previous: available[i + 1] }));
}

export function BiologicalAgeView({ measurements, isExample }: { measurements: Measurement[]; isExample?: boolean }) {
  const history = pastEstimates(measurements);
  // Results age between calculations, so today's inputs decide whether there is still enough data.
  const today = estimateBiologicalAge(biologicalAgeModel, measurements, DEMO_NOW);
  const latest = today.state === "available" ? history[0] : undefined;
  const inputs = latest ?? today;

  return (
    <div className="relative flex-1 overflow-clip">
      {/* Starts lower on small screens, where the headline wraps, so the ribbons never run behind text. */}
      <HelixArt variant="backdrop" className={latest ? "top-116 sm:top-72" : "top-156 sm:top-88"} />
      <AppHeader person={person} current="biological-age" isSubpage={isExample} />
      <main id="main" className="relative mx-auto w-full max-w-7xl px-3 pt-8 pb-12 sm:px-6">
        <div className="flex flex-col items-center gap-4 px-3 pb-16 text-center">
          {isExample && (
            <p className="text-sm">
              Example with fewer results, to show this page without enough data.{" "}
              <Link href="/biological-age" className={linkClass}>
                View the full estimate
              </Link>
            </p>
          )}
          {latest ? (
            <>
              <h1 className="max-w-4xl text-display font-regular text-balance">
                Your biological age estimate is {formatNumber(latest.value, 1)}{" "}
                <span className="whitespace-nowrap">(range {formatInterval(latest)})</span>
              </h1>
              <p className="font-serif text-xl">
                Estimated from {latest.inputsUsed.length} blood markers. For interest, not a diagnosis.
              </p>
              <p className="text-sm">Calculated on {formatDate(latest.calculatedAt)}</p>
            </>
          ) : (
            <>
              <h1 className="max-w-4xl text-display font-regular text-balance">Not enough data to estimate your biological age</h1>
              <p className="max-w-2xl font-serif text-xl text-balance">
                We need at least {MIN_INPUTS} of the {total} markers to estimate your biological age. You have {today.inputsUsed.length}.{" "}
                Add recent results for any {MIN_INPUTS - today.inputsUsed.length} of these to get an estimate:{" "}
                {formatList(today.inputsMissing.map((id) => inSentence(shortNameOf(id))))}.
              </p>
            </>
          )}
        </div>

        <GlassPanel className="flex flex-col gap-3">
          {latest && <Drivers estimate={latest} />}
          <Inputs estimate={inputs} measurements={measurements} />
          <History estimates={history} />
          <Method />
        </GlassPanel>
      </main>
    </div>
  );
}

const effect = (years: number) => {
  if (Math.abs(years) < 0.05) return "Less than 0.1 years";
  return `${years > 0 ? "Adds" : "Subtracts"} ${formatYears(Math.abs(years))}`;
};

function Drivers({ estimate }: { estimate: Available }) {
  const { drivers } = estimate;
  const max = Math.abs(drivers[0].years);
  const average = biologicalAgeModel.populationAverage;
  const up = drivers.find((d) => d.years >= 0.05);
  const down = drivers.find((d) => d.years <= -0.05);
  const columns: TableColumn<Driver>[] = [
    {
      key: "name",
      header: "Biomarker",
      isRowHeader: true,
      className: "w-2/5 sm:w-1/3",
      cell: (d) => (
        <Link href={`/biomarkers/${d.biomarkerId}`} className={linkClass}>
          {shortNameOf(d.biomarkerId)}
        </Link>
      ),
    },
    {
      key: "effect",
      header: "Effect on the estimate",
      cell: (d) => (
        <span className="flex flex-col gap-x-6 sm:flex-row sm:items-center">
          <span className="shrink-0 sm:w-40">{effect(d.years)}</span>
          <ContributionBar years={d.years} max={max} />
        </span>
      ),
    },
  ];
  return (
    <Card title="What drove it">
      <div className="flex max-w-3xl flex-col gap-2 pb-3">
        <p>
          {down && `${shortNameOf(down.biomarkerId)} pulled the estimate down most (${formatYears(-down.years)}). `}
          {up && `${shortNameOf(up.biomarkerId)} pulled it up most (${formatYears(up.years)}).`}
        </p>
        <p className="text-sm text-fg-secondary">
          Your biomarkers look most like those of a typical {Math.round(estimate.value)}-year-old in the reference population. That
          population averages {average}, so each marker adds to or subtracts from {average}.
        </p>
      </div>
      <Table
        flush
        caption="Effect of each biomarker on the estimate, largest first"
        captionHidden
        columns={columns}
        rows={drivers}
        rowKey={(d) => d.biomarkerId}
      />
      <p className="mt-3 text-xs text-fg-muted">
        Bars to the left subtract years, bars to the right add them. Years are rounded, so they may not add up exactly.
      </p>
    </Card>
  );
}

function Inputs({ estimate, measurements }: { estimate: BiologicalAgeEstimate; measurements: Measurement[] }) {
  const missing = new Set(estimate.inputsMissing);
  const usedResults = measurements.filter((m) => estimate.inputsUsed.includes(m.id));
  // The result shown is the one the estimate used, or the latest one when it was not used.
  const rows = toRows(inputBiomarkers, measurements, person.sex)
    .map((r) => ({ ...r, latest: usedResults.find((m) => m.biomarkerId === r.biomarker.id) ?? r.latest }))
    .sort((a, b) => Number(missing.has(b.biomarker.id)) - Number(missing.has(a.biomarker.id)));

  const columns: TableColumn<BiomarkerRow>[] = [
    {
      key: "name",
      header: "Biomarker",
      isRowHeader: true,
      cell: ({ biomarker: b }) => (
        <span className="flex flex-col">
          <Link href={`/biomarkers/${b.id}`} className={linkClass}>
            {b.name}
          </Link>
          {b.shortName !== b.name && <span className="text-xs font-regular text-fg-muted">{b.shortName}</span>}
        </span>
      ),
    },
    {
      key: "use",
      header: "In the estimate",
      cell: ({ biomarker, latest }) => {
        if (!missing.has(biomarker.id)) return "Used";
        return <span className="font-semibold">{latest ? `Not used, older than ${MAX_INPUT_AGE_DAYS} days` : "Missing"}</span>;
      },
    },
    {
      key: "value",
      header: "Result",
      cell: ({ biomarker: b, latest }) =>
        latest ? (
          <>
            <Value value={latest.value} unit={b.unit} unitSpoken={b.unitSpoken} />
            <EditedMark result={latest} unit={b.unit} unitSpoken={b.unitSpoken} editor={person.displayName} />
          </>
        ) : (
          <span className="text-fg-muted">No results yet</span>
        ),
    },
    {
      key: "date",
      header: "Date",
      cell: ({ biomarker, latest }) =>
        latest ? (
          <time dateTime={latest.takenAt} className="whitespace-nowrap">
            {missing.has(biomarker.id) ? `${formatRelative(latest.takenAt)} (${formatDate(latest.takenAt)})` : formatDate(latest.takenAt)}
          </time>
        ) : (
          <span className="text-fg-muted">Never measured</span>
        ),
    },
    { key: "state", header: "State", cell: ({ state }) => <StatusBadge status={badgeStatus(state)} label={stateLabels[state]} /> },
  ];

  return (
    <Card title={missing.size > 0 ? "Inputs used and missing" : "Inputs used"} className="min-w-0">
      <p className="max-w-3xl pb-3">
        {estimate.inputsUsed.length} of {total} biomarkers {estimate.state === "available" ? "were used" : "have a recent result"}. A result
        counts for {MAX_INPUT_AGE_DAYS} days.
        {missing.size > 0 && estimate.state === "available" && " Adding the missing ones would make the range narrower."}
      </p>
      <Table flush caption="Inputs to the estimate" captionHidden columns={columns} rows={rows} rowKey={(r) => r.biomarker.id} />
    </Card>
  );
}

/** Difference between the two numbers people see, so it never disagrees with them. */
const changeOf = (e: PastEstimate) => (e.previous ? Math.round((e.value - e.previous.value) * 10) / 10 : undefined);

function History({ estimates }: { estimates: PastEstimate[] }) {
  const [latest] = estimates;
  const change = latest && changeOf(latest);
  const previous = latest?.previous;
  const overlap = previous && latest.interval.low <= previous.interval.high && previous.interval.low <= latest.interval.high;

  const columns: TableColumn<PastEstimate>[] = [
    {
      key: "date",
      header: "Date",
      isRowHeader: true,
      cell: (e) => (
        <span className="flex flex-col">
          <time dateTime={e.calculatedAt}>{formatDate(e.calculatedAt)}</time>
          <span className="text-xs font-regular text-fg-muted">
            {e.inputsUsed.length} of {total} inputs
            {e.inputsMissing.length > 0 && `, without ${formatList(e.inputsMissing.map((id) => inSentence(shortNameOf(id))))}`}
          </span>
        </span>
      ),
    },
    {
      key: "value",
      header: "Estimate",
      cell: (e) => (
        <span className="flex flex-col">
          {formatYears(e.value)}
          <span className="text-xs text-fg-muted">Range {formatInterval(e)}</span>
        </span>
      ),
    },
    { key: "change", header: "Change", cell: (e) => <Change years={changeOf(e)} /> },
  ];

  return (
    <Card title="Change over time" className="min-w-0">
      {previous && change !== undefined && (
        <p className="max-w-3xl pb-3">
          {change === 0
            ? `Your estimate is the same as on ${formatDate(previous.calculatedAt)}.`
            : `Your estimate went ${change > 0 ? "up" : "down"} by ${formatYears(Math.abs(change))} since ${formatDate(previous.calculatedAt)}.`}
          {change !== 0 && overlap && " The two ranges overlap, so a difference this size could be chance."}
        </p>
      )}
      <Table
        flush
        caption="Biological age estimates, newest first"
        captionHidden
        columns={columns}
        rows={estimates}
        rowKey={(e) => e.id}
        empty={<EmptyState title="No estimates yet" description={`The first one appears here once ${MIN_INPUTS} of the ${total} markers have a recent result.`} />}
      />
    </Card>
  );
}

function Change({ years }: { years?: number }) {
  if (years === undefined) return <span className="text-fg-muted">First</span>;
  if (years === 0) return "No change";
  return (
    <span>
      <span aria-hidden="true" className="mr-1 text-fg-muted">
        {years > 0 ? "↑" : "↓"}
      </span>
      {years > 0 ? "Up" : "Down"} {formatYears(Math.abs(years))}
    </span>
  );
}
