"use client";

import { Info } from "lucide-react";
import { describedBy, Field, FormAlert, SubmitButton } from "@/components/form-parts";
import { PasswordInput } from "@/components/password-input";
import { useActionForm } from "@/hooks/use-action-form";
import { changePassword, type FormState } from "./actions";

/** Ganti password. Bila berhasil, user dikeluarkan & diarahkan ke halaman Masuk (lihat action `changePassword`). */
export function PasswordForm() {
  const { state, onSubmit, pending } = useActionForm<FormState>(changePassword, undefined);
  const fields = state?.fields;
  const generalError = fields && Object.keys(fields).length > 0 ? undefined : state?.error;

  return (
    <>
      <p className="mb-5 flex items-start gap-2 rounded-xl bg-muted px-3 py-2.5 text-sm text-muted-foreground">
        <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
        Setelah password diubah, kamu akan diminta masuk lagi dengan password baru di semua perangkat.
      </p>

      <form onSubmit={onSubmit} className="grid grid-cols-1 gap-5" noValidate>
        <FormAlert message={generalError} />

        <Field id="currentPassword" label="Password lama" errors={fields?.currentPassword}>
          <PasswordInput
            id="currentPassword"
            name="currentPassword"
            autoComplete="current-password"
            className="h-11"
            {...describedBy("currentPassword", fields?.currentPassword)}
          />
        </Field>

        <Field id="newPassword" label="Password baru" errors={fields?.newPassword} hint="Minimal 8 karakter.">
          <PasswordInput
            id="newPassword"
            name="newPassword"
            autoComplete="new-password"
            className="h-11"
            {...describedBy("newPassword", fields?.newPassword, true)}
          />
        </Field>

        <Field id="confirmPassword" label="Ulangi password baru" errors={fields?.confirmPassword}>
          <PasswordInput
            id="confirmPassword"
            name="confirmPassword"
            autoComplete="new-password"
            className="h-11"
            {...describedBy("confirmPassword", fields?.confirmPassword)}
          />
        </Field>

        <SubmitButton pending={pending}>{pending ? "Menyimpan…" : "Ubah password"}</SubmitButton>
      </form>
    </>
  );
}
