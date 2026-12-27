import type { NextConfig } from "next";
import { resolve } from "node:path";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    serverActions: {
      allowedOrigins:
        process.env.NODE_ENV === "development" && process.env.CODESPACES === "true"
          ? ["localhost:3000"]
          : [],
    },
  },
  turbopack: {
    root: resolve(process.cwd()),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
