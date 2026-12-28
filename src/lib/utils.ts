/** Joins class names, skipping falsy values. */
export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

/** Seconds → "m:ss". */
export function formatDuration(seconds: number | undefined): string {
  if (seconds === undefined || !Number.isFinite(seconds)) return "–:––";
  const s = Math.max(0, Math.floor(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_LONG = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/**
 * Splits an ISO calendar date into display parts without going through the
 * local timezone (which would shift dates for visitors west of UTC).
 */
export function dateParts(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const weekday = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  return {
    year: y,
    month: MONTHS[m - 1],
    monthLong: MONTHS_LONG[m - 1],
    day: String(d).padStart(2, "0"),
    weekday: WEEKDAYS[weekday],
  };
}

export function formatLongDate(iso: string): string {
  const p = dateParts(iso);
  return `${p.monthLong} ${Number(p.day)}, ${p.year}`;
}

/** Today's date as an ISO calendar date in US Eastern time (the artist's home market). */
export function todayISO(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(new Date());
}

export function pad2(n: number): string {
  return String(n).padStart(2, "0");
}
