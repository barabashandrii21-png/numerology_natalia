import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Keystatic при налаштуванні GitHub App відкриває адмінку на 127.0.0.1; без цього dev-сервер блокує її скрипти
  allowedDevOrigins: ["127.0.0.1"],
  cacheComponents: true,
  partialPrefetching: true,
  // Кейси читаються з файлів під час збірки й повторної генерації: файли мають потрапити в серверний бандл
  outputFileTracingIncludes: {
    "/work": ["./src/content/work/**/*", "./public/images/work/**/*"],
    "/work/[slug]": ["./src/content/work/**/*", "./public/images/work/**/*"],
  },
  // Storybook лежить у public/storybook; /storybook і /storybook/ ведуть на index.html
  async redirects() {
    return [
      { source: "/storybook", destination: "/storybook/index.html", permanent: false },
      { source: "/contact", destination: "/contacts", permanent: false },
    ];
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
