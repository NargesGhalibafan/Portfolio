import Image from "next/image";
import Link from "next/link";
import {notFound} from "next/navigation";
import {ArrowLeft, ArrowRight} from "lucide-react";
import {getTranslations} from "next-intl/server";
import type {Metadata} from "next";
import {caseStudies} from "@/data/case-studies";
import {isLocale, locales, type Locale} from "@/i18n/routing";
import {t} from "@/lib/localize";
import {Reveal} from "@/components/motion/reveal";
import {ImageReveal} from "@/components/motion/image-reveal";
import {CaseStudyShowcase} from "@/components/case-studies/case-study-showcase";
import {SectionHeading} from "@/components/ui/section-heading";

type PageParams = {
  locale: string;
  slug: string;
};

export function generateStaticParams() {
  return locales.flatMap((locale) => caseStudies.map((study) => ({locale, slug: study.slug})));
}

export async function generateMetadata({params}: {params: Promise<PageParams>}): Promise<Metadata> {
  const {locale, slug} = await params;
  if (!isLocale(locale)) {
    return {};
  }

  const study = caseStudies.find((item) => item.slug === slug);

  if (!study) {
    return {};
  }

  return {
    title: `${t(study.title, locale)} - Narges Ghalibafan`,
    description: t(study.description, locale),
    openGraph: {
      title: t(study.title, locale),
      description: t(study.description, locale),
      images: [study.images[0]],
      type: "article"
    }
  };
}

export default async function CaseStudyPage({params}: {params: Promise<PageParams>}) {
  const {locale, slug} = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const studyIndex = caseStudies.findIndex((item) => item.slug === slug);
  const study = caseStudies[studyIndex];

  if (!study) {
    notFound();
  }

  const labels = await getTranslations({locale, namespace: "common"});
  const nextStudy = caseStudies[(studyIndex + 1) % caseStudies.length];
  const BackIcon = locale === "en" ? ArrowLeft : ArrowRight;

  return (
    <main className="bg-bg">
      <section className="relative overflow-hidden bg-inverse px-5 pb-20 pt-36 text-inverseText md:px-6 md:pt-44">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_15%,rgb(var(--color-accent)/0.24),transparent_42%)]" />
        <div className="noise absolute inset-0 opacity-10" />
        <div className="relative mx-auto max-w-7xl">
          <Link href={`/${locale}/#case-studies`} className="mb-10 inline-flex items-center gap-2 text-sm text-inverseText/65 transition hover:text-inverseText">
            <BackIcon className="h-4 w-4" />
            {labels("selectedCaseStudies")}
          </Link>
          <Reveal>
            <Image src={study.logo} alt={`${t(study.title, locale)} logo`} width={150} height={48} priority className="mb-8 h-auto w-36 object-contain" />
            <p className="mb-5 text-sm uppercase tracking-[0.24em] text-accentSoft">{t(study.category, locale)}</p>
            <h1 className="max-w-6xl text-balance font-display text-[clamp(2.2rem,4.2vw,4rem)] font-semibold leading-tight">{t(study.title, locale)}</h1>
            <p className="mt-7 max-w-3xl text-pretty text-lg leading-8 text-inverseText/68 md:text-xl md:leading-9">{t(study.overview, locale)}</p>
          </Reveal>
          <ImageReveal className="mt-14 flex min-h-[260px] items-center justify-center overflow-hidden rounded-[36px] bg-inverseText/10 p-5 md:min-h-[360px]">
            <div className="w-full max-w-4xl">
              <div className="rounded-t-[26px] border border-white/30 bg-gradient-to-b from-neutral-800 to-neutral-950 p-3 shadow-glass">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[16px] bg-white ring-1 ring-white/10">
                  <Image src={study.showcaseImages[1].src} alt={t(study.showcaseImages[1].alt, locale)} fill priority sizes="(min-width: 1024px) 70vw, 90vw" className="object-cover" style={{objectPosition: "top center"}} />
                </div>
              </div>
              <div className="mx-auto h-4 w-[92%] rounded-b-[32px] bg-gradient-to-b from-neutral-300 via-neutral-400 to-neutral-600 shadow-soft" />
              <div className="mx-auto h-1 w-[34%] rounded-b-full bg-neutral-500/60" />
            </div>
          </ImageReveal>
        </div>
      </section>

      <section data-section className="px-5 md:px-6">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <aside className="sticky top-28 rounded-[32px] border border-line bg-surface/78 p-7 shadow-soft backdrop-blur">
              <p className="text-sm uppercase tracking-[0.2em] text-accent">{labels("role")}</p>
              <h2 className="mt-3 font-display text-2xl font-semibold text-text">{t(study.role, locale)}</h2>
              <div className="mt-6 flex flex-wrap gap-2">
                {study.skills.map((skill) => <span key={skill} className="rounded-full border border-line bg-bg px-3 py-2 text-sm font-medium text-muted">{skill}</span>)}
              </div>
            </aside>
          </Reveal>
          <div className="space-y-8">
            <DetailBlock title={labels("overview")} body={t(study.overview, locale)} />
            <DetailBlock title={labels("problem")} body={t(study.problem, locale)} dark />
            <ListBlock title={labels("responsibilities")} items={study.responsibilities.map((item) => t(item, locale))} />
            <ListBlock title={labels("researchAndDiscovery")} items={study.userActivities.map((item) => t(item, locale))} />
            <FlowBlock title={labels("userFlow")} items={study.userFlow.map((item) => t(item, locale))} />
            <ListBlock title={labels("uxProcess")} items={study.uxProcess.map((item) => t(item, locale))} />
            <DetailBlock title={labels("informationArchitecture")} body={t(study.informationArchitecture, locale)} />
            <DetailBlock title={labels("designSystem")} body={t(study.designSystem, locale)} />
            <ListBlock title={labels("designSystem")} items={study.designSystemItems.map((item) => t(item, locale))} />
            <DetailBlock title={labels("visualIdentity")} body={t(study.visualIdentity, locale)} dark />
            <ListBlock title={labels("visualIdentity")} items={study.visualIdentityItems.map((item) => t(item, locale))} />
            <DetailBlock title={labels("websiteDesign")} body={t(study.websiteDesign, locale)} />
            <ListBlock title={labels("websiteDesign")} items={study.websiteStructure.map((item) => t(item, locale))} />
            <DetailBlock title={labels("dashboardDesign")} body={t(study.dashboardDesign, locale)} dark />
            <ListBlock title={labels("dashboardDesign")} items={study.dashboardSections.map((item) => t(item, locale))} />
            <ListBlock title={labels("keyScreens")} items={study.keyUxDecisions.map((item) => t(item, locale))} dark />
            <ListBlock title={labels("responsiveVersions")} items={study.responsiveVersions.map((item) => t(item, locale))} />
          </div>
        </div>
      </section>

      <section data-section className="bg-inverse px-5 text-inverseText md:px-6">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title={labels("desktopShowcase")} align="center" tone="dark" />
          <CaseStudyShowcase images={study.showcaseImages} locale={locale} />
        </div>
      </section>

      <section data-section className="bg-bg px-5 md:px-6">
        <div className="mx-auto max-w-5xl text-center">
          <SectionHeading title={labels("finalOutcome")} align="center">
            <p>{t(study.outcome, locale)}</p>
          </SectionHeading>
          <div className="mb-10 grid gap-3 text-start md:grid-cols-2">
            {study.outcomeAchievements.map((item) => (
              <Reveal key={item.en}>
                <div className="rounded-2xl border border-line bg-surface px-5 py-4 text-muted shadow-soft">{t(item, locale)}</div>
              </Reveal>
            ))}
          </div>
          <div className="mb-10 flex flex-wrap justify-center gap-2">
            {study.skills.map((skill) => (
              <span key={skill} className="rounded-full border border-line bg-surface px-3 py-2 text-sm font-medium text-muted">{skill}</span>
            ))}
          </div>
          <Link href={`/${locale}/case-studies/${nextStudy.slug}`} className="inline-flex max-w-full items-center rounded-full bg-text px-6 py-4 text-sm font-semibold text-bg shadow-soft transition hover:-translate-y-0.5 focus-visible:ring-4 focus-visible:ring-accent/20">
            {labels("nextProject")}: {t(nextStudy.title, locale)}
          </Link>
        </div>
      </section>
    </main>
  );
}

function FlowBlock({title, items}: {title: string; items: string[]}) {
  return (
    <Reveal>
      <article className="rounded-[32px] border border-line bg-surface p-7 text-text shadow-soft md:p-9">
        <h2 className="text-balance font-display text-[clamp(1.3rem,2.2vw,1.8rem)] font-semibold leading-tight">{title}</h2>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {items.map((item, index) => (
            <div key={item} className="flex items-center gap-3">
              <span className="rounded-full border border-line bg-bg px-4 py-3 text-sm font-semibold text-muted">{item}</span>
              {index < items.length - 1 ? <span className="text-accent">→</span> : null}
            </div>
          ))}
        </div>
      </article>
    </Reveal>
  );
}

function DetailBlock({title, body, dark = false}: {title: string; body: string; dark?: boolean}) {
  return (
    <Reveal>
      <article className={`rounded-[32px] border p-7 shadow-soft md:p-9 ${dark ? "border-inverseText/5 bg-inverse text-inverseText" : "border-line bg-surface text-text"}`}>
        <h2 className="text-balance font-display text-[clamp(1.3rem,2.2vw,1.8rem)] font-semibold leading-tight">{title}</h2>
        <p className={`mt-5 text-lg leading-8 ${dark ? "text-inverseText/68" : "text-muted"}`}>{body}</p>
      </article>
    </Reveal>
  );
}

function ListBlock({title, items, dark = false}: {title: string; items: string[]; dark?: boolean}) {
  return (
    <Reveal>
      <article className={`rounded-[32px] border p-7 shadow-soft md:p-9 ${dark ? "border-inverseText/5 bg-inverse text-inverseText" : "border-line bg-surface text-text"}`}>
        <h2 className="text-balance font-display text-[clamp(1.3rem,2.2vw,1.8rem)] font-semibold leading-tight">{title}</h2>
        <ul className="mt-6 grid gap-3 md:grid-cols-2">
          {items.map((item) => (
            <li key={item} className={`rounded-2xl px-4 py-3 leading-7 ${dark ? "bg-inverseText/[0.06] text-inverseText/68" : "bg-bg text-muted"}`}>{item}</li>
          ))}
        </ul>
      </article>
    </Reveal>
  );
}
