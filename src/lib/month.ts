/** Zona waktu acuan "hari ini" & "bulan ini" (sama dengan backend). */
const TIME_ZONE = "Asia/Jakarta";
const MONTH_RE = /^\d{4}-(0[1-9]|1[0-2])$/;

/** "YYYY-MM-DD" hari ini (WIB). */
export function todayIso(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE }).format(new Date());
}

/** "YYYY-MM" bulan ini (WIB). */
export function currentMonthKey(): string {
  return todayIso().slice(0, 7);
}

export function isMonthKey(value: unknown): value is string {
  return typeof value === "string" && MONTH_RE.test(value);
}

/** shiftMonth("2026-01", -1) → "2025-12" */
export function shiftMonth(key: string, delta: number): string {
  const [y, m] = key.split("-").map(Number) as [number, number];
  const d = new Date(Date.UTC(y, m - 1 + delta, 1));
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
}

const monthFmt = new Intl.DateTimeFormat("id-ID", { month: "long", year: "numeric", timeZone: "UTC" });
/** "2026-12" → "Desember 2026" */
export function monthLabel(key: string): string {
  return monthFmt.format(new Date(`${key}-01T00:00:00Z`));
}

const monthShortFmt = new Intl.DateTimeFormat("id-ID", { month: "short", year: "numeric", timeZone: "UTC" });
/** "2026-12" → "Des 2026" */
export function monthShortLabel(key: string): string {
  return monthShortFmt.format(new Date(`${key}-01T00:00:00Z`));
}

const dayFmt = new Intl.DateTimeFormat("id-ID", { weekday: "long", day: "numeric", month: "short", timeZone: "UTC" });
/** "2026-12-01" → "Hari ini" / "Kemarin" / "Senin, 30 Nov" */
export function dayLabel(isoDate: string, today: string): string {
  if (isoDate === today) return "Hari ini";
  const yesterday = new Date(`${today}T00:00:00Z`);
  yesterday.setUTCDate(yesterday.getUTCDate() - 1);
  if (isoDate === yesterday.toISOString().slice(0, 10)) return "Kemarin";
  return dayFmt.format(new Date(`${isoDate}T00:00:00Z`));
}

/** Selisih hari dari `today` ke `isoDate` (negatif = sudah lewat). */
export function daysUntil(isoDate: string, today: string): number {
  const ms = new Date(`${isoDate}T00:00:00Z`).getTime() - new Date(`${today}T00:00:00Z`).getTime();
  return Math.round(ms / 86_400_000);
}
