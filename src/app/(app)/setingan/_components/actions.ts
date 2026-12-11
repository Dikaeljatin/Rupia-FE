"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { DeleteState } from "@/components/confirm-delete-button";
import type { FieldErrors } from "@/lib/api";
import { authedApi } from "@/lib/auth";
import { deleteSession } from "@/lib/session";
import type { Category } from "@/lib/transactions";
import { categoriesHref } from "./kind";

export type FormState = { error?: string; fields?: FieldErrors; savedAt?: number } | undefined;

function text(formData: FormData, key: string, trim = true) {
  const value = formData.get(key);
  if (typeof value !== "string") return "";
  return trim ? value.trim() : value;
}

// ─── Profil ────────────────────────────────────────────────────

export async function updateProfile(_prev: FormState, formData: FormData): Promise<FormState> {
  const name = text(formData, "name");
  if (name.length < 2) return { fields: { name: ["Nama minimal 2 karakter."] } };

  const res = await authedApi("/auth/me", { method: "PATCH", body: { name } });
  if (!res.ok) return { error: res.error, fields: res.fields };

  revalidatePath("/", "layout");
  return { savedAt: Date.now() };
}

// ─── Password ──────────────────────────────────────────────────

export async function changePassword(_prev: FormState, formData: FormData): Promise<FormState> {
  // Password tidak di-trim: spasi adalah karakter yang sah.
  const currentPassword = text(formData, "currentPassword", false);
  const newPassword = text(formData, "newPassword", false);
  const confirmPassword = text(formData, "confirmPassword", false);

  const fields: FieldErrors = {};
  if (!currentPassword) fields.currentPassword = ["Masukkan password lama."];
  if (newPassword.length < 8) fields.newPassword = ["Password minimal 8 karakter."];
  if (newPassword !== confirmPassword) fields.confirmPassword = ["Konfirmasi password tidak sama."];
  if (Object.keys(fields).length > 0) return { fields };

  const res = await authedApi<{ token: string }>("/auth/password", { method: "PUT", body: { currentPassword, newPassword } });
  if (!res.ok) return { error: res.error, fields: res.fields };

  // Semua sesi dicabut backend. Keluarkan juga perangkat ini agar user masuk ulang dengan password baru.
  await deleteSession();
  redirect("/masuk?pesan=password-diubah");
}

/** Cabut semua sesi di semua perangkat, termasuk perangkat ini. */
export async function logoutEverywhere() {
  await authedApi("/auth/logout-all", { method: "POST" });
  await deleteSession();
  redirect("/masuk");
}

// ─── Kategori ──────────────────────────────────────────────────

export async function saveCategory(_prev: FormState, formData: FormData): Promise<FormState> {
  const id = text(formData, "id");
  const type = text(formData, "type") === "INCOME" ? "INCOME" : "EXPENSE";
  const body = { name: text(formData, "name"), icon: text(formData, "icon"), color: text(formData, "color") };
  if (!body.name) return { fields: { name: ["Beri nama kategori."] } };

  const res = id
    ? await authedApi<{ category: Category }>(`/categories/${encodeURIComponent(id)}`, { method: "PUT", body })
    : await authedApi<{ category: Category }>("/categories", { method: "POST", body: { ...body, type } });
  if (!res.ok) return { error: res.error, fields: res.fields };

  revalidatePath("/", "layout");
  redirect(categoriesHref(res.data.category.type));
}

export async function deleteCategory(_prev: DeleteState, formData: FormData): Promise<DeleteState> {
  const id = text(formData, "id");
  const type = text(formData, "type") === "INCOME" ? "INCOME" : "EXPENSE";
  const res = await authedApi(`/categories/${encodeURIComponent(id)}`, { method: "DELETE" });
  if (!res.ok && res.status !== 404) return { error: res.error };

  revalidatePath("/", "layout");
  redirect(categoriesHref(type));
}

// ─── Hapus akun ────────────────────────────────────────────────

export async function deleteAccount(_prev: FormState, formData: FormData): Promise<FormState> {
  const password = text(formData, "password", false);
  if (!password) return { fields: { password: ["Masukkan password untuk konfirmasi."] } };

  const res = await authedApi("/auth/me", { method: "DELETE", body: { password } });
  if (!res.ok) return { error: res.error, fields: res.fields };

  await deleteSession();
  redirect("/masuk");
}

// ─── Budget ────────────────────────────────────────────────────

export async function saveBudget(_prev: FormState, formData: FormData): Promise<FormState> {
  const categoryId = text(formData, "categoryId");
  const amount = text(formData, "amount");
  if (!amount || Number(amount) <= 0) return { fields: { amount: ["Masukkan budget lebih dari 0."] } };

  const res = await authedApi(`/budgets/${encodeURIComponent(categoryId)}`, { method: "PUT", body: { amount } });
  if (!res.ok) return { error: res.error, fields: res.fields };

  revalidatePath("/", "layout");
  redirect("/setingan/budget");
}

export async function deleteBudget(_prev: DeleteState, formData: FormData): Promise<DeleteState> {
  const categoryId = text(formData, "categoryId");
  const res = await authedApi(`/budgets/${encodeURIComponent(categoryId)}`, { method: "DELETE" });
  if (!res.ok && res.status !== 404) return { error: res.error };

  revalidatePath("/", "layout");
  redirect("/setingan/budget");
}

// ─── Transaksi rutin ───────────────────────────────────────────

export async function saveRecurring(_prev: FormState, formData: FormData): Promise<FormState> {
  const id = text(formData, "id");
  const body = {
    amount: text(formData, "amount"),
    categoryId: text(formData, "categoryId"),
    note: text(formData, "note"),
    frequency: text(formData, "frequency"),
    startDate: text(formData, "startDate"),
    endDate: text(formData, "endDate"),
    active: id ? formData.get("active") === "on" : true,
  };

  const fields: FieldErrors = {};
  if (!body.amount || Number(body.amount) <= 0) fields.amount = ["Masukkan nominal lebih dari 0."];
  if (!body.categoryId) fields.categoryId = ["Pilih kategori."];
  if (!body.startDate) fields.startDate = ["Pilih tanggal mulai."];
  if (Object.keys(fields).length > 0) return { fields };

  const type = text(formData, "type") === "INCOME" ? "INCOME" : "EXPENSE";
  const res = id
    ? await authedApi(`/recurring/${encodeURIComponent(id)}`, { method: "PUT", body })
    : await authedApi("/recurring", { method: "POST", body: { ...body, type } });
  if (!res.ok) return { error: res.error, fields: res.fields };

  revalidatePath("/", "layout");
  redirect("/setingan/rutin");
}

export async function deleteRecurring(_prev: DeleteState, formData: FormData): Promise<DeleteState> {
  const id = text(formData, "id");
  const res = await authedApi(`/recurring/${encodeURIComponent(id)}`, { method: "DELETE" });
  if (!res.ok && res.status !== 404) return { error: res.error };

  revalidatePath("/", "layout");
  redirect("/setingan/rutin");
}

// ─── Foto profil ───────────────────────────────────────────────

/** `image` = data URL hasil perkecil di browser (256×256). Kosong = hapus foto. */
export async function updateAvatar(image: string): Promise<{ error?: string }> {
  const res = image
    ? await authedApi("/auth/avatar", { method: "PUT", body: { image } })
    : await authedApi("/auth/avatar", { method: "DELETE" });
  if (!res.ok) return { error: res.fields?.image?.[0] ?? res.error };

  revalidatePath("/", "layout");
  return {};
}

// ─── Mulai ulang pencatatan ────────────────────────────────────

/** Hapus semua catatan keuangan (akun tetap). Opsional: kembalikan kategori ke bawaan. */
export async function resetData(_prev: FormState, formData: FormData): Promise<FormState> {
  const password = text(formData, "password", false);
  if (!password) return { fields: { password: ["Masukkan password untuk konfirmasi."] } };
  const resetCategories = formData.get("resetCategories") === "on";

  const res = await authedApi("/auth/me/reset", { method: "POST", body: { password, resetCategories } });
  if (!res.ok) return { error: res.error, fields: res.fields };

  revalidatePath("/", "layout");
  redirect("/setingan/mulai-ulang/selesai");
}

// ─── Saldo awal ────────────────────────────────────────────────

/** Simpan saldo awal. Dari halaman sambutan (`next=/`) langsung ke Beranda; dari Setingan tetap di halaman. */
export async function saveOpeningBalance(_prev: FormState, formData: FormData): Promise<FormState> {
  const amount = text(formData, "amount") || "0";
  const next = text(formData, "next");

  const res = await authedApi("/auth/me/opening-balance", { method: "PUT", body: { amount } });
  if (!res.ok) return { error: res.error, fields: res.fields };

  revalidatePath("/", "layout");
  if (next === "/") redirect("/");
  return { savedAt: Date.now() };
}
