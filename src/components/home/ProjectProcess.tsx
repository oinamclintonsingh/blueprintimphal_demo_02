"use client";

import { useState } from "react";
import { PROCESS_STEPS } from "@/data/site";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function ProjectProcess() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="process"
      className="bg-architectural-grid bg-offwhite py-24 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="PROJECT JOURNEY"
            lines={["From the First Sketch", "to the Final Detail."]}
            italicLastLine
          />
          <p className="max-w-md text-sm leading-relaxed text-stone-accessible lg:text-right">
            A structured four-phase studio workflow keeping concept clarity,
            budget alignment, technical drawings, and site finishing connected.
          </p>
        </div>

        {/* Desktop Horizontal Interactive Timeline */}
        <Reveal delay={0.1} className="mt-16 hidden lg:block">
          {/* Interactive Progress Track */}
          <div className="relative mb-10">
            <div
              aria-hidden="true"
              className="h-px w-full bg-charcoal/15"
            />
            <div
              aria-hidden="true"
              className="absolute left-0 top-0 h-[2px] bg-copper transition-all duration-500 ease-out"
              style={{ width: `${((activeIndex + 1) / PROCESS_STEPS.length) * 100}%` }}
            />
          </div>

          <div className="grid grid-cols-4 gap-6">
            {PROCESS_STEPS.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={cn(
                    "group relative flex h-full flex-col justify-between border p-7 text-left transition-all duration-300",
                    isSelected
                      ? "border-charcoal bg-charcoal text-offwhite"
                      : "border-charcoal/15 bg-white/80 text-charcoal hover:border-copper"
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={cn(
                          "text-eyebrow",
                          isSelected
                            ? "text-copper-light"
                            : "text-copper-accessible"
                        )}
                      >
                        {item.step} — {item.phase}
                      </span>
                      <span
                        className={cn(
                          "font-serif text-2xl italic",
                          isSelected
                            ? "text-offwhite/40"
                            : "text-stone-accessible/50"
                        )}
                      >
                        {item.code}
                      </span>
                    </div>

                    <h3 className="mt-6 font-serif text-2xl leading-snug">
                      {item.title}
                    </h3>
                    <p
                      className={cn(
                        "mt-3 text-sm leading-relaxed",
                        isSelected
                          ? "text-beige/90"
                          : "text-stone-accessible"
                      )}
                    >
                      {item.description}
                    </p>
                  </div>

                  <p
                    className={cn(
                      "mt-6 border-t pt-4 text-xs leading-relaxed",
                      isSelected
                        ? "border-offwhite/15 text-beige/75"
                        : "border-charcoal/10 text-stone-accessible"
                    )}
                  >
                    {item.detail}
                  </p>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Mobile & Tablet Vertical Architectural Timeline */}
        <div className="mt-12 space-y-8 border-l border-charcoal/20 pl-6 lg:hidden">
          {PROCESS_STEPS.map((item, idx) => (
            <Reveal key={item.step} delay={idx * 0.06}>
              <article className="relative border border-charcoal/12 bg-white/80 p-6">
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] top-7 h-3 w-3 border-2 border-copper bg-offwhite"
                />
                <span className="text-eyebrow text-copper-accessible">
                  {item.step} — {item.phase}
                </span>
                <h3 className="mt-3 font-serif text-2xl text-charcoal">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/85">
                  {item.description}
                </p>
                <p className="mt-3 border-t border-charcoal/10 pt-3 text-xs leading-relaxed text-stone-accessible">
                  {item.detail}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
