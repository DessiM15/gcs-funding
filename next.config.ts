import type { NextConfig } from "next";

/**
 * Permanent redirects for pages that were moved or parked.
 */
const legacyRedirects = [
  /*
   * City pages parked during the build. All three sit inside the Houston metro,
   * so the Houston page is the closest relevant destination rather than a bulk
   * redirect to the homepage, which Google treats as a soft 404. See
   * `archivedLocations` in src/lib/locations.ts to restore any of them.
   */
  { source: "/locations/the-woodlands", destination: "/locations/houston" },
  { source: "/locations/sugar-land", destination: "/locations/houston" },
  { source: "/locations/spring", destination: "/locations/houston" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,

  images: {
    formats: ["image/avif", "image/webp"],
  },

  async redirects() {
    return legacyRedirects.map((entry) => ({ ...entry, permanent: true }));
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
