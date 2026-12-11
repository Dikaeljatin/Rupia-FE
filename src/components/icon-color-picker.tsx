"use client";

import { Check } from "lucide-react";
import { CategoryIcon } from "@/components/category-icon";
import { COLOR_OPTIONS } from "@/lib/palette";
import { cn } from "@/lib/utils";

type Option = { readonly value: string; readonly label: string; readonly group?: string };

/** Kelompokkan opsi berdasarkan `group` (urutan kemunculan dipertahankan). Tanpa group → satu kelompok. */
function groupOptions(options: readonly Option[]) {
  const groups = new Map<string, Option[]>();
  for (const option of options) {
    const key = option.group ?? "";
    groups.set(key, [...(groups.get(key) ?? []), option]);
  }
  return [...groups.entries()];
}

/** Grid pilihan ikon (radio `name`), dikelompokkan bila opsi punya `group`. Ikon terpilih diberi warna `color`. */
export function IconPicker({
  name,
  options,
  value,
  color,
  onChange,
}: {
  name: string;
  options: readonly Option[];
  value: string;
  color: string;
  onChange: (value: string) => void;
}) {
  return (
    <fieldset className="grid grid-cols-1 gap-2">
      <legend className="mb-2 text-sm font-medium">Ikon</legend>
      <div className="grid grid-cols-1 gap-4">
        {groupOptions(options).map(([group, items]) => (
          <div key={group || "semua"}>
            {group && <p className="mb-2 text-xs font-medium text-muted-foreground">{group}</p>}
            <div className="grid grid-cols-6 gap-2 sm:grid-cols-8">
              {items.map((option) => {
                const selected = value === option.value;
                return (
                  <label key={option.value} className="cursor-pointer" title={option.label}>
                    <input
                      type="radio"
                      name={name}
                      value={option.value}
                      checked={selected}
                      onChange={() => onChange(option.value)}
                      className="peer sr-only"
                    />
                    <span className="sr-only">{option.label}</span>
                    <span
                      className={cn(
                        "grid aspect-square place-items-center rounded-xl border bg-card transition-colors hover:bg-muted",
                        "peer-checked:border-transparent peer-focus-visible:ring-3 peer-focus-visible:ring-ring/50",
                      )}
                      style={selected ? { boxShadow: `0 0 0 2px ${color}` } : undefined}
                    >
                      <CategoryIcon icon={option.value} color={selected ? color : "#64748b"} />
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </fieldset>
  );
}

/** Pilihan warna bulat (radio `name`). */
export function ColorPicker({
  name,
  value,
  onChange,
}: {
  name: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <fieldset className="grid grid-cols-1 gap-2">
      <legend className="mb-2 text-sm font-medium">Warna</legend>
      <div className="flex flex-wrap gap-3">
        {COLOR_OPTIONS.map((option) => (
          <label key={option.value} className="cursor-pointer" title={option.label}>
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="peer sr-only"
            />
            <span className="sr-only">{option.label}</span>
            <span
              className="grid size-9 place-items-center rounded-full text-white ring-offset-2 ring-offset-background transition-shadow peer-checked:ring-2 peer-focus-visible:ring-3"
              style={{ backgroundColor: option.value, ["--tw-ring-color" as string]: option.value }}
            >
              {value === option.value && <Check className="size-4" aria-hidden />}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
