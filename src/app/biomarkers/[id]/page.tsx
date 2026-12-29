import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, EmptyState, GlassPanel, HelixArt, StatusBadge, Table, type TableColumn } from "@ds/components";
import { AppHeader } from "@/components/AppHeader";
import { EditedMark } from "@/components/EditedMark";
import { RangeBar } from "@/components/RangeBar";
import { TrendChart } from "@/components/TrendChart";
import { TrendText } from "@/components/TrendText";
import { Value } from "@/components/Value";
import { badgeStatus, decimalsFor, resolveRange, resultsFor, stateLabels, toRows, valueState } from "@/lib/biomarkers";
import { formatDate, formatRange, formatRelative } from "@/lib/format";
import type { Measurement, Source } from "@/lib/types";
import { biomarkers } from "@/mocks/biomarkers";
import { whyItMatters } from "@/mocks/explanations";
import { person } from "@/mocks/person";
import { measurements } from "@/mocks/results";
import { sources } from "@/mocks/sources";
import { ResultMessage, SourceMessage, TrendSummary } from "./messages";

const linkClass = "text-fg-link underline underline-offset-2 hover:text-brand-hover";
const biologicalAgeInputs = biomarkers.filter((b) => b.usedInBiologicalAge).length;

/** Every page is built ahead of time, so an unknown ID is a real 404 and not a streamed 200. */
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return biomarkers.map(({ id }) => ({ id }));
}

const titleOf = (b: { name: string; shortName: string }) => (b.shortName === b.name ? b.name : `${b.name} (${b.shortName})`);

export async function generateMetadata({ params }: PageProps<"/biomarkers/[id]">): Promise<Metadata> {
  const { id } = await params;
  const biomarker = biomarkers.find((b) => b.id === id);
  return { title: biomarker ? titleOf(biomarker) : "Biomarker not found" };
}

export default async function BiomarkerPage({ params }: PageProps<"/biomarkers/[id]">) {
  const { id } = await params;
  const biomarker = biomarkers.find((b) => b.id === id);
  if (!biomarker) notFound();

  const [{ state, trend, latest }] = toRows([biomarker], measurements, person.sex);
  const results = resultsFor(id, measurements);
  const reference = resolveRange(biomarker.referenceRange, person.sex)!;
  const optimal = resolveRange(biomarker.optimalRange, person.sex);
  const decimals = decimalsFor([reference, optimal], results);
  const units = { unit: biomarker.unit, unitSpoken: biomarker.unitSpoken, decimals };
  const stateOf = (m: Measurement) => valueState(biomarker, m.value, person.sex);
  const isOutside = (m: Measurement) => ["above_range", "below_range"].includes(stateOf(m));
  const sourceOf = (m: Measurement) => sources.find((s) => s.id === m.sourceId);
  const needsAttention = sources.filter((s) => s.syncState !== "synced" && results.some((m) => m.sourceId === s.id));

  const columns: TableColumn<Measurement>[] = [
    {
      key: "date",
      header: "Date",
      isRowHeader: true,
      cell: (m) => (
        <time dateTime={m.takenAt} className="whitespace-nowrap">
          {formatDate(m.takenAt)}
        </time>
      ),
    },
    {
      key: "value",
      header: "Result",
      cell: (m) => (
        <>
          <Value value={m.value} {...units} />
          <EditedMark result={m} unit={biomarker.unit} unitSpoken={biomarker.unitSpoken} editor={person.displayName} />
        </>
      ),
    },
    { key: "state", header: "State", cell: (m) => <StatusBadge status={badgeStatus(stateOf(m))} label={stateLabels[stateOf(m)]} /> },
    { key: "source", header: "Source", cell: (m) => <SourceCell source={sourceOf(m)} /> },
  ];

  return (
    <div className="relative flex-1 overflow-clip">
      <HelixArt variant="backdrop" className="top-72" />
      <AppHeader person={person} current="biomarkers" isSubpage />
      <main id="main" className="relative mx-auto w-full max-w-7xl px-3 pt-4 pb-12 sm:px-6">
        <nav aria-label="Breadcrumb" className="px-3 lg:px-4">
          <ol className="flex flex-wrap gap-x-2 text-sm">
            <li>
              <Link href="/biomarkers" className={linkClass}>
                Biomarkers
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">{biomarker.name}</li>
          </ol>
        </nav>

        <div className="flex flex-col items-center gap-4 px-3 pt-8 pb-16 text-center">
          <h1 className="max-w-4xl text-display font-regular text-balance">{titleOf(biomarker)}</h1>
          <StatusBadge status={badgeStatus(state)} label={stateLabels[state]} />
          {latest ? (
            <div>
              <p className="font-serif text-xl">
                {state === "no_recent_data" && "Last result "}
                <Value value={latest.value} {...units} />
                {state === "no_recent_data"
                  ? `, ${formatRelative(latest.takenAt)} (${formatDate(latest.takenAt)})`
                  : ` on ${formatDate(latest.takenAt)}`}
              </p>
              <EditedMark result={latest} unit={biomarker.unit} unitSpoken={biomarker.unitSpoken} editor={person.displayName} />
            </div>
          ) : (
            <p className="font-serif text-xl">No results yet</p>
          )}
        </div>

        <GlassPanel className="grid gap-3 lg:grid-cols-3">
          <div className="flex min-w-0 flex-col gap-3 lg:col-span-2">
            <Card title={latest ? "Where your result sits" : "Ranges for this biomarker"}>
              <div className="flex flex-col gap-4">
                <ResultMessage biomarker={biomarker} latest={latest} state={state} reference={reference} optimal={optimal} decimals={decimals} />
                <RangeBar
                  value={latest?.value}
                  unit={biomarker.unit}
                  reference={reference}
                  optimal={optimal}
                  outside={latest ? isOutside(latest) : false}
                  decimals={decimals}
                />
                <p className="text-sm text-fg-secondary">
                  {latest && (
                    <>
                      <Value value={latest.value} {...units} /> on {formatDate(latest.takenAt)}.{" "}
                    </>
                  )}
                  Reference range {formatRange(reference, decimals)} <Unit {...units} />.
                  {optimal && ` Optimal range ${formatRange(optimal, decimals)}.`}
                  {person.sex === "not_set" && "low" in biomarker.referenceRange === false && " Sex is not set, so this is the wider of two ranges."}
                </p>
              </div>
            </Card>

            <Card title="Trend" actions={results.length > 1 && <TrendText trend={trend} />}>
              {results.length > 1 ? (
                <div className="flex flex-col gap-4">
                  <TrendSummary biomarker={biomarker} results={results} state={state} decimals={decimals} />
                  <TrendChart
                    points={[...results].reverse().map((m) => ({
                      id: m.id,
                      value: m.value,
                      takenAt: m.takenAt,
                      outside: isOutside(m),
                      edited: m.originalValue !== undefined,
                    }))}
                    unit={biomarker.unit}
                    reference={reference}
                    optimal={optimal}
                    decimals={decimals}
                  />
                  <p className="text-sm">
                    <a href="#results" className={linkClass}>
                      See all results in a table
                    </a>
                  </p>
                </div>
              ) : (
                <EmptyState
                  title="No trend yet"
                  description={`A trend needs at least 2 results. ${biomarker.shortName} has ${results.length}.`}
                />
              )}
            </Card>
          </div>

          <Card title="About this biomarker" className="lg:self-start">
            <div className="flex flex-col gap-4 text-sm">
              <div>
                <h3 className="font-semibold">What this measures</h3>
                <p>{biomarker.description}</p>
              </div>
              <div>
                <h3 className="font-semibold">Why it matters</h3>
                <p>{whyItMatters[id]}</p>
              </div>
              <div>
                <h3 className="font-semibold">Biological age</h3>
                <p>
                  {biomarker.usedInBiologicalAge
                    ? `${biomarker.shortName} is one of the ${biologicalAgeInputs} biomarkers used to estimate biological age.`
                    : `${biomarker.shortName} is not used to estimate biological age.`}
                </p>
                <Link href="/biological-age" className={`${linkClass} inline-flex min-h-6 items-center`}>
                  View your biological age estimate
                </Link>
              </div>
              <div>
                <h3 className="font-semibold">When to retest</h3>
                <p>A result counts as recent for {biomarker.retestIntervalDays} days.</p>
              </div>
            </div>
          </Card>

          <Card id="results" title="All results" className="min-w-0 scroll-mt-4 lg:col-span-3">
            {needsAttention.map((s) => (
              <SourceMessage key={s.id} source={s} />
            ))}
            <Table
              flush
              caption={`All ${biomarker.shortName} results, newest first`}
              captionHidden
              columns={columns}
              rows={results}
              rowKey={(m) => m.id}
              empty={<EmptyState title="No results yet" description={`Results for ${biomarker.shortName} will appear here once they are added.`} />}
            />
            {results.length > 0 && (
              <p className="mt-3 text-xs text-fg-muted">Each state compares that result with the ranges shown above.</p>
            )}
          </Card>
        </GlassPanel>
      </main>
    </div>
  );
}

function Unit({ unit, unitSpoken }: { unit: string; unitSpoken: string }) {
  return (
    <>
      <span aria-hidden="true">{unit}</span>
      <span className="sr-only">{unitSpoken}</span>
    </>
  );
}

/** The state shows only when a source needs a caveat, so an up-to-date history stays quiet. */
function SourceCell({ source }: { source?: Source }) {
  if (!source) return null;
  return (
    <span className="flex min-w-44 flex-wrap items-center gap-x-3 gap-y-1">
      {source.name}
      {source.syncState !== "synced" && <StatusBadge status={source.syncState} />}
    </span>
  );
}
