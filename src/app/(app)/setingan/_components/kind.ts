import type { TransactionType } from "@/lib/transactions";

/** Nilai `?jenis=` di URL ↔ jenis kategori. */
export const KIND_TO_TYPE = { pengeluaran: "EXPENSE", pemasukan: "INCOME" } as const satisfies Record<
  string,
  TransactionType
>;
export const TYPE_TO_KIND = { EXPENSE: "pengeluaran", INCOME: "pemasukan" } as const;
export const TYPE_LABEL = { EXPENSE: "Pengeluaran", INCOME: "Pemasukan" } as const;

export function typeFromKind(value: unknown): TransactionType {
  return value === "pemasukan" ? "INCOME" : "EXPENSE";
}

export function categoriesHref(type: TransactionType) {
  return `/setingan/kategori?jenis=${TYPE_TO_KIND[type]}`;
}
