import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-DNS-Prefetch-Control", value: "off" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  {
    key: "Permissions-Policy",
    value:
      "browsing-topics=(), camera=(), geolocation=(), microphone=(), payment=(), usb=()",
  },
];

// The site is one page now; old URLs that were shared or indexed land on it.
const retiredRoutes = [
  "/about",
  "/contact",
  "/experience",
  "/resume",
  "/projects",
  "/projects/:slug",
  "/portfolio",
  "/portfolio/:slug",
  "/services/:slug",
];

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
  async redirects() {
    return retiredRoutes.map((source) => ({ source, destination: "/", permanent: true }));
  },

  // Codespaces serves the dev server through a forwarded *.app.github.dev
  // domain, not localhost. Next 15+ blocks cross-origin requests to dev
  // assets (JS chunks, HMR) by default, so without this the HTML loads but
  // hydration never happens — a blank white page with no visible error
  // outside the terminal log.
  allowedDevOrigins: ["*.app.github.dev"],
};

export default nextConfig;

// Makes Cloudflare bindings (ASSETS, IMAGES) available during `next dev`.
// Without this, anything reading a binding works in preview and production but
// is undefined in the dev server.
initOpenNextCloudflareForDev();
