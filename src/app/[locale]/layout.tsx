import type {ReactNode} from "react";
import type {Metadata} from "next";
import {NextIntlClientProvider} from "next-intl";
import {getMessages, getTranslations, setRequestLocale} from "next-intl/server";
import {notFound} from "next/navigation";
import {isLocale, localeDirections, locales, type Locale} from "@/i18n/routing";
import {SiteHeader} from "@/components/layout/site-header";
import {profile} from "@/data/profile";
import {t as localize} from "@/lib/localize";
import {ThemeProvider} from "@/components/layout/theme-provider";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((locale) => ({locale}));
}

export async function generateMetadata({params}: {params: Promise<{locale: string}>}): Promise<Metadata> {
  const {locale: rawLocale} = await params;

  if (!isLocale(rawLocale)) {
    return {};
  }

  const locale = rawLocale;
  const t = await getTranslations({locale, namespace: "metadata"});
  const name = localize(profile.name, locale);

  return {
    metadataBase: new URL("https://narges-ghalibafan.com"),
    title: t("title", {name}),
    description: t("description", {name}),
    openGraph: {
      title: t("title", {name}),
      description: t("description", {name}),
      type: "website",
      locale,
      images: ["/Pome%20AI/Dashboard/Dashboard.png"]
    },
    alternates: {
      languages: {
        en: "/en",
        fa: "/fa",
        ar: "/ar"
      }
    }
  };
}

export default async function LocaleLayout({children, params}: {children: ReactNode; params: Promise<{locale: string}>}) {
  const {locale: rawLocale} = await params;

  if (!isLocale(rawLocale)) {
    notFound();
  }

  const locale: Locale = rawLocale;
  setRequestLocale(locale);
  const messages = await getMessages({locale});

  return (
    <html lang={locale} dir={localeDirections[locale]} suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <NextIntlClientProvider locale={locale} messages={messages}>
            <SiteHeader locale={locale} />
            {children}
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
