import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE } from "@/lib/session-cookie";

/** Membersihkan sesi yang sudah tidak valid lalu mengarahkan ke halaman masuk. */
export function GET(req: NextRequest) {
  const res = NextResponse.redirect(new URL("/masuk", req.nextUrl));
  res.cookies.delete(SESSION_COOKIE);
  return res;
}
