"use client";

import { useState } from "react";
import type { TrendPoint } from "@/lib/dashboard";
import { formatCompact, formatRupiah } from "@/lib/format";
import { cn } from "@/lib/utils";

const shortMonth = new Intl.DateTimeFormat("id-ID", { month: "short", timeZone: "UTC" });
const longMonth = new Intl.DateTimeFormat("id-ID", { month: "long", year: "numeric", timeZone: "UTC" });
const toDate = (key: string) => new Date(`${key}-01T00:00:00Z`);

/** Batas atas sumbu yang "bulat": 1, 2, 2.5, 5 × 10^n. */
function niceMax(value: number) {
  if (value <= 0) return 1;
  const step = 10 ** Math.floor(Math.log10(value));
  return [1, 2, 2.5, 5, 10].map((m) => m * step).find((v) => v >= value) ?? value;
}

const SERIES = [
  { key: "income", label: "Pemasukan", color: "var(--chart-income)" },
  { key: "expense", label: "Pengeluaran", color: "var(--chart-expense)" },
] as const;

/** Batang berpasangan pemasukan vs pengeluaran per bulan, dengan tooltip saat disentuh/hover/fokus. */
export function CashflowChart({ data }: { data: TrendPoint[] }) {
  const [active, setActive] = useState<number | null>(null);
  const max = niceMax(Math.max(0, ...data.flatMap((d) => [d.income, d.expense])));
  const ticks = [max, max / 2, 0];
  const empty = data.every((d) => d.income === 0 && d.expense === 0);
  const current = data.length - 1;

  return (
    <section aria-labelledby="cashflow-title" className="rounded-2xl bg-card p-5 ring-1 ring-border">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
        <h2 id="cashflow-title" className="font-semibold">
          Arus kas 6 bulan
        </h2>
        {/* Legenda */}
        <ul className="flex gap-4 text-xs text-muted-foreground">
          {SERIES.map((s) => (
            <li key={s.key} className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-sm" style={{ backgroundColor: s.color }} aria-hidden />
              {s.label}
            </li>
          ))}
        </ul>
      </div>

      {empty ? (
        <p className="mt-6 rounded-xl border border-dashed px-4 py-10 text-center text-sm text-muted-foreground">
          Grafik muncul setelah kamu mencatat pemasukan atau pengeluaran.
        </p>
      ) : (
        <div className="mt-5 flex gap-2" onMouseLeave={() => setActive(null)}>
          {/* Sumbu Y */}
          <div className="flex h-44 flex-col justify-between pb-6 text-right text-[11px] text-muted-foreground tabular-nums" aria-hidden>
            {ticks.map((t) => (
              <span key={t} className="-translate-y-1/2 leading-none first:translate-y-0 last:translate-y-0">
                {formatCompact(t)}
              </span>
            ))}
          </div>

          {/* Area plot */}
          <div className="relative min-w-0 flex-1">
            {/* Garis bantu */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-38 border-t border-dashed border-border" aria-hidden />
            <div className="pointer-events-none absolute inset-x-0 top-19 border-t border-dashed border-border" aria-hidden />

            <ol className="relative grid h-44 grid-cols-6">
              {data.map((d, i) => {
                const label = `${longMonth.format(toDate(d.month))}: pemasukan ${formatRupiah(d.income)}, pengeluaran ${formatRupiah(d.expense)}`;
                return (
                  <li key={d.month} className="flex min-w-0 flex-col">
                    <button
                      type="button"
                      aria-label={label}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      onBlur={() => setActive(null)}
                      onClick={() => setActive(active === i ? null : i)}
                      className={cn(
                        "flex h-38 items-end justify-center gap-0.5 rounded-lg border-b border-border outline-none transition-colors",
                        active === i && "bg-muted/70",
                        "focus-visible:ring-3 focus-visible:ring-ring/50",
                      )}
                    >
                      {SERIES.map((s) => (
                        <span
                          key={s.key}
                          className="w-full max-w-3.5 rounded-t-[4px] transition-[height] duration-500 ease-out"
                          style={{ height: `${(d[s.key] / max) * 100}%`, backgroundColor: s.color, minHeight: d[s.key] > 0 ? 2 : 0 }}
                        />
                      ))}
                    </button>
                    <span
                      className={cn(
                        "mt-1.5 text-center text-[11px] text-muted-foreground",
                        i === current && "font-semibold text-foreground",
                      )}
                      aria-hidden
                    >
                      {shortMonth.format(toDate(d.month))}
                    </span>
                  </li>
                );
              })}
            </ol>

            {/* Tooltip */}
            {active !== null && data[active] && (
              <div
                role="status"
                className={cn(
                  "pointer-events-none absolute top-0 z-10 w-48 rounded-xl border bg-popover p-3 text-xs text-popover-foreground shadow-lg",
                  active <= 1 ? "left-0" : active >= 4 ? "right-0" : "left-1/2 -translate-x-1/2",
                )}
              >
                <p className="font-semibold">{longMonth.format(toDate(data[active].month))}</p>
                <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 tabular-nums">
                  {SERIES.map((s) => (
                    <div key={s.key} className="contents">
                      <dt className="flex items-center gap-1.5 text-muted-foreground">
                        <span className="size-2 rounded-sm" style={{ backgroundColor: s.color }} aria-hidden />
                        {s.label}
                      </dt>
                      <dd className="text-right font-medium">{formatRupiah(data[active][s.key])}</dd>
                    </div>
                  ))}
                  <dt className="border-t pt-1 text-muted-foreground">Selisih</dt>
                  <dd className="border-t pt-1 text-right font-semibold">
                    {formatRupiah(data[active].income - data[active].expense)}
                  </dd>
                </dl>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tabel untuk pembaca layar */}
      <table className="sr-only">
        <caption>Pemasukan dan pengeluaran per bulan</caption>
        <thead>
          <tr>
            <th scope="col">Bulan</th>
            <th scope="col">Pemasukan</th>
            <th scope="col">Pengeluaran</th>
          </tr>
        </thead>
        <tbody>
          {data.map((d) => (
            <tr key={d.month}>
              <th scope="row">{longMonth.format(toDate(d.month))}</th>
              <td>{formatRupiah(d.income)}</td>
              <td>{formatRupiah(d.expense)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
