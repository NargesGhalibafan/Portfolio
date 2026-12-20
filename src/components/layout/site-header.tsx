import Link from "next/link";
import {getTranslations} from "next-intl/server";
import {profile} from "@/data/profile";
import {contactHref, type ContactMode} from "@/lib/contact";
import {t as localize} from "@/lib/localize";
import type {Locale} from "@/i18n/routing";
import {LanguageSwitcher} from "./language-switcher";

export async function SiteHeader({locale, contact, logosPage = false}: {
  locale: Locale;
  contact: ContactMode;
  logosPage?: boolean;
}) {
  const t = await getTranslations({locale});
  const home = contactHref(`/${locale}`, contact);
  const interfaceDesign = t("portfolio.interfaceDesign");

  return (
    <header className="portfolio-header">
      <a href="#main-content" className="skip-link">{t("common.skipToContent")}</a>
      <div className="site-wrap header-inner">
        <Link href={home} className="wordmark" aria-label={localize(profile.name, locale)} dir="ltr">Narges<span>.</span></Link>
        <nav className="primary-nav" aria-label={t("common.mainNavigation")}>
          <Link href={`${home}#case-studies`} aria-label={interfaceDesign}>
            <span className="nav-interface-full">{interfaceDesign}</span>
            <span className="nav-interface-compact">{t("portfolio.interfaceDesignCompact")}</span>
          </Link>
          <Link href={`${home}#graphic-design`} aria-current={logosPage ? "location" : undefined}>
            {t("portfolio.graphicDesign")}
          </Link>
          <Link href={`${home}#resume`}>{t("portfolio.about")}</Link>
          {contact && <Link href={`${home}#contact`}>{t("portfolio.contact")}</Link>}
        </nav>
        <LanguageSwitcher locale={locale} contact={contact} />
      </div>
    </header>
  );
}
