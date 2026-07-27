import {HeroSection} from "@/components/sections/hero-section";
import {ResumeSection} from "@/components/sections/resume-section";
import {SkillsSection} from "@/components/sections/skills-section";
import {CaseStudiesSection} from "@/components/sections/case-studies-section";
import {LogosSection} from "@/components/sections/logos-section";
import {PrintDesignsSection} from "@/components/sections/print-designs-section";
import {TestimonialsSection} from "@/components/sections/testimonials-section";
import {ContactSection} from "@/components/sections/contact-section";
import {isLocale, type Locale} from "@/i18n/routing";
import {notFound} from "next/navigation";

export default async function HomePage({params}: {params: Promise<{locale: string}>}) {
  const {locale: rawLocale} = await params;

  if (!isLocale(rawLocale)) {
    notFound();
  }

  const locale: Locale = rawLocale;

  return (
    <main>
      <HeroSection locale={locale} />
      <ResumeSection locale={locale} />
      <SkillsSection locale={locale} />
      <CaseStudiesSection locale={locale} />
      <LogosSection locale={locale} />
      <PrintDesignsSection locale={locale} />
      <TestimonialsSection locale={locale} />
      {/*<ContactSection locale={locale} />*/}
    </main>
  );
}
