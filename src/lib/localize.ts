import type {Locale} from "@/i18n/routing";
import type {LocalizedText} from "@/types";

export function t(value: LocalizedText, locale: Locale) {
  return value[locale] || value.en;
}
