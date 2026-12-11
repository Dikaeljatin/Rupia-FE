"use client";

import { AmountInput } from "@/components/amount-input";
import { Field, FormAlert, SubmitButton } from "@/components/form-parts";
import { useActionForm } from "@/hooks/use-action-form";
import { saveBudget, type FormState } from "./actions";

export function BudgetForm({ categoryId, limit }: { categoryId: string; limit: number | null }) {
  const { state, onSubmit, pending } = useActionForm<FormState>(saveBudget, undefined);
  const fields = state?.fields;
  const generalError = fields && Object.keys(fields).length > 0 ? undefined : state?.error;

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 gap-5" noValidate>
      <input type="hidden" name="categoryId" value={categoryId} />
      <FormAlert message={generalError} />
      <Field id="amount" label="Batas per bulan" errors={fields?.amount} hint="Berlaku setiap bulan, dihitung ulang tiap tanggal 1.">
        <AmountInput
          id="amount"
          name="amount"
          defaultValue={limit ?? undefined}
          invalid={Boolean(fields?.amount)}
          describedBy={fields?.amount ? "amount-error" : "amount-hint"}
          autoFocus
        />
      </Field>
      <SubmitButton pending={pending}>{pending ? "Menyimpan…" : "Simpan budget"}</SubmitButton>
    </form>
  );
}
