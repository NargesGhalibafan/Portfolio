"use client";

import Image from "next/image";
import {ChevronLeft, ChevronRight, X} from "lucide-react";
import {useRef, useState} from "react";
import type {Locale} from "@/i18n/routing";

const labels = {
  fa: {prev: "قبلی", next: "بعدی", slide: "اسلاید", open: "بزرگ‌نمایی", close: "بستن"},
  ar: {prev: "السابق", next: "التالي", slide: "شريحة", open: "تكبير", close: "إغلاق"},
  en: {prev: "Previous", next: "Next", slide: "Slide", open: "Enlarge", close: "Close"}
};

export function InstagramPost({post, title, locale}: {post: number; title: string; locale: Locale}) {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef<React.Touch | null>(null);
  const copy = labels[locale];
  const slides = [1, 2, 3, 4].map(n => `/images/portfolio/pomex-${post}${n === 1 ? "" : "-" + n}.webp`);
  const move = (delta: number) => setIndex(i => (i + delta + slides.length) % slides.length);

  const gallery = (expanded: boolean) => (
    <div className="post-gallery">
      <div className="post-window"
        onTouchStart={e => { start.current = e.touches.length === 1 ? e.touches[0] : null; }}
        onTouchEnd={e => {
          if (!start.current) return;
          const dx = e.changedTouches[0].clientX - start.current.clientX;
          const dy = e.changedTouches[0].clientY - start.current.clientY;
          start.current = null;
          if (Math.abs(dx) > Math.max(28, Math.abs(dy))) move(dx < 0 ? 1 : -1);
        }}>
        {!expanded && (
          <button className="post-open" aria-label={copy.open + " · " + title}
            onClick={() => dialog.current?.showModal()} />
        )}
        <div className="post-track" style={{transform: `translateX(-${index * 100}%)`}}>
          {slides.map((src, i) => (
            <Image key={src} src={src} alt={title + " · " + copy.slide + " " + (i + 1)}
              aria-hidden={i !== index} width={1080} height={1350} unoptimized draggable={false} />
          ))}
        </div>
      </div>
      <button className="post-arrow post-prev" aria-label={copy.prev} onClick={() => move(-1)}>
        <ChevronLeft size={20} />
      </button>
      <button className="post-arrow post-next" aria-label={copy.next} onClick={() => move(1)}>
        <ChevronRight size={20} />
      </button>
      <span className="sr-only" aria-live="polite">{copy.slide} {index + 1} / {slides.length}</span>
    </div>
  );

  return (
    <div className="instagram-post" role="group" aria-label={title} onKeyDown={e => {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        move(e.key === "ArrowLeft" ? -1 : 1);
      }
    }}>
      <div className="post-stack">
        {[2, 1].map(offset => (
          <Image key={offset} className="post-sheet" alt="" width={1080} height={1350}
            src={slides[(index + offset) % slides.length]} unoptimized />
        ))}
        {gallery(false)}
      </div>
      <dialog ref={dialog} className="post-dialog" aria-label={title}
        onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
        <div className="post-heading">
          <span>POME X</span>
          <span>{index + 1} / {slides.length}</span>
          <button className="post-close" aria-label={copy.close} onClick={() => dialog.current?.close()}>
            <X size={20} />
          </button>
        </div>
        {gallery(true)}
        <div className="post-previews">
          {slides.map((src, i) => (
            <button key={src} aria-label={copy.slide + " " + (i + 1)}
              aria-current={index === i} onClick={() => setIndex(i)}>
              <Image src={src} width={48} height={60} alt="" unoptimized />
            </button>
          ))}
        </div>
      </dialog>
    </div>
  );
}
