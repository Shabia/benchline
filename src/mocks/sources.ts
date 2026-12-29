import type { Source } from "@/lib/types";

export const sources: Source[] = [
  { id: "src-lab", name: "Annual blood panel (lab upload)", type: "lab_report", expectedIntervalDays: 365, syncState: "synced", lastSyncedAt: "2026-12-04T09:00:00Z" },
  { id: "src-gp", name: "GP blood test (lab upload)", type: "lab_report", expectedIntervalDays: 365, syncState: "stale", lastSyncedAt: "2025-10-13T10:00:00Z" },
  { id: "src-bp", name: "Home blood pressure cuff", type: "device", expectedIntervalDays: 30, syncState: "failed", lastSyncedAt: "2026-11-28T08:00:00Z" },
];
