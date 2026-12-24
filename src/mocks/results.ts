import type { Measurement } from "@/lib/types";

/**
 * Synthetic results for Leila. Latest lab panel 3 Dec 2026, previous 4 Jun 2026.
 * Ferritin was last measured in Oct 2025 (No recent data). ALT has never been measured.
 */
export const measurements: Measurement[] = [
  { id: "m-001", biomarkerId: "albumin", sourceId: "src-lab", value: 43, takenAt: "2026-06-04T08:30:00Z" },
  { id: "m-002", biomarkerId: "albumin", sourceId: "src-lab", value: 44, takenAt: "2026-12-03T08:15:00Z" },
  { id: "m-003", biomarkerId: "alp", sourceId: "src-lab", value: 78, takenAt: "2026-06-04T08:30:00Z" },
  { id: "m-004", biomarkerId: "alp", sourceId: "src-lab", value: 72, takenAt: "2026-12-03T08:15:00Z" },
  { id: "m-005", biomarkerId: "creatinine", sourceId: "src-lab", value: 79, takenAt: "2026-06-04T08:30:00Z" },
  { id: "m-006", biomarkerId: "creatinine", sourceId: "src-lab", value: 84, takenAt: "2026-12-03T08:15:00Z" },
  { id: "m-007", biomarkerId: "glucose", sourceId: "src-lab", value: 5.1, takenAt: "2026-06-04T08:30:00Z" },
  { id: "m-008", biomarkerId: "glucose", sourceId: "src-lab", value: 5.4, takenAt: "2026-12-03T08:15:00Z" },
  { id: "m-009", biomarkerId: "hba1c", sourceId: "src-lab", value: 37, takenAt: "2026-06-04T08:30:00Z" },
  { id: "m-010", biomarkerId: "hba1c", sourceId: "src-lab", value: 34, takenAt: "2026-12-03T08:15:00Z" },
  { id: "m-011", biomarkerId: "hscrp", sourceId: "src-lab", value: 2.4, takenAt: "2026-06-04T08:30:00Z" },
  { id: "m-012", biomarkerId: "hscrp", sourceId: "src-lab", value: 1.8, takenAt: "2026-12-03T08:15:00Z" },
  { id: "m-013", biomarkerId: "lymph", sourceId: "src-lab", value: 29, takenAt: "2026-06-04T08:30:00Z" },
  { id: "m-014", biomarkerId: "lymph", sourceId: "src-lab", value: 31, takenAt: "2026-12-03T08:15:00Z" },
  { id: "m-015", biomarkerId: "mcv", sourceId: "src-lab", value: 90, takenAt: "2026-06-04T08:30:00Z" },
  { id: "m-016", biomarkerId: "mcv", sourceId: "src-lab", value: 91, takenAt: "2026-12-03T08:15:00Z" },
  { id: "m-017", biomarkerId: "rdw", sourceId: "src-lab", value: 13.1, takenAt: "2026-06-04T08:30:00Z" },
  { id: "m-018", biomarkerId: "rdw", sourceId: "src-lab", value: 13.4, takenAt: "2026-12-03T08:15:00Z" },
  { id: "m-019", biomarkerId: "wbc", sourceId: "src-lab", value: 5.8, takenAt: "2026-06-04T08:30:00Z" },
  { id: "m-020", biomarkerId: "wbc", sourceId: "src-lab", value: 6.1, takenAt: "2026-12-03T08:15:00Z" },
  { id: "m-021", biomarkerId: "tchol", sourceId: "src-lab", value: 5.2, takenAt: "2026-06-04T08:30:00Z" },
  { id: "m-022", biomarkerId: "tchol", sourceId: "src-lab", value: 5.6, takenAt: "2026-12-03T08:15:00Z" },
  { id: "m-023", biomarkerId: "ldl", sourceId: "src-lab", value: 3.3, takenAt: "2026-06-04T08:30:00Z" },
  { id: "m-024", biomarkerId: "ldl", sourceId: "src-lab", value: 3.6, takenAt: "2026-12-03T08:15:00Z" },
  { id: "m-025", biomarkerId: "hdl", sourceId: "src-lab", value: 1.5, takenAt: "2026-06-04T08:30:00Z" },
  { id: "m-026", biomarkerId: "hdl", sourceId: "src-lab", value: 1.6, takenAt: "2026-12-03T08:15:00Z" },
  { id: "m-027", biomarkerId: "trig", sourceId: "src-lab", value: 1.4, takenAt: "2026-06-04T08:30:00Z" },
  { id: "m-028", biomarkerId: "trig", sourceId: "src-lab", value: 1.2, takenAt: "2026-12-03T08:15:00Z" },
  { id: "m-029", biomarkerId: "vitd", sourceId: "src-lab", value: 55, takenAt: "2026-06-04T08:30:00Z" },
  { id: "m-030", biomarkerId: "vitd", sourceId: "src-lab", value: 42, takenAt: "2026-12-03T08:15:00Z" },
  { id: "m-031", biomarkerId: "ferritin", sourceId: "src-lab", value: 71, takenAt: "2024-10-10T08:30:00Z" },
  { id: "m-032", biomarkerId: "ferritin", sourceId: "src-lab", value: 88, takenAt: "2025-10-12T08:30:00Z" },
  { id: "m-033", biomarkerId: "sbp", sourceId: "src-bp", value: 129, takenAt: "2026-09-28T07:45:00Z" },
  { id: "m-034", biomarkerId: "sbp", sourceId: "src-bp", value: 131, takenAt: "2026-10-28T07:45:00Z" },
  { id: "m-035", biomarkerId: "sbp", sourceId: "src-bp", value: 126, takenAt: "2026-11-28T07:45:00Z" },
];
