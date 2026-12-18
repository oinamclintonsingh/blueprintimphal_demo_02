import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ContactCTA } from "@/components/home/ContactCTA";
import { WhyBlueprint } from "@/components/home/WhyBlueprint";
import { AnimatedText } from "@/components/shared/AnimatedText";
import { PageTransition } from "@/components/shared/PageTransition";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { BRAND, PHILOSOPHY_PILLARS, STUDIO_VALUES } from "@/data/site";

export const metadata: Metadata = {
  title: "About Studio",
  description:
    "Discover Blueprint Imphal Designs and Build — an architecture, interior design, and turnkey construction studio in Imphal, Manipur guided by clarity, craft, and timeless spatial proportions.",
  openGraph: {
    title: `About Studio | ${BRAND.fullName}`,
    description: BRAND.message,
    images: ["/images/studio/studio-interior.jpg"],
  },
};

export default function AboutPage() {
  return (
    <PageTransition>
      {/* 1. Cinematic About Hero */}
      <section className="relative flex min-h-[72svh] items-end overflow-hidden bg-charcoal pt-32 pb-16 text-offwhite sm:pb-20 lg:min-h-[78svh] lg:pb-24">
        <Image
          src="/images/projects/project-courtyard-villa.jpg"
          alt="Contemporary courtyard residence interior opening toward travertine patio and lush foliage"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover opacity-55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/55 to-charcoal/45"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-3 text-eyebrow text-copper-light">
              <span aria-hidden="true" className="h-px w-8 bg-copper-light/80" />
              <span>ABOUT OUR STUDIO · IMPHAL, MANIPUR</span>
            </div>

            <AnimatedText
              as="h1"
              immediate
              lines={["Where Ideas", "Become Spaces."]}
              italicLastLine
              className="text-display-hero font-normal text-offwhite"
            />

            <p className="max-w-xl text-base leading-relaxed text-beige/90 sm:text-lg">
              {BRAND.message}
            </p>
          </div>
        </div>
      </section>

      {/* 2. Our Story */}
      <section className="bg-offwhite py-24 sm:py-28 lg:py-36">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-7 lg:col-span-6">
              <SectionHeading
                eyebrow="OUR STORY"
                lines={["Rooted in Imphal.", "Focused on Craft."]}
                italicLastLine
              />

              <Reveal delay={0.08} className="space-y-5 text-base leading-relaxed text-charcoal/90">
                <p>
                  Blueprint Imphal Designs and Build was shaped around a
                  straightforward belief: great architecture and interior design
                  should feel effortless to live in, deeply connected to their
                  surroundings, and faithfully carried through to construction.
                </p>
                <p className="text-stone-accessible">
                  Working out of Kwakeithel in Imphal, our studio bridges the gap
                  often found between early visual ideas and real-world site
                  delivery. From initial architectural massing and residential
                  space planning to bespoke interiors, modular kitchens, and
                  custom joinery, we guide every stage with calm discipline.
                </p>
                <p className="text-stone-accessible">
                  Whether crafting a tranquil family residence, an ergonomic
                  modular kitchen, a boutique showroom, or a calm workspace, our
                  focus remains constant: honest materials, restrained forms, and
                  thoughtful execution built to serve daily life in Manipur.
                </p>
              </Reveal>

              <Reveal delay={0.14}>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    href="/projects"
                    className="inline-flex min-h-12 items-center gap-2.5 bg-charcoal px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-offwhite uppercase transition-colors hover:bg-copper hover:text-charcoal"
                  >
                    <span>Explore Portfolio</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/services"
                    className="inline-flex min-h-12 items-center gap-2.5 border border-charcoal/25 px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-charcoal uppercase transition-colors hover:border-copper"
                  >
                    <span>View Capabilities</span>
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal delay={0.1}>
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-beige-soft">
                  <Image
                    src="/images/studio/studio-interior.jpg"
                    alt="Warm lime-washed residential gallery interior with limestone hearth and oak shelving"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. What We Believe */}
      <section className="border-y border-charcoal/10 bg-beige-soft/60 py-24 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="WHAT WE BELIEVE"
            lines={["Principles That Shape", "Every Drawing."]}
            italicLastLine
          />

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {STUDIO_VALUES.map((val, index) => (
              <Reveal key={val.title} delay={index * 0.08}>
                <article className="h-full border-t border-charcoal/20 pt-7">
                  <span className="text-eyebrow text-copper-accessible">
                    0{index + 1}
                  </span>
                  <h3 className="mt-4 font-serif text-2xl text-charcoal sm:text-3xl">
                    {val.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-stone-accessible sm:text-base">
                    {val.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Our Design Philosophy & Approach to Architecture and Interiors */}
      <section className="bg-charcoal py-24 text-offwhite sm:py-28 lg:py-36">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-8 lg:col-span-5">
              <SectionHeading
                eyebrow="OUR DESIGN PHILOSOPHY"
                lines={["Good Design Is Felt.", "Great Design Is Lived."]}
                theme="dark"
                italicLastLine
              />

              <p className="text-sm leading-relaxed text-beige/85 sm:text-base">
                Our approach to architecture and interiors unites natural
                daylight, climate resilience, and tactile finishes — ensuring a
                space looks composed on day one and feels welcoming years later.
              </p>

              <div className="relative aspect-[4/3] w-full overflow-hidden border border-offwhite/10">
                <Image
                  src="/images/services/architecture-construction.jpg"
                  alt="Architectural concrete cantilever, travertine planes, and timber sun louvers"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="divide-y divide-offwhite/15 border-y border-offwhite/15 lg:col-span-7">
              {PHILOSOPHY_PILLARS.map((pillar, index) => (
                <Reveal key={pillar.number} delay={index * 0.06}>
                  <article className="grid gap-4 py-8 sm:grid-cols-12 sm:items-baseline">
                    <span className="font-serif text-3xl text-copper-light italic sm:col-span-3">
                      {pillar.number}
                    </span>
                    <div className="space-y-2 sm:col-span-9">
                      <h3 className="font-serif text-2xl text-offwhite sm:text-3xl">
                        {pillar.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-beige/80 sm:text-base">
                        {pillar.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Why Choose Blueprint */}
      <WhyBlueprint />

      {/* 6. Contact CTA */}
      <ContactCTA />
    </PageTransition>
  );
}
