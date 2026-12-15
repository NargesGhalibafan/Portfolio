import {brands} from "./case-studies/brands";
import {oozun, oozunIdentity} from "./case-studies/oozun";
import type {CaseBrand, CaseMedia} from "@/types";

type LogoProject = CaseBrand & {
  slug: string;
  surface: string;
  variants?: CaseMedia[];
};

const [oozunSymbol, ...oozunVariants] = oozunIdentity.media;
const pakaWordmark: CaseMedia = {
  src: "/Logo/Logo-pakaIR.png", width: 458, height: 156, kind: "brand",
  alt: {en: "PAKA Recruiting symbol and wordmark", fa: "نشان و لوگوتایپ PAKA Recruiting", ar: "رمز وشعار PAKA Recruiting الكتابي"}
};

export const logoProjects: LogoProject[] = [
  {
    slug: oozun.slug,
    name: oozun.name,
    industry: {en: "Field advertising", fa: "تبلیغات میدانی", ar: "الإعلان الميداني"},
    description: {
      en: "OOZUN connects businesses with the people who carry out their field campaigns.",
      fa: "OOZUN کسب‌وکارها را به افرادی وصل می‌کند که کمپین‌های تبلیغات میدانی را اجرا می‌کنند.",
      ar: "تربط OOZUN الشركات بالأشخاص الذين ينفّذون حملاتها الإعلانية الميدانية."
    },
    designGoal: {
      en: "Give the platform a mark that works in compact interface spaces and in layouts where the full brand name is needed.",
      fa: "هدف این بود که نشان در فضای کوچک رابط کاربری خوانا بماند و هویت برند در جاهایی که نام کامل لازم است هم قابل تشخیص باشد.",
      ar: "كان الهدف تصميم رمز واضح في المساحات الصغيرة للواجهة، وهوية يمكن تمييزها أيضًا عند عرض الاسم الكامل."
    },
    concept: oozunIdentity.body,
    colorPalette: ["#000000", "#FFFFFF"],
    mark: oozunSymbol,
    surface: "#e5e9f2",
    variants: oozunVariants
  },
  {
    ...brands.pomeai,
    slug: "pome-ai",
    surface: "#f7e9e7",
    variants: [
      {
        src: "/Logo/PomeAI-Logo2.png", width: 1130, height: 1360, kind: "brand",
        alt: {en: "POME AI standalone symbol", fa: "نشان مستقل POME AI", ar: "رمز POME AI المستقل"}
      },
      {
        src: "/Logo/PomeAI-Logo3.png", width: 1214, height: 1059, kind: "brand",
        alt: {en: "POME AI stacked logo", fa: "چیدمان عمودی لوگوی POME AI", ar: "شعار POME AI بالتكوين العمودي"}
      }
    ]
  },
  {...brands.aukacore, slug: "aukacore", surface: "#efebfa"},
  {...brands.odinmatrix, slug: "odinmatrix", surface: "#e8f0e2"},
  {
    ...brands.paka,
    slug: "paka-recruiting",
    mark: pakaWordmark,
    surface: "#241a16",
    variants: [brands.paka.mark]
  }
];
