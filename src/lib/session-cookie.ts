// Dipakai bersama oleh proxy.ts dan kode server, jadi sengaja tanpa `server-only`.

export const SESSION_COOKIE = "rupia_session";

/** Membaca waktu kedaluwarsa (exp) dari JWT tanpa memverifikasi tanda tangannya. */
export function getTokenExpiry(token: string): Date | null {
  try {
    const payload = token.split(".")[1];
    if (!payload) return null;
    const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
    const { exp } = JSON.parse(atob(base64)) as { exp?: number };
    return typeof exp === "number" ? new Date(exp * 1000) : null;
  } catch {
    return null;
  }
}

/**
 * Pengecekan optimistis: token ada dan belum kedaluwarsa.
 * Validasi sebenarnya tetap dilakukan backend di setiap request.
 */
export function looksLoggedIn(token: string | undefined): boolean {
  if (!token) return false;
  const expiry = getTokenExpiry(token);
  return expiry !== null && expiry.getTime() > Date.now();
}
