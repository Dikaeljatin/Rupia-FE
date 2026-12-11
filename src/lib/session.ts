import "server-only";
import { cookies } from "next/headers";
import { getTokenExpiry, SESSION_COOKIE } from "./session-cookie";

/** Menyimpan token dari backend sebagai cookie httpOnly (tidak bisa dibaca JavaScript di browser). */
export async function createSession(token: string) {
  const expires = getTokenExpiry(token) ?? new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires,
  });
}

export async function getSessionToken(): Promise<string | undefined> {
  return (await cookies()).get(SESSION_COOKIE)?.value;
}

export async function deleteSession() {
  (await cookies()).delete(SESSION_COOKIE);
}
