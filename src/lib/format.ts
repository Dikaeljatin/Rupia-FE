const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

/** 12739850 → "Rp 12.739.850" */
export function formatRupiah(value: number) {
  return rupiah.format(value);
}

const shortDate = new Intl.DateTimeFormat("id-ID", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC", // tanggal dari backend berupa "YYYY-MM-DD" tanpa jam
});

/** "2026-03-07" → "07 Mar 2026" */
export function formatDate(isoDate: string) {
  return shortDate.format(new Date(`${isoDate}T00:00:00Z`));
}

/** "Davis Pratama" → "DP" */
export function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join("");
}

const compact = new Intl.NumberFormat("id-ID", { notation: "compact", maximumFractionDigits: 1 });
/** 5_000_000 → "5 jt", 250_000 → "250 rb" (untuk label sumbu grafik). */
export function formatCompact(value: number) {
  return compact.format(value);
}
