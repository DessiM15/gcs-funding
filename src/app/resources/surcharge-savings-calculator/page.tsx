import { SurchargeCalculator } from "@/components/calculators";
import { Reveal } from "@/components/motion/reveal";
import { CtaSection, FaqSection, PageHero } from "@/components/sections/shared";
import { Container, Section } from "@/components/ui/primitives";
import { photos } from "@/lib/photos";
import { JsonLd, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Credit Card Surcharge Savings Calculator | Larkstone Funding",
  description:
    "Estimate what credit card processing costs your business each year, and how much a compliant surcharge program would recover. Free calculator from Larkstone Funding.",
  path: "/resources/surcharge-savings-calculator",
});

const FAQS = [
  {
    q: "How do I find my effective processing rate?",
    a: "Take the total fees on your monthly statement and divide them by your total processed volume. That number is almost always higher than the rate you were quoted, because the quote usually covers only one part of the cost.",
  },
  {
    q: "Why does the calculator ask what share is credit versus debit?",
    a: "Debit transactions cannot be surcharged. Only credit card volume can carry a program fee, so the split materially changes what a surcharge program recovers.",
  },
  {
    q: "Is surcharging allowed in Texas?",
    a: "Yes, subject to the rules: the merchant must be registered with the card brands, must disclose the fee with proper signage, the fee must not exceed 4% and must not profit the merchant, and the fee must be processed with the sale as one transaction. Our terminals apply the fee only to eligible transactions.",
  },
];

export default function SurchargeCalculatorPage() {
  const trail = [
    { name: "Home", path: "/" },
    { name: "Resources", path: "/resources" },
    {
      name: "Surcharge Savings Calculator",
      path: "/resources/surcharge-savings-calculator",
    },
  ];

  return (
    <>
      <JsonLd schemas={[faqSchema(FAQS), breadcrumbSchema(trail)]} />

      <PageHero
        priority
        trail={trail}
        label="Free tool"
        title="What are card fees actually costing you?"
        intro="Most merchants know their quoted rate and have never worked out their effective one. Move the sliders to see what processing takes out of the business each year, and what a compliant surcharge program would put back."
        photo={photos.cardReader}
      />

      <Section tone="light" id="calculator" rail="Calculator">
        <Container>
          <Reveal><SurchargeCalculator /></Reveal>
        </Container>
      </Section>

      <FaqSection faqs={FAQS} title="How to read the numbers" />
      <CtaSection
        title="Send us a statement and we'll do it properly"
        body="A calculator gets you the shape of the answer. A real statement review gets you the number, including your interchange mix and what your business would actually keep."
        cta="Request a statement review"
      />
    </>
  );
}
