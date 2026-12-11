import type { NextConfig } from "next";

/** Header keamanan untuk semua halaman. */
const securityHeaders = [
  // Larang Rupia dimuat di dalam <iframe> situs lain (anti clickjacking).
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'" },
  // Browser tidak boleh menebak tipe file (mencegah file dianggap script).
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Alamat lengkap halaman tidak dikirim ke situs lain.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Fitur perangkat yang tidak dipakai Rupia dimatikan.
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  // Di produksi (HTTPS): paksa browser selalu memakai HTTPS.
  ...(process.env.NODE_ENV === "production"
    ? [{ key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" }]
    : []),
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
