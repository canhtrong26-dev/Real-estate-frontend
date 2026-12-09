// Cấu hình Next.js (TỰ TẠO)
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com", // ảnh từ Cloudinary
      },
      {
        protocol: "https",
        hostname: "placehold.co", // ảnh placeholder
      },
    ],
  },
};

export default nextConfig;