"use client";

import { useEffect } from "react";
import Script from "next/script";
import { usePathname } from "next/navigation";

import { GA_ID, analyticsEnabled, track } from "@/lib/analytics";

/**
 * Loads GA4 and wires the two events that would otherwise need a wrapper
 * component on every link: tel: and mailto: clicks.
 *
 * Renders nothing at all when NEXT_PUBLIC_GA_ID is unset, so an unconfigured
 * site makes no third-party request and sets no cookie.
 */
export function Analytics() {
  const pathname = usePathname();

  /**
   * Delegated listener rather than a tracked-link component. Every tel: and
   * mailto: anywhere on the site is counted, including ones added later,
   * without touching the markup that renders them.
   */
  useEffect(() => {
    if (!analyticsEnabled) return;

    const onClick = (event: MouseEvent) => {
      const link = (event.target as HTMLElement)?.closest?.("a");
      const href = link?.getAttribute("href");
      if (!href) return;

      if (href.startsWith("tel:")) {
        track("phone_click", { link_url: href, page_path: pathname });
      } else if (href.startsWith("mailto:")) {
        track("email_click", { link_url: href, page_path: pathname });
      }
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [pathname]);

  if (!analyticsEnabled) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${GA_ID}');
        `}
      </Script>
    </>
  );
}
