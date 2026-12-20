import type {CaseMedia} from "@/types";

export const aukacoreBrochure: CaseMedia = {
  anchor: "print-design",
  alt: {en: "Aukacore Brochure 01", fa: "بروشور اول Aukacore", ar: "كتيب Aukacore 01"},
  src: "/Aukacore/brochure/01-AukaCore.png",
  width: 2000, height: 1414, kind: "print",
  download: "/Aukacore/brochure/01-AukaCore.pdf"
};

export const aukacoreBanner: CaseMedia = {
  anchor: "digital-graphics",
  alt: {en: "Aukacore LinkedIn Banner", fa: "بنر لینکدین Aukacore", ar: "بانر لينكدإن Aukacore"},
  src: "/Aukacore/PNG-LinkedIn/Aukacore%20Banner.png",
  width: 1584, height: 396, kind: "print"
};

export const aukacoreCollateral: CaseMedia[] = [
  aukacoreBrochure,
  {
    alt: {en: "Aukacore Brochure 02", fa: "بروشور دوم Aukacore", ar: "كتيب Aukacore 02"},
    src: "/Aukacore/brochure/02-AukaCore.png",
    width: 2000, height: 1414, kind: "print",
    download: "/Aukacore/brochure/02-AukaCore.pdf"
  },
  aukacoreBanner,
  {
    alt: {en: "Aukacore LinkedIn Cover", fa: "تصویر سربرگ لینکدین Aukacore", ar: "غلاف لينكدإن Aukacore"},
    src: "/Aukacore/PNG-LinkedIn/Linkedin%20-%201128*191.png",
    width: 1128, height: 191, kind: "print"
  },
  {
    alt: {en: "Aukacore Visit Card Front", fa: "روی کارت ویزیت Aukacore", ar: "واجهة بطاقة زيارة Aukacore"},
    src: "/Aukacore/VisitCard/PNG/01%20-%20Visit%20Card%20(1083_633).png",
    width: 1083, height: 633, kind: "print"
  },
  {
    alt: {en: "Aukacore Visit Card Back", fa: "پشت کارت ویزیت Aukacore", ar: "خلفية بطاقة زيارة Aukacore"},
    src: "/Aukacore/VisitCard/PNG/02%20-%20Visit%20Card%20(1083_633).png",
    width: 1083, height: 633, kind: "print"
  }
];
