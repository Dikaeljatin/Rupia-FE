import "server-only";

const API_URL = process.env.API_URL ?? "http://localhost:4000";

export type FieldErrors = Record<string, string[] | undefined>;

export type ApiResult<T> =
  | { ok: true; data: T }
  | { ok: false; status: number; error: string; fields?: FieldErrors };

type ApiOptions = {
  method?: "GET" | "POST" | "PATCH" | "PUT" | "DELETE";
  body?: unknown;
  token?: string;
};

/** Memanggil backend Rupia dari server Next.js. Tidak pernah melempar error jaringan. */
export async function api<T>(path: string, { method = "GET", body, token }: ApiOptions = {}): Promise<ApiResult<T>> {
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      headers: {
        Accept: "application/json",
        ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    return { ok: false, status: 0, error: "Server Rupia tidak dapat dihubungi. Coba lagi sebentar lagi." };
  }

  const json = (await res.json().catch(() => null)) as { error?: string; fields?: FieldErrors } | null;

  if (!res.ok) {
    return {
      ok: false,
      status: res.status,
      error: json?.error ?? "Terjadi kesalahan. Coba lagi.",
      fields: json?.fields,
    };
  }

  return { ok: true, data: json as T };
}
