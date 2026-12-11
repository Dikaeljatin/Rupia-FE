"use client";

import Link from "next/link";
import { CircleCheck } from "lucide-react";
import { AmountInput } from "@/components/amount-input";
import { Field, FormAlert, SubmitButton } from "@/components/form-parts";
import { useActionForm } from "@/hooks/use-action-form";
import { saveOpeningBalance, type FormState } from "./actions";

/**
 * Form saldo awal.
 * - `onboarding`: setelah daftar; simpan → Beranda, ada tautan "Lewati".
 * - `settings`: di Setingan; simpan → tetap di halaman dengan pesan tersimpan.
 */
export function OpeningBalanceForm({ mode, defaultValue }: { mode: "onboarding" | "settings"; defaultValue?: number }) {
  const { state, onSubmit, pending } = useActionForm<FormState>(saveOpeningBalance, undefined);
  const fields = state?.fields;
  const generalError = fields && Object.keys(fields).length > 0 ? undefined : state?.error;
  const onboarding = mode === "onboarding";

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 gap-5" noValidate>
      {onboarding && <input type="hidden" name="next" value="/" />}
      <FormAlert message={generalError} />

      <Field
        id="amount"
        label="Uang yang kamu punya sekarang"
        errors={fields?.amount}
        hint="Jumlahkan uang tunai, saldo rekening bank, dan e-wallet."
      >
        <AmountInput
          id="amount"
          name="amount"
          defaultValue={defaultValue || undefined}
          invalid={Boolean(fields?.amount)}
          describedBy={fields?.amount ? "amount-error" : "amount-hint"}
          autoFocus={onboarding}
        />
      </Field>

      <SubmitButton pending={pending}>
        {pending ? "Menyimpan…" : onboarding ? "Simpan & mulai mencatat" : "Simpan saldo awal"}
      </SubmitButton>

      {onboarding ? (
        <Link
          href="/"
          className="text-center text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          Lewati, mulai dari Rp 0
        </Link>
      ) : (
        <p aria-live="polite" className="flex items-center justify-center gap-1.5 text-sm text-income empty:hidden">
          {state?.savedAt ? (
            <>
              <CircleCheck className="size-4" aria-hidden />
              Saldo awal tersimpan
            </>
          ) : null}
        </p>
      )}
    </form>
  );
}
