import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { ChevronLeft, ChevronRight, Plus, ReceiptText, Repeat } from "lucide-react";
import { CategoryIcon } from "@/components/category-icon";
import { PageHeader } from "@/components/page-header";
import { buttonVariants } from "@/components/ui/button";
import { formatRupiah } from "@/lib/format";
import { currentMonthKey, dayLabel, isMonthKey, monthLabel, shiftMonth, todayIso } from "@/lib/month";
import { listTransactions, type Transaction, type TransactionType } from "@/lib/transactions";
import { cn } from "@/lib/utils";
import { TX_CONFIG } from "./config";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

/** Halaman daftar Pemasukan / Pengeluaran per bulan. */
export function TransactionsView({ type, searchParams }: { type: TransactionType; searchParams: SearchParams }) {
  const cfg = TX_CONFIG[type];
  return (
    <>
      <PageHeader
        title={cfg.title}
        description={cfg.description}
        action={
          <Link href={`${cfg.slug}/baru`} className={cn(buttonVariants({ size: "lg" }), "h-10 shrink-0 px-3.5")}>
            <Plus aria-hidden />
            Tambah
          </Link>
        }
      />
      <Suspense fallback={<ListSkeleton />}>
        <MonthContent type={type} searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function MonthContent({ type, searchParams }: { type: TransactionType; searchParams: SearchParams }) {
  const { bulan } = await searchParams;
  await connection(); // "bulan ini" & "hari ini" harus dihitung saat request, bukan saat prerender
  const current = currentMonthKey();
  const month = isMonthKey(bulan) ? bulan : current;
  const data = await listTransactions(type, month);
  const cfg = TX_CONFIG[type];
  const income = type === "INCOME";

  return (
    <>
      <MonthSwitcher slug={cfg.slug} month={month} current={current} />

      {/* Ringkasan bulan */}
      <section
        className={cn(
          "mt-4 rounded-2xl p-5",
          income ? "bg-linear-to-br from-money-from to-money-to text-white" : "bg-card ring-1 ring-border",
        )}
      >
        <p className={cn("text-sm", income ? "text-white/85" : "text-muted-foreground")}>
          {cfg.totalLabel} · {monthLabel(month)}
        </p>
        <p className="mt-1 text-3xl font-semibold tracking-tight tabular-nums">{formatRupiah(data.total)}</p>
        <p className={cn("mt-1 text-sm", income ? "text-white/85" : "text-muted-foreground")}>
          {data.count} transaksi
        </p>
      </section>

      {data.items.length === 0 ? (
        <div className="mt-6 grid place-items-center rounded-2xl border border-dashed bg-card px-6 py-12 text-center">
          <span className="grid size-12 place-items-center rounded-full bg-accent text-primary">
            <ReceiptText className="size-6" aria-hidden />
          </span>
          <p className="mt-4 font-medium">{cfg.empty}</p>
          <Link href={`${cfg.slug}/baru`} className={cn(buttonVariants({ size: "lg" }), "mt-5 h-10 px-4")}>
            <Plus aria-hidden />
            {cfg.addLabel}
          </Link>
        </div>
      ) : (
        <GroupedList items={data.items} type={type} />
      )}
    </>
  );
}

function MonthSwitcher({ slug, month, current }: { slug: string; month: string; current: string }) {
  const prev = shiftMonth(month, -1);
  const next = shiftMonth(month, 1);
  const canNext = next <= current;
  const arrow =
    "grid size-10 place-items-center rounded-full text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50";

  return (
    <nav aria-label="Pilih bulan" className="flex items-center justify-between rounded-2xl bg-card p-1 ring-1 ring-border">
      <Link href={`${slug}?bulan=${prev}`} className={arrow} aria-label={`Bulan sebelumnya, ${monthLabel(prev)}`}>
        <ChevronLeft className="size-5" aria-hidden />
      </Link>
      <p className="font-medium" aria-live="polite">
        {monthLabel(month)}
      </p>
      {canNext ? (
        <Link href={`${slug}?bulan=${next}`} className={arrow} aria-label={`Bulan berikutnya, ${monthLabel(next)}`}>
          <ChevronRight className="size-5" aria-hidden />
        </Link>
      ) : (
        <span className={cn(arrow, "pointer-events-none opacity-30")} aria-hidden>
          <ChevronRight className="size-5" />
        </span>
      )}
    </nav>
  );
}

function GroupedList({ items, type }: { items: Transaction[]; type: TransactionType }) {
  const cfg = TX_CONFIG[type];
  const today = todayIso();
  const groups = new Map<string, Transaction[]>();
  for (const t of items) groups.set(t.date, [...(groups.get(t.date) ?? []), t]);

  return (
    <div className="mt-6 grid grid-cols-1 gap-6">
      {[...groups.entries()].map(([date, rows]) => {
        const dayTotal = rows.reduce((sum, t) => sum + t.amount, 0);
        return (
          <section key={date} aria-labelledby={`day-${date}`}>
            <div className="mb-2 flex items-baseline justify-between px-1 text-sm">
              <h2 id={`day-${date}`} className="font-medium">
                {dayLabel(date, today)}
              </h2>
              <span className="text-muted-foreground tabular-nums">{formatRupiah(dayTotal)}</span>
            </div>
            <ul className="divide-y overflow-hidden rounded-2xl bg-card ring-1 ring-border">
              {rows.map((t) => (
                <li key={t.id}>
                  <Link
                    href={`${cfg.slug}/${t.id}`}
                    className="flex items-center gap-3 px-4 py-3 outline-none transition-colors hover:bg-muted/60 focus-visible:bg-muted"
                  >
                    <CategoryIcon icon={t.category?.icon} color={t.category?.color} className="size-10" />
                    <div className="min-w-0 flex-1">
                      <p className="flex items-center gap-1.5 font-medium">
                        <span className="truncate">{t.category?.name ?? cfg.title}</span>
                        {t.recurringId && (
                          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-accent px-1.5 py-0.5 text-[11px] font-medium text-accent-foreground">
                            <Repeat className="size-3" aria-hidden />
                            Rutin
                          </span>
                        )}
                      </p>
                      {t.note && <p className="truncate text-sm text-muted-foreground">{t.note}</p>}
                    </div>
                    <p
                      className={cn(
                        "shrink-0 font-semibold tabular-nums",
                        type === "INCOME" ? "text-income" : "text-foreground",
                      )}
                    >
                      {cfg.sign} {formatRupiah(t.amount)}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

function ListSkeleton() {
  return (
    <div aria-busy="true" aria-label="Memuat transaksi">
      <div className="h-12 animate-pulse rounded-2xl bg-muted" />
      <div className="mt-4 h-28 animate-pulse rounded-2xl bg-muted" />
      <div className="mt-6 h-5 w-24 animate-pulse rounded-md bg-muted" />
      <div className="mt-2 h-40 animate-pulse rounded-2xl bg-muted" />
    </div>
  );
}
