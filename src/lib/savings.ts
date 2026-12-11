import "server-only";
import { authedApi } from "./auth";

export type SavingGoal = {
  id: string;
  name: string;
  targetAmount: number;
  savedAmount: number;
  targetDate: string | null; // YYYY-MM-DD
  note: string | null;
  icon: string | null;
  color: string | null;
  createdAt: string;
};

export type SavingEntry = {
  id: string;
  type: "DEPOSIT" | "WITHDRAW";
  amount: number;
  note: string | null;
  date: string;
};

export type SavingGoalList = { totalSaved: number; availableBalance: number; items: SavingGoal[] };
export type SavingGoalDetail = { goal: SavingGoal; availableBalance: number; entries: SavingEntry[] };

export async function listGoals(): Promise<SavingGoalList> {
  const res = await authedApi<SavingGoalList>("/saving-goals");
  if (!res.ok) throw new Error(res.error);
  return res.data;
}

/** null jika tidak ditemukan / bukan milik user. */
export async function getGoal(id: string): Promise<SavingGoalDetail | null> {
  const res = await authedApi<SavingGoalDetail>(`/saving-goals/${encodeURIComponent(id)}`);
  if (!res.ok) {
    if (res.status === 404) return null;
    throw new Error(res.error);
  }
  return res.data;
}

/** Persentase 0–100 (dibulatkan ke bawah agar 99,6% tidak tampil 100%). */
export function goalPercent(goal: Pick<SavingGoal, "savedAmount" | "targetAmount">) {
  if (goal.targetAmount <= 0) return 0;
  return Math.max(0, Math.min(100, Math.floor((goal.savedAmount / goal.targetAmount) * 100)));
}
