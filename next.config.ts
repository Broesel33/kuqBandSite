import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Schreibweise korrigiert (amtlich "Rintpark" ohne h): alte Adresse weiterleiten
  async redirects() {
    return [
      {
        source: "/galerie/rinthpark-frohnleiten-2026",
        destination: "/galerie/rintpark-frohnleiten-2026",
        permanent: true,
      },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1280],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/di3cxq3qc/**",
      },
    ],
  },
};

export default nextConfig;
