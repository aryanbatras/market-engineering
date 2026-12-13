import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  agentRules: false,
  devIndicators: false,
  experimental: {
    agentUpgrade: false,
    optimizePackageImports: ["react-icons", "lucide-react", "motion", "gsap"],
  },
}

export default nextConfig
