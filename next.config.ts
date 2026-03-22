import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Avoids dev-only RSC bundler issues with SegmentViewNode / missing client manifest
  // (see next-devtools/userspace/app/segment-explorer-node.js errors during `next dev`).
  experimental: {
    devtoolSegmentExplorer: false,
  },
};

export default nextConfig;
