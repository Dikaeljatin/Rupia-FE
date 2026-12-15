import Link from "next/link";
import { CalendarClock, PartyPopper } from "lucide-react";
import { CategoryIcon } from "@/components/category-icon";
import { ProgressBar } from "@/components/progress-bar";
import { formatRupiah } from "@/lib/format";
import { daysUntil } from "@/lib/month";
import { goalPercent, type SavingGoal } from "@/lib/savings";

/** Teks tenggat: "Sisa 30 hari" / "Hari ini" / "Lewat 5 hari". */
export function deadlineText(targetDate: string, today: string) {
  const days = daysUntil(targetDate, today);
  if (days > 0) return `Sisa ${days} hari`;
  if (days === 0) return "Tenggat hari ini";
  return `Lewat ${-days} hari`;
}

export function GoalCard({ goal, today }: { goal: SavingGoal; today: string }) {
  const percent = goalPercent(goal);
  const done = goal.savedAmount >= goal.targetAmount;
  const color = goal.color ?? "var(--primary)";
  // Versi terang (mode gelap) / gelap (mode terang) dari warna target, ≥4.5:1 untuk semua warna palet.
  const tone = `color-mix(in oklab, ${color} 60%, var(--foreground))`;

  return (
    <Link
      href={`/tabungan/${goal.id}`}
      className="flex flex-col gap-4 rounded-2xl bg-card p-5 ring-1 ring-border outline-none transition-colors hover:bg-muted/50 focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <div className="flex items-start gap-3">
        <CategoryIcon icon={goal.icon ?? "piggy-bank"} color={goal.color} className="size-11" />
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold">{goal.name}</p>
          <p className="mt-0.5 text-sm text-muted-foreground tabular-nums">
            {formatRupiah(goal.savedAmount)} <span className="text-muted-foreground/70">/ {formatRupiah(goal.targetAmount)}</span>
          </p>
        </div>
        {done && (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-accent px-2 py-1 text-xs font-medium text-accent-foreground">
            <PartyPopper className="size-3.5" aria-hidden />
            Tercapai
          </span>
        )}
      </div>

      <div>
        <ProgressBar percent={percent} color={color} label={`Progres ${goal.name}`} />
        <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
          <span className="tabular-nums" style={{ color: tone }}>
            {percent}%
          </span>
          {goal.targetDate && !done && (
            <span
              className="inline-flex items-center gap-1 rounded-full px-2 py-0.5"
              style={{ backgroundColor: `color-mix(in oklch, ${color} 16%, transparent)`, color: tone }}
            >
              <CalendarClock className="size-3.5" aria-hidden />
              {deadlineText(goal.targetDate, today)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
