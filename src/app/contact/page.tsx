import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Suspense } from "react";
import { ContactForm } from "@/components/contact/ContactForm";
import { AnimatedText } from "@/components/shared/AnimatedText";
import { InstagramIcon } from "@/components/shared/InstagramIcon";
import { PageTransition } from "@/components/shared/PageTransition";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { BRAND, CONTACT_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start an architecture, interior design, modular kitchen, or turnkey construction conversation with Blueprint Imphal Designs and Build in Kwakeithel, Imphal, Manipur.",
  openGraph: {
    title: `Contact Studio | ${BRAND.fullName}`,
    description:
      "Speak with Blueprint Imphal Designs and Build in Imphal, Manipur. Call +91 93664 68067 or share your project brief online.",
    images: ["/images/hero/cta-architecture.jpg"],
  },
};

export default function ContactPage() {
  return (
    <PageTransition>
      <section className="bg-offwhite pb-24 pt-32 sm:pb-28 sm:pt-40 lg:pb-36">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          {/* Header */}
          <div className="max-w-4xl space-y-5">
            <div className="inline-flex items-center gap-3 text-eyebrow text-copper-accessible">
              <span aria-hidden="true" className="h-px w-8 bg-copper-accessible/70" />
              <span>INQUIRIES · IMPHAL, MANIPUR</span>
            </div>

            <AnimatedText
              as="h1"
              immediate
              lines={["Every Great Space Begins", "with a Conversation."]}
              italicLastLine
              className="text-display-hero font-normal text-charcoal"
            />
          </div>

          {/* Two-Column Contact Layout */}
          <div className="mt-14 grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Studio Info + WhatsApp + Map */}
            <aside className="space-y-8 lg:col-span-5">
              <div className="border-t border-charcoal/15 pt-8 space-y-7">
                <div>
                  <h2 className="text-eyebrow text-copper-accessible">
                    Direct Studio Contact
                  </h2>
                  <div className="mt-5 space-y-5">
                    <div className="flex items-start gap-3.5">
                      <Phone
                        className="mt-1 h-4 w-4 shrink-0 text-copper-accessible"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-xs font-semibold tracking-[0.14em] text-stone-accessible uppercase">
                          Phone / WhatsApp
                        </p>
                        <a
                          href={CONTACT_INFO.phoneHref}
                          className="mt-1 inline-block font-serif text-2xl text-charcoal hover:text-copper-accessible"
                        >
                          {CONTACT_INFO.phoneDisplay}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <Mail
                        className="mt-1 h-4 w-4 shrink-0 text-copper-accessible"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold tracking-[0.14em] text-stone-accessible uppercase">
                          Email
                        </p>
                        <a
                          href={CONTACT_INFO.emailHref}
                          className="mt-1 inline-block break-all text-base text-charcoal hover:text-copper-accessible hover:underline"
                        >
                          {CONTACT_INFO.email}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <MapPin
                        className="mt-1 h-4 w-4 shrink-0 text-copper-accessible"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-xs font-semibold tracking-[0.14em] text-stone-accessible uppercase">
                          Studio Address
                        </p>
                        <address className="mt-1 not-italic text-sm leading-relaxed text-charcoal/90">
                          {CONTACT_INFO.addressLines.map((line) => (
                            <span key={line} className="block">
                              {line}
                            </span>
                          ))}
                        </address>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <Clock
                        className="mt-1 h-4 w-4 shrink-0 text-copper-accessible"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-xs font-semibold tracking-[0.14em] text-stone-accessible uppercase">
                          Business Hours
                        </p>
                        <p className="mt-1 text-sm text-charcoal/90">
                          Monday – Saturday · 9:30 AM – 5:00 PM
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Direct WhatsApp + Instagram Actions */}
                <div className="flex flex-wrap items-center gap-3 border-t border-charcoal/12 pt-6">
                  <WhatsAppButton
                    label="WHATSAPP INQUIRY"
                    variant="solid"
                    className="flex-1 sm:flex-none"
                  />
                  <a
                    href={CONTACT_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center gap-2 border border-charcoal/25 px-5 py-3 text-xs font-semibold tracking-[0.16em] text-charcoal uppercase transition-colors hover:border-copper"
                  >
                    <InstagramIcon className="h-4 w-4 text-copper-accessible" />
                    <span>{CONTACT_INFO.instagramHandle}</span>
                  </a>
                </div>

                {/* Embedded Map */}
                <div className="overflow-hidden border border-charcoal/15 bg-beige-soft">
                  <div className="h-64 w-full">
                    <iframe
                      title="Map to Blueprint Imphal Designs and Build Studio in Kwakeithel Thokchom Leikai"
                      src={CONTACT_INFO.googleMapsEmbedUrl}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="h-full w-full border-0"
                    />
                  </div>
                  <a
                    href={CONTACT_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-11 items-center justify-between border-t border-charcoal/12 bg-white px-4 py-2.5 text-xs font-semibold tracking-[0.16em] text-charcoal uppercase hover:text-copper-accessible"
                  >
                    <span>Get Directions on Google Maps</span>
                    <span>&nearr;</span>
                  </a>
                </div>
              </div>
            </aside>

            {/* Right Interactive Inquiry Form */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="border border-charcoal/12 bg-white p-10 text-sm text-stone-accessible">
                    Loading inquiry form…
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
