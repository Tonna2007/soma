import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pages load in pieces — a semester loads its courses, a course loads
  // its own data. Nothing in this app loads the whole bank up front.
  reactStrictMode: true,
};

export default nextConfig;
