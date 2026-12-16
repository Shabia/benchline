import { DEMO_NOW } from "@/mocks/clock";

/** Formatting per knowledge-base/content-guidelines.md (Dates and times). */

/** "15 Dec 2026, 14:32" in the given time zone. */
export function formatDateTime(iso: string, timeZone: string): string {
  const parts = new Intl.DateTimeFormat("en-GB", {
    day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone,
  }).formatToParts(new Date(iso));
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return `${get("day")} ${get("month")} ${get("year")}, ${get("hour")}:${get("minute")}`;
}

/** "14:32" in the given time zone. */
export function formatTime(iso: string, timeZone: string): string {
  return new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone }).format(new Date(iso));
}

/** "18 Dec 2026". */
export function formatDate(iso: string, timeZone: string): string {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone }).format(new Date(iso));
}

/** "Just now", "12 min ago", "3 h ago", "Yesterday", else a date. */
export function formatRelative(iso: string, timeZone: string, now: Date = DEMO_NOW): string {
  const mins = Math.round((now.getTime() - new Date(iso).getTime()) / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours} h ago`;
  if (hours < 48) return "Yesterday";
  return formatDate(iso, timeZone);
}

/** Whole days from now until the given time (negative if past). */
export function daysUntil(iso: string, now: Date = DEMO_NOW): number {
  return Math.floor((new Date(iso).getTime() - now.getTime()) / 86_400_000);
}
