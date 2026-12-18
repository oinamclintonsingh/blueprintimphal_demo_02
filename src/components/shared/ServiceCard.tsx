"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ServiceItem } from "@/data/services";
import { Reveal } from "./Reveal";

interface ServiceCardProps {
  service: ServiceItem;
  index: number;
}

export function ServiceCard({ service, index }: ServiceCardProps) {
  return (
    <Reveal delay={index * 0.08} className="group flex flex-col">
      <article className="flex h-full flex-col border-t border-charcoal/15 pt-6">
        <div className="mb-4 flex items-center justify-between gap-4">
          <span className="text-eyebrow text-copper-accessible">
            SERVICE {service.number}
          </span>
          <span
            aria-hidden="true"
            className="font-serif text-lg text-stone-accessible italic"
          >
            /{service.number}
          </span>
        </div>

        <Link
          href={`/services#${service.id}`}
          className="relative block aspect-[4/3] w-full overflow-hidden bg-beige-soft"
        >
          <Image
            src={service.image}
            alt={service.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-charcoal/10 transition-opacity duration-500 group-hover:opacity-0"
          />
        </Link>

        <div className="mt-6 flex flex-1 flex-col justify-between space-y-5">
          <div className="space-y-3">
            <h3 className="font-serif text-2xl leading-tight text-charcoal lg:text-[1.75rem]">
              <Link
                href={`/services#${service.id}`}
                className="transition-colors hover:text-copper-accessible"
              >
                {service.title}
              </Link>
            </h3>
            <p className="text-sm leading-relaxed text-stone-accessible">
              {service.shortDescription}
            </p>
          </div>

          <div className="pt-2">
            <Link
              href={`/services#${service.id}`}
              className="inline-flex min-h-11 items-center gap-2 border-b border-charcoal/30 pb-1 text-xs font-semibold tracking-[0.18em] text-charcoal uppercase transition-colors hover:border-copper-accessible hover:text-copper-accessible"
            >
              <span>Explore Service</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
