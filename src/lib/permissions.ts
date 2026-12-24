import type { Role } from "./types";

/**
 * The permissions table from knowledge-base/object-model.md, in one place.
 * Components ask `can(role, action)`; they never check roles directly.
 */
export type Action =
  | "view"
  | "results.add"
  | "results.edit"
  | "source.connect"
  | "share.manage"
  | "data.export_delete";

const table: Record<Action, Role[]> = {
  view: ["owner", "viewer"],
  "results.add": ["owner"],
  "results.edit": ["owner"],
  "source.connect": ["owner"],
  "share.manage": ["owner"],
  "data.export_delete": ["owner"],
};

export function can(role: Role, action: Action): boolean {
  return table[action].includes(role);
}
