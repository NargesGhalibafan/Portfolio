import Link from "next/link";
import {ArrowUpRight} from "lucide-react";
import {getTranslations, setRequestLocale} from "next-intl/server";
import {notFound} from "next/navigation";
import {SiteFooter} from "@/components/layout/site-footer";
import {SiteHeader} from "@/components/layout/site-header";
import {PortfolioIntro} from "@/components/portfolio/portfolio-intro";
import {PortfolioAbout} from "@/components/portfolio/portfolio-about";
import {GraphicWork} from "@/components/portfolio/graphic-work";
import type {DeviceStory} from "@/components/portfolio/device-story";
import {PortfolioWorld} from "@/components/portfolio/portfolio-world";
import {ProjectCover} from "@/components/portfolio/project-cover";
import {interfaceProjects} from "@/data/case-studies";
import {pomeai} from "@/data/case-studies/pome-ai";
import {isLocale, localeDirections} from "@/i18n/routing";
import {contactHref} from "@/lib/contact";
import {parseContactMode} from "@/lib/server-contact";
import {t} from "@/lib/localize";

export default async function HomePage({params, searchParams}: {
  params: Promise<{locale: string}>;
  searchParams: Promise<{contact?: string | string[]}>;
}) {
  const {locale} = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);

  const contact = parseContactMode((await searchParams).contact);
  const copy = await getTranslations({locale, namespace: "portfolio"});
  const common = await getTranslations({locale, namespace: "common"});
  const heading: [string, string] = [copy("heroLine"), copy("heroAccent")];

  const story: DeviceStory = {
    direction: localeDirections[locale],
    inbox: copy("story.inbox"),
    briefs: [copy("story.brandBrief"), copy("story.siteBrief"), copy("story.appBrief")],
    senders: ["PAKA Recruiting", "Odin Matrix", "POME AI"],
    workspace: copy("story.workspace"),
    sketch: copy("story.sketch"),
    preview: copy("story.preview"),
    screenshot: pomeai.cover
  };

  return (
    <>
      <SiteHeader locale={locale} contact={contact} />
      <PortfolioWorld story={story}>
        <main id="main-content" tabIndex={-1}>
          <PortfolioIntro story={story} copy={{
            heading,
            description: copy("heroDescription"),
            work: copy("work"),
            scroll: copy("scroll"),
            stages: [copy("story.briefStage"), copy("story.sketchStage"), copy("story.designStage")]
          }} />
          <section id="case-studies" className="work-section" data-world-chapter aria-labelledby="work-title">
            <div className="site-wrap">
              <h2 className="display-title" id="work-title">{copy("interfaceDesign")}</h2>
              <div className="work-grid">
                {interfaceProjects.map(({study, chapter, cover}) => (
                  <article key={study.slug} className="work-item">
                    <Link href={`${contactHref(`/${locale}/case-studies/${study.slug}`, contact)}${chapter ? "#" + chapter : ""}`} className="work-link">
                      <ProjectCover study={study} cover={cover} />
                      <div className="work-description">
                        <h3><bdi>{study.name}</bdi></h3>
                        <p className="work-summary">{t(study.title, locale)}</p>
                        <span className="work-cta">
                          {common("viewProject")}<ArrowUpRight size={17} aria-hidden="true" className="arrow-diagonal" />
                        </span>
                      </div>
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </section>
          <GraphicWork locale={locale} contact={contact} />
          <PortfolioAbout locale={locale} contact={contact} />
        </main>
        <SiteFooter locale={locale} contact={contact} landing />
      </PortfolioWorld>
    </>
  );
}
