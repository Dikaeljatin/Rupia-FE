import { LogOut } from "lucide-react";
import { LogoutDialog } from "@/components/logout-dialog";
import { buttonVariants } from "@/components/ui/button";
import { UserAvatar } from "@/components/user-avatar";
import { getCurrentUser } from "@/lib/auth";
import { logout } from "../(auth)/actions";

/** Info user + tombol keluar di bagian bawah sidebar. Membaca sesi → wajib di dalam <Suspense>. */
export async function UserCard() {
  const user = await getCurrentUser();
  return (
    <div className="flex items-center gap-3 rounded-xl border bg-background p-2.5">
      <UserAvatar name={user.name} avatarUrl={user.avatarUrl} className="size-9 text-sm" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{user.name}</p>
        <p className="truncate text-xs text-muted-foreground">{user.email}</p>
      </div>
      <LogoutDialog action={logout} triggerLabel="Keluar" triggerClassName={buttonVariants({ variant: "ghost", size: "icon" })}>
        <LogOut aria-hidden />
      </LogoutDialog>
    </div>
  );
}

export function UserCardSkeleton() {
  return <div className="h-[58px] animate-pulse rounded-xl bg-muted" aria-hidden />;
}
