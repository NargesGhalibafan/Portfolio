import {ArrowUp, ArrowUpRight} from "lucide-react";
import {getTranslations} from "next-intl/server";
import type {Locale} from "@/i18n/routing";
import {profile} from "@/data/profile";
import {t} from "@/lib/localize";

export async function SiteFooter({locale, landing = false}: {locale: Locale; landing?: boolean}) {
  const copy = await getTranslations({locale, namespace: "portfolio"});

  return (
    <footer className="portfolio-footer" id="contact" data-world-chapter={landing ? "" : undefined}>
      <div className="site-wrap">
        <h2 className="display-title">{copy("contactHeading")}</h2>
        <a className="footer-email" href={`mailto:${profile.email}`} dir="ltr">
          {profile.email}<ArrowUpRight size={22} aria-hidden="true" />
        </a>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {t(profile.name, locale)}</p>
          <p>{t(profile.location, locale)} <span aria-hidden="true">·</span>{" "}
            <a href={`tel:${profile.phone.replaceAll(" ", "")}`} dir="ltr">{profile.phone}</a>
          </p>
          <a href="#main-content">{copy("backTop")} <ArrowUp size={14} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}
