import type { Metadata } from "next";
import { Suspense } from "react";
import { Info } from "lucide-react";
import { BackHeader } from "@/components/back-header";
import { getOpeningBalance } from "@/lib/account";
import { OpeningBalanceForm } from "../_components/opening-balance-form";

export const metadata: Metadata = { title: "Saldo awal" };

export default function SaldoAwalPage() {
  return (
    <div className="mx-auto max-w-xl">
      <BackHeader href="/setingan" backLabel="Setingan" title="Saldo awal" />
      <p className="-mt-3 mb-6 text-muted-foreground">
        Uang yang sudah kamu punya sebelum mulai mencatat di Rupia. Saldo awal menambah saldo, tapi tidak dihitung
        sebagai pemasukan, jadi grafik tetap akurat.
      </p>
      <Suspense fallback={<div className="h-56 animate-pulse rounded-2xl bg-muted" aria-busy="true" />}>
        <Form />
      </Suspense>
      <p className="mt-6 flex items-start gap-2 rounded-xl bg-muted px-3 py-2.5 text-sm text-muted-foreground">
        <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
        Isi 0 jika semua uangmu sudah tercatat sebagai pemasukan.
      </p>
    </div>
  );
}

async function Form() {
  return <OpeningBalanceForm mode="settings" defaultValue={await getOpeningBalance()} />;
}
