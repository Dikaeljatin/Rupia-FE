"use client";

import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { LoaderCircle, LogOut } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

/**
 * Tombol keluar yang membuka pop-up konfirmasi dulu.
 * `children` = isi tombol pemicu (ikon/teks), `action` = Server Action yang dijalankan bila dikonfirmasi.
 */
export function LogoutDialog({
  action,
  children,
  triggerClassName,
  triggerLabel,
  title = "Keluar dari RUPIA?",
  description = "Kamu perlu masuk lagi dengan email dan password untuk membuka catatan keuanganmu.",
  confirmLabel = "Keluar",
}: {
  action: () => Promise<void>;
  children: ReactNode;
  triggerClassName?: string;
  /** aria-label untuk pemicu yang hanya berisi ikon. */
  triggerLabel?: string;
  title?: string;
  description?: string;
  confirmLabel?: string;
}) {
  return (
    <AlertDialog>
      <AlertDialogTrigger
        render={<button type="button" className={triggerClassName} aria-label={triggerLabel} title={triggerLabel} />}
      >
        {children}
      </AlertDialogTrigger>
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogMedia className="rounded-full bg-destructive/10 text-destructive">
            <LogOut />
          </AlertDialogMedia>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Batal</AlertDialogCancel>
          <form action={action} className="contents">
            <ConfirmButton label={confirmLabel} />
          </form>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

function ConfirmButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <AlertDialogAction type="submit" variant="destructive" disabled={pending}>
      {pending && <LoaderCircle className="animate-spin" aria-hidden />}
      {pending ? "Keluar…" : label}
    </AlertDialogAction>
  );
}
