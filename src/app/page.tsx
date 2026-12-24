import { ArrowRight } from "lucide-react";

import { Magnetic } from "@/components/atmosphere";
import { HeroPaymentEstimator } from "@/components/hero-payment";
import { LeadSection } from "@/components/sections/lead-section";
import {
  FaqSection,
  IndexGrid,
  LinkList,
  PageHero,
  PhotoPanel,
  PullQuote,
  StatementSection,
} from "@/components/sections/shared";
import {
  ButtonLink,
  Container,
  Heading,
  Section,
} from "@/components/ui/primitives";
import { industries } from "@/lib/industries";
import { photos } from "@/lib/photos";
import { JsonLd, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Customer Financing & Business Funding in Houston | Larkstone Funding",
  description:
    "Offer your customers instant financing at the point of sale, or secure a line of credit up to $300K. Larkstone Funding is a national direct funding source in Cypress, TX with 20+ lenders since 2005.",
  path: "/",
});

/**
 * The four mechanics of the partner program, short enough to sit over a
 * photograph without the panel turning into a wall of text.
 */
const STEPS = [
  "Your customer applies on any device, in under a minute, with no paperwork.",
  "A soft credit pull returns live offers from 20+ lenders in about ten seconds.",
  "They pick a monthly payment instead of staring at the total.",
  "Your business is paid in full within 24 hours. You never carry the balance.",
];

/**
 * Homepage FAQ.
 *
 * Answer-first: the direct answer is the first sentence of every entry, because
 * that is the sentence AI Overviews and chat assistants lift and attribute.
 * Deliberately the general, top-of-funnel questions; the service pages carry
 * the deeper product-specific sets.
 */
const FAQS = [
  {
    q: "What does it cost a business to offer customer financing?",
    a: "There are no setup fees, no application fees, no monthly fees, and no equipment to buy or lease. Businesses pay a discount fee only on transactions that actually fund, quoted against the promotional terms you want to offer your customers. If nobody finances anything in a given month, the program costs you nothing.",
  },
  {
    q: "What credit score do customers need to qualify?",
    a: "Approvals run from roughly a 500 FICO up to 800. Because one application reaches every credit tier at the same time, a customer who would be declined outright by a single prime lender still receives offers from a subprime lender in the same ten seconds. That is the practical difference between a broker with 20 lenders and a single lender relationship.",
  },
  {
    q: "How does a soft credit pull differ from a hard pull?",
    a: "A soft pull shows your customer real offers without affecting their credit score, and a hard pull only happens after they choose the offer they want. This matters more than it sounds: the fear of a credit hit is the single most common reason a customer refuses to apply at the counter at all.",
  },
  {
    q: "How fast does the business get paid?",
    a: "Within 24 hours, paid directly to your business. You are not waiting on the customer's payment schedule and you never carry the balance or chase the collection, so a financed ticket reaches your bank account on effectively the same timeline as a cash sale.",
  },
  {
    q: "Is credit card surcharging legal in Texas?",
    a: "Yes, when it is run to the rules. The merchant must be registered with the card brands, must disclose the fee with proper signage at the point of sale or on the site, the fee must not exceed the cap and must never profit the merchant, and it has to be processed together with the sale as a single transaction. Debit cards can never be surcharged regardless of state.",
  },
  {
    q: "Is there equipment to install or software to integrate?",
    a: "No. The financing application runs in a browser on any device your customer already has, so there is nothing to install, nothing to integrate, and no change to how you take payment today. Merchants who also move their card processing to us receive PCI-DSS compliant terminals as part of that program.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd
        schemas={[breadcrumbSchema([{ name: "Home", path: "/" }]), faqSchema(FAQS)]}
      />

      {/* ---------------------------------------------- 01 · HERO · HIGH ---
          Dark ground over full-bleed photography. The estimator sits beside the
          headline rather than further down the page: a visitor who drags the
          slider has understood the entire product before reading the pitch. */}
      <PageHero
        tall
        priority
        label={`Houston, Texas · Since ${site.founded}`}
        photo={photos.houstonNight}
        title={
          <>
            Let your customers say yes.
            {" "}
            {/* Forced break keeps "Every time." whole on its own line beside the
                estimator, where the measure is narrower than a full-width hero. */}
            <br className="hidden lg:inline" />
            <span className="text-accent">Every time.</span>
          </>
        }
        intro={`Offer instant financing at the point of sale. One application reaches ${site.stats.lenders}+ lenders, approvals come back in about ten seconds, and your business is paid in full within 24 hours.`}
        aside={<HeroPaymentEstimator />}
        actions={
          <>
            <Magnetic>
              <ButtonLink href="#get-started" variant="accent" size="lg">
                Become a partner <ArrowRight className="h-4 w-4" />
              </ButtonLink>
            </Magnetic>
            <ButtonLink href="/partners" variant="outlineLight" size="lg">
              See how it works
            </ButtonLink>
          </>
        }
      />

      {/* ----------------------------------------- 02 · STATEMENT · LOW ---
          The page's first breath. Replaces the animated counter row: the same
          proof, said as a sentence rather than displayed as a scoreboard. */}
      <StatementSection
        id="proof"
        rail="Proof"
        statement={
          <>
            Since 2005 we have said yes on{" "}
            <span className="font-semibold text-ink">
              {site.stats.merchants.toLocaleString()} files
            </span>{" "}
            a bank would have handed back, because a broker with{" "}
            <span className="font-semibold text-ink">
              {site.stats.lenders} lenders
            </span>{" "}
            is asking a different question than a bank with one.
          </>
        }
        support={
          <p>
            A single lender has a box, and everything outside that box is a
            decline. Our network covers every credit tier, from perfect files to
            owners who have been through a bankruptcy, which is why the question
            here is which lender fits rather than whether one does.{" "}
            <a
              href="/about"
              className="text-accent-ink underline underline-offset-4"
            >
              More about Larkstone Funding
            </a>
            .
          </p>
        }
      />

      {/* ------------------------------------------- 03 · SERVICES · MED ---
          Sparse ruled list, sticky heading. No imagery, so it reads quiet
          against the photo panel that follows it. */}
      <Section tone="light" id="what-we-do" rail="What we do" className="py-20 sm:py-24">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[28rem_1fr] lg:gap-20">
            <Heading
              label="What we do"
              title="Three ways we move money for you"
              intro="A lending and payments brokerage built around the two problems every business owner actually has: customers who cannot pay all at once, and costs that quietly eat the margin."
              className="lg:sticky lg:top-32 lg:self-start"
            />
            <LinkList
              items={services.map((service) => ({
                href: `/services/${service.slug}`,
                title: service.nav,
                meta: service.eyebrow,
              }))}
            />
          </div>
        </Container>
      </Section>

      {/* -------------------------------------- 04 · PARTNER PANEL · HIGH ---
          The third ground: an edge-to-edge photograph carrying its own copy,
          rather than an image framed inside a container. */}
      <PhotoPanel
        id="partner"
        rail="Partner"
        label="Partner program"
        title="The estimate is not the problem. The total is."
        photo={photos.poolDusk}
        points={STEPS}
        body={
          <p>
            A homeowner wants the spa, the tanning ledge and the water feature.
            Then the number lands, and the build shrinks to the base package or
            dies in the driveway. Present a monthly payment alongside the total
            and buyers stop evaluating a lump sum. The upgrades survive, and so
            does your margin.
          </p>
        }
        actions={
          <ButtonLink href="/partners" variant="accent" size="lg">
            Explore the partner program <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        }
      />

      {/* ---------------------------------------- 05 · PULL QUOTE · LOW --- */}
      <PullQuote
        id="position"
        rail="Position"
        quote={
          <>
            Every business already has customers who want the work and cannot
            write the check today. Financing does not find you new buyers. It
            stops you losing the ones standing in front of you.
          </>
        }
        attribution={`Larkstone Funding · Cypress, Texas · Since ${site.founded}`}
      />

      {/* ------------------------------------------ 06 · INDUSTRIES · MED ---
          Two-column compact index, a different composition from the services
          list above so the page does not run the same module twice. */}
      <Section tone="light" id="industries" rail="Industries" className="py-20 sm:py-24">
        <Container>
          <Heading
            label="Industries"
            title="Built for the businesses where price is the last objection"
            intro="Every industry below sells a high-ticket, largely discretionary purchase. That is exactly where a monthly payment turns a maybe into a signature."
          />
          <div className="mt-14">
            <IndexGrid
              items={industries.map((industry) => ({
                href: `/partners/${industry.slug}`,
                title: industry.name,
                meta: industry.typicalTicket,
              }))}
            />
          </div>
        </Container>
      </Section>

      {/* ------------------------------------------------ 07 · FAQ · LOW --- */}
      <FaqSection faqs={FAQS} title="The questions we get asked first" />

      {/* ----------------------------------------------- 08 · FORM · HIGH --- */}
      <LeadSection title="Tell us about the business" />
    </>
  );
}
