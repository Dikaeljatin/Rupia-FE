import type { Metadata } from "next";
import { TransactionsView } from "../_transactions/transactions-view";

export const metadata: Metadata = { title: "Pengeluaran" };

export default function PengeluaranPage({ searchParams }: PageProps<"/pengeluaran">) {
  return <TransactionsView type="EXPENSE" searchParams={searchParams} />;
}
