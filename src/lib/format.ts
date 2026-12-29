import { DEMO_NOW, DEMO_TIMEZONE } from "@/mocks/clock";
import type { Range } from "./types";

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

/** "3 Dec 2026, 08:15". */
export function formatDateTime(iso: string, timeZone: string = DEMO_TIMEZONE): string {
  const time = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone }).format(new Date(iso));
  return `${formatDate(iso, timeZone)}, ${time}`;
}

/** British conventions. Pass `decimals` to keep a set of values at one precision ("3.0", not "3"). */
export function formatNumber(value: number, decimals?: number): string {
  return new Intl.NumberFormat("en-GB", { minimumFractionDigits: decimals, maximumFractionDigits: decimals ?? 2 }).format(value);
}

/** "20 to 41", "up to 3.0" or "from 1.2". */
export function formatRange({ low, high }: Range, decimals?: number): string {
  if (low === undefined) return high === undefined ? "" : `up to ${formatNumber(high, decimals)}`;
  if (high === undefined) return `from ${formatNumber(low, decimals)}`;
  return `${formatNumber(low, decimals)} to ${formatNumber(high, decimals)}`;
}

/** "Fasting glucose" becomes "fasting glucose" mid-sentence; "LDL cholesterol" and "HbA1c" stay as they are. */
export const inSentence = (name: string) => (/^[A-Z][a-z]+( |$)/.test(name) ? name[0].toLowerCase() + name.slice(1) : name);

/** "albumin, MCV and RDW". */
export const formatList = (items: string[]) => new Intl.ListFormat("en-GB").format(items);

/** "2.7 years", always one decimal place. */
export const formatYears = (years: number) => `${formatNumber(years, 1)} years`;
