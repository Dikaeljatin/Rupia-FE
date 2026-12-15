import type { Metadata } from "next";
import Link from "next/link";
import { AUTH_LINK_CLASS, AuthCard, Underlined } from "../auth-card";
import { RegisterForm } from "../register-form";

export const metadata: Metadata = { title: "Daftar" };

export default function DaftarPage() {
  return (
    <AuthCard>
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-extrabold tracking-tight">
          Buat akun <Underlined>Rupia</Underlined>
        </h1>
        <p className="mt-1.5 text-muted-foreground text-balance">Gratis, dan siap dipakai dalam satu menit.</p>
      </div>

      <RegisterForm />

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Sudah punya akun?{" "}
        <Link href="/masuk" className={AUTH_LINK_CLASS}>
          Masuk
        </Link>
      </p>
    </AuthCard>
  );
}
