"use client";

import {
  ArrowUp,
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import Link from "next/link";
import { BlueprintLogo } from "@/components/shared/BlueprintLogo";
import { InstagramIcon } from "@/components/shared/InstagramIcon";
import { FOOTER_QUICK_LINKS, FOOTER_SERVICE_LINKS } from "@/data/navigation";
import { BRAND, CONTACT_INFO } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/utils";

export function Footer() {
  const scrollToTop = () => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  const whatsappHref = buildWhatsAppUrl(
    CONTACT_INFO.whatsappNumber,
    "Hello Blueprint Imphal Designs and Build, I would like to inquire about a project."
  );

  return (
    <footer className="border-t border-offwhite/10 bg-charcoal text-offwhite">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Top Studio Identity & Map Row */}
        <div className="grid gap-12 border-b border-offwhite/12 py-16 lg:grid-cols-12 lg:py-20">
          {/* Column 1: Brand Statement */}
          <div className="space-y-6 lg:col-span-4">
            <Link
              href="/"
              aria-label="Blueprint Imphal Designs and Build — Home"
              className="inline-block"
            >
              <BlueprintLogo tone="light" showSubtitle size="footer" />
            </Link>
            <p className="font-serif text-2xl leading-snug text-beige italic">
              &ldquo;{BRAND.tagline}&rdquo;
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-beige/75">
              {BRAND.message}
            </p>

            {/* Social & Direct Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Blueprint Imphal on Instagram"
                className="inline-flex min-h-11 items-center gap-2 border border-offwhite/20 px-4 py-2 text-xs font-medium tracking-[0.14em] text-offwhite uppercase transition-colors hover:border-copper-light hover:text-copper-light"
              >
                <InstagramIcon className="h-4 w-4 text-copper-light" />
                <span>Instagram</span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 border border-offwhite/20 px-4 py-2 text-xs font-medium tracking-[0.14em] text-offwhite uppercase transition-colors hover:border-copper-light hover:text-copper-light"
              >
                <MessageCircle
                  className="h-4 w-4 text-copper-light"
                  aria-hidden="true"
                />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links & Services */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-4">
            <div>
              <h2 className="text-eyebrow text-copper-light">Quick Links</h2>
              <ul className="mt-5 space-y-3">
                {FOOTER_QUICK_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-9 items-center text-sm text-beige/80 transition-colors hover:text-offwhite"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-eyebrow text-copper-light">Services</h2>
              <ul className="mt-5 space-y-3">
                {FOOTER_SERVICE_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-9 items-center text-sm text-beige/80 transition-colors hover:text-offwhite"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 3: Contact Info + Google Maps Studio Card */}
          <div className="space-y-6 lg:col-span-4">
            <h2 className="text-eyebrow text-copper-light">Studio & Contact</h2>

            <div className="space-y-4 text-sm text-beige/85">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-1 h-4 w-4 shrink-0 text-copper-light"
                  aria-hidden="true"
                />
                <address className="not-italic leading-relaxed">
                  {CONTACT_INFO.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>

              <div className="flex items-center gap-3">
                <Phone
                  className="h-4 w-4 shrink-0 text-copper-light"
                  aria-hidden="true"
                />
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="hover:text-offwhite hover:underline"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </div>

              <div className="flex items-start gap-3">
                <Mail
                  className="mt-1 h-4 w-4 shrink-0 text-copper-light"
                  aria-hidden="true"
                />
                <a
                  href={CONTACT_INFO.emailHref}
                  className="break-all hover:text-offwhite hover:underline"
                >
                  {CONTACT_INFO.email}
                </a>
              </div>

              <div className="flex items-start gap-3">
                <Clock
                  className="mt-1 h-4 w-4 shrink-0 text-copper-light"
                  aria-hidden="true"
                />
                <div>
                  <p>Monday – Saturday</p>
                  <p className="text-beige/70">9:30 AM – 5:00 PM</p>
                </div>
              </div>
            </div>

            {/* Google Maps Integration Frame */}
            <div className="overflow-hidden border border-offwhite/15 bg-charcoal-soft">
              <div className="relative h-36 w-full bg-charcoal-soft">
                <iframe
                  title="Blueprint Imphal Designs and Build Studio on Google Maps"
                  src={CONTACT_INFO.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0 grayscale contrast-110 opacity-85 transition-opacity hover:opacity-100"
                />
              </div>
              <a
                href={CONTACT_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-10 items-center justify-between border-t border-offwhite/10 px-3.5 py-2 text-[0.7rem] font-semibold tracking-[0.16em] text-beige uppercase transition-colors hover:text-copper-light"
              >
                <span>Open Studio in Google Maps</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright + Back To Top */}
        <div className="flex flex-col items-start justify-between gap-4 py-7 text-xs text-beige/65 sm:flex-row sm:items-center">
          <p>
            &copy; 2026 {BRAND.fullName}. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <span className="hidden text-[0.6875rem] tracking-[0.18em] uppercase md:inline">
              {BRAND.coordinates}
            </span>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex min-h-11 items-center gap-2 border border-offwhite/20 px-4 py-2 text-[0.7rem] font-semibold tracking-[0.18em] text-offwhite uppercase transition-colors hover:border-copper-light hover:text-copper-light"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
