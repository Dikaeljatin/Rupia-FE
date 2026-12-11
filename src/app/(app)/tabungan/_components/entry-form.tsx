"use client";

import { startTransition, useActionState, useState, type FormEvent } from "react";
import { ArrowDownToLine, ArrowUpFromLine, CircleCheck } from "lucide-react";
import { AmountInput } from "@/components/amount-input";
import { describedBy, Field, FormAlert, SubmitButton } from "@/components/form-parts";
import { Input } from "@/components/ui/input";
import { formatRupiah } from "@/lib/format";
import { cn } from "@/lib/utils";
import { addEntry } from "./actions";

type EntryType = "DEPOSIT" | "WITHDRAW";

/** Form setor / tarik di halaman detail target tabungan. */
export function EntryForm({
  goalId,
  savedAmount,
  availableBalance,
  defaultDate,
}: {
  goalId: string;
  savedAmount: number;
  availableBalance: number;
  defaultDate: string;
}) {
  const [state, action, pending] = useActionState(addEntry, undefined);
  const [type, setType] = useState<EntryType>("DEPOSIT");
  const fields = state?.fields;
  const generalError = fields && Object.keys(fields).length > 0 ? undefined : state?.error;
  const limit = type === "DEPOSIT" ? Math.max(0, availableBalance) : savedAmount;

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => action(formData));
  }

  return (
    <section aria-labelledby="entry-title" className="rounded-2xl bg-card p-5 ring-1 ring-border">
      <h2 id="entry-title" className="font-semibold">
        Setor atau tarik
      </h2>

      {/* `key` berubah setelah sukses → isian dikosongkan */}
      <form key={state?.savedAt ?? 0} onSubmit={onSubmit} className="mt-4 grid grid-cols-1 gap-5" noValidate>
        <input type="hidden" name="goalId" value={goalId} />

        {/* Pilihan setor / tarik */}
        <div role="radiogroup" aria-label="Jenis" className="grid grid-cols-2 gap-1 rounded-xl bg-muted p-1">
          {(
            [
              { value: "DEPOSIT", label: "Setor", icon: ArrowDownToLine },
              { value: "WITHDRAW", label: "Tarik", icon: ArrowUpFromLine },
            ] as const
          ).map(({ value, label, icon: Icon }) => (
            <label key={value} className="cursor-pointer">
              <input
                type="radio"
                name="type"
                value={value}
                checked={type === value}
                onChange={() => setType(value)}
                className="peer sr-only"
              />
              <span
                className={cn(
                  "flex h-10 items-center justify-center gap-2 rounded-lg text-sm font-medium text-muted-foreground transition-colors",
                  "peer-checked:bg-card peer-checked:text-foreground peer-checked:shadow-sm peer-focus-visible:ring-3 peer-focus-visible:ring-ring/50",
                )}
              >
                <Icon className="size-4" aria-hidden />
                {label}
              </span>
            </label>
          ))}
        </div>

        <FormAlert message={generalError} />

        <Field
          id="amount"
          label="Nominal"
          errors={fields?.amount}
          hint={type === "DEPOSIT" ? `Saldo tersedia ${formatRupiah(limit)}` : `Isi tabungan ${formatRupiah(limit)}`}
        >
          <AmountInput
            id="amount"
            name="amount"
            invalid={Boolean(fields?.amount)}
            describedBy={fields?.amount ? "amount-error" : "amount-hint"}
          />
        </Field>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Field id="entry-date" label="Tanggal" errors={fields?.date}>
            <Input
              id="entry-date"
              name="date"
              type="date"
              defaultValue={defaultDate}
              className="h-11"
              {...describedBy("entry-date", fields?.date)}
            />
          </Field>
          <Field id="entry-note" label="Catatan (opsional)" errors={fields?.note}>
            <Input
              id="entry-note"
              name="note"
              maxLength={200}
              placeholder={type === "DEPOSIT" ? "Contoh: Sisa gaji" : "Contoh: Bayar DP hotel"}
              className="h-11"
              {...describedBy("entry-note", fields?.note)}
            />
          </Field>
        </div>

        <SubmitButton pending={pending}>
          {pending ? "Menyimpan…" : type === "DEPOSIT" ? "Setor ke tabungan" : "Tarik dari tabungan"}
        </SubmitButton>

        <p aria-live="polite" className="-mt-2 flex items-center justify-center gap-1.5 text-sm text-income empty:hidden">
          {state?.savedAt ? (
            <>
              <CircleCheck className="size-4" aria-hidden />
              Tersimpan
            </>
          ) : null}
        </p>
      </form>
    </section>
  );
}
