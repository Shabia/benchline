import type { EstimateEvent } from "@/lib/types";

/** A new estimate is calculated when results arrive, the day after each lab panel. Newest first. */
export const estimateEvents: EstimateEvent[] = [
  { id: "e-005", calculatedAt: "2026-12-04T09:00:00Z" },
  { id: "e-004", calculatedAt: "2026-06-05T09:00:00Z" },
  { id: "e-003", calculatedAt: "2025-12-04T09:00:00Z" },
  { id: "e-002", calculatedAt: "2025-06-06T09:00:00Z" },
  { id: "e-001", calculatedAt: "2024-12-05T09:00:00Z" },
];
