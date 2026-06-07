import {Quote} from "lucide-react";
import {testimonials} from "@/data/testimonials";
import type {Locale} from "@/i18n/routing";
import {commonLabels} from "@/lib/labels";
import {t} from "@/lib/localize";
import {Reveal} from "@/components/motion/reveal";
import {SectionHeading} from "@/components/ui/section-heading";

export function TestimonialsSection({locale}: {locale: Locale}) {
  const labels = commonLabels(locale);

  return (
    <section data-section className="bg-surface px-5 md:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow={labels.testimonialsEyebrow} title={labels.testimonials} align="center" />
        <div className="grid gap-5 md:grid-cols-2">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.name} delay={index * 0.06}>
              <blockquote className="h-full rounded-[32px] border border-line bg-bg p-8 shadow-soft md:p-10">
                <Quote className="mb-6 h-8 w-8 text-accent" aria-hidden />
                <p className="text-pretty font-display text-[clamp(1.15rem,1.8vw,1.4rem)] leading-7 text-text">{t(testimonial.quote, locale)}</p>
                <footer className="mt-7 text-sm text-muted">
                  <strong className="block text-text">{testimonial.name}</strong>
                  {t(testimonial.role, locale)}
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
