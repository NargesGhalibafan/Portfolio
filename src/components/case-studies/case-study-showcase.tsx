"use client";

import Image from "next/image";
import {X} from "lucide-react";
import {useState} from "react";
import type {ShowcaseImage} from "@/types";
import type {Locale} from "@/i18n/routing";
import {t} from "@/lib/localize";

interface CaseStudyShowcaseProps {
  images: ShowcaseImage[];
  locale: Locale;
}

export function CaseStudyShowcase({images, locale}: CaseStudyShowcaseProps) {
  const [activeImage, setActiveImage] = useState<ShowcaseImage | null>(null);

  return (
    <>
      <div className="grid gap-8 lg:grid-cols-2">
        {images.map((image) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setActiveImage(image)}
            className="group text-start focus-visible:ring-4 focus-visible:ring-accent/25"
            aria-label={t(image.alt, locale)}
          >
            {image.device === "iphone" ? <PhonePreview image={image} alt={t(image.alt, locale)} /> : <LaptopPreview image={image} alt={t(image.alt, locale)} />}
          </button>
        ))}
      </div>

      {activeImage ? (
        <div className="fixed inset-0 z-50 bg-black/82 p-4 backdrop-blur-md md:p-8" role="dialog" aria-modal="true">
          <button
            type="button"
            onClick={() => setActiveImage(null)}
            className="fixed end-5 top-5 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-neutral-950 shadow-soft transition hover:-translate-y-0.5"
            aria-label="Close preview"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="h-full overflow-auto rounded-[24px] bg-neutral-950/30 p-3 md:p-6">
            <Image
              src={activeImage.src}
              alt={t(activeImage.alt, locale)}
              width={activeImage.width}
              height={activeImage.height}
              sizes="100vw"
              className="mx-auto h-auto w-full max-w-7xl rounded-2xl bg-white"
            />
          </div>
        </div>
      ) : null}
    </>
  );
}

function LaptopPreview({image, alt}: {image: ShowcaseImage; alt: string}) {
  return (
    <div className="mx-auto w-full max-w-3xl transition duration-300 group-hover:-translate-y-1">
      <div className="rounded-t-[24px] border border-white/30 bg-gradient-to-b from-neutral-800 to-neutral-950 p-2 shadow-glass">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[14px] bg-white ring-1 ring-white/10">
          <Image src={image.src} alt={alt} fill sizes="(min-width: 1024px) 42vw, 92vw" className="object-cover" style={{objectPosition: "top center"}} />
        </div>
      </div>
      <div className="mx-auto h-3 w-[92%] rounded-b-[28px] bg-gradient-to-b from-neutral-300 via-neutral-400 to-neutral-600 shadow-soft" />
      <div className="mx-auto h-1 w-[34%] rounded-b-full bg-neutral-500/60" />
    </div>
  );
}

function PhonePreview({image, alt}: {image: ShowcaseImage; alt: string}) {
  return (
    <div className="relative mx-auto w-full max-w-[230px] rounded-[38px] border border-white/30 bg-gradient-to-b from-neutral-700 to-neutral-950 p-2 shadow-glass transition duration-300 group-hover:-translate-y-1">
      <div className="absolute left-1/2 top-3 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-neutral-950 shadow-inner" />
      <div className="relative aspect-[9/19.5] overflow-hidden rounded-[30px] bg-white">
        <Image src={image.src} alt={alt} fill sizes="230px" className="object-cover" style={{objectPosition: "top center"}} />
      </div>
    </div>
  );
}
