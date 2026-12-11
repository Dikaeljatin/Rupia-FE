"use client";

import { useState } from "react";
import { AmountInput } from "@/components/amount-input";
import { CategoryChips } from "@/components/category-chips";
import { describedBy, Field, FormAlert, SubmitButton } from "@/components/form-parts";
import { Input } from "@/components/ui/input";
import { useActionForm } from "@/hooks/use-action-form";
import type { Frequency, RecurringRule } from "@/lib/planning";
import type { Category, TransactionType } from "@/lib/transactions";
import { cn } from "@/lib/utils";
import { saveRecurring, type FormState } from "./actions";

function Segmented<T extends string>({
  name,
  label,
  options,
  value,
  onChange,
}: {
  name: string;
  label: string;
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div role="radiogroup" aria-label={label} className="grid grid-cols-2 gap-1 rounded-xl bg-muted p-1">
      {options.map((o) => (
        <label key={o.value} className="cursor-pointer">
          <input
            type="radio"
            name={name}
            value={o.value}
            checked={value === o.value}
            onChange={() => onChange(o.value)}
            className="peer sr-only"
          />
          <span
            className={cn(
              "flex h-10 items-center justify-center rounded-lg text-sm font-medium text-muted-foreground transition-colors",
              "peer-checked:bg-card peer-checked:text-foreground peer-checked:shadow-sm peer-focus-visible:ring-3 peer-focus-visible:ring-ring/50",
            )}
          >
            {o.label}
          </span>
        </label>
      ))}
    </div>
  );
}

export function RecurringForm({
  rule,
  categories,
  defaultDate,
}: {
  rule?: RecurringRule;
  categories: { INCOME: Category[]; EXPENSE: Category[] };
  defaultDate: string;
}) {
  const { state, onSubmit, pending } = useActionForm<FormState>(saveRecurring, undefined);
  const [type, setType] = useState<TransactionType>(rule?.type ?? "EXPENSE");
  const [frequency, setFrequency] = useState<Frequency>(rule?.frequency ?? "MONTHLY");
  const fields = state?.fields;
  const generalError = fields && Object.keys(fields).length > 0 ? undefined : state?.error;

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 gap-6" noValidate>
      {rule && <input type="hidden" name="id" value={rule.id} />}
      {rule && <input type="hidden" name="type" value={rule.type} />}
      <FormAlert message={generalError} />

      {!rule && (
        <Segmented
          name="type"
          label="Jenis"
          value={type}
          onChange={setType}
          options={[
            { value: "EXPENSE", label: "Pengeluaran" },
            { value: "INCOME", label: "Pemasukan" },
          ]}
        />
      )}

      <Field id="amount" label="Nominal" errors={fields?.amount}>
        <AmountInput
          id="amount"
          name="amount"
          defaultValue={rule?.amount}
          invalid={Boolean(fields?.amount)}
          describedBy={fields?.amount ? "amount-error" : undefined}
        />
      </Field>

      {/* key: daftar kategori diganti saat jenis berubah */}
      <CategoryChips key={type} name="categoryId" categories={categories[type]} defaultValue={rule?.category?.id} errors={fields?.categoryId} />

      <div className="grid grid-cols-1 gap-2">
        <p className="text-sm font-medium">Ulangi</p>
        <Segmented
          name="frequency"
          label="Frekuensi"
          value={frequency}
          onChange={setFrequency}
          options={[
            { value: "MONTHLY", label: "Tiap bulan" },
            { value: "WEEKLY", label: "Tiap minggu" },
          ]}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Field
          id="startDate"
          label="Mulai"
          errors={fields?.startDate}
          hint={frequency === "MONTHLY" ? "Tanggalnya jadi patokan tiap bulan." : "Harinya jadi patokan tiap minggu."}
        >
          <Input
            id="startDate"
            name="startDate"
            type="date"
            defaultValue={rule?.startDate ?? defaultDate}
            className="h-11"
            {...describedBy("startDate", fields?.startDate, true)}
          />
        </Field>
        <Field id="endDate" label="Selesai (opsional)" errors={fields?.endDate} hint="Kosongkan jika tanpa batas.">
          <Input
            id="endDate"
            name="endDate"
            type="date"
            defaultValue={rule?.endDate ?? ""}
            className="h-11"
            {...describedBy("endDate", fields?.endDate, true)}
          />
        </Field>
      </div>

      <Field id="note" label="Catatan (opsional)" errors={fields?.note}>
        <Input
          id="note"
          name="note"
          maxLength={200}
          defaultValue={rule?.note ?? ""}
          placeholder={type === "INCOME" ? "Contoh: Gaji bulanan" : "Contoh: Internet rumah"}
          className="h-11"
          {...describedBy("note", fields?.note)}
        />
      </Field>

      {rule && (
        <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl bg-card p-4 ring-1 ring-border">
          <span>
            <span className="block font-medium">Aktif</span>
            <span className="block text-sm text-muted-foreground">Matikan untuk menjeda tanpa menghapus.</span>
          </span>
          <input type="checkbox" name="active" defaultChecked={rule.active} className="peer sr-only" />
          <span
            aria-hidden
            className="relative h-6 w-11 shrink-0 rounded-full bg-muted-foreground/30 transition-colors peer-checked:bg-primary peer-focus-visible:ring-3 peer-focus-visible:ring-ring/50 after:absolute after:top-0.5 after:left-0.5 after:size-5 after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:after:translate-x-5"
          />
        </label>
      )}

      <SubmitButton pending={pending}>{pending ? "Menyimpan…" : rule ? "Simpan perubahan" : "Buat transaksi rutin"}</SubmitButton>
    </form>
  );
}
