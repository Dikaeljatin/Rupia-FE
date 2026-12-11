"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { DeleteState } from "@/components/confirm-delete-button";
import type { FieldErrors } from "@/lib/api";
import { authedApi } from "@/lib/auth";
import type { SavingGoal } from "@/lib/savings";

export type FormState = { error?: string; fields?: FieldErrors; savedAt?: number } | undefined;

function text(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}
const path = (id: string) => `/saving-goals/${encodeURIComponent(id)}`;

/** Buat (tanpa id) atau ubah (dengan id) target tabungan, lalu buka halaman detailnya. */
export async function saveGoal(_prev: FormState, formData: FormData): Promise<FormState> {
  const id = text(formData, "id");
  const body = {
    name: text(formData, "name"),
    targetAmount: text(formData, "targetAmount"),
    targetDate: text(formData, "targetDate"),
    icon: text(formData, "icon"),
    color: text(formData, "color"),
    note: text(formData, "note"),
  };

  const fields: FieldErrors = {};
  if (!body.name) fields.name = ["Beri nama targetmu."];
  if (!body.targetAmount || Number(body.targetAmount) <= 0) fields.targetAmount = ["Masukkan target lebih dari 0."];
  if (Object.keys(fields).length > 0) return { fields };

  const res = id
    ? await authedApi<{ goal: SavingGoal }>(path(id), { method: "PUT", body })
    : await authedApi<{ goal: SavingGoal }>("/saving-goals", { method: "POST", body });
  if (!res.ok) return { error: res.error, fields: res.fields };

  revalidatePath("/", "layout");
  redirect(`/tabungan/${res.data.goal.id}`);
}

export async function deleteGoal(_prev: DeleteState, formData: FormData): Promise<DeleteState> {
  const id = text(formData, "id");
  const res = await authedApi(path(id), { method: "DELETE" });
  if (!res.ok && res.status !== 404) return { error: res.error };

  revalidatePath("/", "layout");
  redirect("/tabungan");
}

/** Setor / tarik. Tetap di halaman detail; `savedAt` dipakai form untuk mengosongkan isian. */
export async function addEntry(_prev: FormState, formData: FormData): Promise<FormState> {
  const goalId = text(formData, "goalId");
  const body = {
    type: text(formData, "type"),
    amount: text(formData, "amount"),
    date: text(formData, "date"),
    note: text(formData, "note"),
  };
  if (!body.amount || Number(body.amount) <= 0) return { fields: { amount: ["Masukkan nominal lebih dari 0."] } };

  const res = await authedApi(`${path(goalId)}/entries`, { method: "POST", body });
  if (!res.ok) return { error: res.error, fields: res.fields };

  revalidatePath("/", "layout");
  return { savedAt: Date.now() };
}

export async function deleteEntry(_prev: DeleteState, formData: FormData): Promise<DeleteState> {
  const goalId = text(formData, "goalId");
  const entryId = text(formData, "entryId");
  const res = await authedApi(`${path(goalId)}/entries/${encodeURIComponent(entryId)}`, { method: "DELETE" });
  if (!res.ok && res.status !== 404) return { error: res.error };

  revalidatePath("/", "layout");
  return undefined;
}
