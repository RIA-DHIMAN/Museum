import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = isProd
  ? {
      // ✅ PRODUCTION (HOSTINGER)
      output: "export",
      basePath: "/museum",
      assetPrefix: "/museum/",
      images: {
        unoptimized: true,
      },
    }
  : {
      // ✅ DEVELOPMENT (LOCALHOST)
      images: {
        remotePatterns: [
          {
            protocol: "https",
            hostname: "i.pinimg.com",
          },
          {
            protocol: "https",
            hostname: "cdn.prod.website-files.com",
          },
        ],
      },
    };

export default nextConfig;
