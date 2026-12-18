import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { PROJECTS } from "@/data/projects";
import { ProjectCard } from "@/components/shared/ProjectCard";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";

const PORTFOLIO_CATEGORIES = [
  { label: "Residential Architecture", filter: "ARCHITECTURE" },
  { label: "Living Room Interiors", filter: "INTERIORS" },
  { label: "Modular Kitchens", filter: "KITCHENS" },
  { label: "Bedroom Interiors", filter: "INTERIORS" },
  { label: "Commercial Interiors", filter: "COMMERCIAL" },
  { label: "Retail & Jewellery Showrooms", filter: "COMMERCIAL" },
  { label: "Custom Furniture", filter: "FURNITURE" },
];

export function FeaturedProjects() {
  const featured = PROJECTS.filter((p) => p.featured).slice(0, 6);

  return (
    <section
      id="projects"
      className="border-t border-charcoal/10 bg-offwhite py-24 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="SELECTED WORK"
            lines={["Designed with Purpose.", "Built with Precision."]}
            italicLastLine
          />

          <div className="max-w-md space-y-4 lg:text-right">
            <p className="text-sm leading-relaxed text-stone-accessible">
              Architectural concepts and interior design studies curated to
              demonstrate spatial restraint, warm materiality, and functional
              craft.
            </p>
            <Link
              href="/projects"
              className="inline-flex min-h-11 items-center gap-2 border-b border-charcoal pb-1 text-xs font-semibold tracking-[0.18em] text-charcoal uppercase transition-colors hover:border-copper-accessible hover:text-copper-accessible"
            >
              <span>View All Projects</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Interactive Horizontal Category Ribbon (Responsive Scroll Strip) */}
        <Reveal delay={0.08} className="mt-10">
          <div className="bp-scroll-track flex items-center gap-3 overflow-x-auto border-y border-charcoal/12 py-4">
            <span className="shrink-0 pr-2 text-[0.6875rem] font-semibold tracking-[0.2em] text-stone-accessible uppercase">
              Disciplines:
            </span>
            {PORTFOLIO_CATEGORIES.map((cat) => (
              <Link
                key={cat.label}
                href={`/projects?category=${cat.filter}`}
                className="inline-flex min-h-9 shrink-0 items-center border border-charcoal/15 bg-white/60 px-3.5 py-1.5 text-xs font-medium text-charcoal transition-colors hover:border-copper hover:bg-charcoal hover:text-offwhite"
              >
                {cat.label}
              </Link>
            ))}
          </div>
        </Reveal>

        {/* Asymmetric Architectural Portfolio Grid */}
        <div className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-12">
          {featured[0] && (
            <ProjectCard
              project={featured[0]}
              index={0}
              className="md:col-span-7"
              aspectClassName="aspect-[16/10]"
            />
          )}
          {featured[1] && (
            <ProjectCard
              project={featured[1]}
              index={1}
              className="md:col-span-5"
              aspectClassName="aspect-[4/4.2]"
            />
          )}
          {featured[2] && (
            <ProjectCard
              project={featured[2]}
              index={2}
              className="md:col-span-4"
              aspectClassName="aspect-[4/3]"
            />
          )}
          {featured[3] && (
            <ProjectCard
              project={featured[3]}
              index={3}
              className="md:col-span-4"
              aspectClassName="aspect-[4/3]"
            />
          )}
          {featured[4] && (
            <ProjectCard
              project={featured[4]}
              index={4}
              className="md:col-span-4"
              aspectClassName="aspect-[3/4]"
            />
          )}
          {featured[5] && (
            <ProjectCard
              project={featured[5]}
              index={5}
              className="md:col-span-12"
              aspectClassName="aspect-[16/9] md:aspect-[21/9]"
            />
          )}
        </div>

        {/* Bottom CTA + Transparent Concept Note */}
        <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-charcoal/12 pt-8 sm:flex-row sm:items-center">
          <p className="max-w-xl text-xs leading-relaxed text-stone-accessible">
            Note: Featured items represent illustrative architectural and
            interior design concepts managed through our centralized portfolio
            catalog, ready for commissioned project documentation.
          </p>

          <Link
            href="/projects"
            className="inline-flex min-h-12 shrink-0 items-center gap-3 bg-charcoal px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-offwhite uppercase transition-colors hover:bg-copper hover:text-charcoal"
          >
            <span>VIEW ALL PROJECTS</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
