import type {NextConfig} from "next";
import {BEIT_PATH, BEIT_SOURCES} from "./lib/beit-sources";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{protocol: "https", hostname: "cdn.sanity.io"}],
  },
  // Short links for ads, so visits can be told apart by where they came from.
  async redirects() {
    return [
      {source: "/beit", destination: BEIT_PATH, permanent: false},
      ...BEIT_SOURCES.map((source) => ({
        source: `/beit/${source}`,
        destination: `${BEIT_PATH}?from=${source}`,
        permanent: false,
      })),
    ];
  },
};

export default nextConfig;
