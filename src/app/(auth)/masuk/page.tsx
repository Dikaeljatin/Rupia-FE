import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { LoginForm } from "../login-form";
import { LoginNotice } from "../login-notice";

export const metadata: Metadata = { title: "Masuk" };

export default function MasukPage() {
  return (
    <>
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-semibold tracking-tight">Selamat datang di RUPIA</h1>
        <p className="mt-1.5 text-muted-foreground text-balance">
          Masuk dan mulai catat setiap pemasukan dan pengeluaranmu, biar kamu tahu ke mana uangmu pergi.
        </p>
      </div>

      {/* Membaca ?pesan= dari URL → di dalam Suspense agar halaman tetap bisa di-prerender */}
      <Suspense fallback={null}>
        <LoginNotice />
      </Suspense>

      <LoginForm />

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Belum punya akun?{" "}
        <Link href="/daftar" className="font-medium text-foreground underline-offset-4 hover:underline">
          Daftar sekarang
        </Link>
      </p>
    </>
  );
}
