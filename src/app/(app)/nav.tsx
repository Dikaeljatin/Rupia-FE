"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowDownLeft, ArrowUpRight, House, PiggyBank, Settings, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV: { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/", label: "Beranda", icon: House },
  { href: "/pemasukan", label: "Pemasukan", icon: ArrowDownLeft },
  { href: "/pengeluaran", label: "Pengeluaran", icon: ArrowUpRight },
  { href: "/tabungan", label: "Tabungan", icon: PiggyBank },
  { href: "/setingan", label: "Setingan", icon: Settings },
];

/** Warna ikon khusus di sidebar: pemasukan hijau, pengeluaran tangerine. */
const SIDEBAR_ICON_TONE: Record<string, string> = {
  "/pemasukan": "text-income",
  "/pengeluaran": "text-tangerine-text",
};

function isActive(pathname: string | null, href: string) {
  if (pathname === null) return false;
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

type NavProps = { variant: "sidebar" | "bottom"; className?: string };

/** Menu dengan penanda halaman aktif. Membaca URL → bungkus dengan <Suspense fallback={<AppNavStatic …/>}>. */
export function AppNav(props: NavProps) {
  return <NavList {...props} pathname={usePathname()} />;
}

/** Menu yang sama tanpa penanda aktif, untuk kerangka statis saat prerender. */
export function AppNavStatic(props: NavProps) {
  return <NavList {...props} pathname={null} />;
}

function NavList({ variant, className, pathname }: NavProps & { pathname: string | null }) {
  if (variant === "bottom") {
    return (
      <ul className={cn("mx-auto grid h-16 max-w-md grid-cols-5", className)}>
        {NAV.map(({ href, label, icon: Icon }) => {
          const active = isActive(pathname, href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-full flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors",
                  active ? "text-primary" : "text-muted-foreground hover:text-foreground",
                )}
              >
                <span
                  className={cn(
                    "grid h-7 w-12 place-items-center rounded-full transition-colors",
                    active && "bg-accent",
                  )}
                >
                  <Icon className="size-5" aria-hidden />
                </span>
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <ul className={cn("grid grid-cols-1 gap-1", className)}>
      {NAV.map(({ href, label, icon: Icon }) => {
        const active = isActive(pathname, href);
        return (
          <li key={href}>
            <Link
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors",
                active
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              <Icon className={cn("size-4.5", SIDEBAR_ICON_TONE[href])} aria-hidden />
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
