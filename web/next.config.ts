import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";
const repo = "biyard-launchpad-mockup";

const nextConfig: NextConfig = {
  output: "export",
  // GitHub Pages serves at /<repo>/ — set basePath/assetPrefix in prod only
  basePath: isProd ? `/${repo}` : undefined,
  assetPrefix: isProd ? `/${repo}/` : undefined,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
