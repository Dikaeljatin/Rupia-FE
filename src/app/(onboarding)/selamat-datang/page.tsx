import type { Metadata } from "next";
import { Suspense } from "react";
import { Info } from "lucide-react";
import { getOpeningBalance } from "@/lib/account";
import { getCurrentUser } from "@/lib/auth";
import { OpeningBalanceForm } from "../../(app)/setingan/_components/opening-balance-form";

export const metadata: Metadata = { title: "Selamat datang" };

export default function SelamatDatangPage() {
  return (
    <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-muted" aria-busy="true" />}>
      <Welcome />
    </Suspense>
  );
}

async function Welcome() {
  const [user, openingBalance] = await Promise.all([getCurrentUser(), getOpeningBalance()]);
  const firstName = user.name.split(/\s+/)[0];

  return (
    <>
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-semibold tracking-tight">Halo, {firstName}! 👋</h1>
        <p className="mt-1.5 text-muted-foreground text-balance">
          Sebelum mulai mencatat, berapa uang yang kamu punya sekarang?
        </p>
      </div>

      <OpeningBalanceForm mode="onboarding" defaultValue={openingBalance} />

      <p className="mt-6 flex items-start gap-2 rounded-xl bg-muted px-3 py-2.5 text-sm text-muted-foreground">
        <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
        Ini jadi saldo awal dan tidak dihitung sebagai pemasukan. Bisa diubah kapan saja di Setingan → Saldo awal.
      </p>
    </>
  );
}
