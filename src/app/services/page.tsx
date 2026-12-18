import type { Metadata } from "next";
import { ArrowUpRight, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ContactCTA } from "@/components/home/ContactCTA";
import { AnimatedText } from "@/components/shared/AnimatedText";
import { PageTransition } from "@/components/shared/PageTransition";
import { Reveal } from "@/components/shared/Reveal";
import { getProjectBySlug } from "@/data/projects";
import { SERVICES } from "@/data/services";
import { BRAND } from "@/data/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Blueprint Imphal Designs and Build services: architectural planning, turnkey construction, interior design, modular kitchens, wardrobes, and custom furniture in Manipur.",
  openGraph: {
    title: `Studio Services | ${BRAND.fullName}`,
    description:
      "Architecture & Construction, Interior Design, Modular Kitchens & Storage, and Custom Furniture & Finishes in Imphal, Manipur.",
    images: ["/images/services/interior-design.jpg"],
  },
};

export default function ServicesPage() {
  return (
    <PageTransition>
      {/* Editorial Services Hero */}
      <section className="border-b border-charcoal/12 bg-offwhite pb-16 pt-32 sm:pb-20 sm:pt-40">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <div className="inline-flex items-center gap-3 text-eyebrow text-copper-accessible">
                <span aria-hidden="true" className="h-px w-8 bg-copper-accessible/70" />
                <span>STUDIO CAPABILITIES · IMPHAL, MANIPUR</span>
              </div>

              <AnimatedText
                as="h1"
                immediate
                lines={["From Concept to", "Completion."]}
                italicLastLine
                className="text-display-hero font-normal text-charcoal"
              />
            </div>

            <div className="lg:col-span-4">
              <p className="text-base leading-relaxed text-stone-accessible">
                Four integrated disciplines working in sequence so spatial
                intent, budget clarity, material craft, and on-site finishing
                never drift apart.
              </p>
            </div>
          </div>

          {/* Quick Jump Anchors */}
          <nav
            aria-label="Service Sections"
            className="mt-12 flex flex-wrap gap-3 border-t border-charcoal/12 pt-7"
          >
            {SERVICES.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="inline-flex min-h-11 items-center gap-2 border border-charcoal/15 bg-white/75 px-4 py-2 text-xs font-semibold tracking-[0.14em] text-charcoal uppercase transition-colors hover:border-copper hover:bg-charcoal hover:text-offwhite"
              >
                <span className="text-copper-accessible">{service.number}</span>
                <span>{service.title}</span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Detailed Service Sections */}
      <div className="divide-y divide-charcoal/12 bg-offwhite">
        {SERVICES.map((service, index) => {
          const isReversed = index % 2 === 1;
          const relatedProjects = service.relatedProjectSlugs
            .map((slug) => getProjectBySlug(slug))
            .filter((item): item is NonNullable<typeof item> => Boolean(item));

          return (
            <section
              key={service.id}
              id={service.id}
              className="py-20 sm:py-24 lg:py-32"
            >
              <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
                <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
                  {/* Photograph Column */}
                  <div
                    className={
                      isReversed ? "lg:order-2 lg:col-span-6" : "lg:col-span-6"
                    }
                  >
                    <Reveal>
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-beige-soft">
                        <Image
                          src={service.image}
                          alt={service.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-cover"
                        />
                      </div>
                    </Reveal>
                  </div>

                  {/* Narrative & Offerings Column */}
                  <div
                    className={
                      isReversed
                        ? "space-y-8 lg:order-1 lg:col-span-6"
                        : "space-y-8 lg:col-span-6"
                    }
                  >
                    <Reveal>
                      <div className="space-y-4">
                        <span className="text-eyebrow text-copper-accessible">
                          {service.label}
                        </span>
                        <h2 className="text-display-sub font-normal text-charcoal">
                          {service.title}
                        </h2>
                        <p className="text-base leading-relaxed text-charcoal/90">
                          {service.shortDescription}
                        </p>
                        <p className="text-sm leading-relaxed text-stone-accessible sm:text-base">
                          {service.fullDescription}
                        </p>
                      </div>
                    </Reveal>

                    {/* Key Offerings List */}
                    <Reveal delay={0.08}>
                      <div className="border-t border-charcoal/12 pt-6">
                        <h3 className="text-eyebrow text-charcoal">
                          Key Offerings
                        </h3>
                        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                          {service.offerings.map((offering) => (
                            <li
                              key={offering}
                              className="flex items-start gap-2.5 text-sm text-charcoal/90"
                            >
                              <Check
                                className="mt-0.5 h-4 w-4 shrink-0 text-copper-accessible"
                                aria-hidden="true"
                              />
                              <span>{offering}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </Reveal>

                    {/* Service Inquiry CTA */}
                    <Reveal delay={0.14}>
                      <div className="flex flex-wrap items-center gap-4 pt-2">
                        <Link
                          href={`/contact?service=${encodeURIComponent(service.inquiryType)}`}
                          className="inline-flex min-h-12 items-center gap-2.5 bg-charcoal px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-offwhite uppercase transition-colors hover:bg-copper hover:text-charcoal"
                        >
                          <span>Inquire About {service.title}</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </Reveal>
                  </div>
                </div>

                {/* Related Project Gallery Strip */}
                {relatedProjects.length > 0 && (
                  <Reveal delay={0.16} className="mt-14 border-t border-charcoal/10 pt-10">
                    <div className="mb-6 flex items-center justify-between gap-4">
                      <h3 className="text-eyebrow text-stone-accessible">
                        Related Concept Studies
                      </h3>
                      <Link
                        href="/projects"
                        className="text-xs font-semibold tracking-[0.16em] text-charcoal uppercase hover:text-copper-accessible"
                      >
                        Browse Full Portfolio &rarr;
                      </Link>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {relatedProjects.map((project) => (
                        <Link
                          key={project.slug}
                          href={`/projects/${project.slug}`}
                          className="group flex min-w-0 items-center gap-4 border border-charcoal/12 bg-white/70 p-3.5 transition-colors hover:border-copper"
                        >
                          <div className="relative h-20 w-24 shrink-0 overflow-hidden bg-beige-soft">
                            <Image
                              src={project.coverImage}
                              alt={project.coverAlt}
                              fill
                              sizes="96px"
                              className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-[0.65rem] font-semibold tracking-[0.16em] text-copper-accessible uppercase">
                              {project.category}
                            </p>
                            <p className="mt-1 font-serif text-lg leading-snug text-charcoal group-hover:text-copper-accessible">
                              {project.title}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </Reveal>
                )}
              </div>
            </section>
          );
        })}
      </div>

      <ContactCTA />
    </PageTransition>
  );
}
