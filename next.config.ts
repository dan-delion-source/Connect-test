import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: [
      "avatars.githubusercontent.com",
      "lh3.googleusercontent.com",
      "api.dicebear.com",
      "i.pinimg.com",
      "pin.it",
      "imgs.search.brave.com",
      "images.unsplash.com",
      "s-media-cache-ak0.pinimg.com"
    ],
    remotePatterns: [
      { protocol: "https", hostname: "**.githubusercontent.com", pathname: "**" },
      { protocol: "https", hostname: "**.googleusercontent.com", pathname: "**" },
      { protocol: "https", hostname: "api.dicebear.com", pathname: "**" },
      { protocol: "https", hostname: "**.pinimg.com", pathname: "**" },
      { protocol: "https", hostname: "pin.it", pathname: "**" },
      { protocol: "https", hostname: "imgs.search.brave.com", pathname: "**" },
      { protocol: "https", hostname: "images.unsplash.com", pathname: "**" },
    ],
    dangerouslyAllowSVG: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
