import Link from "next/link";
import {getTranslations} from "next-intl/server";
import {profile} from "@/data/profile";
import {t as localize} from "@/lib/localize";
import type {Locale} from "@/i18n/routing";
import {LanguageSwitcher} from "./language-switcher";
import {ThemeToggle} from "./theme-toggle";

export async function SiteHeader({locale}: {locale: Locale}) {
  const t = await getTranslations({locale});
  const home = `/${locale}`;

  return (
    <header className="portfolio-header">
      <a href="#main-content" className="skip-link">{t("common.skipToContent")}</a>
      <div className="site-wrap header-inner">
        <Link href={home} className="wordmark" aria-label={localize(profile.name, locale)} dir="ltr">Narges<span>.</span></Link>
        <nav className="primary-nav" aria-label={t("common.mainNavigation")}>
          <Link href={`${home}#case-studies`}>{t("portfolio.work")}</Link>
          <Link href={`${home}#resume`}>{t("portfolio.about")}</Link>
          <Link href={`${home}#contact`}>{t("portfolio.contact")}</Link>
        </nav>
        <div className="header-controls">
          <ThemeToggle />
          <LanguageSwitcher locale={locale} />
        </div>
      </div>
    </header>
  );
}
