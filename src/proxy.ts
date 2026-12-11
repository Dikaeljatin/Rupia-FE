import { NextResponse, type NextRequest } from "next/server";
import { looksLoggedIn, SESSION_COOKIE } from "@/lib/session-cookie";

/** Halaman yang hanya untuk tamu (belum login). */
const GUEST_ONLY = ["/masuk", "/daftar"];
/** Halaman yang selalu boleh diakses. */
const ALWAYS_ALLOWED = ["/keluar"];

export function proxy(req: NextRequest) {
  const path = req.nextUrl.pathname;
  if (ALWAYS_ALLOWED.includes(path)) return NextResponse.next();

  const loggedIn = looksLoggedIn(req.cookies.get(SESSION_COOKIE)?.value);
  const guestOnly = GUEST_ONLY.includes(path);

  if (!guestOnly && !loggedIn) {
    return NextResponse.redirect(new URL("/masuk", req.nextUrl));
  }
  if (guestOnly && loggedIn) {
    return NextResponse.redirect(new URL("/", req.nextUrl));
  }
  return NextResponse.next();
}

export const config = {
  // Lewati file statis & aset agar CSS/JS/gambar tetap bisa dimuat.
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|.*\\.(?:png|jpg|jpeg|gif|svg|webp|ico)$).*)"],
};
