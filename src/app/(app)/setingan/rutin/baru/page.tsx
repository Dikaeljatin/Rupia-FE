import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { BackHeader } from "@/components/back-header";
import { todayIso } from "@/lib/month";
import { listCategories } from "@/lib/transactions";
import { RecurringForm } from "../../_components/recurring-form";

export const metadata: Metadata = { title: "Tambah transaksi rutin" };

export default function TambahRutinPage() {
  return (
    <div className="mx-auto max-w-2xl">
      <BackHeader href="/setingan/rutin" backLabel="Transaksi rutin" title="Tambah transaksi rutin" />
      <Suspense fallback={<div className="h-[36rem] animate-pulse rounded-2xl bg-muted" aria-busy="true" />}>
        <NewRule />
      </Suspense>
    </div>
  );
}

async function NewRule() {
  const [income, expense] = await Promise.all([listCategories("INCOME"), listCategories("EXPENSE")]);
  await connection();
  return <RecurringForm categories={{ INCOME: income, EXPENSE: expense }} defaultDate={todayIso()} />;
}
