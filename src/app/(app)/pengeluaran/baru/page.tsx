import type { Metadata } from "next";
import { NewTransactionPage } from "../../_transactions/form-pages";

export const metadata: Metadata = { title: "Tambah pengeluaran" };

export default function TambahPengeluaranPage() {
  return <NewTransactionPage type="EXPENSE" />;
}
