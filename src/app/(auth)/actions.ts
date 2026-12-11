"use server";

import { redirect } from "next/navigation";
import { api, type FieldErrors } from "@/lib/api";
import type { User } from "@/lib/auth";
import { createSession, deleteSession } from "@/lib/session";

export type AuthFormState =
  | {
      error?: string;
      fields?: FieldErrors;
      /** Nilai yang diketik user, agar form tidak kosong lagi setelah gagal. */
      values?: { name?: string; email?: string };
    }
  | undefined;

type AuthResponse = { user: User; token: string };

function text(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

export async function login(_prev: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const email = text(formData, "email").trim();
  const password = text(formData, "password");

  const res = await api<AuthResponse>("/auth/login", { method: "POST", body: { email, password } });
  if (!res.ok) {
    return { error: res.error, fields: res.fields, values: { email } };
  }

  await createSession(res.data.token);
  redirect("/");
}

export async function register(_prev: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const name = text(formData, "name").trim();
  const email = text(formData, "email").trim();
  const password = text(formData, "password");

  const res = await api<AuthResponse>("/auth/register", { method: "POST", body: { name, email, password } });
  if (!res.ok) {
    return { error: res.error, fields: res.fields, values: { name, email } };
  }

  await createSession(res.data.token);
  // User baru: tanyakan saldo awal dulu sebelum masuk Beranda.
  redirect("/selamat-datang");
}

export async function logout() {
  await deleteSession();
  redirect("/masuk");
}
