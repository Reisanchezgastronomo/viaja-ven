import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // El dominio anterior conserva todos los enlaces profundos y sus parámetros.
  // La redirección a VIAJA Venezuela se aplica sólo al host anterior.
  async redirects() {
    return [{
      source: "/venezuela-en-una-taza",
      destination: "/descubre-venezuela-autentica",
      permanent: true,
    }, {
      source: "/:path*",
      has: [{ type: "host", value: "viaja-gastro.vercel.app" }],
      destination: "https://viaja-venezuela.vercel.app/:path*",
      permanent: true,
    }];
  },
  async rewrites() {
    return [{ source: "/descubre-venezuela-autentica", destination: "/cuadernos/taza/index.html" }];
  },
  images: {
    qualities: [75, 85],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'commons.wikimedia.org',
      },
      {
        protocol: 'https',
        hostname: 'upload.wikimedia.org',
      },
    ],
  },
};

export default nextConfig;
