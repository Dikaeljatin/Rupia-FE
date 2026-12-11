import "server-only";
import { authedApi } from "./auth";

export type TransactionType = "INCOME" | "EXPENSE";

export type Category = {
  id: string;
  name: string;
  type: TransactionType;
  icon: string | null;
  color: string | null;
  /** Jumlah transaksi yang memakai kategori ini. */
  transactionCount?: number;
};

export type Transaction = {
  id: string;
  type: TransactionType;
  amount: number;
  note: string | null;
  date: string; // YYYY-MM-DD
  /** Terisi bila dibuat otomatis oleh transaksi rutin. */
  recurringId?: string | null;
  category: Omit<Category, "type"> | null;
};

export type TransactionList = {
  month: string; // YYYY-MM
  total: number;
  count: number;
  items: Transaction[];
};

export async function listCategories(type: TransactionType): Promise<Category[]> {
  const res = await authedApi<{ items: Category[] }>(`/categories?type=${type}`);
  if (!res.ok) throw new Error(res.error);
  return res.data.items;
}

export async function listTransactions(type: TransactionType, month: string): Promise<TransactionList> {
  const res = await authedApi<TransactionList>(`/transactions?type=${type}&month=${month}`);
  if (!res.ok) throw new Error(res.error);
  return res.data;
}

/** Mengembalikan null jika tidak ditemukan / bukan milik user. */
export async function getTransaction(id: string): Promise<Transaction | null> {
  const res = await authedApi<{ transaction: Transaction }>(`/transactions/${encodeURIComponent(id)}`);
  if (!res.ok) {
    if (res.status === 404) return null;
    throw new Error(res.error);
  }
  return res.data.transaction;
}

/** Detail kategori (dengan jumlah transaksi). null jika tidak ditemukan / bukan milik user. */
export async function getCategory(id: string): Promise<Category | null> {
  const res = await authedApi<{ category: Category }>(`/categories/${encodeURIComponent(id)}`);
  if (!res.ok) {
    if (res.status === 404) return null;
    throw new Error(res.error);
  }
  return res.data.category;
}
