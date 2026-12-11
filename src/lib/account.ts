import "server-only";
import { authedApi } from "./auth";

export type DataSummary = {
  transactions: number;
  savingGoals: number;
  savingEntries: number;
  budgets: number;
  recurring: number;
  categories: number;
  /** Kategori buatan user (bukan 13 kategori bawaan). */
  customCategories: number;
};

/** Jumlah catatan keuangan milik user, untuk halaman "Mulai ulang pencatatan". */
export async function getDataSummary(): Promise<DataSummary> {
  const res = await authedApi<DataSummary>("/auth/me/data-summary");
  if (!res.ok) throw new Error(res.error);
  return res.data;
}

/** Saldo awal user (uang yang sudah dimiliki sebelum mencatat). */
export async function getOpeningBalance(): Promise<number> {
  const res = await authedApi<{ openingBalance: number }>("/auth/me/opening-balance");
  if (!res.ok) throw new Error(res.error);
  return res.data.openingBalance;
}
