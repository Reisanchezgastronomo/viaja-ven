import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [{ source: "/venezuela-en-una-taza", destination: "/cuadernos/taza/index.html" }];
  },
  outputFileTracingIncludes: { '/api/og': ['./public/images/identidad/*.webp'], '/api/og/ancla/[slug]': ['./public/images/identidad/*.webp'] },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      { protocol: 'https', hostname: 'images.pexels.com', pathname: '/photos/59524/**' },
    ],
  },
};

export default nextConfig;
