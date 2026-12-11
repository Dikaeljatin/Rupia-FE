import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { api, type ApiResult } from "./api";
import { getSessionToken } from "./session";

export type User = {
  id: string;
  email: string;
  name: string;
  avatarUrl: string | null;
  currency: string;
  locale: string;
};

/**
 * Memanggil backend sebagai user yang sedang login.
 * Tanpa sesi → ke /masuk; token ditolak (401) → bersihkan sesi lewat /keluar.
 * Membaca cookie, jadi panggil di dalam <Suspense> atau Server Action.
 */
export async function authedApi<T>(path: string, options: Parameters<typeof api>[1] = {}): Promise<ApiResult<T>> {
  const token = await getSessionToken();
  if (!token) redirect("/masuk");

  const res = await api<T>(path, { ...options, token });
  if (!res.ok && res.status === 401) redirect("/keluar");
  return res;
}

/**
 * Data Access Layer: satu-satunya tempat membaca user yang sedang login.
 * `cache()` hanya berlaku dalam satu request, jadi perubahan nama langsung terlihat.
 */
export const getCurrentUser = cache(async (): Promise<User> => {
  const res = await authedApi<{ user: User }>("/auth/me");
  if (!res.ok) throw new Error(res.error);
  return res.data.user;
});
