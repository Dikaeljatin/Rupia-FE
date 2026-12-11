import type { Metadata } from "next";
import { NewTransactionPage } from "../../_transactions/form-pages";

export const metadata: Metadata = { title: "Tambah pemasukan" };

export default function TambahPemasukanPage() {
  return <NewTransactionPage type="INCOME" />;
}
