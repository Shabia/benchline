/** Types mirror knowledge-base/object-model.md. Do not add states here without updating it. */

export type SiteConnectivity = "online" | "offline";

export interface Site {
  id: string;
  name: string;
  city: string;
  timezone: string;
  connectivity: SiteConnectivity;
  lastSyncedAt: string;
}

export type InstrumentType = "sequencer" | "liquid_handler";

export type InstrumentState = "idle" | "running" | "needs_calibration" | "error" | "offline";

export interface InstrumentRunSummary {
  id: string;
  progress: number;
  sampleCount: number;
}

export interface Instrument {
  id: string;
  name: string;
  type: InstrumentType;
  siteId: string;
  /** Last state reported by the instrument. */
  state: InstrumentState;
  currentRun?: InstrumentRunSummary;
  lastCalibratedAt: string;
  calibrationDueAt: string;
  lastSeenAt: string;
  /** Proposed object-model addition (see docs/tickets/BL-1/diagram.md). */
  faultMessage?: string;
}

export type Role = "technician" | "scientist" | "lab_manager";

export interface User {
  id: string;
  name: string;
  role: Role;
  siteIds: string[];
}
