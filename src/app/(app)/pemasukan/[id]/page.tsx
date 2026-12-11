import type { Metadata } from "next";
import { EditTransactionPage } from "../../_transactions/form-pages";

export const metadata: Metadata = { title: "Ubah pemasukan" };

export default function UbahPemasukanPage({ params }: PageProps<"/pemasukan/[id]">) {
  return <EditTransactionPage type="INCOME" params={params} />;
}
