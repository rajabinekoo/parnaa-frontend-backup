import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://api.parnaa.com/:path*',
      },
    ]
  },
}

export default nextConfig
