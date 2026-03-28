import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,

  // configuración para poder usar imagenes externas con next/image
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'reqres.in' },
      { protocol: 'https', hostname: 'covers.openlibrary.org' },
    ],
  },
};

export default nextConfig;
