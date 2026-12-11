import { WalletMinimal } from "lucide-react";

/** Halaman Masuk & Daftar: satu latar, semua di tengah, logo di atas form. */
export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-background px-4 py-10">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="mb-8 flex flex-col items-center gap-3">
          <span className="grid size-14 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-sm">
            <WalletMinimal className="size-7" aria-hidden />
          </span>
          <span className="text-2xl font-semibold tracking-wide">RUPIA</span>
        </div>

        {children}
      </div>
    </main>
  );
}
