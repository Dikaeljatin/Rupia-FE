import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { BackHeader } from "@/components/back-header";
import { CategoryIcon } from "@/components/category-icon";
import { formatRupiah } from "@/lib/format";
import { monthLabel } from "@/lib/month";
import { listBudgets } from "@/lib/planning";
import { cn } from "@/lib/utils";
import { budgetState } from "../../_dashboard/budget-summary";

export const metadata: Metadata = { title: "Budget bulanan" };

export default function BudgetPage() {
  return (
    <div className="mx-auto max-w-2xl">
      <BackHeader href="/setingan" backLabel="Setingan" title="Budget bulanan" />
      <Suspense fallback={<div className="h-[32rem] animate-pulse rounded-2xl bg-muted" aria-busy="true" />}>
        <Budgets />
      </Suspense>
    </div>
  );
}

async function Budgets() {
  const data = await listBudgets();
  const usedPercent = data.totalLimit > 0 ? Math.round((data.totalSpent / data.totalLimit) * 100) : 0;

  return (
    <>
      <section className="rounded-2xl bg-linear-to-br from-money-from to-money-to p-5 text-white">
        <p className="text-sm text-white/85">Total budget · {monthLabel(data.month)}</p>
        <p className="mt-1 text-3xl font-semibold tracking-tight tabular-nums">{formatRupiah(data.totalLimit)}</p>
        <p className="mt-1 text-sm text-white/85 tabular-nums">
          {data.totalLimit > 0
            ? `Terpakai ${formatRupiah(data.totalSpent)} (${usedPercent}%)`
            : "Belum ada budget. Pilih kategori di bawah untuk memberi batas."}
        </p>
      </section>

      <p className="mt-6 mb-2 px-1 text-sm text-muted-foreground">Kategori pengeluaran</p>
      <ul className="divide-y overflow-hidden rounded-2xl bg-card ring-1 ring-border">
        {data.items.map((item) => {
          const state = item.limit !== null ? budgetState(item.spent, item.limit) : null;
          const percent = item.limit ? Math.min(100, Math.round((item.spent / item.limit) * 100)) : 0;
          return (
            <li key={item.categoryId}>
              <Link
                href={`/setingan/budget/${item.categoryId}`}
                className="flex items-center gap-3 px-4 py-3 outline-none transition-colors hover:bg-muted/60 focus-visible:bg-muted"
              >
                <CategoryIcon icon={item.icon} color={item.color} className="size-10" />
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline justify-between gap-3">
                    <span className="truncate font-medium">{item.name}</span>
                    <span className="shrink-0 text-sm text-muted-foreground tabular-nums">
                      {item.limit !== null ? formatRupiah(item.limit) : "Belum diatur"}
                    </span>
                  </span>
                  {state && (
                    <>
                      <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-muted" aria-hidden>
                        <span className={cn("block h-full rounded-full", state.bar)} style={{ width: `${percent}%` }} />
                      </span>
                      <span className={cn("mt-1 flex items-center gap-1 text-xs tabular-nums", state.text)}>
                        {state.Icon && <state.Icon className="size-3.5" aria-hidden />}
                        Terpakai {formatRupiah(item.spent)} · {state.label}
                      </span>
                    </>
                  )}
                </span>
                <ChevronRight className="size-4 shrink-0 text-muted-foreground" aria-hidden />
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
