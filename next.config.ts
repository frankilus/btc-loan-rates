import type { NextConfig } from "next";
import { getAllComparePairs } from "./src/lib/compares";

const nextConfig: NextConfig = { devIndicators: false,
  async redirects() {
    return getAllComparePairs().map((p) => ({
      source: `/compare/${p.b.id}-vs-${p.a.id}`,
      destination: `/compare/${p.slug}`,
      permanent: true,
    }));
  },
};

export default nextConfig;
