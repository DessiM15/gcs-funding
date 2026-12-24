import { cn } from "@/lib/utils";

/**
 * The Larkstone mark: a cut stone drawn as a six-sided outline, with a rising
 * line inside it for the lark. Built in vector so it stays crisp at any size
 * and can be animated (the loader draws it stroke-first).
 */
export function BrandMark({
  className,
  animated = false,
}: {
  className?: string;
  animated?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={cn("h-9 w-9", className)}
    >
      <path
        d="M60 10 L103 35 L103 85 L60 110 L17 85 L17 35 Z"
        stroke="var(--color-logo-green)"
        strokeWidth="9"
        strokeLinejoin="round"
        className={animated ? "brand-mark-stroke" : undefined}
      />
      <path
        d="M38 76 L54 58 L66 68 L84 44"
        stroke="var(--color-logo-blue)"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={animated ? "brand-mark-stroke brand-mark-stroke-2" : undefined}
      />
    </svg>
  );
}
