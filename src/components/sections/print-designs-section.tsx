import Image from "next/image";
import {printDesigns} from "@/data/print-designs";
import type {Locale} from "@/i18n/routing";
import {commonLabels} from "@/lib/labels";
import {t} from "@/lib/localize";
import {Reveal} from "@/components/motion/reveal";
import {SectionHeading} from "@/components/ui/section-heading";

export function PrintDesignsSection({locale}: {locale: Locale}) {
  const labels = commonLabels(locale);

  return (
    <section id="print-designs" data-section className="bg-bg px-5 md:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow={labels.printEyebrow} title={labels.printDesigns} align="center" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {printDesigns.map((item, index) => (
            <Reveal key={item.title.en} delay={index * 0.06}>
              <article className="group overflow-hidden rounded-[18px] border border-line bg-surface/72 p-3 shadow-soft backdrop-blur transition hover:-translate-y-1">
                <div className="relative aspect-[16/11] overflow-hidden rounded-[12px] bg-bg">
                  <Image src={item.image} alt={t(item.title, locale)} fill sizes="(min-width: 1024px) 30vw, 92vw" className="object-contain transition duration-700 group-hover:scale-[1.03]" />
                </div>
                <div className="px-1 pt-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">{t(item.type, locale)}</p>
                  <h3 className="mt-1 text-sm font-semibold text-text">{t(item.title, locale)}</h3>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
