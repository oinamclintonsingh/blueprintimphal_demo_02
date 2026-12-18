import { Compass, Layers, ShieldCheck, SlidersHorizontal } from "lucide-react";
import { WHY_BLUEPRINT_ITEMS } from "@/data/site";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";

const ICONS = {
  compass: Compass,
  sliders: SlidersHorizontal,
  layers: Layers,
  "shield-check": ShieldCheck,
} as const;

export function WhyBlueprint() {
  return (
    <section
      id="why-blueprint"
      className="border-b border-charcoal/10 bg-beige/35 py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="WHY BLUEPRINT"
              lines={["Your Vision.", "Our Commitment."]}
              italicLastLine
              description="Thoughtful spatial guidance rooted in practical budgets, clean detailing, and dependable site delivery."
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
            {WHY_BLUEPRINT_ITEMS.map((item, idx) => {
              const Icon = ICONS[item.icon];
              return (
                <Reveal key={item.number} delay={idx * 0.08}>
                  <article className="flex h-full flex-col justify-between border border-charcoal/12 bg-offwhite p-7 transition-colors duration-300 hover:border-copper sm:p-8">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center border border-charcoal/15 bg-beige-soft/60 text-copper-accessible">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-serif text-xl text-stone-accessible italic">
                        {item.number}
                      </span>
                    </div>

                    <div className="mt-8 space-y-3">
                      <h3 className="font-serif text-2xl leading-snug text-charcoal">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-stone-accessible">
                        {item.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
