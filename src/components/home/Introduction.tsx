"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { BRAND } from "@/data/site";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function Introduction() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const photoY = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  return (
    <section
      id="introduction"
      ref={sectionRef}
      className="relative bg-offwhite py-24 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Architectural Photograph */}
          <div className="lg:col-span-6">
            <Reveal>
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-beige-soft">
                <motion.div
                  style={shouldReduceMotion ? undefined : { y: photoY }}
                  className="absolute inset-[-5%] will-change-transform"
                >
                  <Image
                    src="/images/studio/studio-interior.jpg"
                    alt="Warm lime-washed architectural living room with limestone hearth, natural oak millwork, and afternoon daylight shadows"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </motion.div>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-charcoal/15 pt-3 text-xs text-stone-accessible">
                <span className="tracking-[0.16em] uppercase">
                  {BRAND.fullName}
                </span>
                <span className="font-serif text-sm italic">
                  &ldquo;{BRAND.tagline}&rdquo;
                </span>
              </div>
            </Reveal>
          </div>

          {/* Editorial Brand Narrative */}
          <div className="space-y-8 lg:col-span-6 lg:pl-6">
            <SectionHeading
              eyebrow="WHO WE ARE"
              lines={["More Than Spaces.", "We Create Experiences."]}
              italicLastLine
            />

            <Reveal delay={0.1} className="space-y-5">
              <p className="max-w-[58ch] text-base leading-relaxed text-charcoal/90 md:text-lg">
                Blueprint Imphal Designs and Build is an architecture, interior
                design, and construction studio based in Imphal, Manipur. We
                bring together creative thinking, functional design, and quality
                execution to transform spaces into meaningful environments.
              </p>

              <p className="max-w-[58ch] text-sm leading-relaxed text-stone-accessible md:text-base">
                {BRAND.message}
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="grid grid-cols-2 gap-6 border-y border-charcoal/12 py-6">
                <div>
                  <p className="text-eyebrow text-copper-accessible">
                    Discipline
                  </p>
                  <p className="mt-2 font-serif text-xl text-charcoal">
                    Architecture, Interiors &amp; Build
                  </p>
                </div>
                <div>
                  <p className="text-eyebrow text-copper-accessible">
                    Base Studio
                  </p>
                  <p className="mt-2 font-serif text-xl text-charcoal">
                    Kwakeithel, Imphal
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.24}>
              <Link
                href="/about"
                className="inline-flex min-h-12 items-center gap-3 border border-charcoal bg-transparent px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-charcoal uppercase transition-colors duration-300 hover:bg-charcoal hover:text-offwhite"
              >
                <span>Explore Our Studio</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
