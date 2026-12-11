"use client";

import { useRef, useState, useTransition, type ChangeEvent } from "react";
import { Camera, LoaderCircle, Trash2 } from "lucide-react";
import { UserAvatar } from "@/components/user-avatar";
import { Button } from "@/components/ui/button";
import { updateAvatar } from "./actions";

const SIZE = 256;
const MAX_FILE_BYTES = 15 * 1024 * 1024;

/** Potong tengah jadi persegi & perkecil ke 256×256. WebP bila didukung, selain itu JPEG. */
async function toAvatarDataUrl(file: File): Promise<string> {
  const bitmap = await createImageBitmap(file);
  const side = Math.min(bitmap.width, bitmap.height);
  const canvas = document.createElement("canvas");
  canvas.width = SIZE;
  canvas.height = SIZE;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas");
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(bitmap, (bitmap.width - side) / 2, (bitmap.height - side) / 2, side, side, 0, 0, SIZE, SIZE);
  bitmap.close();
  const webp = canvas.toDataURL("image/webp", 0.85);
  return webp.startsWith("data:image/webp") ? webp : canvas.toDataURL("image/jpeg", 0.85);
}

export function AvatarEditor({ name, avatarUrl }: { name: string; avatarUrl: string | null }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  async function onFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = ""; // agar memilih file yang sama lagi tetap memicu perubahan
    if (!file) return;
    setError(null);
    if (!file.type.startsWith("image/")) return setError("Pilih file gambar (JPG, PNG, atau WebP).");
    if (file.size > MAX_FILE_BYTES) return setError("Ukuran foto maksimal 15 MB.");

    let dataUrl: string;
    try {
      dataUrl = await toAvatarDataUrl(file);
    } catch {
      return setError("Foto tidak bisa dibaca. Coba gunakan JPG atau PNG.");
    }
    startTransition(async () => {
      const res = await updateAvatar(dataUrl);
      if (res.error) setError(res.error);
    });
  }

  function remove() {
    setError(null);
    startTransition(async () => {
      const res = await updateAvatar("");
      if (res.error) setError(res.error);
    });
  }

  return (
    <div className="flex items-center gap-4">
      <div className="relative">
        <UserAvatar name={name} avatarUrl={avatarUrl} className="size-16 text-xl" />
        {pending && (
          <span className="absolute inset-0 grid place-items-center rounded-full bg-black/40 text-white">
            <LoaderCircle className="size-5 animate-spin" aria-label="Menyimpan foto" />
          </span>
        )}
      </div>
      <div className="grid min-w-0 gap-2">
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="outline" size="sm" disabled={pending} onClick={() => inputRef.current?.click()}>
            <Camera aria-hidden />
            {avatarUrl ? "Ganti foto" : "Pasang foto"}
          </Button>
          {avatarUrl && (
            <Button type="button" variant="ghost" size="sm" disabled={pending} onClick={remove} className="text-destructive hover:bg-destructive/10 hover:text-destructive">
              <Trash2 aria-hidden />
              Hapus
            </Button>
          )}
        </div>
        <input ref={inputRef} type="file" accept="image/*" className="sr-only" tabIndex={-1} aria-label="Pilih foto profil" onChange={onFile} />
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
