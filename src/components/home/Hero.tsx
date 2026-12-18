"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { BRAND } from "@/data/site";
import { AnimatedText } from "@/components/shared/AnimatedText";

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);

  return (
    <section
      ref={containerRef}
      aria-label="Hero showcase"
      className="relative flex min-h-[92svh] w-full items-end overflow-hidden bg-charcoal text-offwhite lg:min-h-[100dvh]"
    >
      {/* Full-screen architectural photography with subtle parallax */}
      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : { y: imageY, scale: imageScale }
        }
        className="absolute inset-0 will-change-transform"
      >
        <Image
          src="/images/hero/hero-residence.jpg"
          alt="Contemporary tropical-modern residence designed with honed travertine stone, teak louvers, and warm interior architectural lighting at dusk"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Atmospheric layered dark overlay for legible editorial typography */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/45 to-charcoal/50"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-charcoal/65 via-charcoal/20 to-transparent"
      />

      {/* Editorial Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-12 pt-32 sm:px-8 sm:pb-16 lg:px-12 lg:pb-20">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          {/* Primary Statement */}
          <div className="space-y-6 lg:col-span-8">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-3 text-eyebrow text-copper-light"
            >
              <span aria-hidden="true" className="h-px w-8 bg-copper-light/80" />
              <span>{BRAND.eyebrowLocation}</span>
            </motion.div>

            <AnimatedText
              as="h1"
              immediate
              lines={["Spaces That", "Inspire Living."]}
              italicLastLine
              baseDelay={0.12}
              className="text-display-hero font-normal text-offwhite"
            />

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-xl text-base leading-relaxed text-beige/95 sm:text-lg"
            >
              Thoughtfully designed. Beautifully detailed. Built to last.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <Link
                href="/projects"
                className="bp-button-primary inline-flex min-h-12 items-center gap-2.5 bg-offwhite px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-charcoal uppercase transition-colors duration-300 hover:bg-copper hover:text-charcoal"
              >
                <span>EXPLORE OUR WORK</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/contact"
                className="bp-button-outline inline-flex min-h-12 items-center gap-2.5 border border-offwhite/45 bg-charcoal/30 px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-offwhite uppercase backdrop-blur-xs transition-colors duration-300 hover:border-copper-light hover:bg-offwhite/10"
              >
                <span>LET&apos;S DISCUSS YOUR PROJECT</span>
              </Link>
            </motion.div>
          </div>

          {/* Right Location & Scroll Indicator */}
          <div className="flex flex-row items-end justify-between gap-6 border-t border-offwhite/15 pt-6 lg:col-span-4 lg:flex-col lg:border-t-0 lg:pt-0">
            <div className="space-y-1.5 text-left lg:text-right">
              <div className="inline-flex items-center gap-1.5 text-[0.6875rem] font-semibold tracking-[0.2em] text-copper-light uppercase">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Studio Location</span>
              </div>
              <p className="text-xs tracking-[0.12em] text-beige/90 uppercase">
                Kwakeithel, Imphal · Manipur
              </p>
              <p className="text-[0.6875rem] tracking-[0.18em] text-beige/60 uppercase">
                {BRAND.coordinates}
              </p>
            </div>

            <a
              href="#introduction"
              aria-label="Scroll to studio introduction"
              className="group inline-flex min-h-11 items-center gap-3 text-[0.6875rem] font-semibold tracking-[0.22em] text-beige/80 uppercase transition-colors hover:text-offwhite"
            >
              <span>Scroll</span>
              <span className="inline-flex h-9 w-9 items-center justify-center border border-offwhite/25 transition-colors group-hover:border-copper-light">
                <ArrowDown
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
