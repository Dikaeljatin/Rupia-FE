import "server-only";
import { authedApi } from "./auth";

export type DashboardTransaction = {
  id: string;
  type: "INCOME" | "EXPENSE";
  amount: number;
  note: string | null;
  date: string;
  category: { name: string; icon: string | null; color: string | null } | null;
};

export type DashboardSavingGoal = {
  id: string;
  name: string;
  icon: string | null;
  color: string | null;
  targetAmount: number;
  savedAmount: number;
};

export type TrendPoint = { month: string; income: number; expense: number };

export type CategorySpend = {
  categoryId: string | null;
  name: string;
  icon: string | null;
  color: string | null;
  amount: number;
};

export type BudgetStatus = {
  categoryId: string;
  name: string;
  icon: string | null;
  color: string | null;
  limit: number;
  spent: number;
};

export type Dashboard = {
  balance: number;
  totalSaved: number;
  /** Bulan yang ditampilkan. Bulan lalu: saldo = saldo pada akhir bulan itu. */
  month: { key: string; isCurrent: boolean; income: number; expense: number };
  savingGoals: DashboardSavingGoal[];
  /** 6 bulan terakhir, bulan berjalan di akhir. */
  trend: TrendPoint[];
  /** Pengeluaran bulan ini per kategori (5 teratas + "Lainnya"). */
  expenseByCategory: CategorySpend[];
  /** Budget yang diatur, paling mendekati batas di depan. */
  budgets: BudgetStatus[];
  recentTransactions: DashboardTransaction[];
};

/** Ringkasan beranda. Membaca cookie, jadi panggil di dalam <Suspense>. Tidak di-cache agar selalu terbaru. */
export async function getDashboard(month?: string): Promise<Dashboard> {
  const res = await authedApi<Dashboard>(month ? `/dashboard?month=${month}` : "/dashboard");
  if (!res.ok) throw new Error(res.error);
  return res.data;
}
