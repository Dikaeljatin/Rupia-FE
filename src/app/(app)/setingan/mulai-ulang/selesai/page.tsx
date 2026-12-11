import type { Metadata } from "next";
import Link from "next/link";
import { CircleCheck, House, Landmark, Plus } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Pencatatan dimulai ulang" };

export default function MulaiUlangSelesaiPage() {
  return (
    <div className="mx-auto grid min-h-[70dvh] max-w-md place-items-center pt-[max(1.5rem,env(safe-area-inset-top))]">
      <div className="w-full text-center">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-accent text-primary">
          <CircleCheck className="size-8" aria-hidden />
        </span>
        <h1 className="mt-5 text-2xl font-semibold tracking-tight">Catatanmu sudah dikosongkan</h1>
        <p className="mt-2 text-muted-foreground text-balance">
          Saatnya mulai lagi dari awal. Atur saldo awal (uang yang kamu punya sekarang), lalu catat transaksimu.
        </p>
        <div className="mt-7 grid grid-cols-1 gap-3">
          <Link href="/setingan/saldo-awal" className={cn(buttonVariants({ size: "lg" }), "h-12 text-base")}>
            <Landmark aria-hidden />
            Atur saldo awal
          </Link>
          <Link href="/pemasukan/baru" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 text-base")}>
            <Plus aria-hidden />
            Catat pemasukan
          </Link>
          <Link href="/" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 text-base")}>
            <House aria-hidden />
            Ke Beranda
          </Link>
        </div>
      </div>
    </div>
  );
}
