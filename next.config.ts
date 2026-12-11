import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.sandipuniversity.edu.in",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "joyuniversity.edu.in",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "www.sanskriti.edu.in",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "img.youtube.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
