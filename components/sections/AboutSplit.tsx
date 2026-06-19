"use client";

import Image from "next/image";
import { siteConfig } from "@/config/site.config";
import { useLanguage } from "@/hooks/useLanguage";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const { about } = siteConfig;

export function AboutSplit() {
  const { t } = useLanguage();

  return (
    <Section id="about" className="metal-dark overflow-hidden text-white">
      <span
        aria-hidden
        className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-white/5 blur-3xl"
      />

      <div className="relative grid items-center gap-12 md:grid-cols-2">
        <Reveal delay={0.05} className="order-last md:order-first">
          <div className="relative mx-auto w-full max-w-md">
            {about.image && (
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.75rem] border border-white/15 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
                <Image
                  src={about.image}
                  alt={`Equipo de ${siteConfig.business.name}`}
                  fill
                  sizes="(max-width: 768px) 90vw, 45vw"
                  className="object-cover"
                />
              </div>
            )}
            {about.secondaryImage && (
              <div className="absolute -bottom-6 -right-4 w-32 overflow-hidden rounded-2xl border-2 border-white/20 shadow-2xl sm:w-40 md:-right-8">
                <div className="relative aspect-square w-full">
                  <Image
                    src={about.secondaryImage}
                    alt={`Local de ${siteConfig.business.name} en Mar del Plata`}
                    fill
                    sizes="160px"
                    className="object-cover"
                  />
                </div>
              </div>
            )}
          </div>
        </Reveal>

        <Reveal>
          <SectionHeading eyebrow={about.eyebrow} title={about.title} tone="onColor" />
          <div className="mt-5 space-y-4">
            {t(about.body).map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-relaxed text-white/75 md:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {about.highlights && about.highlights.length > 0 && (
            <dl className="mt-8 grid grid-cols-3 gap-3">
              {about.highlights.map((highlight) => (
                <div
                  key={highlight.value}
                  className="rounded-2xl border border-white/10 bg-white/5 p-3 text-center backdrop-blur"
                >
                  <dt className="font-heading text-base font-bold text-white md:text-lg">
                    {highlight.value}
                  </dt>
                  <dd className="mt-0.5 text-xs text-white/60">{t(highlight.label)}</dd>
                </div>
              ))}
            </dl>
          )}
        </Reveal>
      </div>
    </Section>
  );
}
