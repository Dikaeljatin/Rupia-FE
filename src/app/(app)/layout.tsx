import { Suspense } from "react";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { AppNav, AppNavStatic } from "./nav";
import { UserCard, UserCardSkeleton } from "./user-card";

export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="min-h-dvh lg:flex">
      {/* Sidebar – desktop */}
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r bg-sidebar px-4 py-6 lg:flex">
        <Link href="/" className="rounded-lg px-1 outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
          <Logo />
        </Link>
        <nav aria-label="Menu utama" className="mt-8">
          <Suspense fallback={<AppNavStatic variant="sidebar" />}>
            <AppNav variant="sidebar" />
          </Suspense>
        </nav>
        <div className="mt-auto">
          <Suspense fallback={<UserCardSkeleton />}>
            <UserCard />
          </Suspense>
        </div>
      </aside>

      {/* Konten */}
      <div className="min-w-0 flex-1 pb-[calc(4rem+env(safe-area-inset-bottom)+1.5rem)] lg:pb-0">
        <main className="mx-auto w-full max-w-4xl px-4 lg:px-10 lg:py-10">{children}</main>
      </div>

      {/* Menu bawah – mobile */}
      <nav
        aria-label="Menu utama"
        className="fixed inset-x-0 bottom-0 z-40 border-t bg-card/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
      >
        <Suspense fallback={<AppNavStatic variant="bottom" />}>
          <AppNav variant="bottom" />
        </Suspense>
      </nav>
    </div>
  );
}
