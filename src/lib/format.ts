import { DEMO_NOW, DEMO_TIMEZONE } from "@/mocks/clock";

/** Formatting per knowledge-base/content-guidelines.md (Dates and times). */

/** "3 Dec 2026". */
export function formatDate(iso: string, timeZone: string = DEMO_TIMEZONE): string {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone }).format(new Date(iso));
}

/** Whole days between the date and now. */
export function daysSince(iso: string, now: Date = DEMO_NOW): number {
  return Math.floor((now.getTime() - new Date(iso).getTime()) / 86_400_000);
}

/** "Today", "3 days ago", "2 months ago", "1 year ago". */
export function formatRelative(iso: string, now: Date = DEMO_NOW): string {
  const days = daysSince(iso, now);
  if (days < 1) return "Today";
  if (days < 2) return "Yesterday";
  if (days < 31) return `${days} days ago`;
  const months = Math.floor(days / 30.44);
  if (months < 12) return `${months} ${months === 1 ? "month" : "months"} ago`;
  if (months < 24) return `${months} months ago`;
  const years = Math.floor(months / 12);
  return `${years} years ago`;
}

/** Formats a number with the precision it was given in, using British conventions. */
export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-GB", { maximumFractionDigits: 2 }).format(value);
}
