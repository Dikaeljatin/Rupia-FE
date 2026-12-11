import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { Download, ShieldCheck, TriangleAlert } from "lucide-react";
import { BackHeader } from "@/components/back-header";
import { getDataSummary } from "@/lib/account";
import { ResetForm } from "../_components/reset-form";

export const metadata: Metadata = { title: "Mulai ulang pencatatan" };

export default function MulaiUlangPage() {
  return (
    <div className="mx-auto max-w-xl">
      <BackHeader href="/setingan" backLabel="Setingan" title="Mulai ulang pencatatan" />
      <p className="-mt-3 mb-6 text-muted-foreground">
        Kosongkan semua catatan keuangan sekaligus, tanpa perlu menghapus satu per satu. Akunmu tetap ada.
      </p>
      <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-muted" aria-busy="true" />}>
        <Content />
      </Suspense>
    </div>
  );
}

async function Content() {
  const s = await getDataSummary();
  const items = [
    { label: "Pemasukan & pengeluaran", count: s.transactions, unit: "transaksi" },
    { label: "Target tabungan", count: s.savingGoals, unit: "target", extra: s.savingEntries ? `${s.savingEntries} riwayat setor/tarik` : null },
    { label: "Budget bulanan", count: s.budgets, unit: "budget" },
    { label: "Transaksi rutin", count: s.recurring, unit: "aturan" },
  ];

  return (
    <div className="grid grid-cols-1 gap-4">
      {/* Yang dihapus */}
      <section aria-labelledby="hapus-title" className="rounded-2xl border border-destructive/25 bg-destructive/5 p-5">
        <h2 id="hapus-title" className="flex items-center gap-2 font-semibold text-destructive">
          <TriangleAlert className="size-5" aria-hidden />
          Yang akan dihapus permanen
        </h2>
        <ul className="mt-3 grid grid-cols-1 gap-2 text-sm">
          {items.map((i) => (
            <li key={i.label} className="flex items-baseline justify-between gap-3">
              <span>{i.label}</span>
              <span className="shrink-0 font-medium tabular-nums">
                {i.count} {i.unit}
                {i.extra && <span className="block text-right text-xs font-normal text-muted-foreground">{i.extra}</span>}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* Yang tetap */}
      <section aria-labelledby="tetap-title" className="rounded-2xl bg-card p-5 ring-1 ring-border">
        <h2 id="tetap-title" className="flex items-center gap-2 font-semibold">
          <ShieldCheck className="size-5 text-primary" aria-hidden />
          Yang tetap aman
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Akun, email, password, nama, foto profil, pilihan tampilan, dan {s.categories} kategorimu (kecuali kamu memilih
          mengembalikannya ke bawaan di bawah).
        </p>
      </section>

      {/* Saran cadangan */}
      <Link
        href="/setingan/ekspor"
        className="flex items-center gap-3 rounded-2xl bg-accent p-4 text-sm text-accent-foreground transition-colors hover:bg-accent/70"
      >
        <Download className="size-5 shrink-0" aria-hidden />
        <span>
          <span className="block font-medium">Simpan cadangan dulu?</span>
          <span className="block">Unduh semua transaksi sebagai CSV sebelum dihapus.</span>
        </span>
      </Link>

      <ResetForm customCategories={s.customCategories} />
    </div>
  );
}
