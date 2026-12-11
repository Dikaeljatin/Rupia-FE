"use client";

import { useEffect } from "react";
import Link from "next/link";
import { House, RotateCw, WifiOff } from "lucide-react";
import { StatusPage } from "@/components/status-page";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Isi halaman gangguan, dipakai oleh error.tsx. Pesan asli error tidak ditampilkan (bisa berisi detail sensitif). */
export function ErrorView({ error, retry, showHome = true }: { error: unknown; retry: () => void; showHome?: boolean }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const digest = error instanceof Error && "digest" in error ? String((error as { digest?: string }).digest ?? "") : "";

  return (
    <StatusPage
      icon={WifiOff}
      tone="danger"
      title="Ada gangguan sebentar"
      description={
        <>
          <p>Rupia gagal memuat halaman ini. Biasanya karena koneksi internet terputus atau server sedang sibuk.</p>
          <p className="mt-2">Datamu tetap aman. Coba lagi dalam beberapa saat.</p>
          {digest && <p className="mt-3 text-xs text-muted-foreground/80">Kode gangguan: {digest}</p>}
        </>
      }
    >
      <button type="button" onClick={() => retry()} className={cn(buttonVariants({ size: "lg" }), "h-12 text-base")}>
        <RotateCw aria-hidden />
        Coba lagi
      </button>
      {showHome && (
        <Link href="/" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 text-base")}>
          <House aria-hidden />
          Ke Beranda
        </Link>
      )}
    </StatusPage>
  );
}
