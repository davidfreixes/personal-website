import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// Third parties the site really uses:
// - www.gstatic.com: Google Charts (GitHub activity chart)
// - formsubmit.co: contact form endpoint
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://www.gstatic.com`,
  "style-src 'self' 'unsafe-inline' https://www.gstatic.com",
  "img-src 'self' blob: data: https://www.gstatic.com",
  "font-src 'self' data:",
  "connect-src 'self' https://formsubmit.co https://www.gstatic.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https://formsubmit.co",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  i18n: {
    locales: ["es", "en", "fr", "de"],
    defaultLocale: "en",
    localeDetection: false,
  },
  async headers() {
    // locale: false so the rule also matches bare locale roots like /es.
    return [{ source: "/:path*", locale: false, headers: securityHeaders }];
  },
};

export default nextConfig;
