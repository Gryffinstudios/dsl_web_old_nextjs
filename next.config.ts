import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
];

const nextConfig: NextConfig = {
  output: "standalone",
  cacheComponents: true,
  partialPrefetching: true,
  trailingSlash: true,
  poweredByHeader: false,
  // Footer copyright year, fixed at build time so pages stay fully static.
  env: { BUILD_YEAR: String(new Date().getFullYear()) },
  reactStrictMode: true,
  images: {
    // Every image is pre-converted to WebP at these widths by
    // scripts/optimize-images.mjs, so no optimisation happens at runtime.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: [640, 828, 1080, 1440, 1920],
    imageSizes: [96, 192, 384],
    qualities: [80],
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        source: "/img/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
  async redirects() {
    const brand = (from: string, to: string) => ({
      source: from,
      destination: to,
      permanent: true,
    });
    return [
      // Old WordPress URLs that moved.
      brand("/blog/", "/news/"),
      brand("/blog-2-2/", "/news/"),
      brand("/uncategorised/indian-division-awareness-program/", "/news/indian-division-awareness-program/"),
      brand("/find-a-dealer/", "/local-partners/"),
      brand("/elementor-2065/", "/ronet-marketing/"),
      brand("/shop/", "/brands/"),
      brand("/shop/page/:n/", "/brands/"),
      brand("/catalog/", "/brands/"),
      brand("/product/555/", "/555-2/"),
      brand("/product/bnago/", "/banco/"),
      brand("/product/:slug/", "/:slug/"),
      // Theme demo pages and WooCommerce pages that this site does not need.
      ...["/faq/", "/elements/", "/sample-page/", "/error/", "/elementor-11914/", "/cart/", "/checkout/", "/my-account/", "/thank-you/"].map(
        (p) => brand(p, "/"),
      ),
      brand("/news/the-number-of-new-cars-sold-over-20-years/", "/news/"),
      ...["usefull", "premium", "tips", "experts", "industry-insights", "video-guides", "category", "tag"].map(
        (p) => brand(`/${p}/:slug/`, "/news/"),
      ),
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
