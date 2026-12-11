"use client";

import { useSyncExternalStore } from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import { readThemeChoice, saveThemeChoice, THEME_EVENT, type ThemeChoice } from "@/lib/theme";
import { cn } from "@/lib/utils";

function subscribe(callback: () => void) {
  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

const OPTIONS = [
  { value: "light", label: "Terang", icon: Sun },
  { value: "dark", label: "Gelap", icon: Moon },
  { value: "system", label: "Sistem", icon: Monitor },
] as const satisfies readonly { value: ThemeChoice; label: string; icon: unknown }[];

export function ThemePicker() {
  // Server tidak tahu pilihan user → render "system" dulu, lalu nilai sebenarnya setelah hydrate.
  const choice = useSyncExternalStore(subscribe, readThemeChoice, () => "system" as ThemeChoice);

  return (
    <div role="radiogroup" aria-label="Tampilan" className="grid grid-cols-3 gap-1 rounded-xl bg-muted p-1">
      {OPTIONS.map(({ value, label, icon: Icon }) => (
        <label key={value} className="cursor-pointer">
          <input
            type="radio"
            name="theme"
            value={value}
            checked={choice === value}
            onChange={() => saveThemeChoice(value)}
            className="peer sr-only"
          />
          <span
            className={cn(
              "flex h-10 items-center justify-center gap-1.5 rounded-lg text-sm font-medium text-muted-foreground transition-colors",
              "peer-checked:bg-card peer-checked:text-foreground peer-checked:shadow-sm peer-focus-visible:ring-3 peer-focus-visible:ring-ring/50",
            )}
          >
            <Icon className="size-4" aria-hidden />
            {label}
          </span>
        </label>
      ))}
    </div>
  );
}
