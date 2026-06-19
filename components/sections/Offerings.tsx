"use client";

import Image from "next/image";
import { siteConfig } from "@/config/site.config";
import { useLanguage } from "@/hooks/useLanguage";
import { useDragScroll } from "@/hooks/useDragScroll";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { offeringIcons } from "@/components/ui/icons";

const { offerings } = siteConfig;

export function Offerings() {
  const { t } = useLanguage();
  const scrollRef = useDragScroll<HTMLDivElement>();

  return (
    <Section id="offerings" stacked className="metal-silver text-foreground">
      <div className="flex flex-col items-center text-center">
        <SectionHeading
          title={offerings.title}
          subtitle={offerings.subtitle}
          align="center"
        />
      </div>

      <div className="mx-auto mt-10 grid max-w-4xl items-center gap-8 md:grid-cols-2">
        {offerings.image && (
          <Reveal className="relative mx-auto w-full max-w-sm">
            <span
              aria-hidden
              className="absolute -inset-3 rounded-[2rem] bg-foreground/5 blur-md"
            />
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.75rem] border border-foreground/10 shadow-[0_30px_70px_-30px_rgba(0,0,0,0.45)]">
              <Image
                src={offerings.image}
                alt={`Productos de ${siteConfig.business.name}`}
                fill
                sizes="(max-width: 768px) 90vw, 384px"
                className="object-cover"
              />
            </div>
          </Reveal>
        )}

        {offerings.perks && offerings.perks.length > 0 && (
          <Reveal delay={0.1} className="flex flex-col gap-4">
            {offerings.perks.map((perk) => {
              const Icon = offeringIcons[perk.icon];
              return (
                <div
                  key={perk.label.es}
                  className="flex items-center gap-4 rounded-2xl border border-foreground/10 bg-background px-5 py-5 shadow-sm"
                >
                  <span className="metal-sheen flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-heading text-base font-bold text-foreground">
                      {t(perk.label)}
                    </p>
                    <p className="mt-0.5 text-sm text-foreground/65">
                      {t(perk.description)}
                    </p>
                  </div>
                </div>
              );
            })}
          </Reveal>
        )}
      </div>

      <div
        ref={scrollRef}
        className="mt-10 -mx-6 flex snap-x snap-proximity scroll-px-6 gap-5 overflow-x-auto px-6 pb-4 select-none cursor-grab active:cursor-grabbing md:mx-auto md:grid md:max-w-4xl md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0 md:cursor-auto md:select-auto md:scroll-px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {offerings.items.map((item, index) => {
          const Icon = item.icon ? offeringIcons[item.icon] : undefined;
          return (
            <Reveal
              key={item.name.es}
              delay={index * 0.06}
              className="h-full w-[78vw] shrink-0 snap-start sm:w-[58vw] md:w-auto"
            >
              <article className="flex h-full flex-col rounded-2xl border border-foreground/10 bg-background p-6 shadow-sm transition-shadow hover:shadow-md">
                {Icon && (
                  <span className="metal-sheen flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-sm">
                    <Icon className="h-6 w-6" />
                  </span>
                )}
                <h3 className="mt-5 font-heading text-lg font-bold text-foreground">
                  {t(item.name)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/65">
                  {t(item.description)}
                </p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
