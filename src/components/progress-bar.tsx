import { cn } from "@/lib/utils";

export function ProgressBar({
  percent,
  color,
  className,
  trackClassName,
  label,
}: {
  percent: number;
  color?: string;
  className?: string;
  trackClassName?: string;
  label: string;
}) {
  const value = Math.max(0, Math.min(100, percent));
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value}
      className={cn("h-2 overflow-hidden rounded-full bg-foreground/10", trackClassName, className)}
    >
      <div
        className="h-full rounded-full transition-[width] duration-500 ease-out"
        style={{ width: `${value}%`, backgroundColor: color ?? "var(--primary)" }}
      />
    </div>
  );
}
