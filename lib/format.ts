import type { Job, YearMonth } from "./types";

const CURRENT_LABEL = "atual";

function toMonthIndex(value: YearMonth): number {
  const [year, month] = value.split("-").map(Number);
  return year * 12 + (month - 1);
}

/** "2026-03" → "03/2026" */
export function formatYearMonth(value: YearMonth): string {
  const [year, month] = value.split("-");
  return `${month}/${year}`;
}

/** "03/2026 — atual" or "07/2024 — 03/2026" */
export function formatPeriod(job: Pick<Job, "start" | "end">): string {
  const end = job.end ? formatYearMonth(job.end) : CURRENT_LABEL;
  return `${formatYearMonth(job.start)} — ${end}`;
}

export function isCurrent(job: Pick<Job, "end">): boolean {
  return job.end === null;
}

/** Numbers formatted as in Brazilian Portuguese: 13000 → "13.000". */
export function formatNumber(value: number): string {
  return value.toLocaleString("pt-BR");
}

/** Strips protocol and "www." for display: "https://www.x.com/a" → "x.com/a". */
export function displayUrl(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, "");
}

export type TimelineRange = { startYear: number; endYear: number; asOf: YearMonth };

/** Years shown on the timeline axis. */
export function timelineYears({ startYear, endYear }: TimelineRange): number[] {
  return Array.from({ length: endYear - startYear + 1 }, (_, i) => startYear + i);
}

/**
 * Bar position as a percentage of the timeline track. Months are inclusive,
 * and current jobs run until `range.asOf`.
 */
export function timelineBar(job: Pick<Job, "start" | "end">, range: TimelineRange) {
  const origin = range.startYear * 12;
  const totalMonths = (range.endYear - range.startYear + 1) * 12;
  const start = toMonthIndex(job.start);
  const end = toMonthIndex(job.end ?? range.asOf);
  const toPercent = (months: number) => Math.round((months / totalMonths) * 1000) / 10;
  return { left: toPercent(start - origin), width: toPercent(end - start + 1) };
}
