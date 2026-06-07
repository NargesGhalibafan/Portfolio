"use client";

import Link from "next/link";
import {Menu, X} from "lucide-react";
import {useTranslations} from "next-intl";
import {useState} from "react";
import {navigation} from "@/data/navigation";
import type {Locale} from "@/i18n/routing";
import {LanguageSwitcher} from "./language-switcher";
import {ThemeToggle} from "./theme-toggle";

export function SiteHeader({locale}: {locale: Locale}) {
  const t = useTranslations();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-4 py-4">
      <a href="#home" className="sr-only focus:not-sr-only focus:fixed focus:left-5 focus:top-5 focus:z-[60] focus:rounded-full focus:bg-text focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-bg">
        {t("common.skipToContent")}
      </a>
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-line bg-bg/82 px-4 py-3 shadow-soft backdrop-blur-xl">
        <Link href={`/${locale}`} className="font-display text-2xl font-semibold leading-none text-text transition hover:text-accent md:text-[1.7rem]" onClick={() => setIsOpen(false)}>
          Narges
        </Link>
        <nav aria-label={t("common.mainNavigation")} className="hidden items-center gap-1 lg:flex">
          {navigation.map((item) => (
            <Link key={item.href} href={`/${locale}/${item.href}`} className="rounded-full px-3 py-2 text-sm font-semibold text-muted transition hover:bg-surface hover:text-text focus-visible:bg-surface">
              {t(item.labelKey)}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <LanguageSwitcher locale={locale} />
          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface/80 text-text transition hover:bg-surface lg:hidden"
            aria-label={isOpen ? t("common.closeMenu") : t("common.openMenu")}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsOpen((value) => !value)}
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      <div
        id="mobile-navigation"
        className={`mx-auto mt-3 max-w-7xl overflow-hidden rounded-[28px] border border-line bg-bg/95 shadow-soft backdrop-blur-xl transition-all duration-300 lg:hidden ${isOpen ? "max-h-96 opacity-100" : "max-h-0 border-transparent opacity-0"}`}
      >
        <nav aria-label={t("common.mobileNavigation")} className="grid gap-1 p-3">
          {navigation.map((item) => (
            <Link key={item.href} href={`/${locale}/${item.href}`} onClick={() => setIsOpen(false)} className="rounded-2xl px-4 py-3 text-sm font-semibold text-muted transition hover:bg-surface hover:text-text">
              {t(item.labelKey)}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
