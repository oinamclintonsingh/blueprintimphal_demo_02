import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactCTA } from "@/components/home/ContactCTA";
import { ProjectsGalleryClient } from "@/components/projects/ProjectsGalleryClient";
import { AnimatedText } from "@/components/shared/AnimatedText";
import { PageTransition } from "@/components/shared/PageTransition";
import { BRAND } from "@/data/site";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore architectural, interior design, modular kitchen, bedroom, custom furniture, commercial, and retail showroom concepts by Blueprint Imphal Designs and Build.",
  openGraph: {
    title: `Projects & Design Studies | ${BRAND.fullName}`,
    description:
      "Curated architectural concepts and interior design studies across residential, modular kitchen, furniture, and commercial categories.",
    images: ["/images/projects/project-courtyard-villa.jpg"],
  },
};

export default function ProjectsPage() {
  return (
    <PageTransition>
      <section className="bg-offwhite pb-24 pt-32 sm:pb-28 sm:pt-40 lg:pb-36">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          {/* Portfolio Header */}
          <div className="mb-12 grid items-end gap-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-8">
              <div className="inline-flex items-center gap-3 text-eyebrow text-copper-accessible">
                <span aria-hidden="true" className="h-px w-8 bg-copper-accessible/70" />
                <span>PORTFOLIO &amp; STUDIO CONCEPTS</span>
              </div>

              <AnimatedText
                as="h1"
                immediate
                lines={["Designed with Purpose.", "Built with Precision."]}
                italicLastLine
                className="text-display-hero font-normal text-charcoal"
              />
            </div>

            <div className="space-y-2 lg:col-span-4">
              <p className="text-sm leading-relaxed text-stone-accessible sm:text-base">
                Browse illustrative studio concepts across residential
                architecture, living and bedroom interiors, modular kitchens,
                custom joinery, and commercial spaces.
              </p>
            </div>
          </div>

          <Suspense
            fallback={
              <div className="border-y border-charcoal/15 py-10 text-sm text-stone-accessible">
                Loading project portfolio…
              </div>
            }
          >
            <ProjectsGalleryClient />
          </Suspense>
        </div>
      </section>

      <ContactCTA />
    </PageTransition>
  );
}
