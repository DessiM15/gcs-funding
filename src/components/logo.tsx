import { BrandMark } from "@/components/brand-mark";
import { cn } from "@/lib/utils";

/**
 * Lockup: the vector stone mark plus a wordmark set in the site's display type.
 *
 * Setting the wordmark in type rather than an image keeps it crisp at any size
 * and lets it switch tone for light and dark grounds.
 */
export function Logo({
  tone = "light",
  className,
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <span className={cn("flex items-center gap-3", className)}>
      <BrandMark className="h-9 w-9 shrink-0" />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.05rem] font-extrabold tracking-[0.04em]",
            tone === "light" ? "text-white" : "text-ink",
          )}
        >
          LARKSTONE
        </span>
        <span
          className={cn(
            "mt-1 text-[0.5rem] font-semibold uppercase tracking-[0.28em]",
            tone === "light" ? "text-steel" : "text-ink-soft",
          )}
        >
          Business Funding
        </span>
      </span>
    </span>
  );
}
