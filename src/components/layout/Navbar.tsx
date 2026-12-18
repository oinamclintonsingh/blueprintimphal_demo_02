"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { PRIMARY_NAV_ITEMS } from "@/data/navigation";
import { cn } from "@/lib/utils";
import { BlueprintLogo } from "@/components/shared/BlueprintLogo";
import { MobileMenu } from "./MobileMenu";

const DARK_HERO_ROUTES = new Set(["/", "/about"]);

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const hasDarkHero = DARK_HERO_ROUTES.has(pathname);
  const isOverDarkHero = hasDarkHero && !scrolled;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          isOverDarkHero
            ? "bg-gradient-to-b from-charcoal/70 via-charcoal/35 to-transparent text-offwhite"
            : "border-b border-charcoal/10 bg-offwhite/95 text-charcoal backdrop-blur-md"
        )}
      >
        <a
          href="#main-content"
          className="visually-hidden focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-charcoal focus:px-4 focus:py-2.5 focus:text-xs focus:font-semibold focus:tracking-[0.15em] focus:text-offwhite focus:uppercase"
        >
          Skip to main content
        </a>

        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
          {/* Left Wordmark */}
          <Link
            href="/"
            aria-label="Blueprint Imphal Designs and Build — Home"
            className="shrink-0 py-2"
          >
            <BlueprintLogo tone={isOverDarkHero ? "light" : "dark"} />
          </Link>

          {/* Center / Right Navigation Links (Desktop) */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 lg:flex xl:gap-9"
          >
            <ul className="flex items-center gap-7 xl:gap-9">
              {PRIMARY_NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : item.href !== "/#process" && pathname.startsWith(item.href);

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "relative inline-flex min-h-11 items-center whitespace-nowrap text-xs font-medium tracking-[0.16em] uppercase transition-colors duration-300",
                        isOverDarkHero
                          ? isActive
                            ? "text-offwhite"
                            : "text-offwhite/80 hover:text-offwhite"
                          : isActive
                            ? "text-charcoal font-semibold"
                            : "text-stone-accessible hover:text-charcoal"
                      )}
                    >
                      <span>{item.label}</span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute inset-x-0 bottom-2 h-px transition-transform duration-300 origin-left",
                          isOverDarkHero ? "bg-copper-light" : "bg-copper",
                          isActive ? "scale-x-100" : "scale-x-0"
                        )}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right CTA + Mobile Trigger */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className={cn(
                "hidden min-h-11 items-center gap-2 whitespace-nowrap px-5 py-2.5 text-[0.7rem] font-semibold tracking-[0.18em] uppercase transition-colors duration-300 md:inline-flex",
                isOverDarkHero
                  ? "border border-offwhite/35 bg-charcoal/30 text-offwhite backdrop-blur-xs hover:border-copper-light hover:bg-copper hover:text-charcoal"
                  : "bg-charcoal text-offwhite hover:bg-copper hover:text-charcoal"
              )}
            >
              <span>START A PROJECT</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            {/* Animated Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              className={cn(
                "inline-flex min-h-11 min-w-11 flex-col items-center justify-center gap-1.5 border px-2.5 transition-colors lg:hidden",
                isOverDarkHero
                  ? "border-offwhite/30 text-offwhite hover:border-copper-light"
                  : "border-charcoal/20 text-charcoal hover:border-copper"
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "block h-[1.5px] w-5 bg-current transition-transform duration-300",
                  mobileOpen && "translate-y-[3.75px] rotate-45"
                )}
              />
              <span
                aria-hidden="true"
                className={cn(
                  "block h-[1.5px] w-5 bg-current transition-transform duration-300",
                  mobileOpen && "-translate-y-[3.75px] -rotate-45"
                )}
              />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        pathname={pathname}
      />
    </>
  );
}
