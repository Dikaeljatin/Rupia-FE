"use client";

import { useActionState } from "react";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/password-input";
import { register } from "./actions";
import { AUTH_FORM_CLASS, AUTH_INPUT_CLASS } from "./auth-card";
import { describedBy, Field, FormAlert, SubmitButton } from "@/components/form-parts";

export function RegisterForm() {
  const [state, action, pending] = useActionState(register, undefined);
  const fields = state?.fields;
  const generalError = fields ? undefined : state?.error;

  return (
    <form action={action} className={AUTH_FORM_CLASS} noValidate>
      <FormAlert message={generalError} />

      <Field id="name" label="Nama" errors={fields?.name}>
        <Input
          id="name"
          name="name"
          autoComplete="name"
          placeholder="Nama panggilanmu"
          defaultValue={state?.values?.name}
          required
          className={AUTH_INPUT_CLASS}
          {...describedBy("name", fields?.name)}
        />
      </Field>

      <Field id="email" label="Email" errors={fields?.email}>
        <Input
          id="email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="nama@email.com"
          defaultValue={state?.values?.email}
          required
          className={AUTH_INPUT_CLASS}
          {...describedBy("email", fields?.email)}
        />
      </Field>

      <Field id="password" label="Password" errors={fields?.password} hint="Minimal 8 karakter.">
        <PasswordInput
          id="password"
          name="password"
          autoComplete="new-password"
          minLength={8}
          required
          className={AUTH_INPUT_CLASS}
          {...describedBy("password", fields?.password, true)}
        />
      </Field>

      <SubmitButton pending={pending}>{pending ? "Membuat akun…" : "Buat akun"}</SubmitButton>
    </form>
  );
}
