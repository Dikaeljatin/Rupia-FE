import type { Metadata } from "next";
import { BackHeader } from "@/components/back-header";
import { PasswordForm } from "../_components/password-form";

export const metadata: Metadata = { title: "Ubah password" };

export default function UbahPasswordPage() {
  return (
    <div className="mx-auto max-w-xl">
      <BackHeader href="/setingan" backLabel="Setingan" title="Ubah password" />
      <PasswordForm />
    </div>
  );
}
