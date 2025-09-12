import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const nextConfig = {
  /* config options here */
  generateEtags: true,
  poweredByHeader: false,
  trailingSlash: false,
  transpilePackages: ["@team5/params"],
  // Monorepo: pin Turbopack's root to repo root
  turbopack: {
    root: path.resolve(__dirname, ".."),
  },
  // 外部画像ホストの許可設定
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "thumbnail.image.rakuten.co.jp",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "image.rakuten.co.jp",
        port: "",
        pathname: "/**",
      },
    ],
  },
} satisfies NextConfig;

export default nextConfig;
