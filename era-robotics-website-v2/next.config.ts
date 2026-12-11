import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Static export so the site can be hosted on Cloudflare Pages (free tier)
  output: "export",
  images: {
    // Vercel's on-demand image optimizer is not available on static hosting
    unoptimized: true,
  },
};

export default nextConfig;
