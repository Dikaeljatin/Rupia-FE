import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { BackHeader } from "@/components/back-header";
import { ConfirmDeleteButton } from "@/components/confirm-delete-button";
import { formatRupiah } from "@/lib/format";
import { getGoal } from "@/lib/savings";
import { deleteGoal } from "../../_components/actions";
import { GoalForm } from "../../_components/goal-form";

export const metadata: Metadata = { title: "Ubah target tabungan" };

export default function UbahTargetPage({ params }: PageProps<"/tabungan/[id]/ubah">) {
  return (
    <div className="mx-auto max-w-2xl">
      <Suspense fallback={<div className="h-[36rem] animate-pulse rounded-2xl bg-muted" aria-busy="true" />}>
        <EditGoal params={params} />
      </Suspense>
    </div>
  );
}

async function EditGoal({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const data = await getGoal(id);
  if (!data) notFound();
  const { goal } = data;

  return (
    <>
      <BackHeader href={`/tabungan/${goal.id}`} backLabel={goal.name} title="Ubah target tabungan" />
      <div className="grid grid-cols-1 gap-3">
        <GoalForm goal={goal} />
        <ConfirmDeleteButton action={deleteGoal} fields={{ id: goal.id }} label="Hapus target ini" />
        <p className="text-center text-sm text-muted-foreground">
          {goal.savedAmount > 0
            ? `Menghapus target juga menghapus riwayatnya. Isinya (${formatRupiah(goal.savedAmount)}) kembali ke saldo.`
            : "Menghapus target juga menghapus riwayatnya."}
        </p>
      </div>
    </>
  );
}
