import type { Instrument } from "@/lib/types";

/** 12 instruments across 3 sites, covering every state. Boston is offline. */
export const instruments: Instrument[] = [
  // Cambridge
  { id: "ins-001", name: "Sequencer Bay 1", type: "sequencer", siteId: "cambridge", state: "idle",
    lastCalibratedAt: "2026-11-22T10:00:00Z", calibrationDueAt: "2027-02-20T10:00:00Z", lastSeenAt: "2026-12-15T09:29:30Z" },
  { id: "ins-002", name: "Sequencer Bay 2", type: "sequencer", siteId: "cambridge", state: "running",
    currentRun: { id: "R-1042", progress: 48, sampleCount: 96 },
    lastCalibratedAt: "2026-10-30T10:00:00Z", calibrationDueAt: "2027-01-28T10:00:00Z", lastSeenAt: "2026-12-15T09:29:45Z" },
  { id: "ins-003", name: "Liquid handler 1", type: "liquid_handler", siteId: "cambridge", state: "idle",
    lastCalibratedAt: "2026-09-19T10:00:00Z", calibrationDueAt: "2026-12-18T10:00:00Z", lastSeenAt: "2026-12-15T09:28:10Z" },
  { id: "ins-004", name: "Liquid handler 2", type: "liquid_handler", siteId: "cambridge", state: "error",
    faultMessage: "Pipetting head pressure out of range",
    lastCalibratedAt: "2026-11-02T10:00:00Z", calibrationDueAt: "2027-01-31T10:00:00Z", lastSeenAt: "2026-12-15T09:12:00Z" },
  { id: "ins-005", name: "Sequencer Bay 3", type: "sequencer", siteId: "cambridge", state: "running",
    currentRun: { id: "R-1045", progress: 12, sampleCount: 48 },
    lastCalibratedAt: "2026-12-01T10:00:00Z", calibrationDueAt: "2027-03-01T10:00:00Z", lastSeenAt: "2026-12-15T09:29:50Z" },
  // Basel
  { id: "ins-006", name: "Sequencer 4", type: "sequencer", siteId: "basel", state: "needs_calibration",
    lastCalibratedAt: "2026-09-13T08:00:00Z", calibrationDueAt: "2026-12-12T08:00:00Z", lastSeenAt: "2026-12-15T09:27:00Z" },
  { id: "ins-007", name: "Liquid handler 3", type: "liquid_handler", siteId: "basel", state: "idle",
    lastCalibratedAt: "2026-11-10T08:00:00Z", calibrationDueAt: "2027-02-08T08:00:00Z", lastSeenAt: "2026-12-15T09:29:00Z" },
  { id: "ins-008", name: "Liquid handler 4", type: "liquid_handler", siteId: "basel", state: "offline",
    lastCalibratedAt: "2026-10-05T08:00:00Z", calibrationDueAt: "2027-01-03T08:00:00Z", lastSeenAt: "2026-12-15T09:02:00Z" },
  { id: "ins-009", name: "Sequencer 5", type: "sequencer", siteId: "basel", state: "running",
    currentRun: { id: "R-1039", progress: 87, sampleCount: 24 },
    lastCalibratedAt: "2026-11-28T08:00:00Z", calibrationDueAt: "2027-02-26T08:00:00Z", lastSeenAt: "2026-12-15T09:29:55Z" },
  // Boston (site offline: these are last known states)
  { id: "ins-010", name: "Sequencer 6", type: "sequencer", siteId: "boston", state: "running",
    currentRun: { id: "R-1031", progress: 63, sampleCount: 96 },
    lastCalibratedAt: "2026-11-15T14:00:00Z", calibrationDueAt: "2027-02-13T14:00:00Z", lastSeenAt: "2026-12-15T08:05:00Z" },
  { id: "ins-011", name: "Liquid handler 5", type: "liquid_handler", siteId: "boston", state: "idle",
    lastCalibratedAt: "2026-10-20T14:00:00Z", calibrationDueAt: "2027-01-18T14:00:00Z", lastSeenAt: "2026-12-15T08:05:00Z" },
  { id: "ins-012", name: "Liquid handler 6", type: "liquid_handler", siteId: "boston", state: "needs_calibration",
    lastCalibratedAt: "2026-09-01T14:00:00Z", calibrationDueAt: "2026-11-30T14:00:00Z", lastSeenAt: "2026-12-15T08:05:00Z" },
];
