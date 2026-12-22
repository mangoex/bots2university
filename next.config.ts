import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Necesario para compatibilidad con Docker / Easypanel y lectura de /content
  output: "standalone",
};

export default nextConfig;
