import type { Metadata } from "next";
import Link from "next/link";
import { RegisterForm } from "../register-form";

export const metadata: Metadata = { title: "Daftar" };

export default function DaftarPage() {
  return (
    <>
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-semibold tracking-tight">Buat akun Rupia</h1>
        <p className="mt-1.5 text-muted-foreground">Gratis, dan siap dipakai dalam satu menit.</p>
      </div>

      <RegisterForm />

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Sudah punya akun?{" "}
        <Link href="/masuk" className="font-medium text-foreground underline-offset-4 hover:underline">
          Masuk
        </Link>
      </p>
    </>
  );
}
