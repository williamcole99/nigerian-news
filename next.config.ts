import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Old static-site URLs, so links that were already shared keep working.
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/small-kindnesses.html", destination: "/articles/small-kindnesses", permanent: true },
    ];
  },
};

export default nextConfig;
