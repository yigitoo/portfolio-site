import type { NextConfig } from "next";
import path from "node:path";

const config: NextConfig = {
  reactStrictMode: true,
  turbopack: { root: path.resolve(".") },
  // Eski sitenin adresleri
  redirects: async () => [
    { source: "/cv", destination: "https://cv.yigito.com", permanent: false },
    { source: "/contact", destination: "/iletisim", permanent: true },
  ],
};

export default config;
