import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
    output: 'standalone',
    poweredByHeader: false,
    agentRules: false,
    devIndicators: false,
    productionBrowserSourceMaps: false,
    images: {
        formats: ['image/avif', 'image/webp'],
        /* 30 days. Browsers keep images this long too, so a replaced image needs a new file name to show at once. */
        minimumCacheTTL: 2592000
    },
    experimental: {
        optimizePackageImports: ['lucide-react', 'motion/react']
    }
}

export default nextConfig