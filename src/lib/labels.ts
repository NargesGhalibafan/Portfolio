import type {Locale} from "@/i18n/routing";
import ar from "@/messages/ar.json";
import en from "@/messages/en.json";
import fa from "@/messages/fa.json";

const messages = {en, fa, ar};

export function commonLabels(locale: Locale) {
  return messages[locale].common;
}
