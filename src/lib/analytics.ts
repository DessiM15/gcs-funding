/**
 * Measurement layer.
 *
 * Every action worth money on this site fires a named event through `track()`.
 * The layer is dormant until NEXT_PUBLIC_GA_ID is set: with no ID nothing is
 * injected, no request is made, and no cookie is written, so the site ships and
 * runs identically whether or not analytics has been connected yet.
 *
 * To switch it on, set NEXT_PUBLIC_GA_ID to the property's measurement ID
 * (looks like G-XXXXXXXXXX) in the Vercel project environment and redeploy.
 * No code change is required.
 */

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export const analyticsEnabled = Boolean(GA_ID);

/**
 * The complete event vocabulary. Keeping it a union rather than free strings
 * means a typo becomes a build error instead of a silently missing month of
 * data, which is the usual way analytics implementations rot.
 */
export type LeadEvent =
  /** Visitor engaged the first field of the enquiry form. */
  | "form_start"
  /** Visitor advanced a step. Shows exactly where the form leaks. */
  | "form_step"
  /** Form submitted successfully. The money event. */
  | "generate_lead"
  /** Form submission failed. Watch this: it should be near zero. */
  | "form_error"
  /** Visitor moved a slider on the hero or a resources calculator. */
  | "calculator_use"
  /** Visitor tapped a tel: link. */
  | "phone_click"
  /** Visitor clicked a mailto: link. */
  | "email_click";

type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Record an event. Safe to call anywhere, including during SSR and before the
 * gtag script has loaded: events queue on dataLayer and flush on load.
 */
export function track(event: LeadEvent, params: Params = {}) {
  if (!analyticsEnabled) return;
  if (typeof window === "undefined") return;

  window.dataLayer = window.dataLayer ?? [];
  window.gtag?.("event", event, params);
}

/**
 * Slider events fire on every pixel of drag, which would flood the property and
 * make the numbers meaningless. This collapses a burst of movement into one
 * event carrying the value the visitor settled on.
 */
export function createSettleTracker(event: LeadEvent, wait = 900) {
  let timer: ReturnType<typeof setTimeout> | undefined;

  return (params: Params = {}) => {
    if (!analyticsEnabled) return;
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => track(event, params), wait);
  };
}
