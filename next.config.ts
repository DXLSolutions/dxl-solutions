import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
    output: 'standalone',
    poweredByHeader: false,
    agentRules: false,
    devIndicators: false,
    productionBrowserSourceMaps: false,
    images: {
        formats: ['image/avif', 'image/webp'],
        minimumCacheTTL: 31536000
    },
    experimental: {
        optimizePackageImports: ['lucide-react', 'motion/react']
    }
}

export default nextConfig