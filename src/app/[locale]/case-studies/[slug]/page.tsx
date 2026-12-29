import Image from "next/image";
import Link from "next/link";
import {notFound} from "next/navigation";
import {ArrowDown, ArrowLeft, ArrowUpRight, Plus} from "lucide-react";
import {getTranslations, setRequestLocale} from "next-intl/server";
import type {Metadata} from "next";
import {SiteFooter} from "@/components/layout/site-footer";
import {SiteHeader} from "@/components/layout/site-header";
import {ScreenComparison} from "@/components/portfolio/screen-comparison";
import {ProjectCover} from "@/components/portfolio/project-cover";
import {caseStudies, interfaceProjects} from "@/data/case-studies";
import {isLocale, locales} from "@/i18n/routing";
import {contactHref} from "@/lib/contact";
import {parseContactMode} from "@/lib/server-contact";
import {formatSkills} from "@/lib/labels";
import {t} from "@/lib/localize";

type PageParams = {locale: string; slug: string};

export function generateStaticParams() {
  return locales.flatMap((locale) => caseStudies.map(({slug}) => ({locale, slug})));
}

export async function generateMetadata({params}: {params: Promise<PageParams>}): Promise<Metadata> {
  const {locale, slug} = await params;
  if (!isLocale(locale)) return {};
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) return {};

  const title = `${study.name} · ${t(study.title, locale)}`;
  const description = t(study.summary, locale);
  return {
    title,
    description,
    openGraph: {title, description, images: [study.cover.src], type: "article"},
    alternates: {
      canonical: `/${locale}/case-studies/${slug}`,
      languages: Object.fromEntries(locales.map((language) => [language, `/${language}/case-studies/${slug}`]))
    }
  };
}

export default async function CaseStudyPage({params, searchParams}: {
  params: Promise<PageParams>;
  searchParams: Promise<{contact?: string | string[]}>;
}) {
  const {locale, slug} = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);

  const index = caseStudies.findIndex((item) => item.slug === slug);
  const study = caseStudies[index];
  if (!study) notFound();

  const contact = parseContactMode((await searchParams).contact);
  const home = contactHref(`/${locale}`, contact);
  const next = caseStudies[(index + 1) % caseStudies.length];
  const workSection = interfaceProjects.some(({study: project}) => project.slug === slug) ? "case-studies" : "graphic-design";
  const copy = await getTranslations({locale, namespace: "portfolio"});
  const common = await getTranslations({locale, namespace: "common"});
  const chapterTitle = (id: typeof study.chapters[number]["id"]) => copy(id === "identity" ? "identityChapter" : id);

  return (
    <>
      <SiteHeader locale={locale} contact={contact} />
      <main id="main-content" className="case-page" tabIndex={-1}>
        <div className="case-opening">
          <div className="site-wrap">
            <Link className="case-back" href={`${home}#${workSection}`}>
              <ArrowLeft size={17} aria-hidden="true" className="arrow-inline" />{copy("allProjects")}
            </Link>
            <div className="case-head">
              <h1 className="display-title">{t(study.title, locale)}</h1>
              <p className="case-summary">{t(study.summary, locale)}</p>
            </div>
            <ProjectCover study={study} alt={t(study.cover.alt, locale)} preload />
          </div>
        </div>

        <div className="site-wrap case-layout">
          <aside className="case-sidebar">
            <nav aria-label={copy("onThisPage")}>
              <p className="eyebrow">{copy("onThisPage")}</p>
              <a href="#context">{copy("context")}<ArrowDown size={13} aria-hidden="true" /></a>
              {study.chapters.map(({id, heading}) => (
                <a key={id} href={`#${id}`}>{heading ? t(heading, locale) : chapterTitle(id)}<ArrowDown size={13} aria-hidden="true" /></a>
              ))}
            </nav>
          </aside>

          <article className="case-story">
            <section id="context" className="case-chapter" aria-labelledby="context-heading">
              <h2 id="context-heading">{copy("context")}</h2>
              <p className="case-body">{t(study.context, locale)}</p>
              <dl className="case-facts">
                <div><dt>{common("role")}</dt><dd>{t(study.role, locale)}</dd></div>
                <div><dt>{copy("scope")}</dt><dd>{study.scope.map((item) => t(item, locale)).join(locale === "fa" ? "، " : " · ")}</dd></div>
                <div><dt>{copy("skills")}</dt><dd>{formatSkills(study.skills, locale)}</dd></div>
              </dl>
            </section>

            {study.chapters.map(({id, heading, comparison, body, details, media, brand, deliverables}) => (
              <section id={id} key={id} className="case-chapter" aria-labelledby={`${id}-heading`}>
                <h2 id={`${id}-heading`}>{heading ? t(heading, locale) : chapterTitle(id)}</h2>
                {body && <p className="case-body">{t(body, locale)}</p>}
                {comparison && <ScreenComparison screens={comparison} locale={locale} openLabel={copy("openImage")} />}
                {details && (
                  <div className="case-details">
                    {details.map((detail) => {
                      const List = detail.ordered ? "ol" : "ul";
                      return (
                        <details key={detail.title} open={detail.title === "decisions" || undefined}>
                          <summary>{copy(detail.title)}<Plus size={18} aria-hidden="true" /></summary>
                          {detail.body && <p>{t(detail.body, locale)}</p>}
                          <List>{detail.items.map((item) => <li key={item.en}>{t(item, locale)}</li>)}</List>
                        </details>
                      );
                    })}
                  </div>
                )}
                {brand && (
                  <div className="case-brand">
                    <div className="case-brand-mark" style={{backgroundColor: study.tint}}>
                      <Image
                        src={brand.mark.src} alt={t(brand.mark.alt, locale)} width={brand.mark.width}
                        height={brand.mark.height} sizes="(max-width: 720px) 65vw, 24vw"
                      />
                    </div>
                    <div className="case-brand-text">
                      <p>{t(brand.concept, locale)}</p>
                      <ul className="case-swatches" aria-label={copy("visualIdentity")}>
                        {brand.colorPalette.map((color) => (
                          <li key={color} dir="ltr"><span style={{backgroundColor: color}} />{color}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
                {media && (
                  <div className="case-media-grid">
                    {media.map((item) => (
                      <figure key={item.src} id={item.anchor} className="case-media" data-kind={item.kind} data-background={item.background}>
                        <a href={item.original ?? item.src} target="_blank" rel="noopener noreferrer"
                          className="case-media-image" aria-label={`${copy("openImage")} · ${t(item.alt, locale)}`}>
                          <Image
                            src={item.src} alt={t(item.alt, locale)} width={item.width} height={item.height}
                            sizes={item.kind === "screen" ? "(max-width: 760px) 90vw, 65vw" : "(max-width: 760px) 85vw, 32vw"}
                          />
                          <span><ArrowUpRight size={17} aria-hidden="true" className="arrow-diagonal" /></span>
                        </a>
                        <figcaption>
                          {t(item.alt, locale)}
                          {item.download && (
                            <a href={item.download} target="_blank" rel="noopener noreferrer">{copy("openPdf")} <ArrowUpRight size={13} aria-hidden="true" /></a>
                          )}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                )}
                {deliverables && (
                  <>
                    <h3 className="eyebrow">{copy("deliverables")}</h3>
                    <ul className="case-deliverables">
                      {deliverables.map((item) => <li key={item.en}>{t(item, locale)}</li>)}
                    </ul>
                  </>
                )}
              </section>
            ))}
          </article>
        </div>

        <div className="case-next">
          <Link className="site-wrap" href={contactHref(`/${locale}/case-studies/${next.slug}`, contact)}>
            <p className="display-title" dir="auto"><span className="sr-only">{copy("nextProject")} </span>{next.name}</p>
            <ArrowUpRight aria-hidden="true" className="arrow-diagonal" />
          </Link>
        </div>
      </main>
      <SiteFooter locale={locale} contact={contact} />
    </>
  );
}
