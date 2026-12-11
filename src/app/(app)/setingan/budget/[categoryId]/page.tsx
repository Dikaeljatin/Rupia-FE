import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { BackHeader } from "@/components/back-header";
import { CategoryIcon } from "@/components/category-icon";
import { ConfirmDeleteButton } from "@/components/confirm-delete-button";
import { formatRupiah } from "@/lib/format";
import { listBudgets } from "@/lib/planning";
import { deleteBudget } from "../../_components/actions";
import { BudgetForm } from "../../_components/budget-form";

export const metadata: Metadata = { title: "Atur budget" };

export default function AturBudgetPage({ params }: PageProps<"/setingan/budget/[categoryId]">) {
  return (
    <div className="mx-auto max-w-xl">
      <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-muted" aria-busy="true" />}>
        <EditBudget params={params} />
      </Suspense>
    </div>
  );
}

async function EditBudget({ params }: { params: Promise<{ categoryId: string }> }) {
  const { categoryId } = await params;
  const item = (await listBudgets()).items.find((i) => i.categoryId === categoryId);
  if (!item) notFound();

  return (
    <>
      <BackHeader href="/setingan/budget" backLabel="Budget bulanan" title="Atur budget" />
      <div className="mb-6 flex items-center gap-3 rounded-2xl bg-card p-4 ring-1 ring-border">
        <CategoryIcon icon={item.icon} color={item.color} className="size-11" />
        <div className="min-w-0">
          <p className="truncate font-medium">{item.name}</p>
          <p className="text-sm text-muted-foreground tabular-nums">Terpakai bulan ini {formatRupiah(item.spent)}</p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-3">
        <BudgetForm categoryId={item.categoryId} limit={item.limit} />
        {item.limit !== null && (
          <ConfirmDeleteButton action={deleteBudget} fields={{ categoryId: item.categoryId }} label="Hapus budget" />
        )}
      </div>
    </>
  );
}
