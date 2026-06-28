import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",

  async headers() {
    return [
      {
        // Apply security headers to every page and API route
        source: "/(.*)",
        headers: [
          // Forces HTTPS for 2 years — satisfies HSTS requirement
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          // Prevents MIME-type sniffing
          { key: "X-Content-Type-Options", value: "nosniff" },
          // Prevents clickjacking
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          // Controls referrer information sent with requests
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // Basic XSS protection for older browsers
          { key: "X-XSS-Protection", value: "1; mode=block" },
          // Restricts browser feature access
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(self)",
          },
        ],
      },
    ];
  },

  images: {
    // NOTE: loaderFile (global custom loader) was removed because Next.js 15
    // silently ignores it in some configurations, causing fallback to the
    // default /_next/image proxy.  The VPS then tries to fetch remote images
    // (Cloudinary, Unsplash) and times out.
    //
    // Instead, every <Image> component that uses an external URL passes
    // `loader={cdnLoader}` from @/lib/imageLoader directly — reliable and
    // explicit. Local /assets files continue to use /_next/image normally.

    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "plus.unsplash.com" },
      { protocol: "https", hostname: "res.cloudinary.com" },
    ],

    formats: ["image/avif", "image/webp"],

    // Breakpoints passed as `width` to the loader when generating srcset.
    deviceSizes: [640, 750, 828, 1080, 1200, 1440],
    imageSizes:  [16, 32, 48, 64, 96, 128, 256, 384],

    // Cache locally optimised images for 30 days (default: 60 s).
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
};

export default nextConfig;
