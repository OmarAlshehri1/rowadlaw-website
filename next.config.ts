import type { NextConfig } from "next";
import { mayIndex, siteOrigin } from "./lib/config";

const production = process.env.NODE_ENV === "production";
const csp = [
  "default-src 'self'",
  // Static App Router hydration requires inline scripts. GSAP requires inline styles.
  "script-src 'self' 'unsafe-inline'" + (production ? "" : " 'unsafe-eval'"),
  "script-src-attr 'none'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'" + (production ? "" : " ws: wss:"),
  "object-src 'none'",
  "frame-src 'none'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'none'",
  "manifest-src 'self'",
].join("; ");

const config: NextConfig = {
  turbopack: { root: process.cwd() },
  images: { formats: ["image/avif", "image/webp"], remotePatterns: [], localPatterns: [{pathname:"/images/**"}] },
  poweredByHeader: false,
  skipTrailingSlashRedirect: true,
  devIndicators: false,
  agentRules: false,
  experimental: { agentUpgrade: false, globalNotFound: true },
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "Content-Security-Policy", value: csp },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
        ...(production ? [{ key: "Strict-Transport-Security", value: "max-age=31536000" }] : []),
        ...(!mayIndex() ? [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] : []),
      ],
    }, ...(mayIndex() ? [{
      source: "/:path*",
      missing: [{ type: "host" as const, value: new URL(siteOrigin).hostname.replaceAll(".", "\\.") }],
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
    }] : [])];
  },
  async redirects() {
    return [
      { source: "/sitemap.rss", destination: "/sitemap.xml", permanent: true },
      { source: "/sitemap.rss/", destination: "/sitemap.xml", permanent: true },
      { source: "/about-us", destination: "/team", permanent: true },
      { source: "/en/about-us", destination: "/en/team", permanent: true },
      { source: "/about-us/", destination: "/team", permanent: true },
      { source: "/en/about-us/", destination: "/en/team", permanent: true },
      { source: "/:segments+/", destination: "/:segments+", permanent: true },
    ];
  },
};
export default config;
