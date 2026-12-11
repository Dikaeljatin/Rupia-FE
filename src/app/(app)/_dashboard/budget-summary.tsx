import Link from "next/link";
import { CircleAlert, Gauge, TriangleAlert } from "lucide-react";
import { CategoryIcon } from "@/components/category-icon";
import type { BudgetStatus } from "@/lib/dashboard";
import { formatRupiah } from "@/lib/format";
import { cn } from "@/lib/utils";

/** Status budget: aman (<80%), hampir habis (80–100%), lewat (>100%). Selalu dengan ikon + teks, bukan warna saja. */
export function budgetState(spent: number, limit: number) {
  const ratio = limit > 0 ? spent / limit : 0;
  if (ratio > 1) return { key: "over", label: `Lewat ${formatRupiah(spent - limit)}`, bar: "bg-destructive", text: "text-destructive", Icon: CircleAlert } as const;
  if (ratio >= 0.8) return { key: "near", label: `Sisa ${formatRupiah(limit - spent)}`, bar: "bg-amber-500", text: "text-amber-700 dark:text-amber-400", Icon: TriangleAlert } as const;
  return { key: "ok", label: `Sisa ${formatRupiah(limit - spent)}`, bar: "bg-primary", text: "text-muted-foreground", Icon: null } as const;
}

export function BudgetSummary({ budgets }: { budgets: BudgetStatus[] }) {
  if (budgets.length === 0) {
    return (
      <Link
        href="/setingan/budget"
        className="flex items-center gap-4 rounded-2xl border border-dashed border-primary/40 bg-card p-4 transition-colors hover:bg-accent"
      >
        <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-accent text-primary">
          <Gauge className="size-5" aria-hidden />
        </span>
        <span>
          <span className="block font-medium">Atur budget bulanan</span>
          <span className="block text-sm text-muted-foreground">Beri batas pengeluaran per kategori agar tidak kebablasan.</span>
        </span>
      </Link>
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
      {budgets.map((b) => {
        const state = budgetState(b.spent, b.limit);
        const percent = b.limit > 0 ? Math.min(100, Math.round((b.spent / b.limit) * 100)) : 0;
        return (
          <li key={b.categoryId} className="rounded-2xl bg-card p-4 ring-1 ring-border">
            <div className="flex items-center gap-3">
              <CategoryIcon icon={b.icon} color={b.color} className="size-9" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{b.name}</p>
                <p className="text-xs text-muted-foreground tabular-nums">
                  {formatRupiah(b.spent)} dari {formatRupiah(b.limit)}
                </p>
              </div>
            </div>
            <div
              role="progressbar"
              aria-label={`Budget ${b.name}`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={percent}
              className="mt-3 h-2 overflow-hidden rounded-full bg-muted"
            >
              <div className={cn("h-full rounded-full", state.bar)} style={{ width: `${percent}%` }} />
            </div>
            <p className={cn("mt-2 flex items-center gap-1.5 text-xs font-medium tabular-nums", state.text)}>
              {state.Icon && <state.Icon className="size-3.5" aria-hidden />}
              {state.label}
            </p>
          </li>
        );
      })}
    </ul>
  );
}
