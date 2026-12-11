import { initials } from "@/lib/format";
import { cn } from "@/lib/utils";

/** Foto profil, atau inisial nama bila belum ada foto. Ukuran diatur lewat `className` (mis. "size-10"). */
export function UserAvatar({
  name,
  avatarUrl,
  className,
  fallbackClassName = "bg-primary text-primary-foreground",
}: {
  name: string;
  avatarUrl: string | null | undefined;
  className?: string;
  fallbackClassName?: string;
}) {
  if (avatarUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- data URL kecil, tidak perlu next/image
      <img src={avatarUrl} alt="" className={cn("shrink-0 rounded-full object-cover", className)} />
    );
  }
  return (
    <span
      className={cn("grid shrink-0 place-items-center rounded-full font-semibold", fallbackClassName, className)}
      aria-hidden
    >
      {initials(name)}
    </span>
  );
}
