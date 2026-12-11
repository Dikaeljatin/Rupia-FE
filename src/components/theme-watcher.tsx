"use client";

import { useEffect } from "react";
import { applyTheme, readThemeChoice, THEME_KEY } from "@/lib/theme";

/** Mengikuti perubahan tema sistem (mode "Ikuti sistem") & perubahan dari tab lain. Tidak merender apa pun. */
export function ThemeWatcher() {
  useEffect(() => {
    const media = matchMedia("(prefers-color-scheme: dark)");
    const sync = () => applyTheme(readThemeChoice());
    const onStorage = (e: StorageEvent) => {
      if (e.key === THEME_KEY || e.key === null) sync();
    };
    media.addEventListener("change", sync);
    window.addEventListener("storage", onStorage);
    return () => {
      media.removeEventListener("change", sync);
      window.removeEventListener("storage", onStorage);
    };
  }, []);
  return null;
}
