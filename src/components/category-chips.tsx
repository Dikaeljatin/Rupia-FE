"use client";

import { CategoryIcon } from "@/components/category-icon";
import type { Category } from "@/lib/transactions";
import { cn } from "@/lib/utils";

/** Pilihan kategori berupa grid chip ber-ikon (radio `name`). */
export function CategoryChips({
  name,
  categories,
  defaultValue,
  errors,
}: {
  name: string;
  categories: Category[];
  defaultValue?: string | null;
  errors?: string[];
}) {
  const errorId = `${name}-error`;
  return (
    <fieldset className="grid grid-cols-1 gap-2" aria-describedby={errors?.length ? errorId : undefined}>
      <legend className="mb-2 text-sm font-medium">Kategori</legend>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
        {categories.map((c) => (
          <label key={c.id} className="cursor-pointer">
            <input type="radio" name={name} value={c.id} defaultChecked={defaultValue === c.id} className="peer sr-only" />
            <span
              className={cn(
                "flex h-full flex-col items-center gap-2 rounded-xl border bg-card px-2 py-3 text-center text-xs font-medium transition-colors",
                "hover:bg-muted peer-checked:border-primary peer-checked:bg-accent peer-checked:text-accent-foreground",
                "peer-focus-visible:ring-3 peer-focus-visible:ring-ring/50",
              )}
            >
              <CategoryIcon icon={c.icon} color={c.color} />
              <span className="line-clamp-2">{c.name}</span>
            </span>
          </label>
        ))}
      </div>
      {errors?.[0] && (
        <p id={errorId} className="text-sm text-destructive">
          {errors[0]}
        </p>
      )}
    </fieldset>
  );
}
