export const locales = ["en", "fa", "ar"] as const;
export const defaultLocale = "en";

export type Locale = (typeof locales)[number];

export const localeDirections: Record<Locale, "ltr" | "rtl"> = {
  en: "ltr",
  fa: "rtl",
  ar: "rtl"
};

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}
