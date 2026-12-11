"use client";

import { startTransition, useActionState, type FormEvent } from "react";
import { CircleAlert, LoaderCircle } from "lucide-react";
import { AmountInput } from "@/components/amount-input";
import { CategoryIcon } from "@/components/category-icon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Category, Transaction, TransactionType } from "@/lib/transactions";
import { cn } from "@/lib/utils";
import { saveTransaction } from "./actions";

export function TransactionForm({
  type,
  categories,
  transaction,
  defaultDate,
}: {
  type: TransactionType;
  categories: Category[];
  transaction?: Transaction;
  defaultDate: string;
}) {
  const [state, action, pending] = useActionState(saveTransaction, undefined);
  const fields = state?.fields;
  const generalError = fields && Object.keys(fields).length > 0 ? undefined : state?.error;

  // Kirim manual (bukan `action={...}`) supaya isian form tidak di-reset React saat ada error.
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => action(formData));
  }

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 gap-6" noValidate>
      <input type="hidden" name="type" value={type} />
      {transaction && <input type="hidden" name="id" value={transaction.id} />}

      {generalError && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-destructive/30 bg-destructive/5 px-3 py-2.5 text-sm text-destructive"
        >
          <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
          {generalError}
        </div>
      )}

      {/* Nominal */}
      <div className="grid grid-cols-1 gap-2">
        <Label htmlFor="amount">Nominal</Label>
        <AmountInput
          id="amount"
          name="amount"
          defaultValue={transaction?.amount}
          invalid={Boolean(fields?.amount)}
          describedBy={fields?.amount ? "amount-error" : undefined}
          autoFocus={!transaction}
        />
        <FieldError id="amount-error" errors={fields?.amount} />
      </div>

      {/* Kategori */}
      <fieldset className="grid grid-cols-1 gap-2" aria-describedby={fields?.categoryId ? "category-error" : undefined}>
        <legend className="mb-2 text-sm font-medium">Kategori</legend>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
          {categories.map((c) => (
            <label key={c.id} className="cursor-pointer">
              <input
                type="radio"
                name="categoryId"
                value={c.id}
                defaultChecked={transaction?.category?.id === c.id}
                className="peer sr-only"
              />
              <span
                className={cn(
                  "flex h-full flex-col items-center gap-2 rounded-xl border bg-card px-2 py-3 text-center text-xs font-medium transition-colors",
                  "hover:bg-muted peer-checked:border-primary peer-checked:bg-accent peer-checked:text-accent-foreground",
                  "peer-focus-visible:ring-3 peer-focus-visible:ring-ring/50",
                )}
              >
                <CategoryIcon icon={c.icon} color={c.color} />
                <span className="line-clamp-2">{c.name}</span>
              </span>
            </label>
          ))}
        </div>
        <FieldError id="category-error" errors={fields?.categoryId} />
      </fieldset>

      {/* Tanggal & catatan */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="grid grid-cols-1 gap-2">
          <Label htmlFor="date">Tanggal</Label>
          <Input
            id="date"
            name="date"
            type="date"
            defaultValue={transaction?.date ?? defaultDate}
            required
            className="h-11"
            aria-invalid={fields?.date ? true : undefined}
            aria-describedby={fields?.date ? "date-error" : undefined}
          />
          <FieldError id="date-error" errors={fields?.date} />
        </div>
        <div className="grid grid-cols-1 gap-2">
          <Label htmlFor="note">
            Catatan <span className="font-normal text-muted-foreground">(opsional)</span>
          </Label>
          <Input
            id="note"
            name="note"
            maxLength={200}
            defaultValue={transaction?.note ?? ""}
            placeholder={type === "INCOME" ? "Contoh: Gaji bulan Desember" : "Contoh: Makan siang bareng tim"}
            className="h-11"
            aria-invalid={fields?.note ? true : undefined}
            aria-describedby={fields?.note ? "note-error" : undefined}
          />
          <FieldError id="note-error" errors={fields?.note} />
        </div>
      </div>

      <Button type="submit" size="lg" className="h-12 w-full text-base" disabled={pending} aria-busy={pending}>
        {pending && <LoaderCircle className="animate-spin" aria-hidden />}
        {pending ? "Menyimpan…" : "Simpan"}
      </Button>
    </form>
  );
}

function FieldError({ id, errors }: { id: string; errors?: string[] }) {
  if (!errors?.length) return null;
  return (
    <p id={id} className="text-sm text-destructive">
      {errors[0]}
    </p>
  );
}
