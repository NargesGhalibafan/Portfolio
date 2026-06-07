"use client";

import Image from "next/image";
import {ArrowDown, Mail} from "lucide-react";
import {motion, useScroll, useTransform} from "framer-motion";
import {profile} from "@/data/profile";
import type {Locale} from "@/i18n/routing";
import {commonLabels} from "@/lib/labels";
import {t} from "@/lib/localize";
import {Button} from "@/components/ui/button";
import {HeroBackgroundElements} from "@/components/motion/hero-background-elements";
import {ScrollLetterStack} from "@/components/motion/scroll-letter-stack";

export function HeroSection({locale}: {locale: Locale}) {
  const labels = commonLabels(locale);
  const {scrollYProgress} = useScroll();
  const contentY = useTransform(scrollYProgress, [0, 0.18], [0, -18]);
  const portraitY = useTransform(scrollYProgress, [0, 0.22], [10, -18]);
  const lineScale = useTransform(scrollYProgress, [0, 0.16], [0.2, 1]);
  const metaItems = [labels.heroMetaProduct, labels.heroMetaDashboard, labels.heroMetaSystems, labels.heroMetaFintech];

  return (
    <section id="home" className="relative min-h-[100svh] overflow-hidden bg-bg px-5 py-24 md:px-6">
      <div className="relative min-h-[calc(100svh-12rem)]">
        <HeroBackgroundElements scrollProgress={scrollYProgress} />
        <ScrollLetterStack letters={["U", "I", "U", "X"]} side="left" scrollProgress={scrollYProgress} />
        <ScrollLetterStack letters={["N", "A", "R", "G", "E", "S"]} side="right" scrollProgress={scrollYProgress} />

        <div className="relative z-10 mx-auto flex min-h-[calc(100svh-12rem)] max-w-7xl items-center justify-center">
          <motion.div style={{y: contentY}} className="grid w-full items-center gap-10 lg:grid-cols-[0.82fr_1.18fr]">
            <motion.div style={{y: portraitY}} className="relative mx-auto w-full max-w-[340px] lg:order-2 lg:max-w-[440px]">
              <div className="absolute -inset-5 rounded-[2.2rem] border border-line" />
              <div className="absolute -right-5 top-10 h-28 w-20 rounded-full border border-accent/40" />
              <div className="relative overflow-hidden rounded-[2rem] border border-line bg-surface p-3 shadow-glass">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.55rem] bg-sand/25">
                  <Image src={profile.image} alt={labels.profilePhotoAlt} fill priority sizes="(min-width: 1024px) 34vw, 86vw" className="object-cover grayscale-[0.12] sepia-[0.08]" />
                  <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_52%,rgb(var(--color-text)/0.42))]" />
                  <div className="absolute inset-x-4 bottom-4 border border-line bg-bg/82 p-4 backdrop-blur-md">
                    <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-accent">{labels.portfolioYear}</p>
                    <p className="mt-2 font-display text-2xl font-semibold leading-none text-text">{t(profile.role, locale)}</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <div className="mx-auto max-w-3xl text-center lg:text-start">
              <motion.div style={{scaleX: lineScale}} className="mb-8 h-px origin-left bg-line" />
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.34em] text-accent">{t(profile.role, locale)}</p>
              <h1 className="text-balance font-display text-[clamp(2.2rem,4.6vw,4.3rem)] font-semibold leading-tight text-text">
                {profile.name}
              </h1>
              <p className="mx-auto mt-8 max-w-2xl text-pretty text-lg leading-8 text-muted md:text-xl md:leading-9 lg:mx-0">
                {labels.heroTagline}
              </p>

              <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
                <Button href="#case-studies">{labels.viewCaseStudies}</Button>
                <Button href="#contact" variant="secondary">
                  <Mail className="h-4 w-4" />
                  {labels.contactMe}
                </Button>
              </div>

              <div className="mt-12 grid grid-cols-2 gap-2 text-start md:flex md:flex-wrap">
                {metaItems.map((item) => (
                  <span key={item} className="border border-line bg-surface/62 px-4 py-3 text-xs font-bold uppercase tracking-[0.18em] text-muted backdrop-blur-sm">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.a
          href="#resume"
          aria-label={labels.scrollToResume}
          className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] text-muted"
        >
          <span className="h-px w-12 bg-line" />
          <ArrowDown className="h-4 w-4 animate-bounce text-accent" />
          <span className="h-px w-12 bg-line" />
        </motion.a>
      </div>
    </section>
  );
}
