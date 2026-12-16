import type { Status } from "@ds/components";
import type { Instrument, InstrumentState, Site } from "./types";
import { daysUntil } from "./format";

/** Display priority from object-model.md: most urgent first. */
export const statePriority: InstrumentState[] = ["error", "offline", "needs_calibration", "running", "idle"];

/** Exact UI labels from object-model.md. */
export const stateLabels: Record<InstrumentState, string> = {
  idle: "Idle",
  running: "Running",
  needs_calibration: "Needs calibration",
  error: "Error",
  offline: "Offline",
};

/** Maps object-model state codes to StatusBadge statuses. */
export const badgeStatus: Record<InstrumentState, Status> = {
  idle: "idle",
  running: "running",
  needs_calibration: "calibration",
  error: "error",
  offline: "offline",
};

export const typeLabels: Record<Instrument["type"], string> = {
  sequencer: "Sequencer",
  liquid_handler: "Liquid handler",
};

export const CALIBRATION_WARNING_DAYS = 7;

/** An instrument at an offline site is Offline, whatever it last reported (object-model.md, Site). */
export function effectiveState(instrument: Instrument, site: Site): InstrumentState {
  return site.connectivity === "offline" ? "offline" : instrument.state;
}

export function isCalibrationDueSoon(instrument: Instrument, state: InstrumentState): boolean {
  if (state !== "idle") return false;
  const days = daysUntil(instrument.calibrationDueAt);
  return days >= 0 && days <= CALIBRATION_WARNING_DAYS;
}

export interface InstrumentRow {
  instrument: Instrument;
  site: Site;
  state: InstrumentState;
}

export function toRows(instruments: Instrument[], sites: Site[]): InstrumentRow[] {
  const byId = new Map(sites.map((s) => [s.id, s]));
  return instruments.map((instrument) => {
    const site = byId.get(instrument.siteId)!;
    return { instrument, site, state: effectiveState(instrument, site) };
  });
}

export function sortByPriority(rows: InstrumentRow[]): InstrumentRow[] {
  return [...rows].sort(
    (a, b) =>
      statePriority.indexOf(a.state) - statePriority.indexOf(b.state) ||
      a.instrument.name.localeCompare(b.instrument.name, "en-GB", { numeric: true }),
  );
}

export function countByState(rows: InstrumentRow[]): Record<InstrumentState, number> {
  const counts = Object.fromEntries(statePriority.map((s) => [s, 0])) as Record<InstrumentState, number>;
  for (const r of rows) counts[r.state] += 1;
  return counts;
}

export function isInstrumentState(value: unknown): value is InstrumentState {
  return typeof value === "string" && (statePriority as string[]).includes(value);
}
