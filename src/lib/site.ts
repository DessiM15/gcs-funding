/**
 * Single source of truth for business facts, contact details, and SEO defaults.
 *
 * Larkstone Funding is a made-up business. This site is a design demo, so the
 * name, people, phone, email, and street address below are all placeholders.
 */

/** The demo's own address. Every canonical, sitemap, and schema URL reads this. */
export const SITE_URL = "https://larkstone-funding-demo.vercel.app";

export const site = {
  name: "Larkstone Funding",
  legalName: "Larkstone Funding, LLC",
  tagline: "Business Funding, Placed Right",
  founded: 2005,
  url: SITE_URL,
  email: "hello@larkstonefunding.example",

  /** Made-up founder, used on the About page and in the Person schema. */
  founder: {
    name: "Dana Whitlock",
    slug: "dana-whitlock",
    title: "Founder & Lending Broker",
  },

  /**
   * NAP (Name / Address / Phone) -- must match Google Business Profile and every
   * citation site character-for-character. Do not edit one without the others.
   *
   * The phone is intentionally NOT surfaced in the header or
   * as a click-to-call button. It appears only in the footer, JSON-LD, and the
   * post-submission thank-you page so that Google can verify the entity.
   *
   * To show it, flip `showPhoneInHeader` below. Nothing else needs to change: the header, the mobile drawer, and the mobile sticky bar all read
   * that one value.
   */
  phone: "(832) 555-0142",
  phoneRaw: "+18325550142",
  showPhoneInHeader: false,

  address: {
    // Placeholder address for the demo. Not a real office.
    street: "100 Example Parkway, Suite 200",
    city: "Cypress",
    state: "TX",
    zip: "77429",
    country: "US",
  },

  // Cypress, TX centroid -- used for LocalBusiness geo schema.
  geo: { lat: 29.9691, lng: -95.6972 },

  // No real profiles exist for a made-up business. The footer icon links nowhere.
  social: {
    facebook: "#",
  },

  /** Sample figures used in copy and schema. */
  stats: {
    yearsInBusiness: new Date().getFullYear() - 2005,
    lenders: 20,
    merchants: 5000,
    maxConsumerLoan: 100_000,
    maxLineOfCredit: 300_000,
  },

  /**
   * Representative APR used by the homepage payment estimator.
   *
   * Every payment the site displays is computed from this one number and the APR
   * is shown on screen next to the payment, which is what Regulation Z requires
   * once an advertisement states a payment amount. It is deliberately a single
   * editable value rather than a figure hard-coded into a component. It is a
   * sample rate for the demo.
   */
  representativeApr: 12.99,
} as const;

/** Primary metro plus the surrounding suburbs we build city landing pages for. */
export const serviceArea = [
  "Houston",
  "Cypress",
  "Katy",
  "The Woodlands",
  "Sugar Land",
  "Spring",
  "Tomball",
  "Conroe",
  "Pearland",
] as const;
