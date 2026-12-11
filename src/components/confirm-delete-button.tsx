"use client";

import { useActionState, useEffect, useState } from "react";
import { useFormStatus } from "react-dom";
import { LoaderCircle, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type DeleteState = { error?: string } | undefined;

/**
 * Tombol hapus dua langkah: ketuk sekali → minta konfirmasi, ketuk lagi → hapus.
 * Kembali ke keadaan awal bila tidak dikonfirmasi dalam 4 detik.
 */
export function ConfirmDeleteButton({
  action,
  fields,
  label = "Hapus",
  variant = "full",
}: {
  action: (state: DeleteState, formData: FormData) => Promise<DeleteState>;
  fields: Record<string, string>;
  label?: string;
  /** "full" = tombol lebar; "icon" = ikon kecil untuk baris daftar. */
  variant?: "full" | "icon";
}) {
  const [state, formAction] = useActionState(action, undefined);
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    if (!confirming) return;
    const timer = setTimeout(() => setConfirming(false), 4000);
    return () => clearTimeout(timer);
  }, [confirming]);

  const full = variant === "full";

  return (
    <form action={formAction} className={cn(full ? "grid grid-cols-1 gap-2" : "flex flex-col items-end")}>
      {Object.entries(fields).map(([name, value]) => (
        <input key={name} type="hidden" name={name} value={value} />
      ))}

      {confirming ? (
        <ConfirmButton full={full} />
      ) : full ? (
        <Button
          type="button"
          variant="ghost"
          size="lg"
          className="h-12 w-full text-base text-destructive hover:bg-destructive/10 hover:text-destructive"
          onClick={() => setConfirming(true)}
        >
          <Trash2 aria-hidden />
          {label}
        </Button>
      ) : (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
          onClick={() => setConfirming(true)}
          aria-label={label}
          title={label}
        >
          <Trash2 aria-hidden />
        </Button>
      )}

      {state?.error && (
        <p role="alert" className={cn("text-sm text-destructive", full ? "text-center" : "max-w-48 text-right text-xs")}>
          {state.error}
        </p>
      )}
    </form>
  );
}

function ConfirmButton({ full }: { full: boolean }) {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      variant="destructive"
      size={full ? "lg" : "sm"}
      className={cn(full && "h-12 w-full text-base")}
      disabled={pending}
      autoFocus
    >
      {pending ? <LoaderCircle className="animate-spin" aria-hidden /> : <Trash2 aria-hidden />}
      {pending ? "Menghapus…" : full ? "Ketuk lagi untuk menghapus" : "Yakin hapus?"}
    </Button>
  );
}
