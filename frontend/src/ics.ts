/**
 * "Takviminize ekleyin": turns the timeline steps into an .ics file with one all-day reminder
 * at the start of each step, for a chosen September intake. Built in the browser; nothing is sent.
 */

export type Step = { when: string; months: number[] | null; title: string; text: string };
export type Reminder = { date: Date; step: Step };

const pad = (n: number) => String(n).padStart(2, "0");
const ymd = (d: Date) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;

/** Steps that start from September onwards belong to the year before the intake. */
export function remindersFor(steps: Step[], intake: number, today: Date): Reminder[] {
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  return steps
    .filter((s): s is Step & { months: number[] } => s.months !== null)
    .map((step) => {
      const month = step.months[0];
      return { date: new Date(month >= 9 ? intake - 1 : intake, month - 1, 1), step };
    })
    .filter((r) => r.date >= start);
}

/** The next intakes that still have at least one reminder ahead, soonest first. */
export function intakesAhead(steps: Step[], today: Date, count = 2) {
  const first = today.getMonth() + 1 < 9 ? today.getFullYear() : today.getFullYear() + 1;
  const out: { year: number; reminders: Reminder[] }[] = [];
  for (let year = first; out.length < count && year < first + 4; year++) {
    const reminders = remindersFor(steps, year, today);
    if (reminders.length) out.push({ year, reminders });
  }
  return out;
}

const escape = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");

/** RFC 5545: lines longer than 75 octets continue on the next line after a space. */
function fold(line: string) {
  const enc = new TextEncoder();
  const parts: string[] = [];
  let cur = "";
  for (const ch of line) {
    if (enc.encode(cur + ch).length > (parts.length ? 74 : 75)) {
      parts.push(cur);
      cur = "";
    }
    cur += ch;
  }
  parts.push(cur);
  return parts.join("\r\n ");
}

export type CalendarEvent = { uid: string; date: Date; summary: string; description: string; url: string; alarm: string };

/** A calendar of all-day reminders, each with an alert at 9 in the morning. */
export function buildCalendar(name: string, events: CalendarEvent[], now = new Date()) {
  const stamp = now.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Eduto//Basvuru takvimi//TR", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", `X-WR-CALNAME:${escape(name)}`];
  for (const e of events) {
    const next = new Date(e.date.getFullYear(), e.date.getMonth(), e.date.getDate() + 1);
    lines.push(
      "BEGIN:VEVENT",
      `UID:${e.uid}@eduto`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${ymd(e.date)}`,
      `DTEND;VALUE=DATE:${ymd(next)}`,
      `SUMMARY:${escape(e.summary)}`,
      `DESCRIPTION:${escape(e.description)}`,
      `URL:${e.url}`,
      "TRANSP:TRANSPARENT",
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      `DESCRIPTION:${escape(e.alarm)}`,
      "TRIGGER;RELATED=START:PT9H",
      "END:VALARM",
      "END:VEVENT",
    );
  }
  lines.push("END:VCALENDAR");
  return lines.map(fold).join("\r\n") + "\r\n";
}

export function buildIcs(intake: number, reminders: Reminder[], site: string, now = new Date()) {
  return buildCalendar(
    `Eduto · Eylül ${intake} başvuru takvimi`,
    reminders.map(({ date, step }) => ({
      uid: `${intake}-${step.title.toLocaleLowerCase("tr").replace(/ı/g, "i").normalize("NFD").replace(/\p{M}/gu, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`,
      date,
      summary: `Eduto · ${step.title} başlıyor`,
      description: `${step.when}: ${step.text}\n\nTarihler üniversiteye ve programa göre değişir. ${site}`,
      url: site,
      alarm: step.title,
    })),
    now,
  );
}

export function downloadIcs(filename: string, body: string) {
  const url = URL.createObjectURL(new Blob([body], { type: "text/calendar;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
