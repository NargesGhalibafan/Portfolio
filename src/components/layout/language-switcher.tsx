"use client";

import Link from "next/link";
import {usePathname} from "next/navigation";
import {useTranslations} from "next-intl";
import {locales, type Locale} from "@/i18n/routing";

const names = {en: "English", fa: "فارسی", ar: "العربية"};

export function LanguageSwitcher({locale}: {locale: Locale}) {
  const pathname = usePathname();
  const t = useTranslations();

  return (
    <nav className="language-nav" aria-label={t("common.languageSwitcher")} dir="ltr">
      {locales.map((item) => (
        <Link
          key={item}
          href={`/${item}${pathname.slice(locale.length + 1)}`}
          hrefLang={item}
          lang={item}
          aria-label={names[item]}
          aria-current={item === locale ? "page" : undefined}
        >
          {item.toUpperCase()}
        </Link>
      ))}
    </nav>
  );
}
