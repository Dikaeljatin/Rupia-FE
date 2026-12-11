import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { BackHeader } from "@/components/back-header";
import { ConfirmDeleteButton } from "@/components/confirm-delete-button";
import { todayIso } from "@/lib/month";
import { getRecurring } from "@/lib/planning";
import { listCategories } from "@/lib/transactions";
import { deleteRecurring } from "../../_components/actions";
import { RecurringForm } from "../../_components/recurring-form";

export const metadata: Metadata = { title: "Ubah transaksi rutin" };

export default function UbahRutinPage({ params }: PageProps<"/setingan/rutin/[id]">) {
  return (
    <div className="mx-auto max-w-2xl">
      <Suspense fallback={<div className="h-[36rem] animate-pulse rounded-2xl bg-muted" aria-busy="true" />}>
        <EditRule params={params} />
      </Suspense>
    </div>
  );
}

async function EditRule({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [rule, income, expense] = await Promise.all([getRecurring(id), listCategories("INCOME"), listCategories("EXPENSE")]);
  if (!rule) notFound();
  await connection();

  return (
    <>
      <BackHeader
        href="/setingan/rutin"
        backLabel="Transaksi rutin"
        title={rule.type === "INCOME" ? "Ubah pemasukan rutin" : "Ubah pengeluaran rutin"}
      />
      <div className="grid grid-cols-1 gap-3">
        <RecurringForm rule={rule} categories={{ INCOME: income, EXPENSE: expense }} defaultDate={todayIso()} />
        <ConfirmDeleteButton action={deleteRecurring} fields={{ id: rule.id }} label="Hapus transaksi rutin" />
        <p className="text-center text-sm text-muted-foreground">
          Transaksi yang sudah tercatat tidak ikut terhapus. Mengubah jadwal tidak membuat ulang tanggal yang sudah lewat.
        </p>
      </div>
    </>
  );
}
