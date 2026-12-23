import type { NextConfig } from "next";
import { SUPPORTED_LOCALES } from "./src/services/i18n/constants";
import { getLocalizedPath } from "./src/services/i18n/utils";

const nextConfig: NextConfig = {
  /* config options here */
  devIndicators: false,
  //set output directory
  distDir: "build",
  // Let the App Router return 404 for missing paths with a trailing slash.
  skipTrailingSlashRedirect: true,
  experimental: {
    caseSensitiveRoutes: true,
    // A cached 404 must not overwrite a prerendered page on a case-insensitive volume.
    isrFlushToDisk: false,
  },
  turbopack: {
    root: __dirname,
  },
  images: {
    qualities: [20, 60, 75, 85, 90, 95, 100],
    formats: ["image/webp"],
  },
  redirects: async () =>
    SUPPORTED_LOCALES.map((locale) => ({
      source: `/${locale}`,
      destination: getLocalizedPath("/", locale),
      permanent: false,
    })),
};

export default nextConfig;
