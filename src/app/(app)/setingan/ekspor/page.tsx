import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { Download, FileSpreadsheet } from "lucide-react";
import { BackHeader } from "@/components/back-header";
import { currentMonthKey, monthLabel, shiftMonth } from "@/lib/month";

export const metadata: Metadata = { title: "Ekspor data" };

export default function EksporPage() {
  return (
    <div className="mx-auto max-w-xl">
      <BackHeader href="/setingan" backLabel="Setingan" title="Ekspor data" />
      <div className="mb-6 flex items-start gap-3 rounded-2xl bg-card p-4 ring-1 ring-border">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent text-primary">
          <FileSpreadsheet className="size-5" aria-hidden />
        </span>
        <p className="text-sm text-muted-foreground">
          Unduh transaksi sebagai file <strong className="font-medium text-foreground">CSV</strong> yang bisa dibuka di Excel
          atau Google Sheets. Kolom: tanggal, jenis, kategori, nominal, catatan, dan penanda transaksi rutin.
        </p>
      </div>
      <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-muted" aria-busy="true" />}>
        <Options />
      </Suspense>
    </div>
  );
}

async function Options() {
  await connection(); // "bulan ini" dihitung saat request
  const current = currentMonthKey();
  const options = [
    { href: `/setingan/ekspor/unduh?bulan=${current}`, label: "Bulan ini", hint: monthLabel(current) },
    { href: `/setingan/ekspor/unduh?bulan=${shiftMonth(current, -1)}`, label: "Bulan lalu", hint: monthLabel(shiftMonth(current, -1)) },
    { href: "/setingan/ekspor/unduh", label: "Semua transaksi", hint: "Seluruh riwayat sejak awal" },
  ];

  return (
    <ul className="divide-y overflow-hidden rounded-2xl bg-card ring-1 ring-border">
      {options.map((o) => (
        <li key={o.href}>
          {/* <a> biasa (bukan <Link>) karena ini unduhan file, bukan navigasi halaman */}
          <a
            href={o.href}
            download
            className="flex items-center gap-3 px-4 py-3.5 outline-none transition-colors hover:bg-muted/60 focus-visible:bg-muted"
          >
            <span className="min-w-0 flex-1">
              <span className="block font-medium">{o.label}</span>
              <span className="block text-sm text-muted-foreground">{o.hint}</span>
            </span>
            <Download className="size-4.5 shrink-0 text-primary" aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  );
}
