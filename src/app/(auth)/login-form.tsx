"use client";

import { useActionState } from "react";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/password-input";
import { login } from "./actions";
import { describedBy, Field, FormAlert, SubmitButton } from "@/components/form-parts";

export function LoginForm() {
  const [state, action, pending] = useActionState(login, undefined);
  // Pesan umum hanya ditampilkan jika bukan error per-field.
  const generalError = state?.fields ? undefined : state?.error;

  return (
    <form action={action} className="grid grid-cols-1 gap-5" noValidate>
      <FormAlert message={generalError} />

      <Field id="email" label="Email" errors={state?.fields?.email}>
        <Input
          id="email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="nama@email.com"
          defaultValue={state?.values?.email}
          required
          className="h-10"
          {...describedBy("email", state?.fields?.email)}
        />
      </Field>

      <Field id="password" label="Password" errors={state?.fields?.password}>
        <PasswordInput
          id="password"
          name="password"
          autoComplete="current-password"
          required
          className="h-10"
          {...describedBy("password", state?.fields?.password)}
        />
      </Field>

      <SubmitButton pending={pending}>{pending ? "Memproses…" : "Masuk"}</SubmitButton>
    </form>
  );
}
