"use client";

import "./globals.css";
import { ErrorView } from "@/components/error-view";

/** Gangguan di layout paling atas. Menggantikan seluruh dokumen, jadi punya <html>/<body> sendiri (tetap gelap). */
export default function GlobalError({ error, retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="id" className="dark" style={{ colorScheme: "dark" }}>
      <head>
        <title>Ada gangguan · Rupia</title>
      </head>
      <body className="min-h-dvh bg-background font-sans text-foreground">
        <ErrorView error={error} retry={retry} showHome={false} />
      </body>
    </html>
  );
}
