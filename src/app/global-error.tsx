"use client";

import "./globals.css";
import { ErrorView } from "@/components/error-view";
import { THEME_INIT_SCRIPT } from "@/lib/theme";

/** Gangguan di layout paling atas. Menggantikan seluruh dokumen, jadi punya <html>/<body> & tema sendiri. */
export default function GlobalError({ error, retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <title>Ada gangguan · Rupia</title>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-dvh bg-background font-sans text-foreground">
        <ErrorView error={error} retry={retry} showHome={false} />
      </body>
    </html>
  );
}
