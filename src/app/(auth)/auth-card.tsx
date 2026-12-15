import type { ReactNode } from "react";

/** Gaya kolom input & tombol utama di halaman Masuk/Daftar. */
export const AUTH_INPUT_CLASS =
  "h-[50px] rounded-[14px] focus-visible:border-primary focus-visible:ring-primary/25 dark:border-[#2A3A31] dark:bg-[#18251F]";
export const AUTH_FORM_CLASS =
  "grid grid-cols-1 gap-5 [&_[type=submit]]:h-[52px] [&_[type=submit]]:rounded-[14px] [&_[type=submit]]:shadow-[0_10px_24px_rgba(61,187,110,0.25)]";
export const AUTH_LINK_CLASS =
  "font-bold text-tangerine-text underline-offset-4 hover:text-[color-mix(in_oklab,var(--tangerine-text)_82%,white)] hover:underline";

/**
 * Kartu form Masuk/Daftar. [data-auth-card] juga mengaktifkan gaya logo & lebar 440px di layout.
 */
export function AuthCard({ children }: { children: ReactNode }) {
  return (
    <div
      data-auth-card
      className="rounded-[24px] border border-border bg-card p-8 shadow-[0_30px_60px_rgba(0,0,0,0.08)] dark:border-[#1E2B24] dark:bg-[#121D18] dark:shadow-[0_30px_60px_rgba(0,0,0,0.35)]"
    >
      {children}
    </div>
  );
}

/** Kata dengan coretan tangerine dekoratif di bawahnya. */
export function Underlined({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-block">
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 100 10"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 -bottom-1.5 h-2 w-full overflow-visible text-tangerine"
      >
        <path
          d="M2 7 C 25 2, 55 2, 98 5"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </span>
  );
}
