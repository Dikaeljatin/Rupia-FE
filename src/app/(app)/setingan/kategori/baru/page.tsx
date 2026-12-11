import type { Metadata } from "next";
import { Suspense } from "react";
import { BackHeader } from "@/components/back-header";
import { CategoryForm } from "../../_components/category-form";
import { categoriesHref, TYPE_LABEL, typeFromKind } from "../../_components/kind";

export const metadata: Metadata = { title: "Tambah kategori" };

export default function TambahKategoriPage({ searchParams }: PageProps<"/setingan/kategori/baru">) {
  return (
    <div className="mx-auto max-w-2xl">
      <Suspense fallback={<div className="h-[36rem] animate-pulse rounded-2xl bg-muted" aria-busy="true" />}>
        <NewCategory searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function NewCategory({ searchParams }: { searchParams: PageProps<"/setingan/kategori/baru">["searchParams"] }) {
  const { jenis } = await searchParams;
  const type = typeFromKind(jenis);
  return (
    <>
      <BackHeader
        href={categoriesHref(type)}
        backLabel="Kelola kategori"
        title={`Tambah kategori ${TYPE_LABEL[type].toLowerCase()}`}
      />
      <CategoryForm type={type} />
    </>
  );
}
