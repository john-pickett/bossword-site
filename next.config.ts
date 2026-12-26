import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // short addresses for video descriptions, where links are typed by hand
  async redirects() {
    return [
      { source: '/yt', destination: '/?utm_source=youtube&utm_medium=video', permanent: false },
      { source: '/tt', destination: '/?utm_source=tiktok&utm_medium=video', permanent: false },
    ];
  },
  /* config options here */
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
