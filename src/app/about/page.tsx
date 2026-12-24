import { ArrowRight } from "lucide-react";

import { Magnetic } from "@/components/atmosphere";
import { BrandMark } from "@/components/brand-mark";
import { Reveal } from "@/components/motion/reveal";
import {
  CtaSection,
  NumberedList,
  PageHero,
  PhotoPanel,
} from "@/components/sections/shared";
import {
  ButtonLink,
  Container,
  Heading,
  Label,
  Section,
} from "@/components/ui/primitives";
import { photos } from "@/lib/photos";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = buildMetadata({
  title: "About Larkstone Funding | A Houston Lending Broker Since 2005",
  description:
    "Larkstone Funding is a national direct funding source founded in 2005 and based in Cypress, TX. Over 20 national lenders, more than 5,000 merchants, and 20+ years placing difficult deals.",
  path: "/about",
});

const PRINCIPLES = [
  {
    title: "A network beats a lender",
    body: "Any single lender has a box, and everything outside that box is a decline. With more than 20 national lenders covering every credit tier, the question stops being whether a file fits and becomes which lender it fits best.",
  },
  {
    title: "Speed is part of the product",
    body: "Approvals in under ten seconds on consumer financing, as fast as 20 minutes on a line of credit, and 3 to 4 hours on equipment. Funding decisions that take two weeks are decisions the customer has already made without you.",
  },
  {
    title: "The hard files are the business",
    body: "Bankruptcies, tax liens, judgments, repossessions, slow pays, startups with no time in business, merchants other processors dropped. That is not the exception here. It is a substantial part of what we do.",
  },
  {
    title: "Compliance is not optional",
    body: "Surcharge programs live or die on the rules: card brand registration, proper disclosure signage, a fee that never exceeds the cap and never profits the merchant, and the fee processed with the sale as one transaction. We build to exceed the requirement, not to skate it.",
  },
];

export default function AboutPage() {
  const trail = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ];

  return (
    <>
      <JsonLd schemas={[breadcrumbSchema(trail)]} />

      <PageHero
        priority
        tall
        trail={trail}
        label={`Since ${site.founded}`}
        title={
          <>
            Twenty years of getting deals
            {" "}
            <br className="hidden sm:inline" />
            funded when the bank <span className="text-accent">said no</span>
          </>
        }
        intro="Larkstone Funding was created in 2005 and has grown alongside a business funding industry that has changed almost beyond recognition. We started when receipts came off carbon paper. We now place touchless payment technology and instant point-of-sale approvals for merchants across the country."
        photo={photos.houstonTower}
      />

      {/* The proof, said rather than counted. A row of animated numbers is the
          pattern this design exists to avoid. */}
      <Section tone="dark" id="proof" rail="Proof" className="py-24 sm:py-32">
        <Container>
          <Reveal>
            <span className="block h-0.5 w-20 bg-accent" aria-hidden="true" />
            <p className="display-quiet mt-10 max-w-4xl text-white">
              More than twenty years, more than {site.stats.lenders} national lenders,
              and over {site.stats.merchants.toLocaleString()} merchants who have
              trusted us with the money side of their business.
            </p>
          </Reveal>
        </Container>
      </Section>

      <Section tone="light" id="company" rail="Company">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[30rem_1fr] lg:gap-24">
            <Heading
              label="The company"
              title="A national direct funding source, run out of Cypress, Texas"
              className="lg:sticky lg:top-32 lg:self-start"
            />

            <div>
              <Reveal>
                <div className="space-y-7 text-lg leading-relaxed text-ink-soft">
                  <p>
                    Larkstone Funding is a national direct funding solution entering our{" "}
                    {site.stats.yearsInBusiness}th year of helping businesses get
                    their buyers approved. We hold relationships with more than{" "}
                    {site.stats.lenders} national lenders spanning every credit
                    criteria, which means we have a solution for buyers with perfect
                    credit, first-time buyers with little or no credit history, and
                    buyers who have had real problems in the past.
                  </p>
                  <p>
                    On the payments side, more than{" "}
                    {site.stats.merchants.toLocaleString()} merchants have trusted
                    their daily business to Larkstone. We have watched the industry move
                    from carbon copy receipts to contactless processing, and our job
                    has stayed the same throughout: keep our merchants in front of the
                    curve on both technology and regulation.
                  </p>
                  <p>
                    Our road to success for small and mid-sized businesses is to
                    provide the leading technology and compliance so those businesses
                    can keep growing. It is why customers trust us to provide the
                    financial technology to make money, move money, manage employees,
                    and engage their customers.
                  </p>
                </div>
              </Reveal>

              {/*
                Founder block. The person is made up for the demo. On a live
                build this carries a real portrait, bio and credentials: Google
                treats lending as a Your Money or Your Life topic and weighs
                demonstrated expertise heavily.
              */}
              <Reveal delay={0.1}>
                <div
                  id={site.founder.slug}
                  className="mt-16 grid gap-8 border-t hairline pt-12 sm:grid-cols-[13rem_1fr] sm:gap-10"
                >
                  {/* Portrait slot. Holds the mark until a photo is added. */}
                  <div className="relative aspect-4/5 overflow-hidden bg-graphite">
                    <div className="grain absolute inset-0" aria-hidden="true" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center">
                      <BrandMark className="h-14 w-14" />
                      <span className="label mt-6 text-steel">Founder</span>
                    </div>
                  </div>

                  <div>
                    <p className="label text-accent-ink">The broker</p>
                    <h3 className="display-sm mt-5 text-ink">{site.founder.name}</h3>
                    <p className="mt-4 text-sm font-semibold uppercase tracking-[0.14em] text-ink-soft">
                      Founder, {site.name}
                    </p>
                    <p className="mt-7 leading-relaxed text-ink-soft">
                      Dana founded {site.name} in {site.founded} and has spent the
                      years since building the lender relationships that decide
                      whether a difficult file gets funded or gets handed back.
                    </p>
                    <p className="mt-5 text-sm leading-relaxed text-ink-soft">
                      Every enquiry is read by a broker, not routed through a
                      call centre, and the answer you get is the one the lenders
                      will actually stand behind.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* Third ground: full-bleed photography carrying its own copy, so the
          page is not two flat colours from top to bottom. */}
      <PhotoPanel
        id="how-we-work"
        rail="How we work"
        label="What we believe"
        title="Four things we believe about getting a deal done"
        photo={photos.houstonNight}
        align="right"
        body={
          <p>
            Twenty years of placing files teaches you which parts of this
            business are negotiable and which are not. These four are not.
          </p>
        }
      />

      <Section tone="paper" id="principles" rail="Principles">
        <Container>
          <NumberedList items={PRINCIPLES} />
        </Container>
      </Section>

      <Section tone="light" id="start" rail="Start">
        <Container>
          <Reveal>
            <Label>Get in touch</Label>
            <h2 className="display-sm mt-7 max-w-3xl text-ink">
              If a bank has already told you no, that is usually where we start
            </h2>
            <div className="mt-10">
              <Magnetic>
                <ButtonLink href="/contact" variant="solid" size="lg">
                  Start a conversation <ArrowRight className="h-4 w-4" />
                </ButtonLink>
              </Magnetic>
            </div>
          </Reveal>
        </Container>
      </Section>

      <CtaSection />
    </>
  );
}
