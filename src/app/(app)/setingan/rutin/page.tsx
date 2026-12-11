import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ChevronRight, Plus, Repeat } from "lucide-react";
import { BackHeader } from "@/components/back-header";
import { CategoryIcon } from "@/components/category-icon";
import { formatDate, formatRupiah } from "@/lib/format";
import { listRecurring } from "@/lib/planning";
import { describeSchedule } from "@/lib/schedule";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Transaksi rutin" };

export default function RutinPage() {
  return (
    <div className="mx-auto max-w-2xl">
      <BackHeader href="/setingan" backLabel="Setingan" title="Transaksi rutin" />
      <p className="-mt-3 mb-5 text-sm text-muted-foreground">
        Pemasukan atau pengeluaran yang berulang (gaji, tagihan, langganan) dicatat otomatis sesuai jadwal.
      </p>
      <Suspense fallback={<div className="h-80 animate-pulse rounded-2xl bg-muted" aria-busy="true" />}>
        <Rules />
      </Suspense>
    </div>
  );
}

async function Rules() {
  const rules = await listRecurring();

  return (
    <>
      {rules.length === 0 ? (
        <div className="grid place-items-center rounded-2xl border border-dashed bg-card px-6 py-12 text-center">
          <span className="grid size-12 place-items-center rounded-full bg-accent text-primary">
            <Repeat className="size-6" aria-hidden />
          </span>
          <p className="mt-4 font-medium">Belum ada transaksi rutin</p>
          <p className="mt-1 max-w-xs text-sm text-muted-foreground">Contoh: gaji tiap tanggal 25 atau tagihan internet tiap bulan.</p>
        </div>
      ) : (
        <ul className="divide-y overflow-hidden rounded-2xl bg-card ring-1 ring-border">
          {rules.map((r) => {
            const income = r.type === "INCOME";
            return (
              <li key={r.id}>
                <Link
                  href={`/setingan/rutin/${r.id}`}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 outline-none transition-colors hover:bg-muted/60 focus-visible:bg-muted",
                    !r.active && "opacity-60",
                  )}
                >
                  <CategoryIcon icon={r.category?.icon} color={r.category?.color} className="size-10" />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between gap-3">
                      <span className="truncate font-medium">{r.note || r.category?.name || (income ? "Pemasukan" : "Pengeluaran")}</span>
                      <span className={cn("shrink-0 font-semibold tabular-nums", income ? "text-income" : "text-foreground")}>
                        {income ? "+" : "−"} {formatRupiah(r.amount)}
                      </span>
                    </span>
                    <span className="block truncate text-sm text-muted-foreground">
                      {describeSchedule(r.frequency, r.startDate)} ·{" "}
                      {r.active ? `Berikutnya ${formatDate(r.nextDate)}` : r.endDate && r.nextDate > r.endDate ? "Selesai" : "Dijeda"}
                    </span>
                  </span>
                  <ChevronRight className="size-4 shrink-0 text-muted-foreground" aria-hidden />
                </Link>
              </li>
            );
          })}
        </ul>
      )}

      <Link
        href="/setingan/rutin/baru"
        className="mt-3 flex h-12 items-center justify-center gap-2 rounded-2xl border border-dashed border-primary/40 bg-card font-medium text-primary transition-colors hover:bg-accent"
      >
        <Plus className="size-4.5" aria-hidden />
        Tambah transaksi rutin
      </Link>
    </>
  );
}
