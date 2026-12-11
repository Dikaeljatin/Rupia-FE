import type { Metadata } from "next";
import Link from "next/link";
import { House, MapPinOff } from "lucide-react";
import { BackButton } from "@/components/back-button";
import { StatusPage } from "@/components/status-page";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Halaman tidak ditemukan" };

/** 404 untuk alamat yang tidak ada sama sekali. */
export default function NotFound() {
  return (
    <main className="bg-background">
      <StatusPage
        icon={MapPinOff}
        code="404"
        title="Halaman tidak ditemukan"
        description="Alamat yang kamu buka tidak ada di Rupia. Mungkin salah ketik, atau tautannya sudah tidak berlaku."
        className="min-h-dvh"
      >
        <Link href="/" className={cn(buttonVariants({ size: "lg" }), "h-12 text-base")}>
          <House aria-hidden />
          Ke Beranda
        </Link>
        <BackButton />
      </StatusPage>
    </main>
  );
}
