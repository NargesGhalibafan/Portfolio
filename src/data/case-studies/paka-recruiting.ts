import type {CaseStudy} from "@/types";
import {brands} from "./brands";

const brand = brands.paka;

export const pakaRecruiting: CaseStudy = {
  slug: "paka-recruiting",
  name: "PAKA Recruiting",
  title: {
    en: "A visual identity built around connection",
    fa: "هویت بصری با محوریت ارتباط",
    ar: "هوية بصرية تتمحور حول التواصل"
  },
  category: brand.industry,
  summary: {
    en: "A recruitment identity that uses a folded ribbon to connect the ideas of opportunity and career growth.",
    fa: "هویت یک برند استخدامی که با روبانی تاخورده، فرصت شغلی و رشد حرفه‌ای را به هم پیوند می‌دهد.",
    ar: "هوية توظيف تستخدم شريطًا مطويًا للربط بين الفرص والنمو المهني."
  },
  context: brand.description,
  role: {en: "Brand identity design", fa: "طراحی هویت بصری", ar: "تصميم الهوية البصرية"},
  scope: [
    {en: "Logo concept and design", fa: "ایده‌پردازی و طراحی لوگو", ar: "تصور الشعار وتصميمه"},
    {en: "Brand colors", fa: "رنگ‌های برند", ar: "ألوان العلامة"}
  ],
  skills: ["Visual Identity", "Logo Design", "Art Direction"],
  tint: "#eddbbd",
  cover: brand.mark,
  art: {backdrop: "/images/portfolio/stages/paka-recruiting.webp"},
  chapters: [
    {id: "challenge", body: brand.designGoal},
    {id: "approach", body: brand.concept},
    {id: "solution", brand, media: [{
      src: "/Logo/Logo-pakaIR.png",
      alt: {en: "PAKA Recruiting wordmark", fa: "نشان نوشتاری PAKA Recruiting", ar: "الشعار الكتابي PAKA Recruiting"},
      width: 458, height: 156, kind: "brand"
    }]},
    {
      id: "outcome",
      body: {
        en: "The identity pairs the folded-ribbon mark with a palette of orange, charcoal, and white for digital and print use.",
        fa: "در هویت نهایی، نشان روبانی با پالت نارنجی، زغالی و سفید برای کاربرد دیجیتال و چاپی همراه شده است.",
        ar: "تجمع الهوية النهائية بين رمز الشريط المطوي ولوحة برتقالية وفحمية وبيضاء للاستخدام الرقمي والمطبوع."
      },
      deliverables: [
        {en: "Primary logo and wordmark", fa: "لوگو و نشان نوشتاری", ar: "الشعار الرئيسي والشعار الكتابي"},
        {en: "Brand color palette", fa: "پالت رنگ برند", ar: "لوحة ألوان العلامة"}
      ]
    }
  ]
};
