import type { NextConfig } from 'next';

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Trailing slashes off, enforced in one place (03-information-architecture.md §D).
  trailingSlash: false,
  // Small, self-contained image for the Docker runner stage.
  output: 'standalone',
  images: {
    formats: ['image/avif', 'image/webp'],
    // Remote patterns are derived from configuration, never hard-coded.
    remotePatterns: process.env.NEXT_PUBLIC_MEDIA_URL
      ? [new URL(process.env.NEXT_PUBLIC_MEDIA_URL)].map((u) => ({
          protocol: u.protocol.replace(':', '') as 'http' | 'https',
          hostname: u.hostname,
          port: u.port,
          pathname: '/**',
        }))
      : [],
  },
  transpilePackages: ['@cornelprime/ui'],
  experimental: { optimizePackageImports: ['@cornelprime/ui'] },
};

export default config;
