"use client";

import { useSearchParams } from "next/navigation";
import { CircleCheck } from "lucide-react";

const MESSAGES: Record<string, string> = {
  "password-diubah": "Password berhasil diubah. Silakan masuk dengan password barumu.",
};

/** Pesan di atas form Masuk berdasarkan `?pesan=…` (mis. setelah ganti password). */
export function LoginNotice() {
  const key = useSearchParams().get("pesan");
  const message = key ? MESSAGES[key] : undefined;
  if (!message) return null;

  return (
    <div
      role="status"
      className="mb-5 flex items-start gap-2 rounded-xl border border-primary/25 bg-accent px-3 py-2.5 text-sm text-accent-foreground"
    >
      <CircleCheck className="mt-0.5 size-4 shrink-0" aria-hidden />
      {message}
    </div>
  );
}
