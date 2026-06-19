"use client";

import Image from "next/image";
import { siteConfig } from "@/config/site.config";
import { ui } from "@/config/i18n";
import { useLanguage } from "@/hooks/useLanguage";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { Reveal } from "@/components/ui/Reveal";
import { AppleIcon, SealIcon, ShieldIcon, WhatsAppIcon } from "@/components/ui/icons";

const { hero, business, contact } = siteConfig;

const trustBadges = [
  { Icon: SealIcon, label: { es: "Sellados y seminuevos", en: "Sealed & pre-owned" } },
  { Icon: ShieldIcon, label: { es: "Con garantía", en: "With warranty" } },
];

export function Hero() {
  const { t } = useLanguage();
  const whatsappHref = buildWhatsAppLink(business.whatsapp, t(contact.whatsappMessage));

  return (
    <section
      id="hero"
      className="metal-dark relative scroll-mt-16 overflow-hidden text-white"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-white/5 blur-3xl"
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-[1.05fr_0.95fr] md:px-8 md:py-24">
        <Reveal>
          {hero.eyebrow && (
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-white/80 backdrop-blur">
              <AppleIcon className="h-3.5 w-3.5" />
              {t(hero.eyebrow)}
            </span>
          )}

          <h1 className="mt-5 font-heading text-4xl font-extrabold leading-[1.04] tracking-tight md:text-6xl">
            {t(hero.title)}
          </h1>

          <p className="mt-5 max-w-md text-base leading-relaxed text-white/70 md:text-lg">
            {t(hero.subtitle)}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t(ui.whatsapp.aria)}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-7 text-sm font-bold text-primary shadow-[0_8px_30px_-12px_rgba(0,0,0,0.7)] transition-transform hover:scale-[1.03]"
            >
              <WhatsAppIcon className="h-5 w-5" />
              {t(hero.ctaText)}
            </a>
            <a
              href="#offerings"
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/20 px-6 text-sm font-semibold text-white/90 transition-colors hover:bg-white/10"
            >
              {t(siteConfig.offerings.title)}
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            {trustBadges.map(({ Icon, label }) => (
              <li
                key={label.es}
                className="flex items-center gap-2 text-sm text-white/65"
              >
                <Icon className="h-4 w-4 text-white/80" />
                {t(label)}
              </li>
            ))}
          </ul>
        </Reveal>

        {hero.backgroundImage && (
          <Reveal delay={0.1} className="relative mx-auto w-full max-w-[420px]">
            <span
              aria-hidden
              className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-white/20 to-transparent blur-md"
            />
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.75rem] border border-white/15 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
              <Image
                src={hero.backgroundImage}
                alt={`Local de ${business.name} en Mar del Plata`}
                fill
                priority
                sizes="(max-width: 768px) 90vw, 420px"
                className="object-cover"
              />
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
