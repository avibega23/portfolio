import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Keep share tags in <head> for every crawler, including ones Next.js does not recognize.
  htmlLimitedBots: /.*/,
  outputFileTracingIncludes: {
    "/og/**": ["./content/**/*", "./public/writing/**/*"],
  },
  rewrites() {
    return [
      { source: "/favicon.ico", destination: "/favicons/favicon.ico" },
      { source: "/icon.png", destination: "/favicons/icon.png" },
      { source: "/og.jpg", destination: "/og/og.jpg" },
      { source: "/og.png", destination: "/og/og.png" },
      {
        source: "/opengraph-image.png",
        destination: "/og/opengraph-image.png",
      },
      { source: "/twitter-image.png", destination: "/og/twitter-image.png" },
    ];
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "avatars.githubusercontent.com" },
      { protocol: "https", hostname: "pbs.twimg.com" },
      { protocol: "https", hostname: "assets.leetcode.com" },
      { protocol: "https", hostname: "unavatar.io" },
      { protocol: "https", hostname: "media.licdn.com" },
      { protocol: "https", hostname: "**.cdninstagram.com" },
    ],
  },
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
