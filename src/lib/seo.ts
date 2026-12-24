import type { Metadata } from "next";
import { SITE_URL, site } from "@/lib/site";

/**
 * Every page gets a hand-written title and description through this helper so
 * canonical URLs and Open Graph tags are never accidentally omitted.
 */
export function buildMetadata({
  title,
  description,
  path,
  }: {
  title: string;
  description: string;
  path: string;
  /** Accepted for compatibility. Every page on the demo is noindex. */
  noIndex?: boolean;
}): Metadata {
  const url = `${SITE_URL}${path}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    // The whole demo is non-indexable, whatever the page asks for.
    robots: { index: false, follow: false },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
