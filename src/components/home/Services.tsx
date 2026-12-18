import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { SERVICES } from "@/data/services";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ServiceCard } from "@/components/shared/ServiceCard";

export function Services() {
  return (
    <section
      id="services"
      className="border-t border-charcoal/10 bg-beige-soft/55 py-24 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="WHAT WE DO"
            lines={["From Concept to", "Completion."]}
            italicLastLine
          />

          <div className="flex flex-col items-start gap-4 lg:items-end">
            <p className="max-w-md text-sm leading-relaxed text-stone-accessible lg:text-right">
              Integrated architectural design, interior environments, modular
              kitchens, and bespoke finishes coordinated under one studio.
            </p>
            <Link
              href="/services"
              className="inline-flex min-h-11 items-center gap-2 text-xs font-semibold tracking-[0.18em] text-charcoal uppercase transition-colors hover:text-copper-accessible"
            >
              <span>All Studio Services</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 xl:grid-cols-4">
          {SERVICES.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
