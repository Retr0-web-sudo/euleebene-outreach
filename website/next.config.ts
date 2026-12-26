import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  /* The foundation now lives on the homepage (section #foundation); old
     /foundation links land on that section. */
  async redirects() {
    return [
      {
        source: "/foundation",
        destination: "/#foundation",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
