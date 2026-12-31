import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // The entry point is fixed (locale detection is off). Keep /ar independently crawlable.
  async redirects() {
    const dental = "/projects/dental-skills-vr";
    return [
      { source: "/", destination: "/en", permanent: true },
      // Keep previously shared preview links and cached players on the same edit.
      { source: `${dental}/preview.mp4`, destination: `${dental}/showcase.mp4`, permanent: false },
      { source: `${dental}/preview.webp`, destination: `${dental}/showcase-poster.webp`, permanent: false },
      { source: `${dental}/preview.:lang(en|ar).vtt`, destination: `${dental}/showcase.:lang.vtt`, permanent: false },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    inlineCss: true,
    optimizePackageImports: ["lucide-react"],
  },
};

export default withNextIntl(nextConfig);
