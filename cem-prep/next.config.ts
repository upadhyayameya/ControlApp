import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static: `next build` writes the whole site to out/, which any static host can serve.
  output: "export",
  // This app lives in a subfolder of a repo that has its own lockfile; pin the workspace root.
  turbopack: { root: path.join(__dirname) },
  outputFileTracingRoot: path.join(__dirname),
  poweredByHeader: false,
};

export default nextConfig;
