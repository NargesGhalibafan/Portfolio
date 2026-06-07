import Image from "next/image";
import {logos} from "@/data/logos";
import type {Locale} from "@/i18n/routing";
import {commonLabels} from "@/lib/labels";
import {t} from "@/lib/localize";
import {Reveal} from "@/components/motion/reveal";
import {SectionHeading} from "@/components/ui/section-heading";

export function LogosSection({locale}: {locale: Locale}) {
  const labels = commonLabels(locale);

  return (
    <section id="logos" data-section className="bg-surface px-5 md:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow={labels.logosEyebrow} title={labels.logoCollection} align="center" />
        <div className="grid gap-5 md:grid-cols-2">
          {logos.map((logo, index) => (
            <Reveal key={logo.brandName} delay={index * 0.05}>
              <article className="group h-full rounded-[24px] border border-line bg-bg p-4 shadow-soft transition hover:-translate-y-1 hover:border-accent/35">
                <div className="relative mb-5 flex h-40 items-center justify-center overflow-hidden rounded-[20px] bg-surface">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgb(var(--color-accent)/0.13),transparent_48%)]" />
                  <Image src={logo.image} alt={`${logo.brandName} logo`} width={220} height={180} className="relative max-h-24 w-36 object-contain" />
                </div>
                <p className="text-sm text-accent">{t(logo.industry, locale)}</p>
                <h3 className="mt-2 font-display text-xl font-semibold text-text md:text-2xl">{logo.brandName}</h3>
                <p className="mt-3 leading-7 text-muted">{t(logo.description, locale)}</p>
                <p className="mt-4 text-sm font-bold uppercase tracking-[0.18em] text-accent">{labels.logoConcept}</p>
                <p className="mt-3 leading-7 text-muted">{t(logo.concept, locale)}</p>
                <p className="mt-4 text-sm font-bold uppercase tracking-[0.18em] text-accent">{labels.logoDesignGoal}</p>
                <p className="mt-3 leading-7 text-muted">{t(logo.designGoal, locale)}</p>
                <div className="mt-5 flex gap-2">
                  {logo.colorPalette.map((color) => (
                    <span key={color} className="h-7 w-7 rounded-full border border-line shadow-sm" style={{backgroundColor: color}} />
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {logo.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-line bg-surface px-3 py-2 text-xs font-semibold text-muted">{tag}</span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
