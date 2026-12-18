import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/shared/Reveal";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";

interface ContactCTAProps {
  heading?: string;
  supportingText?: string;
}

export function ContactCTA({
  heading = "Let's Build Something Beautiful.",
  supportingText = "Have a space in mind? Let's turn your ideas into a thoughtfully designed reality.",
}: ContactCTAProps) {
  return (
    <section className="relative overflow-hidden bg-charcoal py-28 text-offwhite sm:py-32 lg:py-40">
      <Image
        src="/images/hero/cta-architecture.jpg"
        alt="Atmospheric evening interior of a contemporary double-height stone and walnut architectural residence"
        fill
        sizes="100vw"
        className="object-cover opacity-50"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-charcoal/95 via-charcoal/80 to-charcoal/65"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl space-y-7">
          <Reveal>
            <div className="inline-flex items-center gap-3 text-eyebrow text-copper-light">
              <span aria-hidden="true" className="h-px w-8 bg-copper-light/80" />
              <span>START A CONVERSATION</span>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className="text-display-section font-normal text-offwhite">
              {heading}
            </h2>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="max-w-xl text-base leading-relaxed text-beige/90 sm:text-lg">
              {supportingText}
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/contact"
                className="bp-button-primary inline-flex min-h-12 items-center gap-2.5 bg-offwhite px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-charcoal uppercase transition-colors duration-300 hover:bg-copper hover:text-charcoal"
              >
                <span>START YOUR PROJECT</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <WhatsAppButton
                label="CHAT ON WHATSAPP"
                variant="outline"
                className="border-offwhite/45 text-offwhite hover:border-copper-light"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
