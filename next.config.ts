import type { NextConfig } from "next";

const config: NextConfig = {
  allowedDevOrigins: ["*.blxl.build0.app", "*.blxl.staging.build0.app"],
  devIndicators: false,
  compiler: {
    removeConsole:
      process.env.NODE_ENV === "production" ? { exclude: ["error"] } : false,
  },
  images: {
    unoptimized: true,
  },
};

export default config;
