import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ChevronRight, Plus } from "lucide-react";
import { BackHeader } from "@/components/back-header";
import { CategoryIcon } from "@/components/category-icon";
import { listCategories, type TransactionType } from "@/lib/transactions";
import { cn } from "@/lib/utils";
import { TYPE_LABEL, TYPE_TO_KIND, typeFromKind } from "../_components/kind";

export const metadata: Metadata = { title: "Kelola kategori" };

export default function KategoriPage({ searchParams }: PageProps<"/setingan/kategori">) {
  return (
    <div className="mx-auto max-w-2xl">
      <BackHeader href="/setingan" backLabel="Setingan" title="Kelola kategori" />
      <Suspense fallback={<Skeleton />}>
        <Categories searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function Categories({ searchParams }: { searchParams: PageProps<"/setingan/kategori">["searchParams"] }) {
  const { jenis } = await searchParams;
  const type = typeFromKind(jenis);
  const categories = await listCategories(type);

  return (
    <>
      <Tabs active={type} />

      <ul className="mt-4 divide-y overflow-hidden rounded-2xl bg-card ring-1 ring-border">
        {categories.map((c) => (
          <li key={c.id}>
            <Link
              href={`/setingan/kategori/${c.id}`}
              className="flex items-center gap-3 px-4 py-3 outline-none transition-colors hover:bg-muted/60 focus-visible:bg-muted"
            >
              <CategoryIcon icon={c.icon} color={c.color} className="size-10" />
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium">{c.name}</span>
                <span className="block text-sm text-muted-foreground">
                  {c.transactionCount ? `${c.transactionCount} transaksi` : "Belum dipakai"}
                </span>
              </span>
              <ChevronRight className="size-4 shrink-0 text-muted-foreground" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>

      <Link
        href={`/setingan/kategori/baru?jenis=${TYPE_TO_KIND[type]}`}
        className="mt-3 flex h-12 items-center justify-center gap-2 rounded-2xl border border-dashed border-primary/40 bg-card font-medium text-primary transition-colors hover:bg-accent"
      >
        <Plus className="size-4.5" aria-hidden />
        Tambah kategori {TYPE_LABEL[type].toLowerCase()}
      </Link>
    </>
  );
}

function Tabs({ active }: { active: TransactionType }) {
  return (
    <nav aria-label="Jenis kategori" className="grid grid-cols-2 gap-1 rounded-xl bg-muted p-1">
      {(["EXPENSE", "INCOME"] as const).map((t) => (
        <Link
          key={t}
          href={`/setingan/kategori?jenis=${TYPE_TO_KIND[t]}`}
          aria-current={active === t ? "page" : undefined}
          className={cn(
            "flex h-10 items-center justify-center rounded-lg text-sm font-medium transition-colors",
            active === t ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {TYPE_LABEL[t]}
        </Link>
      ))}
    </nav>
  );
}

function Skeleton() {
  return (
    <div aria-busy="true" aria-label="Memuat kategori">
      <div className="h-12 animate-pulse rounded-xl bg-muted" />
      <div className="mt-4 h-96 animate-pulse rounded-2xl bg-muted" />
    </div>
  );
}
