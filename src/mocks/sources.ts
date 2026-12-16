import type { Source } from "@/lib/types";

export const sources: Source[] = [
  { id: "src-lab", name: "Annual blood panel (lab upload)", type: "lab_report", expectedIntervalDays: 365, syncState: "synced", lastSyncedAt: "2026-12-04T10:00:00Z" },
  { id: "src-bp", name: "Home blood pressure cuff", type: "device", expectedIntervalDays: 30, syncState: "synced", lastSyncedAt: "2026-11-28T08:00:00Z" },
];
