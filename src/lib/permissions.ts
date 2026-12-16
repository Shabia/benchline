import type { Role } from "./types";

/**
 * The permissions table from knowledge-base/object-model.md, in one place.
 * Components ask `can(role, action)`; they never check roles directly.
 */
export type Action =
  | "view"
  | "run.prepare"
  | "run.start"
  | "qc.override"
  | "run.cancel"
  | "calibration.record"
  | "instrument.clear_error";

const table: Record<Action, Role[]> = {
  view: ["technician", "scientist", "lab_manager"],
  "run.prepare": ["technician", "scientist", "lab_manager"],
  "run.start": ["scientist", "lab_manager"],
  "qc.override": ["lab_manager"],
  "run.cancel": ["scientist", "lab_manager"],
  "calibration.record": ["technician", "scientist", "lab_manager"],
  "instrument.clear_error": ["scientist", "lab_manager"],
};

export function can(role: Role, action: Action): boolean {
  return table[action].includes(role);
}

export const roleLabels: Record<Role, string> = {
  technician: "Technician",
  scientist: "Scientist",
  lab_manager: "Lab manager",
};
