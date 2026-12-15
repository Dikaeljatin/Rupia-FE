import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { AUTH_LINK_CLASS, AuthCard, Underlined } from "../auth-card";
import { LoginForm } from "../login-form";
import { LoginNotice } from "../login-notice";

export const metadata: Metadata = { title: "Masuk" };

export default function MasukPage() {
  return (
    <AuthCard>
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-extrabold tracking-tight">
          Selamat datang di <Underlined>RUPIA</Underlined>
        </h1>
        <p className="mt-1.5 text-muted-foreground text-balance">
          Masuk dan mulai catat setiap{" "}
          <span className="font-semibold text-income dark:text-[#8BE3AE]">pemasukan</span> dan{" "}
          <span className="font-semibold text-tangerine-text">pengeluaranmu</span>, biar kamu tahu ke mana uangmu pergi.
        </p>
      </div>

      {/* Membaca ?pesan= dari URL → di dalam Suspense agar halaman tetap bisa di-prerender */}
      <Suspense fallback={null}>
        <LoginNotice />
      </Suspense>

      <LoginForm />

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Belum punya akun?{" "}
        <Link href="/daftar" className={AUTH_LINK_CLASS}>
          Daftar sekarang
        </Link>
      </p>
    </AuthCard>
  );
}
