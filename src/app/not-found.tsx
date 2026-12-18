import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[75dvh] items-center bg-offwhite px-5 py-32 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-2xl space-y-6">
        <p className="text-eyebrow text-copper-accessible">404 · PAGE NOT FOUND</p>
        <h1 className="text-display-section font-normal text-charcoal">
          This space hasn&apos;t been drafted yet.
        </h1>
        <p className="text-base leading-relaxed text-stone-accessible">
          The page you are looking for may have moved or does not exist. Return
          to our studio home or explore our project portfolio.
        </p>
        <div className="flex flex-wrap gap-4 pt-2">
          <Link
            href="/"
            className="inline-flex min-h-12 items-center gap-2 bg-charcoal px-6 py-3.5 text-xs font-semibold tracking-[0.18em] text-offwhite uppercase transition-colors hover:bg-copper hover:text-charcoal"
          >
            <span>Return Home</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/projects"
            className="inline-flex min-h-12 items-center border border-charcoal/25 px-6 py-3.5 text-xs font-semibold tracking-[0.18em] text-charcoal uppercase transition-colors hover:border-copper"
          >
            View Projects
          </Link>
        </div>
      </div>
    </section>
  );
}
