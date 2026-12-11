import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

/** Judul halaman turunan dengan tautan kembali di atasnya. */
export function BackHeader({
  href,
  backLabel,
  title,
  action,
}: {
  href: string;
  backLabel: string;
  title: ReactNode;
  action?: ReactNode;
}) {
  return (
    <header className="pt-[max(1rem,env(safe-area-inset-top))] pb-6 lg:pt-0">
      <Link
        href={href}
        className="-ml-2 inline-flex h-9 items-center gap-1 rounded-lg px-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      >
        <ChevronLeft className="size-4" aria-hidden />
        {backLabel}
      </Link>
      <div className="mt-2 flex items-center justify-between gap-4">
        <h1 className="min-w-0 truncate text-2xl font-semibold tracking-tight">{title}</h1>
        {action}
      </div>
    </header>
  );
}
