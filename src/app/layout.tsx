import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Geist } from "next/font/google";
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
    // Rupia selalu memakai tampilan gelap.
    <html lang="id" className={cn("dark font-sans", geist.variable)} style={{ colorScheme: "dark" }}>
      <body>{children}</body>
    </html>
  );
}
