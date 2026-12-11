import { CategoryIcon } from "@/components/category-icon";
import type { CategorySpend } from "@/lib/dashboard";
import { formatRupiah } from "@/lib/format";

/** Pengeluaran bulan ini per kategori: batang horizontal satu warna, nama & nominal tertulis langsung. */
export function ExpenseBreakdown({
  items,
  period = "bulan ini",
  periodIn = "bulan ini",
}: {
  items: CategorySpend[];
  /** Untuk judul, mis. "bulan ini" / "November 2026". */
  period?: string;
  /** Untuk kalimat, mis. "bulan ini" / "di November 2026". */
  periodIn?: string;
}) {
  const total = items.reduce((sum, i) => sum + i.amount, 0);
  const largest = Math.max(0, ...items.map((i) => i.amount));

  return (
    <section aria-labelledby="breakdown-title" className="rounded-2xl bg-card p-5 ring-1 ring-border">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="breakdown-title" className="font-semibold">
          Pengeluaran {period}
        </h2>
        <span className="text-sm text-muted-foreground tabular-nums">{formatRupiah(total)}</span>
      </div>

      {items.length === 0 ? (
        <p className="mt-6 rounded-xl border border-dashed px-4 py-10 text-center text-sm text-muted-foreground">
          Belum ada pengeluaran {periodIn}.
        </p>
      ) : (
        <ul className="mt-4 grid grid-cols-1 gap-3.5">
          {items.map((item) => {
            const percent = total > 0 ? Math.round((item.amount / total) * 100) : 0;
            return (
              <li key={item.categoryId ?? item.name} className="flex items-center gap-3">
                <CategoryIcon icon={item.icon} color={item.color} className="size-8" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-3 text-sm">
                    <span className="truncate font-medium">{item.name}</span>
                    <span className="shrink-0 tabular-nums">
                      {formatRupiah(item.amount)}
                      <span className="ml-1.5 text-xs text-muted-foreground">{percent}%</span>
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted" aria-hidden>
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${largest > 0 ? (item.amount / largest) * 100 : 0}%`, backgroundColor: "var(--chart-expense)" }}
                    />
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
