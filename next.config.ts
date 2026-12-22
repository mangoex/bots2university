import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Necesario para compatibilidad con Docker / Easypanel y lectura de /content
  output: "standalone",
  outputFileTracingIncludes: {
    "/api/**/*": ["./content/**/*"],
    "/": ["./content/**/*"],
    "/marketplace/[slug]": ["./content/**/*"],
    "/universidad": ["./content/**/*"],
  },
};

export default nextConfig;
