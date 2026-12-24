// Turns the backend's dates and times into text for people. Hospital times are India time.
const TIME_ZONE = "Asia/Kolkata";

/** "09:00:00" -> "09:00" */
export function formatTime(time: string): string {
  return time.slice(0, 5);
}

export function formatHours(from: string, to: string): string {
  return `${formatTime(from)}–${formatTime(to)}`;
}

/** "2026-12-22" -> "Tue, 22 Dec 2026" */
export function formatDate(date: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

/** Today in India, for example "Tuesday, 22 December 2026" (en-GB leaves the comma out). */
export function formatToday(now: Date): string {
  return new Intl.DateTimeFormat("en-GB", { dateStyle: "full", timeZone: TIME_ZONE }).format(now);
}

export function formatClock(moment: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: TIME_ZONE,
  }).format(moment);
}

/** Reads the backend's "2026-12-22 04:30:00+00:00". With no time zone, it is UTC. */
export function parseTimestamp(value: string): Date {
  const iso = value.replace(" ", "T");
  return new Date(/(Z|[+-]\d{2}:?\d{2})$/.test(iso) ? iso : `${iso}Z`);
}
