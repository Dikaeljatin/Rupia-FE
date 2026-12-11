/** Ikon yang bisa dipilih untuk target tabungan (harus sama dengan daftar di backend). */
export const GOAL_ICONS = [
  { value: "piggy-bank", label: "Celengan" },
  { value: "shield", label: "Dana darurat" },
  { value: "plane", label: "Liburan" },
  { value: "laptop", label: "Laptop" },
  { value: "smartphone", label: "HP" },
  { value: "house", label: "Rumah" },
  { value: "car", label: "Kendaraan" },
  { value: "graduation-cap", label: "Pendidikan" },
  { value: "gift", label: "Hadiah" },
  { value: "heart", label: "Pernikahan" },
  { value: "target", label: "Target" },
  { value: "briefcase", label: "Usaha" },
] as const;

export const DEFAULT_GOAL_ICON = "piggy-bank";
export const DEFAULT_GOAL_COLOR = "#16a34a";
