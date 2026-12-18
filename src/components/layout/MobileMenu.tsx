"use client";

import { ArrowUpRight, MessageCircle, Phone, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { BlueprintLogo } from "@/components/shared/BlueprintLogo";
import { InstagramIcon } from "@/components/shared/InstagramIcon";
import { PRIMARY_NAV_ITEMS } from "@/data/navigation";
import { BRAND, CONTACT_INFO } from "@/data/site";
import { buildWhatsAppUrl, cn } from "@/lib/utils";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  pathname: string;
}

export function MobileMenu({ isOpen, onClose, pathname }: MobileMenuProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const whatsappHref = buildWhatsAppUrl(
    CONTACT_INFO.whatsappNumber,
    "Hello Blueprint Imphal Designs and Build, I would like to discuss a project."
  );

  return (
    <dialog
      ref={dialogRef}
      id="mobile-navigation-drawer"
      aria-label="Mobile Navigation"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-charcoal p-0 text-offwhite backdrop:bg-charcoal/80 open:flex open:flex-col"
    >
      <div className="flex h-full flex-col justify-between overflow-y-auto px-6 py-6 sm:px-10 sm:py-8">
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-offwhite/15 pb-5">
          <Link href="/" onClick={onClose} aria-label="Blueprint Imphal Home">
            <BlueprintLogo tone="light" />
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex min-h-11 min-w-11 items-center justify-center border border-offwhite/25 text-offwhite transition-colors hover:border-copper-light hover:text-copper-light"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav aria-label="Mobile Primary" className="my-8 flex-1">
          <ul className="space-y-2">
            {PRIMARY_NAV_ITEMS.map((item, idx) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : item.href !== "/#process" && pathname.startsWith(item.href);

              return (
                <li
                  key={item.href}
                  className="border-b border-offwhite/10 last:border-b-0"
                >
                  <Link
                    href={item.href}
                    onClick={onClose}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "group flex min-h-14 items-center justify-between py-2 font-serif text-3xl tracking-tight transition-colors sm:text-4xl",
                      isActive
                        ? "text-copper-light italic"
                        : "text-offwhite hover:text-copper-light"
                    )}
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-sans text-xs tracking-[0.2em] text-beige/60 not-italic">
                        0{idx + 1}
                      </span>
                      <span>{item.label}</span>
                    </span>
                    <ArrowUpRight
                      className="h-5 w-5 text-beige/40 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-copper-light"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-8">
            <Link
              href="/contact"
              onClick={onClose}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 bg-copper px-6 py-3.5 text-xs font-semibold tracking-[0.2em] text-charcoal uppercase transition-colors hover:bg-copper-light"
            >
              <span>START A PROJECT</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </nav>

        {/* Studio Info Footer */}
        <div className="grid gap-6 border-t border-offwhite/15 pt-6 text-xs text-beige/80 sm:grid-cols-2">
          <div>
            <p className="text-[0.6875rem] font-semibold tracking-[0.2em] text-copper-light uppercase">
              {BRAND.fullName}
            </p>
            <p className="mt-2 leading-relaxed">
              {CONTACT_INFO.addressShort}
            </p>
            <p className="mt-1 text-beige/60">Mon – Sat · 9:30 AM – 5:00 PM</p>
          </div>
          <div className="flex flex-wrap items-end justify-start gap-3 sm:justify-end">
            <a
              href={CONTACT_INFO.phoneHref}
              className="inline-flex min-h-11 items-center gap-2 border border-offwhite/20 px-4 py-2 text-xs text-offwhite hover:border-copper-light"
            >
              <Phone className="h-3.5 w-3.5 text-copper-light" aria-hidden="true" />
              <span>{CONTACT_INFO.phoneDisplay}</span>
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 border border-offwhite/20 px-4 py-2 text-xs text-offwhite hover:border-copper-light"
            >
              <MessageCircle className="h-3.5 w-3.5 text-copper-light" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <a
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Blueprint Imphal on Instagram"
              className="inline-flex min-h-11 min-w-11 items-center justify-center border border-offwhite/20 text-offwhite hover:border-copper-light"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </dialog>
  );
}
