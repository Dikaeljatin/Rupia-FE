import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { BackHeader } from "@/components/back-header";
import { ConfirmDeleteButton } from "@/components/confirm-delete-button";
import { getCategory } from "@/lib/transactions";
import { deleteCategory } from "../../_components/actions";
import { CategoryForm } from "../../_components/category-form";
import { categoriesHref } from "../../_components/kind";

export const metadata: Metadata = { title: "Ubah kategori" };

export default function UbahKategoriPage({ params }: PageProps<"/setingan/kategori/[id]">) {
  return (
    <div className="mx-auto max-w-2xl">
      <Suspense fallback={<div className="h-[36rem] animate-pulse rounded-2xl bg-muted" aria-busy="true" />}>
        <EditCategory params={params} />
      </Suspense>
    </div>
  );
}

async function EditCategory({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const category = await getCategory(id);
  if (!category) notFound();
  const used = category.transactionCount ?? 0;

  return (
    <>
      <BackHeader href={categoriesHref(category.type)} backLabel="Kelola kategori" title="Ubah kategori" />
      <div className="grid grid-cols-1 gap-3">
        <CategoryForm type={category.type} category={category} />
        <ConfirmDeleteButton
          action={deleteCategory}
          fields={{ id: category.id, type: category.type }}
          label="Hapus kategori"
        />
        <p className="text-center text-sm text-muted-foreground">
          {used > 0
            ? `${used} transaksi di kategori ini tidak ikut terhapus, hanya menjadi tanpa kategori.`
            : "Kategori ini belum dipakai transaksi mana pun."}
        </p>
      </div>
    </>
  );
}
