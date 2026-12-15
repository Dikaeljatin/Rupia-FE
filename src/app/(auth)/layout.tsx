import { WalletMinimal } from "lucide-react";

/**
 * Halaman Masuk & Daftar: satu latar, semua di tengah, logo di atas form.
 * Gaya logo baru & lebar 440px hanya aktif bila halaman berisi kartu Masuk/Daftar ([data-auth-card]).
 */
export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <main className="group/auth flex min-h-dvh items-center justify-center bg-background px-4 py-10">
      <div className="w-full max-w-sm group-has-[[data-auth-card]]/auth:max-w-[440px]">
        {/* Logo */}
        <div className="mb-8 flex flex-col items-center gap-3">
          <span className="relative grid size-14 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-sm group-has-[[data-auth-card]]/auth:size-[60px] group-has-[[data-auth-card]]/auth:rounded-[18px] group-has-[[data-auth-card]]/auth:shadow-[0_12px_30px_rgba(61,187,110,0.3)]">
            <WalletMinimal className="size-7" aria-hidden />
            <span
              aria-hidden="true"
              className="absolute -top-1.5 -right-1.5 hidden size-4 rounded-full border-3 border-background bg-tangerine group-has-[[data-auth-card]]/auth:block"
            />
          </span>
          <span className="text-2xl font-semibold tracking-wide group-has-[[data-auth-card]]/auth:font-extrabold group-has-[[data-auth-card]]/auth:tracking-[3px]">
            RUPIA
          </span>
        </div>

        {children}
      </div>
    </main>
  );
}
