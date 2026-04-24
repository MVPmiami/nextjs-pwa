import type { NextConfig } from "next";

const withPWA = require("next-pwa")({
  dest: "public",
  register: true,
  disable: process.env.NODE_ENV === "development",
  additionalManifestEntries: [
    { url: "/", revision: null },
    { url: "/manifest.json", revision: null },
    { url: "/logo.svg", revision: null },
    { url: "/db.json", revision: null },
    { url: "/window.svg", revision: null },
    { url: "/vercel.svg", revision: null },
    { url: "/next.svg", revision: null },
    { url: "/globe.svg", revision: null },
    { url: "/file.svg", revision: null },
  ],
  runtimeCaching: [
    {
      urlPattern: /.*/,
      handler: "CacheFirst",
      options: {
        cacheName: "runtime-cache",
      },
    },
  ],
});

const nextConfig: NextConfig = {};

export default withPWA(nextConfig);
