import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactCTA } from "@/components/home/ContactCTA";
import { PageTransition } from "@/components/shared/PageTransition";
import { ProjectCard } from "@/components/shared/ProjectCard";
import { Reveal } from "@/components/shared/Reveal";
import {
  getProjectBySlug,
  getRelatedProjects,
  PROJECTS,
} from "@/data/projects";
import { BRAND } from "@/data/site";

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: `${project.title} — ${project.category}. ${project.overview}`,
    openGraph: {
      title: `${project.title} | ${BRAND.fullName}`,
      description: project.overview,
      images: [project.coverImage],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const related = getRelatedProjects(project.slug, 3);

  const serviceInquiryMap: Record<string, string> = {
    ARCHITECTURE: "Architecture & Construction",
    INTERIORS: "Interior Design",
    KITCHENS: "Modular Kitchen",
    FURNITURE: "Custom Furniture",
    COMMERCIAL: "Commercial Interior",
  };

  return (
    <PageTransition>
      <article className="bg-offwhite pt-28 sm:pt-36">
        {/* Top Breadcrumb & Title Block */}
        <header className="mx-auto max-w-[1440px] px-5 pb-12 sm:px-8 lg:px-12">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-charcoal/12 pb-5">
            <Link
              href="/projects"
              className="inline-flex min-h-11 items-center gap-2 text-xs font-semibold tracking-[0.16em] text-charcoal uppercase transition-colors hover:text-copper-accessible"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to All Projects</span>
            </Link>

            <span className="text-eyebrow text-copper-accessible">
              {project.statusNote}
            </span>
          </div>

          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              <p className="text-eyebrow text-stone-accessible">
                {project.category}
              </p>
              <h1 className="text-display-section font-normal text-charcoal">
                {project.title}
              </h1>
            </div>

            <div className="space-y-2 border-l border-charcoal/15 pl-5 lg:col-span-4">
              <p className="text-[0.6875rem] font-semibold tracking-[0.18em] text-stone-accessible uppercase">
                Context &amp; Classification
              </p>
              <p className="font-serif text-xl text-charcoal">
                {project.locationLabel}
              </p>
            </div>
          </div>
        </header>

        {/* Full-bleed Hero Architectural Photograph */}
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-beige-soft">
            <Image
              src={project.coverImage}
              alt={project.coverAlt}
              fill
              priority
              fetchPriority="high"
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Project Overview, Design Concept & Material Palette */}
        <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-10 lg:col-span-7">
              <Reveal>
                <h2 className="text-eyebrow text-copper-accessible">
                  Project Overview
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-charcoal/90 sm:text-xl">
                  {project.overview}
                </p>
              </Reveal>

              <Reveal delay={0.08} className="border-t border-charcoal/12 pt-8">
                <h2 className="text-eyebrow text-copper-accessible">
                  Design Concept
                </h2>
                <p className="mt-4 text-base leading-relaxed text-stone-accessible">
                  {project.designConcept}
                </p>
              </Reveal>
            </div>

            <aside className="space-y-8 border border-charcoal/12 bg-white/70 p-7 lg:col-span-5 lg:p-9">
              <div>
                <h2 className="text-eyebrow text-charcoal">
                  Scope Deliverables
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {project.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-charcoal/90"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-copper-accessible"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-charcoal/12 pt-6">
                <h2 className="text-eyebrow text-charcoal">
                  Material &amp; Finish Direction
                </h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.materialPalette.map((material) => (
                    <li
                      key={material}
                      className="border border-charcoal/15 bg-offwhite px-3 py-1.5 text-xs text-charcoal"
                    >
                      {material}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-charcoal/12 pt-6">
                <Link
                  href={`/contact?service=${encodeURIComponent(
                    serviceInquiryMap[project.filterKey] ?? "Interior Design"
                  )}`}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 bg-charcoal px-6 py-3.5 text-xs font-semibold tracking-[0.18em] text-offwhite uppercase transition-colors hover:bg-copper hover:text-charcoal"
                >
                  <span>Discuss a Similar Project</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>
        </section>

        {/* Image Gallery */}
        <section className="border-t border-charcoal/12 bg-beige-soft/45 py-16 sm:py-24">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <h2 className="text-eyebrow text-copper-accessible">
              Spatial Gallery
            </h2>
            <div className="mt-8 grid gap-8 md:grid-cols-2">
              {project.gallery.map((media, idx) => (
                <Reveal
                  key={media.src + idx}
                  delay={idx * 0.08}
                  className={idx === 0 ? "md:col-span-2" : ""}
                >
                  <figure>
                    <div
                      className={
                        idx === 0
                          ? "relative aspect-[16/9] w-full overflow-hidden bg-beige-soft"
                          : "relative aspect-[4/3] w-full overflow-hidden bg-beige-soft"
                      }
                    >
                      <Image
                        src={media.src}
                        alt={media.alt}
                        fill
                        sizes={
                          idx === 0
                            ? "100vw"
                            : "(max-width: 768px) 100vw, 50vw"
                        }
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="mt-3 text-xs tracking-[0.06em] text-stone-accessible">
                      {media.caption}
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Related Projects */}
        <section className="border-t border-charcoal/12 bg-offwhite py-20 sm:py-24">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <div className="mb-10 flex items-end justify-between gap-4">
              <div>
                <p className="text-eyebrow text-copper-accessible">
                  CONTINUE EXPLORING
                </p>
                <h2 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">
                  Related Concept Studies
                </h2>
              </div>
              <Link
                href="/projects"
                className="text-xs font-semibold tracking-[0.16em] text-charcoal uppercase hover:text-copper-accessible"
              >
                View All &rarr;
              </Link>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              {related.map((item, idx) => (
                <ProjectCard
                  key={item.slug}
                  project={item}
                  index={idx}
                  aspectClassName="aspect-[4/3]"
                />
              ))}
            </div>
          </div>
        </section>
      </article>

      <ContactCTA />
    </PageTransition>
  );
}
