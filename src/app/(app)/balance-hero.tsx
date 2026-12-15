"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowDownLeft, ArrowUpRight, ChevronLeft, ChevronRight, Eye, EyeOff, Minus, Plus } from "lucide-react";
import { UserAvatar } from "@/components/user-avatar";
import { formatRupiah } from "@/lib/format";

// ─── Sapaan sesuai jam di perangkat user ──────────────────────
function greetingFor(hour: number) {
  if (hour < 4) return "Selamat malam";
  if (hour < 11) return "Selamat pagi";
  if (hour < 15) return "Selamat siang";
  if (hour < 18) return "Selamat sore";
  return "Selamat malam";
}
const noop = () => () => {};
function useGreeting() {
  // Server tidak tahu jam lokal user → tampilkan "Halo" dulu, lalu sapaan setelah hydrate.
  return useSyncExternalStore(noop, () => greetingFor(new Date().getHours()), () => "Halo");
}

// ─── Sembunyikan saldo (diingat di browser ini) ───────────────
const HIDE_KEY = "rupia:hide-balance";
const HIDE_EVENT = "rupia:hide-balance-change";
function subscribeHidden(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(HIDE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(HIDE_EVENT, callback);
  };
}
function readHidden() {
  try {
    return localStorage.getItem(HIDE_KEY) === "1";
  } catch {
    return false;
  }
}
function useHiddenBalance() {
  const hidden = useSyncExternalStore(subscribeHidden, readHidden, () => false);
  const toggle = () => {
    try {
      localStorage.setItem(HIDE_KEY, hidden ? "0" : "1");
    } catch {}
    window.dispatchEvent(new Event(HIDE_EVENT));
  };
  return [hidden, toggle] as const;
}

const MASK = "Rp ••••••";

export type HeroMonth = {
  /** "Desember 2026" */
  label: string;
  /** "Des 2026" (untuk tombol bulan) */
  shortLabel: string;
  isCurrent: boolean;
  prevHref: string;
  /** null bila sudah di bulan berjalan */
  nextHref: string | null;
};

const monthArrow =
  "grid size-8 place-items-center rounded-full text-white/85 outline-none transition-colors hover:bg-white/15 hover:text-white focus-visible:ring-2 focus-visible:ring-white/60";

/** Pilihan bulan di kartu saldo: ‹ Des 2026 ›. Label bulan lalu bisa diketuk untuk kembali ke bulan ini. */
function MonthSwitcher({ month }: { month: HeroMonth }) {
  return (
    <nav aria-label="Pilih bulan" className="flex shrink-0 items-center rounded-full bg-white/12 p-0.5 ring-1 ring-white/15">
      <Link href={month.prevHref} className={monthArrow} aria-label="Bulan sebelumnya" scroll={false}>
        <ChevronLeft className="size-4" aria-hidden />
      </Link>
      {month.isCurrent ? (
        <span className="px-1.5 text-sm font-medium tabular-nums" aria-current="date">
          {month.shortLabel}
        </span>
      ) : (
        <Link
          href="/"
          scroll={false}
          title="Kembali ke bulan ini"
          className="rounded-full px-1.5 text-sm font-medium tabular-nums underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-white/60"
        >
          {month.shortLabel}
        </Link>
      )}
      {month.nextHref ? (
        <Link href={month.nextHref} className={monthArrow} aria-label="Bulan berikutnya" scroll={false}>
          <ChevronRight className="size-4" aria-hidden />
        </Link>
      ) : (
        <span className={`${monthArrow} pointer-events-none opacity-35`} aria-hidden>
          <ChevronRight className="size-4" />
        </span>
      )}
    </nav>
  );
}

export function BalanceHero({
  name,
  avatarUrl,
  balance,
  monthIncome,
  monthExpense,
  month,
}: {
  name: string;
  avatarUrl: string | null;
  balance: number;
  monthIncome: number;
  monthExpense: number;
  month: HeroMonth;
}) {
  const period = month.isCurrent ? "bulan ini" : `di ${month.label}`;
  const greeting = useGreeting();
  const [hidden, toggleHidden] = useHiddenBalance();
  const show = (value: number) => (hidden ? MASK : formatRupiah(value));

  return (
    <section className="relative -mx-4 overflow-hidden rounded-b-[2rem] bg-linear-to-br from-money-from to-money-to px-5 pt-[max(1.5rem,env(safe-area-inset-top))] pb-6 text-white lg:mx-0 lg:rounded-[2rem] lg:p-8">
      {/* Ornamen */}
      <div aria-hidden className="pointer-events-none absolute -top-20 -right-16 size-64 rounded-full bg-white/[0.06]" />
      <div aria-hidden className="pointer-events-none absolute -right-4 -bottom-28 size-56 rounded-full border border-white/10" />

      <div className="relative">
        {/* Sapaan */}
        <div className="flex items-center gap-3">
          <UserAvatar
            name={name}
            avatarUrl={avatarUrl}
            className="size-10 text-sm ring-1 ring-white/20"
            fallbackClassName="bg-white/15 text-white"
          />
          <div className="min-w-0 flex-1">
            <p className="text-sm text-white/85">{greeting},</p>
            <p className="truncate font-semibold">{name}</p>
          </div>
          <MonthSwitcher month={month} />
        </div>

        {/* Saldo */}
        <div className="mt-8">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm text-white/85">{month.isCurrent ? "Saldo kamu" : `Saldo akhir ${month.label}`}</p>
            <button
              type="button"
              onClick={toggleHidden}
              className="-m-2 grid size-10 place-items-center rounded-full text-white/85 outline-none transition-colors hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-white/60"
              aria-label={hidden ? "Tampilkan saldo" : "Sembunyikan saldo"}
              aria-pressed={hidden}
            >
              {hidden ? <EyeOff className="size-5" aria-hidden /> : <Eye className="size-5" aria-hidden />}
            </button>
          </div>
          <p className="mt-1 text-[2.5rem] leading-tight font-semibold tracking-tight tabular-nums">{show(balance)}</p>

          {/* Hijau terang & tangerine di atas pill gelap: kartu ini hijau di mode terang maupun gelap */}
          <dl className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-white/85">
            <div className="flex items-center gap-1.5 rounded-full bg-black/22 px-2.5 py-0.5 text-[#8BE3AE]">
              <ArrowDownLeft className="size-4" aria-hidden />
              <dt className="sr-only">Pemasukan {period}</dt>
              <dd className="tabular-nums">{show(monthIncome)}</dd>
            </div>
            <div className="flex items-center gap-1.5 rounded-full bg-black/22 px-2.5 py-0.5 text-[#FFA552]">
              <ArrowUpRight className="size-4" aria-hidden />
              <dt className="sr-only">Pengeluaran {period}</dt>
              <dd className="tabular-nums">{show(monthExpense)}</dd>
            </div>
            <span className="text-white/85">{period}</span>
          </dl>
        </div>

        {/* Aksi */}
        <div className="mt-6 grid grid-cols-2 gap-3">
          <Link
            href="/pemasukan/baru"
            className="flex h-14 items-center justify-center gap-2 rounded-2xl bg-money-deep font-medium text-white outline-none transition-transform hover:bg-money-deep/90 focus-visible:ring-2 focus-visible:ring-white/60 active:scale-[0.98]"
          >
            <Plus className="size-4.5" aria-hidden />
            Pemasukan
          </Link>
          <Link
            href="/pengeluaran/baru"
            className="flex h-14 items-center justify-center gap-2 rounded-2xl bg-tangerine font-medium text-tangerine-ink outline-none transition-transform hover:bg-tangerine/90 focus-visible:ring-2 focus-visible:ring-white/60 active:scale-[0.98]"
          >
            <Minus className="size-4.5" aria-hidden />
            Pengeluaran
          </Link>
        </div>
      </div>
    </section>
  );
}
