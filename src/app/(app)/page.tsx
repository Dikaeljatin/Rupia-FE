import { Suspense, type ReactNode } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { Plus, ReceiptText } from "lucide-react";
import { CategoryIcon } from "@/components/category-icon";
import { getCurrentUser } from "@/lib/auth";
import { getDashboard, type DashboardSavingGoal, type DashboardTransaction } from "@/lib/dashboard";
import { formatDate, formatRupiah } from "@/lib/format";
import { currentMonthKey, isMonthKey, monthLabel, monthShortLabel, shiftMonth } from "@/lib/month";
import { goalPercent } from "@/lib/savings";
import { cn } from "@/lib/utils";
import { BudgetSummary } from "./_dashboard/budget-summary";
import { CashflowChart } from "./_dashboard/cashflow-chart";
import { ExpenseBreakdown } from "./_dashboard/expense-breakdown";
import { BalanceHero } from "./balance-hero";

export default function BerandaPage({ searchParams }: PageProps<"/">) {
  return (
    <Suspense fallback={<BerandaSkeleton />}>
      <Beranda searchParams={searchParams} />
    </Suspense>
  );
}

async function Beranda({ searchParams }: { searchParams: PageProps<"/">["searchParams"] }) {
  const { bulan } = await searchParams;
  await connection(); // "bulan ini" dihitung saat request
  const current = currentMonthKey();
  const requested = isMonthKey(bulan) && bulan <= current ? bulan : current;
  const [user, data] = await Promise.all([getCurrentUser(), getDashboard(requested)]);

  const key = data.month.key;
  const label = monthLabel(key);
  const isCurrent = data.month.isCurrent;
  const next = shiftMonth(key, 1);
  const period = isCurrent ? "bulan ini" : label; // untuk judul: "Budget November 2026"
  const periodIn = isCurrent ? "bulan ini" : `di ${label}`; // untuk kalimat: "Belum ada transaksi di November 2026"

  return (
    <>
      <BalanceHero
        name={user.name}
        avatarUrl={user.avatarUrl}
        balance={data.balance}
        monthIncome={data.month.income}
        monthExpense={data.month.expense}
        month={{
          label,
          shortLabel: monthShortLabel(key),
          isCurrent,
          prevHref: `/?bulan=${shiftMonth(key, -1)}`,
          nextHref: isCurrent ? null : next === current ? "/" : `/?bulan=${next}`,
        }}
      />

      <Section title="Tabungan" link={{ href: "/tabungan", label: "Lihat semua" }}>
        <SavingGoals goals={data.savingGoals} />
      </Section>

      <Section title="Grafik">
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          <CashflowChart data={data.trend} />
          <ExpenseBreakdown items={data.expenseByCategory} period={period} periodIn={periodIn} />
        </div>
      </Section>

      <Section title={`Budget ${period}`} link={{ href: "/setingan/budget", label: "Atur" }}>
        <BudgetSummary budgets={data.budgets} />
      </Section>

      <Section title={isCurrent ? "Riwayat" : `Riwayat ${label}`}>
        <History transactions={data.recentTransactions} period={periodIn} />
      </Section>
    </>
  );
}

// ─── Bagian ───────────────────────────────────────────────────

function Section({
  title,
  link,
  children,
}: {
  title: string;
  link?: { href: string; label: string };
  children: ReactNode;
}) {
  return (
    <section className="mt-8">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
        {link && (
          <Link href={link.href} className="text-sm font-medium text-primary underline-offset-4 hover:underline">
            {link.label}
          </Link>
        )}
      </div>
      <div className="mt-4">{children}</div>
    </section>
  );
}

// ─── Tabungan (deret horizontal) ──────────────────────────────

function SavingGoals({ goals }: { goals: DashboardSavingGoal[] }) {
  if (goals.length === 0) {
    return (
      <Link
        href="/tabungan/baru"
        className="flex items-center gap-4 rounded-2xl border border-dashed border-primary/40 bg-card p-4 transition-colors hover:bg-accent"
      >
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-accent text-primary">
          <Plus className="size-5" aria-hidden />
        </span>
        <span>
          <span className="block font-medium">Buat target tabungan</span>
          <span className="block text-sm text-muted-foreground">Mulai sisihkan uang untuk impianmu.</span>
        </span>
      </Link>
    );
  }

  return (
    <div className="scrollbar-none -mx-4 flex snap-x scroll-px-4 gap-3 overflow-x-auto px-4 pb-1 lg:mx-0 lg:scroll-px-0 lg:px-0">
      <Link
        href="/tabungan/baru"
        aria-label="Buat target tabungan baru"
        className="grid h-32 w-20 shrink-0 snap-start place-items-center rounded-2xl border border-dashed border-primary/40 bg-card text-primary transition-colors hover:bg-accent"
      >
        <Plus className="size-6" aria-hidden />
      </Link>

      {goals.map((goal) => {
        const percent = goalPercent(goal);
        const tint = goal.color ?? "var(--primary)";
        return (
          <Link
            key={goal.id}
            href={`/tabungan/${goal.id}`}
            className="flex h-32 w-28 shrink-0 snap-start flex-col justify-between rounded-2xl p-3 ring-1 ring-border transition-transform active:scale-[0.98]"
            style={{ backgroundColor: `color-mix(in oklch, ${tint} 10%, var(--card))` }}
          >
            <CategoryIcon icon={goal.icon ?? "piggy-bank"} color={goal.color} />
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{goal.name}</p>
              <div className="mt-1.5 flex items-center gap-2">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-foreground/10">
                  <div className="h-full rounded-full" style={{ width: `${percent}%`, backgroundColor: tint }} />
                </div>
                <span
                  className="text-xs tabular-nums"
                  style={{ color: `color-mix(in oklab, ${tint} 60%, var(--foreground))` }}
                >
                  {percent}%
                </span>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

// ─── Riwayat (grid kartu) ─────────────────────────────────────

function History({ transactions, period }: { transactions: DashboardTransaction[]; period: string }) {
  if (transactions.length === 0) {
    return (
      <div className="grid place-items-center rounded-2xl border border-dashed bg-card px-6 py-10 text-center">
        <span className="grid size-12 place-items-center rounded-full bg-accent text-primary">
          <ReceiptText className="size-6" aria-hidden />
        </span>
        <p className="mt-4 font-medium">Belum ada transaksi {period}</p>
        <p className="mt-1 max-w-xs text-sm text-muted-foreground">
          {period === "bulan ini"
            ? "Catat pemasukan atau pengeluaran pertamamu lewat tombol di atas."
            : "Pilih bulan lain lewat tombol ‹ › di kartu saldo."}
        </p>
      </div>
    );
  }

  return (
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
      {transactions.map((t) => {
        const income = t.type === "INCOME";
        const title = t.category?.name ?? (income ? "Pemasukan" : "Pengeluaran");
        return (
          <li key={t.id}>
            <Link
              href={`${income ? "/pemasukan" : "/pengeluaran"}/${t.id}`}
              className="flex h-full flex-col gap-4 rounded-2xl bg-card p-4 ring-1 ring-border outline-none transition-colors hover:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50"
            >
            <div className="flex items-center gap-2.5">
              <CategoryIcon icon={t.category?.icon} color={t.category?.color} />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{title}</p>
                <p className="text-xs text-muted-foreground">{formatDate(t.date)}</p>
              </div>
            </div>
            <p
              className={cn(
                "text-base font-semibold tracking-tight tabular-nums sm:text-lg",
                income ? "text-income" : "text-foreground",
              )}
            >
              <span className="sr-only">{income ? "Pemasukan" : "Pengeluaran"} </span>
              {income ? "+ " : "− "}
              {formatRupiah(t.amount)}
            </p>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

// ─── Skeleton ─────────────────────────────────────────────────

function BerandaSkeleton() {
  return (
    <div aria-busy="true" aria-label="Memuat beranda">
      <div className="-mx-4 h-76 animate-pulse rounded-b-[2rem] bg-linear-to-br from-money-from/80 to-money-to/80 lg:mx-0 lg:rounded-[2rem]" />
      <div className="mt-8 h-6 w-28 animate-pulse rounded-md bg-muted" />
      <div className="mt-4 flex gap-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-32 w-28 animate-pulse rounded-2xl bg-muted" />
        ))}
      </div>
      <div className="mt-8 h-6 w-24 animate-pulse rounded-md bg-muted" />
      <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-28 animate-pulse rounded-2xl bg-muted" />
        ))}
      </div>
    </div>
  );
}
