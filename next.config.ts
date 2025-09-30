import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  generateBuildId: async () => {
    // Example: timestamp-based build ID
    return String(Date.now())
  },
}

export default nextConfig
