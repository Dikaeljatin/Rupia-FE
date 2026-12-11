"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { DeleteState } from "@/components/confirm-delete-button";
import type { FieldErrors } from "@/lib/api";
import { authedApi } from "@/lib/auth";
import type { Transaction } from "@/lib/transactions";
import { isTransactionType, TX_CONFIG } from "./config";

export type TransactionFormState = { error?: string; fields?: FieldErrors } | undefined;

function text(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

/** Tambah (tanpa id) atau ubah (dengan id) transaksi. Sukses → kembali ke daftar bulan transaksi itu. */
export async function saveTransaction(_prev: TransactionFormState, formData: FormData): Promise<TransactionFormState> {
  const type = text(formData, "type");
  if (!isTransactionType(type)) return { error: "Jenis transaksi tidak valid." };

  const id = text(formData, "id");
  const body = {
    amount: text(formData, "amount"),
    date: text(formData, "date"),
    categoryId: text(formData, "categoryId"),
    note: text(formData, "note"),
  };

  const fields: FieldErrors = {};
  if (!body.amount || Number(body.amount) <= 0) fields.amount = ["Masukkan nominal lebih dari 0."];
  if (!body.categoryId) fields.categoryId = ["Pilih kategori."];
  if (!body.date) fields.date = ["Pilih tanggal."];
  if (Object.keys(fields).length > 0) return { fields };

  const res = id
    ? await authedApi<{ transaction: Transaction }>(`/transactions/${encodeURIComponent(id)}`, { method: "PUT", body })
    : await authedApi<{ transaction: Transaction }>("/transactions", { method: "POST", body: { ...body, type } });

  if (!res.ok) return { error: res.error, fields: res.fields };

  revalidatePath("/", "layout");
  redirect(`${TX_CONFIG[type].slug}?bulan=${res.data.transaction.date.slice(0, 7)}`);
}

export async function deleteTransaction(_prev: DeleteState, formData: FormData): Promise<DeleteState> {
  const type = text(formData, "type");
  const id = text(formData, "id");
  const month = text(formData, "month");
  if (!isTransactionType(type) || !id) return { error: "Data tidak valid." };

  const res = await authedApi(`/transactions/${encodeURIComponent(id)}`, { method: "DELETE" });
  if (!res.ok && res.status !== 404) return { error: res.error };

  revalidatePath("/", "layout");
  redirect(`${TX_CONFIG[type].slug}${month ? `?bulan=${month}` : ""}`);
}
