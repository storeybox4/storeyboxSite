import type { NextConfig } from "next";

// booth moved to its own site at booth.storeybox.co. Old inbound links and
// bookmarks to /booth (and any deeper path) are sent there permanently.
const boothUrl = "https://booth.storeybox.co";

const nextConfig: NextConfig = {
  // Avoids dev-only RSC bundler issues with SegmentViewNode / missing client manifest
  // (see next-devtools/userspace/app/segment-explorer-node.js errors during `next dev`).
  experimental: {
    devtoolSegmentExplorer: false,
  },
  async redirects() {
    return [
      {
        source: "/booth",
        destination: boothUrl,
        permanent: true,
      },
      {
        source: "/booth/:path*",
        destination: `${boothUrl}/:path*`,
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
