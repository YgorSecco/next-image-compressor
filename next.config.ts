import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  output: "export",
  images: {
    unoptimized: true,
  },
  webpack(config) {
    config.experiments = {
      ...(config.experiments ?? {}),
      asyncWebAssembly: true,
      layers: true,
    };
    // Suppress framework-level "Circular dependency between chunks with runtime"
    // warnings. These are Next.js + Webpack chunk-graph artifacts from sharing the
    // webpack runtime across the App Router shell and the page chunks. They have
    // been present since the initial scaffold and reference no application code.
    config.ignoreWarnings = [
      ...(config.ignoreWarnings ?? []),
      /Circular dependency between chunks with runtime/,
    ];
    return config;
  },
};

export default nextConfig;
