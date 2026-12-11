import type { TransactionType } from "@/lib/transactions";

/** Teks & rute untuk tiap jenis transaksi, agar halaman Pemasukan & Pengeluaran berbagi komponen. */
export const TX_CONFIG = {
  INCOME: {
    slug: "/pemasukan",
    title: "Pemasukan",
    description: "Semua uang yang masuk ke dompetmu.",
    totalLabel: "Total pemasukan",
    addLabel: "Tambah pemasukan",
    editLabel: "Ubah pemasukan",
    empty: "Belum ada pemasukan di bulan ini.",
    sign: "+",
  },
  EXPENSE: {
    slug: "/pengeluaran",
    title: "Pengeluaran",
    description: "Ke mana saja uangmu pergi.",
    totalLabel: "Total pengeluaran",
    addLabel: "Tambah pengeluaran",
    editLabel: "Ubah pengeluaran",
    empty: "Belum ada pengeluaran di bulan ini.",
    sign: "−",
  },
} as const satisfies Record<TransactionType, Record<string, string>>;

export function isTransactionType(value: unknown): value is TransactionType {
  return value === "INCOME" || value === "EXPENSE";
}
