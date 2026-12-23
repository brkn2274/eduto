/**
 * "Ne zaman başlamalıyım?": from a deadline, counts back through the jobs that have to be done one after the
 * other and gives the latest day each can start. Working days only: weekends, Turkish public holidays and the
 * announced closures of the office concerned are skipped.
 */
export type Job = {
  id: string;
  name: string;
  where: string;
  /** Working days it usually takes. */
  days: number;
  /** True when the office publishes this duration; otherwise it is our estimate. */
  official?: boolean;
  /** The office takes no new requests between these dates (inclusive, "YYYY-MM-DD"). */
  closed?: { from: string; to: string; note: string }[];
};
export type Slot = { job: Job; start: Date; end: Date; movedFor?: string };

const pad = (n: number) => String(n).padStart(2, "0");
export const iso = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const day = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};
const shift = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

// Public holidays with fixed dates, every year (MM-DD)
const FIXED = new Set(["01-01", "04-23", "05-01", "05-19", "07-15", "08-30", "10-29"]);
// Religious holidays, from the Diyanet calendar. Add each new year when it is published.
export const RELIGIOUS_UNTIL = 2027;
const RELIGIOUS = new Set(["2027-03-09", "2027-03-10", "2027-03-11", "2027-05-16", "2027-05-17", "2027-05-18", "2027-05-19"]);

export const isWorkday = (d: Date) => {
  const w = d.getDay();
  const s = iso(d);
  return w !== 0 && w !== 6 && !FIXED.has(s.slice(5)) && !RELIGIOUS.has(s);
};

/** The given day, or the closest working day before it. */
export function workdayOnOrBefore(d: Date): Date {
  let x = d;
  while (!isWorkday(x)) x = shift(x, -1);
  return x;
}

/** First day of a job that takes `days` working days and must be finished by the end of `end`. */
export function startFor(end: Date, days: number): Date {
  let x = workdayOnOrBefore(end);
  for (let left = days - 1; left > 0; left--) x = workdayOnOrBefore(shift(x, -1));
  return x;
}

/** Working days from today up to, but not including, `d` (negative when it is already past). */
export function workdaysUntil(d: Date, today: Date): number {
  const from = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  let n = 0;
  if (d >= from) for (let x = from; x < d; x = shift(x, 1)) n += isWorkday(x) ? 1 : 0;
  else for (let x = d; x < from; x = shift(x, 1)) n -= isWorkday(x) ? 1 : 0;
  return n;
}

export function backPlan(jobs: Job[], deadline: Date): Slot[] {
  const out: Slot[] = [];
  let end = workdayOnOrBefore(deadline);
  for (const job of [...jobs].reverse()) {
    let start = startFor(end, job.days);
    let movedFor: string | undefined;
    for (const c of job.closed ?? []) {
      if (iso(start) >= c.from && iso(start) <= c.to) {
        start = workdayOnOrBefore(shift(day(c.from), -1));
        movedFor = c.note;
      }
    }
    out.unshift({ job, start, end, movedFor });
    end = workdayOnOrBefore(shift(start, -1));
  }
  return out;
}

/** The next time a given month and day comes around, at least `ahead` days from now. */
export function nextDate(monthDay: string, today: Date, ahead = 0): Date {
  const limit = shift(today, ahead);
  const d = day(`${today.getFullYear()}-${monthDay}`);
  return d >= limit ? d : day(`${today.getFullYear() + 1}-${monthDay}`);
}
