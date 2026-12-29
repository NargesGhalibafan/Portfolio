"use client";

import Image from "next/image";
import {useState} from "react";
import {ArrowUpRight} from "lucide-react";
import type {CaseChapter} from "@/types";
import type {Locale} from "@/i18n/routing";

const labels = {
  en: {before: "Before", after: "Redesign", mobile: "Mobile"},
  fa: {before: "قبل", after: "بازطراحی", mobile: "موبایل"},
  ar: {before: "قبل", after: "بعد التصميم", mobile: "الجوال"}
};

export function ScreenComparison({screens, locale, openLabel}: {
  screens: NonNullable<CaseChapter["comparison"]>;
  locale: Locale;
  openLabel: string;
}) {
  const [view, setView] = useState<keyof typeof screens>("after");
  const item = screens[view] ?? screens.after;
  return (
    <figure className="case-media screen-comparison" data-kind={item.kind}>
      <div className="comparison-controls">
        {(["before", "after", "mobile"] as const).map(key => screens[key] && (
          <button key={key} type="button" aria-pressed={key === view} onClick={() => setView(key)}>
            {labels[locale][key]}
          </button>
        ))}
      </div>
      <a className="case-media-image" href={item.src} target="_blank" rel="noopener noreferrer"
        aria-label={openLabel + " · " + item.alt[locale]}>
        <Image key={item.src} src={item.src} alt={item.alt[locale]} width={item.width} height={item.height}
          sizes={item.kind === "mobile" ? "320px" : "(max-width: 760px) 90vw, 65vw"} />
        <span><ArrowUpRight size={17} aria-hidden="true" className="arrow-diagonal" /></span>
      </a>
      <figcaption aria-live="polite">{item.alt[locale]}</figcaption>
    </figure>
  );
}
