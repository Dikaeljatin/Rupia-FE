import type { LucideIcon } from "lucide-react";

export function ComingSoon({ icon: Icon, text }: { icon: LucideIcon; text: string }) {
  return (
    <div className="grid place-items-center rounded-2xl border border-dashed bg-card px-6 py-16 text-center">
      <span className="grid size-12 place-items-center rounded-full bg-accent text-primary">
        <Icon className="size-6" aria-hidden />
      </span>
      <p className="mt-4 font-medium">Segera hadir</p>
      <p className="mt-1 max-w-xs text-sm text-muted-foreground">{text}</p>
    </div>
  );
}
