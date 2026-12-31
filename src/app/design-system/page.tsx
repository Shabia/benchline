import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  Button,
  Card,
  CategoryIcon,
  Dropdown,
  TextBox,
  ContributionBar,
  EditedMark,
  EmptyState,
  GlassPanel,
  HelixArt,
  HelixMark,
  RangeBar,
  StatusBadge,
  Stepper,
  Switch,
  Table,
  TrendChart,
  TrendText,
  Value,
  type BiomarkerStatus,
  type SourceStatus,
  type TableColumn,
} from "@ds/components";
import { ArrowUpIcon } from "@ds/components/icons";
import tokens from "@ds/tokens/tokens.json";
import { AppHeader } from "@/components/AppHeader";
import {
  badgeStatus,
  categoryLabels,
  decimalsFor,
  resolveRange,
  resultsFor,
  sortByPriority,
  stateLabels,
  statePriority,
  toRows,
  valueState,
  type BiomarkerRow,
} from "@/lib/biomarkers";
import { formatContrast } from "@/lib/contrast";
import { formatDate, formatRange, formatYears } from "@/lib/format";
import type { Category } from "@/lib/types";
import { biomarkers } from "@/mocks/biomarkers";
import { person } from "@/mocks/person";
import { measurements } from "@/mocks/results";
import { colourCount, colourGroups, colourRules, contrastChecks, type Colour, type ContrastCheck } from "./foundations";
import { DialogExample, ToastExamples } from "./Interactive";

export const metadata: Metadata = { title: "Design system" };

// Typed by the token file, so adding a size or shape there without showing it here fails the type check.
const typeSamples: Record<keyof typeof tokens.font.size, { className: string; use: string; sample: string }> = {
  display: { className: "text-display", use: "Page headline", sample: "Your biomarkers" },
  "3xl": { className: "text-3xl", use: "Large counts", sample: "18 biomarkers" },
  "2xl": { className: "text-2xl font-semibold", use: "Product name", sample: "Optimal" },
  xl: { className: "font-serif text-xl", use: "The line under a headline", sample: "Estimated from 9 blood markers" },
  lg: { className: "text-lg font-semibold", use: "Dialog title", sample: "Edit this result?" },
  base: { className: "text-base", use: "Main text", sample: "Glycated haemoglobin shows your average blood sugar" },
  sm: { className: "text-sm", use: "Tables and details", sample: "Calculated on 3 Dec 2026" },
  xs: { className: "font-mono text-xs font-medium", use: "Table headings and small labels", sample: "Latest result" },
};
const typeOrder = Object.keys(typeSamples) as (keyof typeof typeSamples)[];

const corners: Record<keyof typeof tokens.radius, { className: string; use: string }> = {
  sm: { className: "rounded-sm", use: "Not used yet" },
  md: { className: "rounded-md", use: "Small drawings" },
  lg: { className: "rounded-lg", use: "Cards" },
  xl: { className: "rounded-xl", use: "Glass cards" },
  "2xl": { className: "rounded-2xl", use: "The glass window" },
  full: { className: "rounded-full", use: "Buttons and badges" },
};
const shadows: Record<keyof typeof tokens.shadow, { className: string; use: string }> = {
  raised: { className: "shadow-raised", use: "Cards" },
  overlay: { className: "shadow-overlay", use: "Dialogs and toasts" },
  glass: { className: "shadow-glass", use: "Glass" },
};

const linkClass = "inline-flex min-h-6 items-center text-fg-primary underline underline-offset-2 hover:text-brand-dark";

const sourceStates: SourceStatus[] = ["synced", "stale", "failed"];
const allRows = toRows(biomarkers, measurements, person.sex);
const rowFor = (id: string) => allRows.find((r) => r.biomarker.id === id)!;
/** One example of each state that the demo data has, most attention first. */
const tableRows = statePriority.flatMap((s) => sortByPriority(allRows).find((r) => r.state === s && r.latest) ?? []);

// LDL cholesterol has a trend, a result outside its range and an edited value.
const { biomarker: ldl, latest: ldlLatest, trend: ldlTrend } = rowFor("ldl");
const ldlResults = resultsFor("ldl", measurements);
const ldlReference = resolveRange(ldl.referenceRange, person.sex)!;
const ldlOptimal = resolveRange(ldl.optimalRange, person.sex);
const ldlDecimals = decimalsFor([ldlReference, ldlOptimal], ldlResults);
const ldlUnits = { unit: ldl.unit, unitSpoken: ldl.unitSpoken, decimals: ldlDecimals };
const isOutside = (value: number) => ["above_range", "below_range"].includes(valueState(ldl, value, person.sex));

const bars = [
  { name: "Example marker A", years: -2.7 },
  { name: "Example marker B", years: 1.2 },
];

const biomarkerColumns: TableColumn<BiomarkerRow>[] = [
  { key: "name", header: "Biomarker", isRowHeader: true, cell: ({ biomarker: b }) => <Link href={`/biomarkers/${b.id}`} className={linkClass}>{b.shortName}</Link> },
  {
    key: "value",
    header: "Latest result",
    cell: ({ biomarker: b, latest }) => latest && <Value value={latest.value} unit={b.unit} unitSpoken={b.unitSpoken} />,
  },
  { key: "state", header: "State", cell: (r) => <StatusBadge status={badgeStatus(r.state)} label={stateLabels[r.state]} /> },
  {
    key: "date",
    header: "Date",
    cell: ({ latest }) => latest && <span className="whitespace-nowrap">{formatDate(latest.takenAt)}</span>,
  },
];

const contrastColumns: TableColumn<ContrastCheck>[] = [
  {
    key: "use",
    header: "Used for",
    isRowHeader: true,
    cell: (c) => (
      <>
        {c.use}
        <span className="block font-regular text-fg-muted">Needs {formatContrast(c.needs)}</span>
      </>
    ),
  },
  { key: "light", header: "Light", cell: (c) => <Contrast ratio={c.light} needs={c.needs} /> },
  { key: "dark", header: "Dark", cell: (c) => <Contrast ratio={c.dark} needs={c.needs} /> },
];

const steps = (second: "current" | "error") => [
  { id: "upload", label: "Upload or enter", state: "complete" as const },
  { id: "match", label: "Match to biomarkers", state: second },
  { id: "review", label: "Review", state: "upcoming" as const },
  { id: "confirm", label: "Confirm", state: "upcoming" as const },
];

export default function DesignSystemPage() {
  return (
    <>
      <AppHeader person={person} />
      <main id="main" className="mx-auto flex w-full max-w-7xl flex-col gap-16 px-6 pt-8 pb-16 lg:px-10">
        <h1 className="text-display font-regular">Optimal design system</h1>

        <Part title="Foundations" note="The colours, type and shapes that everything else is made from.">
          <Section title="Colour rules" note={`Optimal uses ${colourCount} colours. The build stops if a new one looks like another, isn't used, or skips this list. Each has a light and a dark value, so one set of components works in both themes. Use the switch at the top to see the other one.`}>
            <ol className="flex max-w-3xl list-decimal flex-col gap-1 pl-5">
              {colourRules.map((rule) => (
                <li key={rule}>{rule}</li>
              ))}
            </ol>
          </Section>

          {colourGroups.map((group) => (
            <Section key={group.title} title={group.title} note={group.note}>
              <ul className={`grid grid-cols-2 gap-x-4 gap-y-6 ${group.colours.length === 6 ? "sm:grid-cols-3" : "sm:grid-cols-4"}`}>
                {group.colours.map((c) => (
                  <Swatch key={c.name} colour={c} />
                ))}
              </ul>
            </Section>
          ))}

          <Section
            title="Contrast"
            note="The lowest contrast for each use, in each theme, worked out from the colours above. Text on glass isn't listed, because it depends on the artwork behind it."
          >
            <Table
              className="max-w-3xl"
              caption="Contrast of each colour pair"
              captionHidden
              columns={contrastColumns}
              rows={contrastChecks}
              rowKey={(c) => c.use}
            />
          </Section>

          <div className="grid gap-x-8 gap-y-12 lg:grid-cols-2">
            <Section title="Type">
              <dl className="flex flex-col gap-4">
                {typeOrder.map((size) => (
                  <div key={size} className="flex flex-col-reverse">
                    <dt className="text-xs text-fg-muted">{typeSamples[size].use}</dt>
                    <dd className={typeSamples[size].className}>{typeSamples[size].sample}</dd>
                  </div>
                ))}
              </dl>
            </Section>

            <Section title="Corners and shadows">
              <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {Object.entries(corners).map(([key, { className, use }]) => (
                  <li key={key} className="flex flex-col gap-2 text-sm">
                    <span className={`h-16 border border-line-default bg-surface-raised ${className}`} />
                    {use}
                  </li>
                ))}
                {Object.entries(shadows).map(([key, { className, use }]) => (
                  <li key={key} className="flex flex-col gap-2 text-sm">
                    <span className={`h-16 rounded-lg bg-surface-raised ${className}`} />
                    Shadow: {use.toLowerCase()}
                  </li>
                ))}
              </ul>
            </Section>
          </div>
        </Part>

        <Part title="Standard components" note="Common parts from shadcn/ui, in Optimal's look.">
          <div className="grid gap-x-8 gap-y-12 lg:grid-cols-2">
            <Section title="Buttons">
              <Row>
                <Button>Add results</Button>
                <Button variant="secondary">Export data</Button>
                <Button variant="ghost">See how this is calculated</Button>
                <Button variant="danger">Revoke access</Button>
              </Row>
              <Row>
                <Button icon={<ArrowUpIcon />}>Upload lab report</Button>
                <Button loading>Saving results</Button>
                <Button disabled>Save edit</Button>
                <Button variant="secondary" size="sm">
                  Clear filters
                </Button>
              </Row>
            </Section>

            <Section title="Cards">
              <Card
                headingLevel={4}
                title="Biological age estimate"
                description="Calculated on 3 Dec 2026 from 9 blood markers"
                actions={
                  <Button variant="ghost" size="sm">
                    See what drove it
                  </Button>
                }
              >
                <p className="text-sm text-fg-primary">48.6 (range 46 to 51). For interest, not a diagnosis.</p>
              </Card>
            </Section>

            <Section title="Dialogs">
              <Row>
                <DialogExample />
              </Row>
            </Section>

            <Section title="Empty states">
              <Card>
                <EmptyState
                  title="No biomarkers match these filters"
                  description="Try another category or clear the state filter."
                  action={<Button variant="secondary">Clear filters</Button>}
                />
              </Card>
            </Section>

            <Section title="Fields">
              <Dropdown
                label="State"
                options={[{ value: "", label: "All states" }, ...statePriority.map((s) => ({ value: s, label: stateLabels[s] }))]}
              />
              <TextBox label="Reason for edit" hint="Saved with the original value." required />
              <TextBox label="Reason for sharing" error="Add a reason, so the change can be explained later." required />
            </Section>

            <Section title="Switches">
              <Switch label="Example setting" defaultChecked />
              <Switch label="Another example" />
            </Section>

            <Section title="Messages">
              <Row>
                <ToastExamples />
              </Row>
            </Section>
          </div>

          <Section title="Tables">
            <Table
              caption="Example biomarkers"
              columns={biomarkerColumns}
              rows={tableRows}
              rowKey={(r) => r.biomarker.id}
            />
          </Section>
        </Part>

        <Part title="Optimal components" note="Our own designs, for things shadcn/ui doesn't have.">
          <div className="grid gap-x-8 gap-y-12 lg:grid-cols-2">
            <Section title="States">
              <Labelled label="Biomarkers">
                <Row>
                  {statePriority.map((s: BiomarkerStatus) => (
                    <StatusBadge key={s} status={s} />
                  ))}
                </Row>
              </Labelled>
              <Labelled label="Sources">
                <Row>
                  {sourceStates.map((s) => (
                    <StatusBadge key={s} status={s} />
                  ))}
                </Row>
              </Labelled>
            </Section>

            <Section title="Steps">
              <Stepper label="Example of steps in progress" steps={steps("current")} />
              <Stepper label="Example of a step with a problem" steps={steps("error")} />
            </Section>

            <Section title="Results and trends">
              <Labelled label="Result, edited by hand">
                {ldlLatest && (
                  <div>
                    <Value value={ldlLatest.value} {...ldlUnits} /> on {formatDate(ldlLatest.takenAt)}
                    <EditedMark result={ldlLatest} unit={ldl.unit} unitSpoken={ldl.unitSpoken} editor={person.displayName} />
                  </div>
                )}
              </Labelled>
              <Labelled label="Trend">
                <TrendText trend={ldlTrend} />
              </Labelled>
            </Section>

            <Section title="Contribution bars">
              <Card>
                <dl className="flex flex-col gap-3 text-sm">
                  {bars.map(({ name, years }) => (
                    <div key={name}>
                      <dt className="font-medium">{name}</dt>
                      <dd>
                        {years > 0 ? "Adds" : "Subtracts"} {formatYears(Math.abs(years))}
                        <ContributionBar years={years} max={2.7} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </Card>
            </Section>

            <Section title="Range bar">
              <Card>
                {ldlLatest && (
                  <p className="mb-4 text-sm">
                    LDL cholesterol was <Value value={ldlLatest.value} {...ldlUnits} /> on {formatDate(ldlLatest.takenAt)}. Reference range{" "}
                    {formatRange(ldlReference, ldlDecimals)}
                    {ldlOptimal && `, optimal range ${formatRange(ldlOptimal, ldlDecimals)}`}.
                  </p>
                )}
                <RangeBar
                  value={ldlLatest?.value}
                  unit={ldl.unit}
                  reference={ldlReference}
                  optimal={ldlOptimal}
                  outside={ldlLatest ? isOutside(ldlLatest.value) : false}
                  decimals={ldlDecimals}
                />
              </Card>
            </Section>

            <Section title="Trend chart">
              <Card>
                <p className="mb-4 text-sm">
                  LDL cholesterol:{" "}
                  {[...ldlResults].reverse().map((m, i) => (
                    <span key={m.id}>
                      {i > 0 && ", then "}
                      <Value value={m.value} {...ldlUnits} /> on {formatDate(m.takenAt)}
                    </span>
                  ))}
                  .
                </p>
                <TrendChart
                  points={[...ldlResults].reverse().map((m) => ({
                    id: m.id,
                    value: m.value,
                    takenAt: m.takenAt,
                    outside: isOutside(m.value),
                    edited: m.originalValue !== undefined,
                  }))}
                  unit={ldl.unit}
                  reference={ldlReference}
                  optimal={ldlOptimal}
                  decimals={ldlDecimals}
                />
              </Card>
            </Section>
          </div>

          <Section title="Glass and artwork">
            <div className="relative overflow-hidden rounded-xl p-6 sm:p-10">
              <HelixArt variant="band" />
              <div className="relative grid gap-6 lg:grid-cols-2">
                <GlassPanel>
                  <p className="rounded-xl bg-surface-raised p-4">Glass window. One on each page, with results on a solid card inside it.</p>
                </GlassPanel>
                <GlassPanel variant="card">
                  <p className="p-4">Glass card. Sits on artwork inside the window, and holds only a few words.</p>
                </GlassPanel>
              </div>
            </div>
          </Section>

          <Section title="Product mark and category drawings">
            <HelixMark />
            <ul className="grid gap-3 sm:grid-cols-2">
              {(Object.keys(categoryLabels) as Category[]).map((c) => (
                <li key={c} className="flex items-center gap-3 text-sm">
                  <CategoryIcon category={c} />
                  {categoryLabels[c]}
                </li>
              ))}
            </ul>
          </Section>
        </Part>
      </main>
    </>
  );
}

function Contrast({ ratio, needs }: { ratio: number; needs: number }) {
  return (
    <>
      {formatContrast(ratio)}
      {ratio < needs && <strong className="block font-semibold text-status-danger-fg">Too low</strong>}
    </>
  );
}

function Part({ title, note, children }: { title: string; note: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-12 border-t border-line-default pt-8">
      <div>
        <h2 className="text-3xl">{title}</h2>
        <p>{note}</p>
      </div>
      {children}
    </section>
  );
}

function Section({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <section className="flex min-w-0 flex-col gap-4">
      <div>
        <h3 className="text-xl font-medium">{title}</h3>
        {note && <p className="max-w-3xl text-sm text-fg-primary">{note}</p>}
      </div>
      {children}
    </section>
  );
}

const Row = ({ children }: { children: ReactNode }) => <div className="flex flex-wrap items-center gap-3">{children}</div>;

function Labelled({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <h4 className="text-sm font-medium">{label}</h4>
      {children}
    </div>
  );
}

/** The colour is an SVG fill that points to the palette, so there is no inline style and it changes with the theme. */
function Swatch({ colour: { name, swatch, light, dark, jobs } }: { colour: Colour }) {
  return (
    <li className="min-w-0 text-sm">
      <svg aria-hidden="true" className="mb-2 h-20 w-full rounded-lg border border-line-default">
        <rect width="100%" height="100%" fill={swatch} />
      </svg>
      <h4 className="text-base font-medium">{name}</h4>
      <p className="mb-1 font-mono text-xs text-fg-muted">
        {light === dark ? light : `${light} light, ${dark} dark`}
      </p>
      <ul className="flex flex-col gap-1">
        {jobs.map((job) => (
          <li key={job}>{job}</li>
        ))}
      </ul>
    </li>
  );
}
