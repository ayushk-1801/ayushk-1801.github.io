import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
        pathname: "/u/143122971",
        search: "?v=4",
      },
      {
        protocol: "https",
        hostname: "github.com",
        pathname: "/*.png",
        search: "?size=64",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/resume",
        destination: "https://drive.google.com/file/d/1jk2EDlhcSFASnCA-F7Dh8DoJjQQprQtt/view?usp=sharing",
        permanent: true,
      },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
