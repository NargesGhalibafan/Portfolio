"use client";

import Link from "next/link";
import {usePathname} from "next/navigation";
import {useTranslations} from "next-intl";
import {locales, type Locale} from "@/i18n/routing";

export function LanguageSwitcher({locale}: {locale: Locale}) {
  const pathname = usePathname();
  const t = useTranslations();

  return (
    <div className="flex rounded-full border border-line bg-surface/80 p-1 text-xs font-bold shadow-soft backdrop-blur" aria-label={t("common.languageSwitcher")}>
      {locales.map((item) => {
        const href = pathname.replace(`/${locale}`, `/${item}`);
        return (
          <Link
            key={item}
            href={href}
            className={`rounded-full px-3 py-2 transition ${item === locale ? "bg-text text-bg" : "text-muted hover:text-text"}`}
          >
            {item.toUpperCase()}
          </Link>
        );
      })}
    </div>
  );
}
