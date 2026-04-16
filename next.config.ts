import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: '**', // Allow all HTTPS image sources (for news images from various providers)
      },
    ],
    unoptimized: true, // Needed for external news API images from varied domains
  },
};

export default nextConfig;
