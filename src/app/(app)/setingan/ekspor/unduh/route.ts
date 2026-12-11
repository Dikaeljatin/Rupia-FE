import { NextResponse, type NextRequest } from "next/server";
import { getSessionToken } from "@/lib/session";

const API_URL = process.env.API_URL ?? "http://localhost:4000";

/** Meneruskan unduhan CSV dari backend (token tetap di server, tidak pernah ke browser). */
export async function GET(req: NextRequest) {
  const token = await getSessionToken();
  if (!token) return NextResponse.redirect(new URL("/masuk", req.nextUrl));

  const bulan = req.nextUrl.searchParams.get("bulan");
  const query = bulan && /^\d{4}-(0[1-9]|1[0-2])$/.test(bulan) ? `?month=${bulan}` : "";

  let res: Response;
  try {
    res = await fetch(`${API_URL}/export/transactions.csv${query}`, { headers: { Authorization: `Bearer ${token}` } });
  } catch {
    return new NextResponse("Server Rupia tidak dapat dihubungi.", { status: 502 });
  }
  if (res.status === 401) return NextResponse.redirect(new URL("/keluar", req.nextUrl));
  if (!res.ok) return new NextResponse("Gagal membuat file ekspor.", { status: res.status });

  return new NextResponse(res.body, {
    headers: {
      "Content-Type": res.headers.get("Content-Type") ?? "text/csv; charset=utf-8",
      "Content-Disposition": res.headers.get("Content-Disposition") ?? 'attachment; filename="rupia-transaksi.csv"',
      "Cache-Control": "no-store",
    },
  });
}
