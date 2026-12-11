import type { Frequency } from "./planning";

const weekday = new Intl.DateTimeFormat("id-ID", { weekday: "long", timeZone: "UTC" });

/** "Tiap bulan, tanggal 25" / "Tiap minggu, hari Senin" */
export function describeSchedule(frequency: Frequency, startDate: string) {
  const d = new Date(`${startDate}T00:00:00Z`);
  return frequency === "MONTHLY"
    ? `Tiap bulan, tanggal ${d.getUTCDate()}`
    : `Tiap minggu, hari ${weekday.format(d)}`;
}
