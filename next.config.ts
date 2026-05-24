import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Статический экспорт в /out для деплоя на Render Static Site / любой CDN.
  output: "export",
  images: {
    // Без серверного оптимизатора Next/Image (на статике он недоступен).
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
  },
  // /horizon -> /horizon/index.html — стабильнее для статических хостингов.
  trailingSlash: true,
};

export default nextConfig;
