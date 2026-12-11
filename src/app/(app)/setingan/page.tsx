import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import Link from "next/link";
import { ChevronRight, FileDown, Gauge, Landmark, KeyRound, LogOut, MonitorSmartphone, Repeat, RotateCcw, Tags, Trash2, type LucideIcon } from "lucide-react";
import { LogoutDialog } from "@/components/logout-dialog";
import { PageHeader } from "@/components/page-header";
import { getCurrentUser } from "@/lib/auth";
import { cn } from "@/lib/utils";
import { logout } from "../../(auth)/actions";
import { logoutEverywhere } from "./_components/actions";
import { AvatarEditor } from "./_components/avatar-editor";
import { ProfileForm } from "./_components/profile-form";
import { ThemePicker } from "./_components/theme-picker";

export const metadata: Metadata = { title: "Setingan" };

export default function SetinganPage() {
  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader title="Setingan" description="Profil, keuangan, tampilan, dan keamanan." />

      <div className="grid grid-cols-1 gap-6">
        <Suspense fallback={<div className="h-44 animate-pulse rounded-2xl bg-muted" aria-hidden />}>
          <ProfileCard />
        </Suspense>

        <MenuGroup title="Keuangan">
          <MenuLink
            href="/setingan/kategori"
            icon={Tags}
            title="Kelola kategori"
            description="Tambah, ubah, atau hapus kategori transaksi"
          />
          <MenuLink href="/setingan/saldo-awal" icon={Landmark} title="Saldo awal" description="Uang yang kamu punya sebelum mencatat" />
          <MenuLink href="/setingan/budget" icon={Gauge} title="Budget bulanan" description="Batas pengeluaran per kategori" />
          <MenuLink href="/setingan/rutin" icon={Repeat} title="Transaksi rutin" description="Gaji, tagihan, langganan otomatis" />
          <MenuLink href="/setingan/ekspor" icon={FileDown} title="Ekspor data" description="Unduh transaksi sebagai CSV (Excel)" />
        </MenuGroup>

        <section aria-labelledby="tampilan-title">
          <h2 id="tampilan-title" className="mb-2 px-1 text-sm font-medium text-muted-foreground">
            Tampilan
          </h2>
          <ThemePicker />
        </section>

        <MenuGroup title="Keamanan">
          <MenuLink href="/setingan/password" icon={KeyRound} title="Ubah password" description="Ganti password akunmu" />
          <li>
            <LogoutDialog
              action={logoutEverywhere}
              triggerClassName={rowClass}
              title="Keluar dari semua perangkat?"
              description="Semua HP dan laptop yang sedang masuk ke akunmu, termasuk perangkat ini, akan dikeluarkan."
              confirmLabel="Keluar semua"
            >
              <RowIcon icon={MonitorSmartphone} />
              <span className="min-w-0 flex-1 text-left">
                <span className="block font-medium">Keluar dari semua perangkat</span>
                <span className="block truncate text-sm text-muted-foreground">Bila HP/laptop hilang atau dipinjam orang</span>
              </span>
            </LogoutDialog>
          </li>
        </MenuGroup>

        <MenuGroup title="Akun">
          <li>
            <LogoutDialog action={logout} triggerClassName={rowClass}>
              <RowIcon icon={LogOut} />
              <span className="flex-1 text-left font-medium">Keluar</span>
            </LogoutDialog>
          </li>
          <MenuLink
            href="/setingan/mulai-ulang"
            icon={RotateCcw}
            title="Mulai ulang pencatatan"
            description="Kosongkan semua catatan, akun tetap ada"
            destructive
          />
          <MenuLink href="/setingan/hapus-akun" icon={Trash2} title="Hapus akun" destructive />
        </MenuGroup>

        <p className="text-center text-xs text-muted-foreground">Rupia · versi 0.1</p>
      </div>
    </div>
  );
}

async function ProfileCard() {
  const user = await getCurrentUser();
  return (
    <section aria-label="Profil" className="rounded-2xl bg-card p-5 ring-1 ring-border">
      <div className="min-w-0">
        <p className="truncate text-lg font-semibold">{user.name}</p>
        <p className="truncate text-sm text-muted-foreground">{user.email}</p>
      </div>
      <div className="mt-4">
        <AvatarEditor name={user.name} avatarUrl={user.avatarUrl} />
      </div>
      <div className="mt-5 border-t pt-5">
        <ProfileForm name={user.name} />
      </div>
    </section>
  );
}

// ─── Komponen menu ─────────────────────────────────────────────

const rowClass =
  "flex w-full items-center gap-3 px-4 py-3.5 outline-none transition-colors hover:bg-muted/60 focus-visible:bg-muted";

function MenuGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section aria-label={title}>
      <h2 className="mb-2 px-1 text-sm font-medium text-muted-foreground">{title}</h2>
      <ul className="divide-y overflow-hidden rounded-2xl bg-card ring-1 ring-border">{children}</ul>
    </section>
  );
}

function RowIcon({ icon: Icon, destructive }: { icon: LucideIcon; destructive?: boolean }) {
  return (
    <span
      className={cn(
        "grid size-9 shrink-0 place-items-center rounded-full",
        destructive ? "bg-destructive/10 text-destructive" : "bg-accent text-primary",
      )}
      aria-hidden
    >
      <Icon className="size-4.5" />
    </span>
  );
}

function MenuLink({
  href,
  icon,
  title,
  description,
  destructive,
}: {
  href: string;
  icon: LucideIcon;
  title: string;
  description?: string;
  destructive?: boolean;
}) {
  return (
    <li>
      <Link href={href} className={rowClass}>
        <RowIcon icon={icon} destructive={destructive} />
        <span className="min-w-0 flex-1">
          <span className={cn("block font-medium", destructive && "text-destructive")}>{title}</span>
          {description && <span className="block truncate text-sm text-muted-foreground">{description}</span>}
        </span>
        <ChevronRight className="size-4 shrink-0 text-muted-foreground" aria-hidden />
      </Link>
    </li>
  );
}
