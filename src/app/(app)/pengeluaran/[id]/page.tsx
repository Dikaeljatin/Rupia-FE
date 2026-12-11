import type { Metadata } from "next";
import { EditTransactionPage } from "../../_transactions/form-pages";

export const metadata: Metadata = { title: "Ubah pengeluaran" };

export default function UbahPengeluaranPage({ params }: PageProps<"/pengeluaran/[id]">) {
  return <EditTransactionPage type="EXPENSE" params={params} />;
}
