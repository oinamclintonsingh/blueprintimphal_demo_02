"use client";

import { ArrowUpRight, MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CONTACT_INFO } from "@/data/site";
import { buildWhatsAppUrl, cn } from "@/lib/utils";

interface WhatsAppButtonProps {
  label?: string;
  prefill?: string;
  variant?: "solid" | "outline" | "floating";
  className?: string;
}

export function WhatsAppButton({
  label = "CHAT ON WHATSAPP",
  prefill = "Hello Blueprint Imphal Designs and Build, I would like to discuss a project.",
  variant = "outline",
  className,
}: WhatsAppButtonProps) {
  const pathname = usePathname();
  const [visibleAfterScroll, setVisibleAfterScroll] = useState(false);

  useEffect(() => {
    if (variant !== "floating") return;

    const updateVisibility = () => {
      setVisibleAfterScroll(window.scrollY > 260);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, [variant]);

  const href = buildWhatsAppUrl(CONTACT_INFO.whatsappNumber, prefill);

  if (variant === "floating") {
    if (pathname === "/contact" || !visibleAfterScroll) {
      return null;
    }

    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Blueprint Imphal Designs and Build"
        className={cn(
          "fixed bottom-5 right-5 z-40 inline-flex min-h-12 items-center gap-2.5 border border-offwhite/15 bg-charcoal/95 px-4 py-3 text-xs font-semibold tracking-[0.16em] text-offwhite uppercase shadow-lg backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-copper hover:bg-charcoal",
          className
        )}
      >
        <MessageCircle className="h-4 w-4 text-copper-light" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "bp-button-outline inline-flex min-h-12 items-center justify-center gap-2.5 px-6 py-3.5 text-xs font-semibold tracking-[0.18em] uppercase transition-colors duration-300",
        variant === "solid"
          ? "bg-copper text-charcoal hover:bg-copper-light"
          : "border border-current text-current hover:border-copper hover:bg-copper hover:text-charcoal",
        className
      )}
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      <span>{label}</span>
      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
    </a>
  );
}
