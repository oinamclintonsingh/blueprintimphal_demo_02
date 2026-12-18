"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ProjectItem } from "@/data/projects";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

interface ProjectCardProps {
  project: ProjectItem;
  index?: number;
  className?: string;
  aspectClassName?: string;
}

export function ProjectCard({
  project,
  index = 0,
  className,
  aspectClassName,
}: ProjectCardProps) {
  const defaultAspect =
    project.aspect === "portrait"
      ? "aspect-[3/4]"
      : project.aspect === "wide"
        ? "aspect-[16/10]"
        : "aspect-[4/3]";

  return (
    <Reveal delay={Math.min(index * 0.06, 0.24)} className={className}>
      <article className="group flex flex-col">
        <Link
          href={`/projects/${project.slug}`}
          className={cn(
            "relative block w-full overflow-hidden bg-beige-soft",
            aspectClassName ?? defaultAspect
          )}
        >
          <Image
            src={project.coverImage}
            alt={project.coverAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-charcoal/45 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
          <span className="pointer-events-none absolute bottom-4 right-4 inline-flex items-center gap-1.5 bg-offwhite/95 px-3.5 py-2 text-[0.6875rem] font-semibold tracking-[0.16em] text-charcoal uppercase opacity-0 transition-all duration-300 translate-y-2 group-hover:translate-y-0 group-hover:opacity-100">
            <span>View Project</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-copper-accessible" aria-hidden="true" />
          </span>
        </Link>

        <div className="mt-4 flex flex-col gap-1.5 border-b border-charcoal/12 pb-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[0.6875rem] font-semibold tracking-[0.18em] text-copper-accessible uppercase">
              {project.category}
            </span>
            <span className="text-xs text-stone-accessible">
              {project.locationLabel}
            </span>
          </div>

          <h3 className="font-serif text-2xl leading-snug text-charcoal transition-colors group-hover:text-copper-accessible">
            <Link href={`/projects/${project.slug}`}>{project.title}</Link>
          </h3>
        </div>
      </article>
    </Reveal>
  );
}
