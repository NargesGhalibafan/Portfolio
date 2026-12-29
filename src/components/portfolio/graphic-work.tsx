import Image from "next/image";
import Link from "next/link";
import {ArrowUpRight} from "lucide-react";
import {getTranslations} from "next-intl/server";
import {aukacore} from "@/data/case-studies/aukacore";
import {aukacoreBanner, aukacoreBrochure} from "@/data/case-studies/aukacore-collateral";
import {featuredLogoProjects} from "@/data/logo-projects";
import type {Locale} from "@/i18n/routing";
import {contactHref, type ContactMode} from "@/lib/contact";
import {t} from "@/lib/localize";
import {InstagramPost} from "./instagram-post";

const graphicGroups = [
  {label: "printDesign", description: "brochureAndBusinessCards", image: aukacoreBrochure},
  {label: "digitalGraphics", description: "linkedInGraphics", image: aukacoreBanner}
] as const;

export async function GraphicWork({locale, contact}: {locale: Locale; contact: ContactMode}) {
  const copy = await getTranslations({locale, namespace: "portfolio"});
  const aukacoreHref = contactHref(`/${locale}/case-studies/${aukacore.slug}`, contact);

  return (
    <section id="graphic-design" className="graphic-work" aria-labelledby="graphic-work-title">
      <div className="site-wrap">
        <h2 className="display-title" id="graphic-work-title">{copy("graphicDesign")}</h2>
        <section className="graphic-group" aria-labelledby="featured-logos-title">
          <div className="graphic-group-heading">
            <h3 id="featured-logos-title">{copy("logosAndIdentity")}</h3>
            <Link href={contactHref(`/${locale}/logos`, contact)} className="graphic-gallery-link">
              {copy("viewAllLogos")}<ArrowUpRight size={17} aria-hidden="true" className="arrow-diagonal" />
            </Link>
          </div>
          <div className="graphic-logos">
            {featuredLogoProjects.map(({slug, chapter, mark, name, surface}) => (
              <Link key={slug} className="graphic-card"
                href={`${contactHref(`/${locale}/case-studies/${slug}`, contact)}#${chapter}`}>
                <div className="graphic-art graphic-logo-art" style={{backgroundColor: surface}}>
                  <Image src={mark.src} width={mark.width} height={mark.height} alt=""
                    sizes="(max-width: 520px) 68vw, (max-width: 800px) 24vw, 320px" />
                </div>
                <span className="graphic-card-caption">
                  <bdi>{name}</bdi><ArrowUpRight size={17} aria-hidden="true" className="arrow-diagonal" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="graphic-group graphic-social" aria-labelledby="pomex-title">
          <div className="graphic-group-heading">
            <h3 id="pomex-title">{copy("instagramPosts")}</h3>
            <bdi>POME X</bdi>
          </div>
          <div className="graphic-covers" dir="ltr">
            {(["pomexInvesting", "pomexPayments", "pomexCampaign"] as const).map((name, i) => (
              <InstagramPost key={name} post={i + 1} title={copy(name)} locale={locale} />
            ))}
          </div>
        </section>

        <div className="graphic-collateral">
          {graphicGroups.map(({label, description, image}) => (
            <section key={label} className="graphic-group" aria-labelledby={`${label}-title`}>
              <div className="graphic-group-heading">
                <h3 id={`${label}-title`}>{copy(label)}</h3>
              </div>
              <Link href={`${aukacoreHref}#${image.anchor}`} className="graphic-card">
                <div className={`graphic-art graphic-${label}-art`}>
                  <Image src={image.src} alt={t(image.alt, locale)} width={image.width} height={image.height}
                    sizes="(max-width: 620px) 90vw, 42vw" />
                </div>
                <span className="graphic-card-caption">
                  <span><bdi>{aukacore.name}</bdi><span className="graphic-card-description">{copy(description)}</span></span>
                  <ArrowUpRight size={17} aria-hidden="true" className="arrow-diagonal" />
                </span>
              </Link>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
