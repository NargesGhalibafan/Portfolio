import Image from "next/image";
import Link from "next/link";
import {ArrowDown, ArrowUpRight} from "lucide-react";
import {getTranslations, setRequestLocale} from "next-intl/server";
import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {SiteFooter} from "@/components/layout/site-footer";
import {SiteHeader} from "@/components/layout/site-header";
import {logoProjects} from "@/data/logo-projects";
import {isLocale, locales} from "@/i18n/routing";
import {contactHref} from "@/lib/contact";
import {parseContactMode} from "@/lib/server-contact";
import {t} from "@/lib/localize";

type Params = Promise<{locale: string}>;

export async function generateMetadata({params}: {params: Params}): Promise<Metadata> {
  const {locale} = await params;
  if (!isLocale(locale)) return {};

  const copy = await getTranslations({locale, namespace: "logoGallery"});
  return {
    title: copy("title"),
    description: copy("description"),
    alternates: {
      canonical: `/${locale}/logos`,
      languages: Object.fromEntries(locales.map((language) => [language, `/${language}/logos`]))
    }
  };
}

export default async function LogosPage({params, searchParams}: {
  params: Params;
  searchParams: Promise<{contact?: string | string[]}>;
}) {
  const {locale} = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);

  const contact = parseContactMode((await searchParams).contact);
  const copy = await getTranslations({locale});

  return (
    <>
      <SiteHeader locale={locale} contact={contact} logosPage />
      <main className="logo-gallery" id="main-content" tabIndex={-1}>
        <div className="site-wrap">
          <div className="logo-gallery-intro">
            <h1 className="display-title">{copy("logoGallery.title")}</h1>
            <p>{copy("logoGallery.description")}</p>
          </div>
          <nav className="logo-gallery-index" aria-label={copy("logoGallery.index")}>
            {logoProjects.map((project) => (
              <a key={project.slug} href={`#${project.slug}`}><bdi>{project.name}</bdi><ArrowDown size={14} aria-hidden="true" /></a>
            ))}
          </nav>

          {logoProjects.map((project) => (
            <article key={project.slug} id={project.slug} className="logo-entry" aria-labelledby={`${project.slug}-title`}>
              <div className="logo-entry-copy">
                <h2 id={`${project.slug}-title`}><bdi>{project.name}</bdi></h2>
                <p className="logo-entry-industry">{t(project.industry, locale)}</p>
                <p>{t(project.description, locale)}</p>
                <dl>
                  <div><dt>{copy("common.logoDesignGoal")}</dt><dd>{t(project.designGoal, locale)}</dd></div>
                  <div><dt>{copy("common.logoConcept")}</dt><dd>{t(project.concept, locale)}</dd></div>
                </dl>
                <ul className="case-swatches logo-entry-swatches" aria-label={copy("logoGallery.colors")}>
                  {project.colorPalette.map((color) => (
                    <li key={color} dir="ltr"><span style={{backgroundColor: color}} />{color}</li>
                  ))}
                </ul>
                <Link className="logo-entry-project" href={`${contactHref(`/${locale}/case-studies/${project.slug}`, contact)}#${project.chapter}`}>
                  {copy("common.viewProject")}<ArrowUpRight size={17} aria-hidden="true" className="arrow-diagonal" />
                </Link>
              </div>
              <div className="logo-entry-art">
                <div className="logo-stage" style={{backgroundColor: project.surface}}>
                  <Image src={project.mark.src} alt={t(project.mark.alt, locale)} width={project.mark.width}
                    height={project.mark.height} sizes="(max-width: 760px) 70vw, 36vw" />
                </div>
                {project.variants && (
                  <ul className="logo-variants" aria-label={copy("logoGallery.variants")}>
                    {project.variants.map((variant) => (
                      <li key={variant.src}>
                        <div className="logo-variant-stage" data-background={variant.background}>
                          <Image src={variant.src} alt="" width={variant.width} height={variant.height}
                            sizes="(max-width: 760px) 40vw, 16vw" />
                        </div>
                        <p>{t(variant.alt, locale)}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </main>
      <SiteFooter locale={locale} contact={contact} />
    </>
  );
}
