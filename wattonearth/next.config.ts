import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // This app lives in a subfolder of a repo that has its own lockfile;
  // pin the workspace root so Next doesn't guess.
  turbopack: { root: path.join(__dirname) },
  outputFileTracingRoot: path.join(__dirname),
  poweredByHeader: false,
  async redirects() {
    return [{ source: "/services/remote-energy-audit", destination: "/services/energy-audit", permanent: true }];
  },
};

export default nextConfig;
