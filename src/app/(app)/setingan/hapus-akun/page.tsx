import type { Metadata } from "next";
import { TriangleAlert } from "lucide-react";
import { BackHeader } from "@/components/back-header";
import { DeleteAccountForm } from "../_components/delete-account-form";

export const metadata: Metadata = { title: "Hapus akun" };

export default function HapusAkunPage() {
  return (
    <div className="mx-auto max-w-xl">
      <BackHeader href="/setingan" backLabel="Setingan" title="Hapus akun" />

      <section className="mb-6 rounded-2xl border border-destructive/25 bg-destructive/5 p-5">
        <div className="flex items-center gap-2 font-semibold text-destructive">
          <TriangleAlert className="size-5" aria-hidden />
          Tindakan ini tidak bisa dibatalkan
        </div>
        <p className="mt-2 text-sm">Semua datamu akan dihapus permanen, termasuk:</p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
          <li>Seluruh catatan pemasukan dan pengeluaran</li>
          <li>Semua target tabungan beserta riwayat setor/tarik</li>
          <li>Kategori dan profilmu</li>
        </ul>
      </section>

      <DeleteAccountForm />
    </div>
  );
}
