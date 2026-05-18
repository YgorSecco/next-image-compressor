import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  devIndicators: false,
  output: "export",
  // Pin tracing root to this project so Next.js doesn't escape to a parent
  // directory if it finds another lockfile in the build environment (Amplify,
  // CI, monorepos). Suppresses the "inferred workspace root" warning.
  outputFileTracingRoot: path.resolve(import.meta.dirname),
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
