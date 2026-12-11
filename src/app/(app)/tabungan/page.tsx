import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { PiggyBank, Plus } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { buttonVariants } from "@/components/ui/button";
import { formatRupiah } from "@/lib/format";
import { todayIso } from "@/lib/month";
import { listGoals } from "@/lib/savings";
import { cn } from "@/lib/utils";
import { GoalCard } from "./_components/goal-card";

export const metadata: Metadata = { title: "Tabungan" };

export default function TabunganPage() {
  return (
    <>
      <PageHeader
        title="Tabungan"
        description="Sisihkan uang untuk hal yang kamu impikan."
        action={
          <Link href="/tabungan/baru" className={cn(buttonVariants({ size: "lg" }), "h-10 shrink-0 px-3.5")}>
            <Plus aria-hidden />
            Buat target
          </Link>
        }
      />
      <Suspense fallback={<Skeleton />}>
        <Goals />
      </Suspense>
    </>
  );
}

async function Goals() {
  const data = await listGoals();
  await connection();
  const today = todayIso();

  return (
    <>
      <section className="rounded-2xl bg-linear-to-br from-money-from to-money-to p-5 text-white">
        <p className="text-sm text-white/85">Total tabungan</p>
        <p className="mt-1 text-3xl font-semibold tracking-tight tabular-nums">{formatRupiah(data.totalSaved)}</p>
        <p className="mt-1 text-sm text-white/85">
          {data.items.length} target · Saldo tersedia {formatRupiah(Math.max(0, data.availableBalance))}
        </p>
      </section>

      {data.items.length === 0 ? (
        <div className="mt-6 grid place-items-center rounded-2xl border border-dashed bg-card px-6 py-12 text-center">
          <span className="grid size-12 place-items-center rounded-full bg-accent text-primary">
            <PiggyBank className="size-6" aria-hidden />
          </span>
          <p className="mt-4 font-medium">Belum ada target tabungan</p>
          <p className="mt-1 max-w-xs text-sm text-muted-foreground">
            Buat target seperti dana darurat, liburan, atau gadget baru, lalu setor sedikit demi sedikit.
          </p>
          <Link href="/tabungan/baru" className={cn(buttonVariants({ size: "lg" }), "mt-5 h-10 px-4")}>
            <Plus aria-hidden />
            Buat target pertama
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
          {data.items.map((goal) => (
            <GoalCard key={goal.id} goal={goal} today={today} />
          ))}
        </div>
      )}
    </>
  );
}

function Skeleton() {
  return (
    <div aria-busy="true" aria-label="Memuat tabungan">
      <div className="h-28 animate-pulse rounded-2xl bg-muted" />
      <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
        {[0, 1].map((i) => (
          <div key={i} className="h-36 animate-pulse rounded-2xl bg-muted" />
        ))}
      </div>
    </div>
  );
}
