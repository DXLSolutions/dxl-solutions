import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  agentRules: false,
  devIndicators: false,
  productionBrowserSourceMaps: false,
  images: {
    /*
     * WebP only. AVIF files are about a third smaller, but the server needs 0.3 to 0.9 seconds to make each one
     * (WebP: about 0.1) and a browser twice as long to open it, so pictures arrived late in the home gallery.
     */
    formats: ["image/webp"],
    /* 30 days. Browsers keep images this long too, so a replaced image needs a new file name to show at once. */
    minimumCacheTTL: 2592000,
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "motion/react"],
  },
};

export default nextConfig;
