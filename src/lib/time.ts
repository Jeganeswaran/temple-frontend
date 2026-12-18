/** Time helpers. All temple timings and "today" are evaluated in India Standard Time. */
export const IST_TIME_ZONE = "Asia/Kolkata";
export const MINUTES_PER_DAY = 1440;
const MS_PER_MINUTE = 60_000;

/** "HH:MM" → minutes since midnight */
export function toMinutes(time: string): number {
  const [hours = 0, minutes = 0] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

/** Minutes since midnight → "HH:MM" (wraps around midnight) */
export function formatMinutes(total: number): string {
  const minutes = ((total % MINUTES_PER_DAY) + MINUTES_PER_DAY) % MINUTES_PER_DAY;
  return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
}

const istClock = new Intl.DateTimeFormat("en-GB", {
  timeZone: IST_TIME_ZONE,
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

/** Minutes since midnight in IST for the given instant */
export function istMinutes(date: Date = new Date()): number {
  const parts = istClock.formatToParts(date);
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  return hour * 60 + minute;
}

const istDate = new Intl.DateTimeFormat("en-CA", { timeZone: IST_TIME_ZONE });

/** Today's date in IST as "YYYY-MM-DD" */
export function istToday(date: Date = new Date()): string {
  return istDate.format(date);
}

/** Current minute bucket — stable for 60 s, used as a cheap external-store snapshot */
export function currentMinuteBucket(): number {
  return Math.floor(Date.now() / MS_PER_MINUTE);
}

export const ONE_MINUTE_MS = MS_PER_MINUTE;

/** Parse an ISO "YYYY-MM-DD" as a calendar date (UTC midnight, so formatting never shifts the day) */
export function calendarDate(iso: string): Date {
  return new Date(`${iso}T00:00:00Z`);
}

/** Format a calendar date from calendarDate() */
export function formatCalendarDate(iso: string, intl: string, options: Intl.DateTimeFormatOptions): string {
  return calendarDate(iso).toLocaleDateString(intl, { ...options, timeZone: "UTC" });
}

/** Format "today" in IST */
export function formatToday(intl: string, options: Intl.DateTimeFormatOptions): string {
  return new Date().toLocaleDateString(intl, { ...options, timeZone: IST_TIME_ZONE });
}
