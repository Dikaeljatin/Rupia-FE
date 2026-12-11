"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

/** Kembali ke halaman sebelumnya; bila tidak ada riwayat, ke Beranda. */
export function BackButton({ label = "Kembali" }: { label?: string }) {
  const router = useRouter();
  return (
    <Button
      type="button"
      variant="outline"
      size="lg"
      className="h-12 text-base"
      onClick={() => (window.history.length > 1 ? router.back() : router.push("/"))}
    >
      <ArrowLeft aria-hidden />
      {label}
    </Button>
  );
}
