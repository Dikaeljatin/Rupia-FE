import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Geist } from "next/font/google";
import { ThemeWatcher } from "@/components/theme-watcher";
import { THEME_INIT_SCRIPT } from "@/lib/theme";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: { default: "Rupia", template: "%s · Rupia" },
  description: "Rupia – Personal Finance Management System",
};

export const viewport: Viewport = {
  // Agar env(safe-area-inset-*) bekerja di HP berponi (menu bawah tidak tertutup).
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: class "dark" dipasang script tema sebelum React hydrate.
    <html lang="id" className={cn("font-sans", geist.variable)} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body>
        {children}
        <ThemeWatcher />
      </body>
    </html>
  );
}
