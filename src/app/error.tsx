"use client";

import { ErrorView } from "@/components/error-view";

/** Gangguan di halaman di luar aplikasi utama (mis. Masuk/Daftar). */
export default function RootError({ error, retry }: { error: unknown; retry: () => void }) {
  return (
    <main className="min-h-dvh bg-background">
      <ErrorView error={error} retry={retry} />
    </main>
  );
}
