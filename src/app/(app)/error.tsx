"use client";

import { ErrorView } from "@/components/error-view";

/** Gangguan di halaman aplikasi (mis. backend tidak bisa dihubungi) — menu tetap tampil. */
export default function AppError({ error, retry }: { error: unknown; retry: () => void }) {
  return <ErrorView error={error} retry={retry} />;
}
