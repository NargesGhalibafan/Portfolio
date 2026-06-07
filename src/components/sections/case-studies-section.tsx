import Image from "next/image";
import Link from "next/link";
import {ArrowUpRight} from "lucide-react";
import {caseStudies} from "@/data/case-studies";
import type {Locale} from "@/i18n/routing";
import {commonLabels} from "@/lib/labels";
import {t} from "@/lib/localize";
import {Reveal} from "@/components/motion/reveal";
import {ImageReveal} from "@/components/motion/image-reveal";
import {SectionHeading} from "@/components/ui/section-heading";

export function CaseStudiesSection({locale}: {locale: Locale}) {
  const labels = commonLabels(locale);

  return (
    <section id="case-studies" data-section className="relative overflow-hidden bg-inverse px-5 text-inverseText md:px-6">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgb(var(--color-accent)/0.14),transparent_34%)]" />
      <div className="noise absolute inset-0 opacity-10" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading eyebrow={labels.caseStudiesEyebrow} title={labels.selectedCaseStudies} align="center" tone="dark">
          <p className="text-inverseText/62">{labels.caseStudiesIntro}</p>
        </SectionHeading>
        <div className="grid gap-8">
          {caseStudies.map((study) => (
            <Reveal key={study.slug}>
              <Link href={`/${locale}/case-studies/${study.slug}`} className="group grid overflow-hidden rounded-[36px] border border-inverseText/10 bg-inverseText/[0.065] p-3 backdrop-blur transition duration-300 hover:-translate-y-1 hover:bg-inverseText/[0.095] focus-visible:bg-inverseText/[0.095] md:p-4 lg:grid-cols-[0.9fr_1.1fr]">
                <ImageReveal className="flex min-h-[240px] items-center justify-center overflow-hidden rounded-[28px] bg-inverseText/10 p-5 md:min-h-[300px]">
                  <div className="relative w-full max-w-xl">
                    <div className="rounded-t-[20px] border border-white/25 bg-gradient-to-b from-neutral-800 to-neutral-950 p-2 shadow-glass">
                      <div className="relative aspect-[16/10] overflow-hidden rounded-[12px] bg-white ring-1 ring-white/10">
                        <Image src={study.showcaseImages[1].src} alt={t(study.showcaseImages[1].alt, locale)} fill sizes="(min-width: 1024px) 38vw, 86vw" className="object-cover" style={{objectPosition: "top center"}} />
                      </div>
                    </div>
                    <div className="mx-auto h-3 w-[92%] rounded-b-[28px] bg-gradient-to-b from-neutral-300 via-neutral-400 to-neutral-600 shadow-soft" />
                    <div className="absolute -bottom-4 end-3 w-20 rounded-[18px] border border-white/25 bg-gradient-to-b from-neutral-700 to-neutral-950 p-1 shadow-glass md:w-28">
                      <div className="relative aspect-[9/19.5] overflow-hidden rounded-[14px] bg-white">
                        <Image src={study.showcaseImages[0].src} alt={t(study.showcaseImages[0].alt, locale)} fill sizes="112px" className="object-cover" style={{objectPosition: "top center"}} />
                      </div>
                    </div>
                  </div>
                </ImageReveal>
                <div className="flex flex-col justify-between p-6 md:p-9">
                  <div>
                    <p className="mb-4 text-sm uppercase tracking-[0.2em] text-accentSoft">{t(study.category, locale)}</p>
                    <h3 className="text-balance font-display text-[clamp(1.7rem,2.6vw,2.4rem)] font-semibold leading-tight">{t(study.title, locale)}</h3>
                    <p className="mt-5 text-lg leading-8 text-inverseText/65">{t(study.description, locale)}</p>
                  </div>
                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                      {study.tags.map((tag) => <span key={tag} className="rounded-full border border-inverseText/15 px-3 py-2 text-sm text-inverseText/70">{tag}</span>)}
                    </div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-inverseText px-5 py-3 text-sm font-semibold text-inverse transition group-hover:-translate-y-0.5">
                      {labels.viewMore}
                      <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-12" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
