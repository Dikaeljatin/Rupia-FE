"use client";

import { LoaderCircle, Trash2 } from "lucide-react";
import { describedBy, Field, FormAlert } from "@/components/form-parts";
import { PasswordInput } from "@/components/password-input";
import { Button } from "@/components/ui/button";
import { useActionForm } from "@/hooks/use-action-form";
import { deleteAccount, type FormState } from "./actions";

export function DeleteAccountForm() {
  const { state, onSubmit, pending } = useActionForm<FormState>(deleteAccount, undefined);
  const fields = state?.fields;
  const generalError = fields && Object.keys(fields).length > 0 ? undefined : state?.error;

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 gap-5" noValidate>
      <FormAlert message={generalError} />
      <Field id="delete-password" label="Masukkan password untuk konfirmasi" errors={fields?.password}>
        <PasswordInput
          id="delete-password"
          name="password"
          autoComplete="current-password"
          className="h-11"
          {...describedBy("delete-password", fields?.password)}
        />
      </Field>
      <Button type="submit" variant="destructive" size="lg" className="h-12 w-full text-base" disabled={pending}>
        {pending ? <LoaderCircle className="animate-spin" aria-hidden /> : <Trash2 aria-hidden />}
        {pending ? "Menghapus akun…" : "Hapus akun saya selamanya"}
      </Button>
    </form>
  );
}
