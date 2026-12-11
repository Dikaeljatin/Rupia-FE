import "server-only";
import { authedApi } from "./auth";
import type { TransactionType } from "./transactions";

// ─── Budget ────────────────────────────────────────────────────

export type BudgetItem = {
  categoryId: string;
  name: string;
  icon: string | null;
  color: string | null;
  /** null = belum diberi budget */
  limit: number | null;
  spent: number;
};

export type BudgetList = { month: string; totalLimit: number; totalSpent: number; items: BudgetItem[] };

export async function listBudgets(): Promise<BudgetList> {
  const res = await authedApi<BudgetList>("/budgets");
  if (!res.ok) throw new Error(res.error);
  return res.data;
}

// ─── Transaksi rutin ───────────────────────────────────────────

export type Frequency = "WEEKLY" | "MONTHLY";

export type RecurringRule = {
  id: string;
  type: TransactionType;
  amount: number;
  note: string | null;
  frequency: Frequency;
  startDate: string;
  nextDate: string;
  endDate: string | null;
  active: boolean;
  category: { id: string; name: string; icon: string | null; color: string | null } | null;
};

export async function listRecurring(): Promise<RecurringRule[]> {
  const res = await authedApi<{ items: RecurringRule[] }>("/recurring");
  if (!res.ok) throw new Error(res.error);
  return res.data.items;
}

/** null jika tidak ditemukan / bukan milik user. */
export async function getRecurring(id: string): Promise<RecurringRule | null> {
  const res = await authedApi<{ recurring: RecurringRule }>(`/recurring/${encodeURIComponent(id)}`);
  if (!res.ok) {
    if (res.status === 404) return null;
    throw new Error(res.error);
  }
  return res.data.recurring;
}
