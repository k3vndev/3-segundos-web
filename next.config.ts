import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Lets other devices on the local network, like a phone, load the dev server
  allowedDevOrigins: ['192.168.1.2'],
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css'
      }
    }
  }
}

export default nextConfig
