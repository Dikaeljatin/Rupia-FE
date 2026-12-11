"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const MAX_DIGITS = 13; // batas Decimal(15, 2) di database

function toDigits(value: string) {
  return value.replace(/\D/g, "").replace(/^0+/, "").slice(0, MAX_DIGITS);
}

/**
 * Input nominal Rupiah: tampil "1.250.000", terkirim "1250000" lewat input tersembunyi `name`.
 */
export function AmountInput({
  id,
  name,
  defaultValue,
  invalid,
  describedBy,
  autoFocus,
}: {
  id: string;
  name: string;
  defaultValue?: number;
  invalid?: boolean;
  describedBy?: string;
  autoFocus?: boolean;
}) {
  const [digits, setDigits] = useState(() => (defaultValue ? toDigits(String(Math.round(defaultValue))) : ""));
  const display = digits ? Number(digits).toLocaleString("id-ID") : "";

  return (
    <div
      className={cn(
        "flex h-16 items-center gap-3 rounded-2xl border border-input bg-card px-4 transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50",
        invalid && "border-destructive ring-3 ring-destructive/20",
      )}
    >
      <span className="text-xl font-medium text-muted-foreground">Rp</span>
      <input
        id={id}
        inputMode="numeric"
        autoComplete="off"
        placeholder="0"
        value={display}
        onChange={(e) => setDigits(toDigits(e.target.value))}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        autoFocus={autoFocus}
        className="h-full w-full min-w-0 bg-transparent text-3xl font-semibold tracking-tight tabular-nums outline-none placeholder:text-muted-foreground/50"
      />
      <input type="hidden" name={name} value={digits} />
    </div>
  );
}
