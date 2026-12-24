"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Phone } from "lucide-react";
import { buttonClass } from "@/components/ui/primitives";
import { site } from "@/lib/site";

/**
 * Mobile-only conversion bar. Appears once the visitor has scrolled past the
 * hero, and stays out of the way on the pages that already are the conversion.
 */
export function StickyCta() {
  const [visible, setVisible] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname === "/contact" || pathname === "/thank-you") return null;

  return (
    <div
      data-visible={visible || undefined}
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 translate-y-full border-t border-white/10 bg-void/90 p-4 backdrop-blur-xl transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] data-visible:pointer-events-auto data-visible:translate-y-0 lg:hidden"
    >
      <div className="flex gap-3">
        <Link
          href="/contact"
          className={buttonClass({ variant: "accent", size: "lg", className: "flex-1" })}
        >
          Get Started <ArrowRight className="h-4 w-4" />
        </Link>

        {/* Tap-to-call sits beside the form CTA only when the client wants the
            number surfaced. Controlled by the same flag as the header. */}
        {site.showPhoneInHeader ? (
          <a
            href={`tel:${site.phoneRaw}`}
            aria-label={`Call Larkstone Funding on ${site.phone}`}
            className={buttonClass({
              variant: "outlineLight",
              size: "lg",
              className: "w-14 shrink-0 px-0",
            })}
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
          </a>
        ) : null}
      </div>
    </div>
  );
}
