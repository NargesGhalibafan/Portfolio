import {ArrowUp, ArrowUpRight} from "lucide-react";
import {getTranslations} from "next-intl/server";
import type {Locale} from "@/i18n/routing";
import {profile} from "@/data/profile";
import type {ContactMode} from "@/lib/contact";
import {t} from "@/lib/localize";

export async function SiteFooter({locale, contact, landing = false}: {
  locale: Locale;
  contact: ContactMode;
  landing?: boolean;
}) {
  const copy = await getTranslations({locale, namespace: "portfolio"});
  const year = new Date().getFullYear();
  const displayYear = locale === "fa" ? new Intl.NumberFormat("fa", {useGrouping: false}).format(year) : year;

  return (
    <footer
      className="portfolio-footer"
      id={contact ? "contact" : undefined}
      data-world-chapter={contact && landing ? "" : undefined}
    >
      <div className="site-wrap">
        {contact && (
          <>
            <h2 className="display-title">{copy("contactHeading")}</h2>
            <a className="footer-email" href={`mailto:${profile.email}`} dir="ltr">
              {profile.email}<ArrowUpRight size={22} aria-hidden="true" />
            </a>
          </>
        )}
        <div className="footer-bottom">
          <p>© {displayYear} {t(profile.name, locale)}</p>
          {contact && (
            <p>{t(profile.location, locale)} <span aria-hidden="true">·</span>{" "}
              <a href={`tel:${profile.phone.replaceAll(" ", "")}`} dir="ltr">{profile.phone}</a>
            </p>
          )}
          <a href="#main-content">{copy("backTop")} <ArrowUp size={14} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}
