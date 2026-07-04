import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Сид-данные используют локальные SVG-иллюстрации растений
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  async headers() {
    return [
      {
        // Service worker не должен кэшироваться браузером надолго
        source: "/sw.js",
        headers: [
          { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
          { key: "Service-Worker-Allowed", value: "/" },
        ],
      },
    ];
  },
};

export default nextConfig;
