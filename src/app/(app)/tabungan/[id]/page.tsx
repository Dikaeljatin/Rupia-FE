import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ArrowDownToLine, ArrowUpFromLine, CalendarClock, Lightbulb, PartyPopper, Pencil } from "lucide-react";
import { BackHeader } from "@/components/back-header";
import { CategoryIcon } from "@/components/category-icon";
import { ConfirmDeleteButton } from "@/components/confirm-delete-button";
import { ProgressBar } from "@/components/progress-bar";
import { buttonVariants } from "@/components/ui/button";
import { formatDate, formatRupiah } from "@/lib/format";
import { daysUntil, todayIso } from "@/lib/month";
import { getGoal, goalPercent, type SavingEntry, type SavingGoal } from "@/lib/savings";
import { cn } from "@/lib/utils";
import { deleteEntry } from "../_components/actions";
import { EntryForm } from "../_components/entry-form";
import { deadlineText } from "../_components/goal-card";

export const metadata: Metadata = { title: "Detail tabungan" };

export default function DetailTabunganPage({ params }: PageProps<"/tabungan/[id]">) {
  return (
    <div className="mx-auto max-w-3xl">
      <Suspense fallback={<Skeleton />}>
        <Detail params={params} />
      </Suspense>
    </div>
  );
}

async function Detail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const data = await getGoal(id);
  if (!data) notFound();
  await connection();
  const today = todayIso();
  const { goal, entries, availableBalance } = data;

  return (
    <>
      <BackHeader
        href="/tabungan"
        backLabel="Tabungan"
        title={goal.name}
        action={
          <Link
            href={`/tabungan/${goal.id}/ubah`}
            className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-10 shrink-0 px-3")}
          >
            <Pencil aria-hidden />
            Ubah
          </Link>
        }
      />

      <GoalHero goal={goal} today={today} />

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start">
        <EntryForm
          goalId={goal.id}
          savedAmount={goal.savedAmount}
          availableBalance={availableBalance}
          defaultDate={today}
        />
        <EntryHistory goalId={goal.id} entries={entries} />
      </div>
    </>
  );
}

function GoalHero({ goal, today }: { goal: SavingGoal; today: string }) {
  const percent = goalPercent(goal);
  const remaining = Math.max(0, goal.targetAmount - goal.savedAmount);
  const done = remaining === 0;
  const color = goal.color ?? "#16a34a";
  const days = goal.targetDate ? daysUntil(goal.targetDate, today) : null;
  // Saran setoran per bulan agar tercapai tepat waktu.
  const monthsLeft = days !== null && days > 0 ? Math.max(1, Math.ceil(days / 30)) : null;
  const perMonth = monthsLeft && !done ? Math.ceil(remaining / monthsLeft / 1000) * 1000 : null;

  return (
    <section
      className="relative overflow-hidden rounded-[1.75rem] p-6 text-white"
      style={{
        background: `linear-gradient(135deg, color-mix(in oklch, ${color} 64%, black), color-mix(in oklch, ${color} 76%, black))`,
      }}
    >
      <div aria-hidden className="pointer-events-none absolute -top-16 -right-12 size-56 rounded-full bg-white/[0.07]" />

      <div className="relative">
        <div className="flex items-center gap-3">
          <CategoryIcon icon={goal.icon ?? "piggy-bank"} color="#ffffff" adjustContrast={false} className="size-11 bg-white/15!" />
          {done ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-sm font-medium">
              <PartyPopper className="size-4" aria-hidden />
              Target tercapai!
            </span>
          ) : (
            goal.targetDate && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-sm">
                <CalendarClock className="size-4" aria-hidden />
                {formatDate(goal.targetDate)} · {deadlineText(goal.targetDate, today)}
              </span>
            )
          )}
        </div>

        <p className="mt-6 text-sm text-white/85">Terkumpul</p>
        <p className="mt-0.5 text-4xl font-semibold tracking-tight tabular-nums">{formatRupiah(goal.savedAmount)}</p>
        <p className="mt-1 text-sm text-white/85 tabular-nums">dari target {formatRupiah(goal.targetAmount)}</p>

        <ProgressBar
          percent={percent}
          color="#ffffff"
          trackClassName="bg-white/20"
          className="mt-5 h-2.5"
          label={`Progres ${goal.name}`}
        />
        <div className="mt-2 flex justify-between text-sm text-white/85 tabular-nums">
          <span>{percent}%</span>
          {!done && <span>Kurang {formatRupiah(remaining)}</span>}
        </div>

        {perMonth && (
          <p className="mt-5 flex items-start gap-2 rounded-xl bg-white/12 px-3 py-2.5 text-sm">
            <Lightbulb className="mt-0.5 size-4 shrink-0" aria-hidden />
            <span>
              Sisihkan sekitar <strong className="font-semibold">{formatRupiah(perMonth)}/bulan</strong> agar tercapai
              tepat waktu.
            </span>
          </p>
        )}
        {goal.note && <p className="mt-4 text-sm text-white/85">{goal.note}</p>}
      </div>
    </section>
  );
}

function EntryHistory({ goalId, entries }: { goalId: string; entries: SavingEntry[] }) {
  return (
    <section aria-labelledby="history-title">
      <h2 id="history-title" className="mb-3 font-semibold">
        Riwayat
      </h2>
      {entries.length === 0 ? (
        <p className="rounded-2xl border border-dashed bg-card px-5 py-8 text-center text-sm text-muted-foreground">
          Belum ada setoran. Mulai dari nominal kecil juga tidak apa-apa.
        </p>
      ) : (
        <ul className="divide-y overflow-hidden rounded-2xl bg-card ring-1 ring-border">
          {entries.map((e) => {
            const deposit = e.type === "DEPOSIT";
            const Icon = deposit ? ArrowDownToLine : ArrowUpFromLine;
            return (
              <li key={e.id} className="flex items-center gap-3 py-3 pr-2 pl-4">
                <span
                  className={cn(
                    "grid size-9 shrink-0 place-items-center rounded-full",
                    deposit ? "bg-accent text-primary" : "bg-muted text-muted-foreground",
                  )}
                  aria-hidden
                >
                  <Icon className="size-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">
                    {deposit ? "Setor" : "Tarik"}
                    <span className="font-normal text-muted-foreground"> · {formatDate(e.date)}</span>
                  </p>
                  {e.note && <p className="truncate text-sm text-muted-foreground">{e.note}</p>}
                </div>
                <p className={cn("shrink-0 text-sm font-semibold tabular-nums", deposit ? "text-income" : "text-foreground")}>
                  {deposit ? "+" : "−"} {formatRupiah(e.amount)}
                </p>
                <ConfirmDeleteButton
                  action={deleteEntry}
                  fields={{ goalId, entryId: e.id }}
                  label={`Hapus ${deposit ? "setoran" : "penarikan"} ${formatRupiah(e.amount)}`}
                  variant="icon"
                />
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

function Skeleton() {
  return (
    <div aria-busy="true" aria-label="Memuat tabungan">
      <div className="h-9 w-28 animate-pulse rounded-md bg-muted" />
      <div className="mt-3 h-8 w-48 animate-pulse rounded-md bg-muted" />
      <div className="mt-6 h-64 animate-pulse rounded-[1.75rem] bg-muted" />
      <div className="mt-6 h-80 animate-pulse rounded-2xl bg-muted" />
    </div>
  );
}
