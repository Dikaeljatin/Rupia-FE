import type { Metadata } from "next";
import { TransactionsView } from "../_transactions/transactions-view";

export const metadata: Metadata = { title: "Pemasukan" };

export default function PemasukanPage({ searchParams }: PageProps<"/pemasukan">) {
  return <TransactionsView type="INCOME" searchParams={searchParams} />;
}
