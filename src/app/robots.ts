import type { MetadataRoute } from "next";

/**
 * Demo site for a made-up business. Nothing here should be crawled or indexed.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", disallow: "/" }],
  };
}
