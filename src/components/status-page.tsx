import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/** Tampilan halaman status (404, gangguan, dsb.): ikon, judul, keterangan, tombol aksi — semua di tengah. */
export function StatusPage({
  icon: Icon,
  tone = "default",
  code,
  title,
  description,
  children,
  className,
}: {
  icon: LucideIcon;
  tone?: "default" | "danger";
  code?: string;
  title: string;
  description: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("grid min-h-[70dvh] place-items-center px-4 py-10", className)}>
      <div className="w-full max-w-sm text-center">
        <span
          className={cn(
            "mx-auto grid size-16 place-items-center rounded-full",
            tone === "danger" ? "bg-destructive/10 text-destructive" : "bg-accent text-primary",
          )}
        >
          <Icon className="size-8" aria-hidden />
        </span>
        {code && <p className="mt-5 text-sm font-semibold tracking-widest text-muted-foreground">{code}</p>}
        <h1 className={cn("text-2xl font-semibold tracking-tight", code ? "mt-1" : "mt-5")}>{title}</h1>
        <div className="mt-2 text-muted-foreground text-balance">{description}</div>
        {children && <div className="mt-7 grid grid-cols-1 gap-3">{children}</div>}
      </div>
    </div>
  );
}
