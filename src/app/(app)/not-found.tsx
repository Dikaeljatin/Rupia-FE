import Link from "next/link";
import { House, SearchX } from "lucide-react";
import { BackButton } from "@/components/back-button";
import { StatusPage } from "@/components/status-page";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** 404 di dalam aplikasi (mis. transaksi/target yang sudah dihapus) — menu tetap tampil. */
export default function AppNotFound() {
  return (
    <StatusPage
      icon={SearchX}
      code="404"
      title="Data tidak ditemukan"
      description="Catatan yang kamu cari tidak ada. Mungkin sudah dihapus, atau tautannya salah."
    >
      <Link href="/" className={cn(buttonVariants({ size: "lg" }), "h-12 text-base")}>
        <House aria-hidden />
        Ke Beranda
      </Link>
      <BackButton />
    </StatusPage>
  );
}
