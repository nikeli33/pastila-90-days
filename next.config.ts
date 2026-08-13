import type { NextConfig } from "next";

// GitHub Pages размещает проект-сайт по адресу /<repo-name>/,
// поэтому basePath задаётся через переменную окружения и передаётся в CI.
const nextConfig: NextConfig = {
  output: "export",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
