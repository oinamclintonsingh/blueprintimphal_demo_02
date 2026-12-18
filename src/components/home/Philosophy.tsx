import Image from "next/image";
import { PHILOSOPHY_PILLARS } from "@/data/site";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function Philosophy() {
  return (
    <section
      id="philosophy"
      className="bg-architectural-grid-dark relative bg-charcoal py-24 text-offwhite sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Header + Detail Craft Photo */}
          <div className="lg:col-span-5">
            <div className="space-y-8 lg:sticky lg:top-28">
              <SectionHeading
                eyebrow="OUR APPROACH"
                lines={["Good Design Is Felt.", "Great Design Is Lived."]}
                theme="dark"
                italicLastLine
              />

              <Reveal delay={0.12}>
                <div className="relative aspect-[4/5] w-full overflow-hidden border border-offwhite/10 bg-charcoal-soft">
                  <Image
                    src="/images/studio/philosophy-detail.jpg"
                    alt="Fluted teak timber paneling meeting honed travertine stone with antique bronze lever and sconce"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <p className="mt-3 text-xs tracking-[0.14em] text-beige/70 uppercase">
                  Materiality · Proportion · Execution
                </p>
              </Reveal>
            </div>
          </div>

          {/* Right Philosophy Editorial List */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="divide-y divide-offwhite/15 border-y border-offwhite/15">
              {PHILOSOPHY_PILLARS.map((pillar, index) => (
                <Reveal key={pillar.number} delay={index * 0.08}>
                  <article className="grid gap-4 py-9 sm:grid-cols-12 sm:items-baseline sm:py-11">
                    <div className="sm:col-span-3">
                      <span className="font-serif text-3xl text-copper-light italic sm:text-4xl">
                        {pillar.number}
                      </span>
                    </div>
                    <div className="space-y-2.5 sm:col-span-9">
                      <h3 className="font-serif text-2xl text-offwhite sm:text-3xl">
                        {pillar.title}
                      </h3>
                      <p className="max-w-xl text-sm leading-relaxed text-beige/85 sm:text-base">
                        {pillar.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
