"use client";

import { LoaderCircle, RotateCcw } from "lucide-react";
import { describedBy, Field, FormAlert } from "@/components/form-parts";
import { PasswordInput } from "@/components/password-input";
import { Button } from "@/components/ui/button";
import { useActionForm } from "@/hooks/use-action-form";
import { resetData, type FormState } from "./actions";

export function ResetForm({ customCategories }: { customCategories: number }) {
  const { state, onSubmit, pending } = useActionForm<FormState>(resetData, undefined);
  const fields = state?.fields;
  const generalError = fields && Object.keys(fields).length > 0 ? undefined : state?.error;

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 gap-5" noValidate>
      <FormAlert message={generalError} />

      {/* Opsi kategori */}
      <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-card p-4 ring-1 ring-border">
        <input
          type="checkbox"
          name="resetCategories"
          className="mt-0.5 size-5 shrink-0 accent-primary"
          aria-describedby="reset-categories-hint"
        />
        <span>
          <span className="block font-medium">Kembalikan kategori ke bawaan</span>
          <span id="reset-categories-hint" className="block text-sm text-muted-foreground">
            {customCategories > 0
              ? `${customCategories} kategori buatanmu ikut dihapus dan diganti 13 kategori bawaan.`
              : "Kategori diganti dengan 13 kategori bawaan (warna & ikon yang kamu ubah kembali semula)."}
          </span>
        </span>
      </label>

      <Field id="reset-password" label="Masukkan password untuk konfirmasi" errors={fields?.password}>
        <PasswordInput
          id="reset-password"
          name="password"
          autoComplete="current-password"
          className="h-11"
          {...describedBy("reset-password", fields?.password)}
        />
      </Field>

      <Button type="submit" variant="destructive" size="lg" className="h-12 w-full text-base" disabled={pending}>
        {pending ? <LoaderCircle className="animate-spin" aria-hidden /> : <RotateCcw aria-hidden />}
        {pending ? "Menghapus catatan…" : "Hapus semua catatan & mulai ulang"}
      </Button>
    </form>
  );
}
