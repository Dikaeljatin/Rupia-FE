import { Suspense } from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import { ChevronLeft } from "lucide-react";
import { todayIso } from "@/lib/month";
import { getTransaction, listCategories, type TransactionType } from "@/lib/transactions";
import { ConfirmDeleteButton } from "@/components/confirm-delete-button";
import { deleteTransaction } from "./actions";
import { TX_CONFIG } from "./config";
import { TransactionForm } from "./transaction-form";

function FormHeader({ type, title }: { type: TransactionType; title: string }) {
  return (
    <header className="pt-[max(1rem,env(safe-area-inset-top))] pb-6 lg:pt-0">
      <Link
        href={TX_CONFIG[type].slug}
        className="-ml-2 inline-flex h-9 items-center gap-1 rounded-lg px-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      >
        <ChevronLeft className="size-4" aria-hidden />
        {TX_CONFIG[type].title}
      </Link>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight">{title}</h1>
    </header>
  );
}

function FormSkeleton() {
  return (
    <div aria-busy="true" aria-label="Memuat form" className="grid grid-cols-1 gap-6">
      <div className="h-16 animate-pulse rounded-2xl bg-muted" />
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="h-20 animate-pulse rounded-xl bg-muted" />
        ))}
      </div>
      <div className="h-11 animate-pulse rounded-lg bg-muted" />
    </div>
  );
}

// ─── Tambah ───────────────────────────────────────────────────

export function NewTransactionPage({ type }: { type: TransactionType }) {
  return (
    <div className="mx-auto max-w-2xl">
      <FormHeader type={type} title={TX_CONFIG[type].addLabel} />
      <Suspense fallback={<FormSkeleton />}>
        <NewForm type={type} />
      </Suspense>
    </div>
  );
}

async function NewForm({ type }: { type: TransactionType }) {
  const categories = await listCategories(type);
  await connection(); // tanggal default "hari ini" dihitung saat request
  return <TransactionForm type={type} categories={categories} defaultDate={todayIso()} />;
}

// ─── Ubah ─────────────────────────────────────────────────────

export function EditTransactionPage({ type, params }: { type: TransactionType; params: Promise<{ id: string }> }) {
  return (
    <div className="mx-auto max-w-2xl">
      <FormHeader type={type} title={TX_CONFIG[type].editLabel} />
      <Suspense fallback={<FormSkeleton />}>
        <EditForm type={type} params={params} />
      </Suspense>
    </div>
  );
}

async function EditForm({ type, params }: { type: TransactionType; params: Promise<{ id: string }> }) {
  const { id } = await params;
  const transaction = await getTransaction(id);
  if (!transaction) notFound();
  // Link pemasukan dibuka lewat /pengeluaran (atau sebaliknya) → arahkan ke rute yang benar.
  if (transaction.type !== type) redirect(`${TX_CONFIG[transaction.type].slug}/${transaction.id}`);

  const categories = await listCategories(type);
  await connection();
  return (
    <div className="grid grid-cols-1 gap-3">
      <TransactionForm type={type} categories={categories} transaction={transaction} defaultDate={todayIso()} />
      <ConfirmDeleteButton
        action={deleteTransaction}
        fields={{ id: transaction.id, type, month: transaction.date.slice(0, 7) }}
        label="Hapus transaksi"
      />
    </div>
  );
}
