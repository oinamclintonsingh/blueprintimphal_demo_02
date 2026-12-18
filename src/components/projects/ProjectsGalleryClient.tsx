"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import {
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectFilterKey,
} from "@/data/projects";
import { cn } from "@/lib/utils";
import { ProjectCard } from "@/components/shared/ProjectCard";

function isValidFilter(value: string | null): value is ProjectFilterKey {
  return PROJECT_FILTERS.some((item) => item.key === value);
}

export function ProjectsGalleryClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const shouldReduceMotion = useReducedMotion();

  const initialParam = searchParams.get("category");
  const [activeFilter, setActiveFilter] = useState<ProjectFilterKey>(
    isValidFilter(initialParam) ? initialParam : "ALL"
  );

  const filteredProjects = useMemo(() => {
    if (activeFilter === "ALL") return PROJECTS;
    return PROJECTS.filter((project) => project.filterKey === activeFilter);
  }, [activeFilter]);

  const handleSelectFilter = (next: ProjectFilterKey) => {
    setActiveFilter(next);
    const params = new URLSearchParams(searchParams.toString());
    if (next === "ALL") {
      params.delete("category");
    } else {
      params.set("category", next);
    }
    const query = params.toString();
    router.replace(query ? `/projects?${query}` : "/projects", { scroll: false });
  };

  return (
    <div>
      {/* Filter Controls Bar */}
      <div className="flex flex-col justify-between gap-4 border-y border-charcoal/15 py-5 md:flex-row md:items-center">
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-2"
        >
          {PROJECT_FILTERS.map((filter) => {
            const isSelected = activeFilter === filter.key;
            return (
              <button
                key={filter.key}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => handleSelectFilter(filter.key)}
                className={cn(
                  "min-h-11 px-4 py-2 text-xs font-semibold tracking-[0.16em] uppercase transition-colors duration-200",
                  isSelected
                    ? "bg-charcoal text-offwhite"
                    : "border border-charcoal/15 bg-white/70 text-charcoal hover:border-copper hover:text-copper-accessible"
                )}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <p
          aria-live="polite"
          className="text-xs tracking-[0.16em] text-stone-accessible uppercase"
        >
          Showing {filteredProjects.length}{" "}
          {filteredProjects.length === 1 ? "Concept" : "Concepts"}
        </p>
      </div>

      {/* Masonry-Inspired Editorial Grid */}
      <div className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-12">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => {
            const spanClass =
              activeFilter === "ALL"
                ? index % 5 === 0
                  ? "md:col-span-7"
                  : index % 5 === 1
                    ? "md:col-span-5"
                    : "md:col-span-4"
                : "md:col-span-6 lg:col-span-4";

            const aspectClass =
              activeFilter === "ALL" && index % 5 === 0
                ? "aspect-[16/10]"
                : activeFilter === "ALL" && index % 5 === 1
                  ? "aspect-[4/4.2]"
                  : "aspect-[4/3]";

            return (
              <motion.div
                key={project.slug}
                layout={!shouldReduceMotion}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: 8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className={spanClass}
              >
                <ProjectCard
                  project={project}
                  index={index}
                  aspectClassName={aspectClass}
                />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
