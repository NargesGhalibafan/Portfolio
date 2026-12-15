import type {Locale} from "@/i18n/routing";
import ar from "@/messages/ar.json";
import en from "@/messages/en.json";
import fa from "@/messages/fa.json";

const messages = {en, fa, ar};

const persianSkills: Readonly<Record<string, string>> = {
  "Agile/Scrum": "روش چابک و اسکرام",
  "AI Product Design": "طراحی محصول مبتنی بر هوش مصنوعی",
  "Art Direction": "هدایت هنری",
  "Auto Layout": "چیدمان خودکار در فیگما",
  "Canva": "Canva",
  "Component-Based Design": "طراحی با اجزای قابل استفادهٔ مجدد",
  "Conversational UX": "طراحی تجربهٔ کار با رابط گفت‌وگویی",
  "Corporate Website Design": "طراحی وب‌سایت شرکتی",
  "Cross-functional Collaboration": "همکاری بین تیم‌ها",
  "Dashboard Design": "طراحی داشبورد",
  "Data Visualization": "مصورسازی داده‌ها",
  "Design Documentation": "مستندسازی طراحی",
  "Design System": "سیستم طراحی",
  "Design Systems": "سیستم‌های طراحی",
  "Developer Collaboration": "همکاری با تیم توسعه",
  "Developer Handoff": "تحویل طرح به تیم توسعه",
  "FigJam": "FigJam",
  "Figma": "Figma",
  "Fintech Design": "طراحی محصولات مالی",
  "Fintech UX": "تجربهٔ کاربری محصولات مالی",
  "Information Architecture": "معماری اطلاعات",
  "Landing Page Design": "طراحی صفحهٔ معرفی",
  "Logo Design": "طراحی لوگو",
  "Mobile & Web Interface Design": "طراحی رابط وب و موبایل",
  "Mobile App Design": "طراحی برنامهٔ موبایل",
  "Notion": "Notion",
  "Product Design": "طراحی محصول",
  "Product Presentation": "معرفی محصول",
  "Product Thinking": "تفکر محصول",
  "Prototyping": "ساخت نمونهٔ تعاملی",
  "Responsive Design": "طراحی واکنش‌گرا",
  "Typography": "تایپوگرافی",
  "UI Design": "طراحی رابط کاربری",
  "Usability Principles": "اصول کاربردپذیری",
  "User Flow Design": "طراحی مسیر کاربر",
  "User Flows": "مسیرهای کاربر",
  "UX Design": "طراحی تجربهٔ کاربری",
  "UX Research": "پژوهش تجربهٔ کاربری",
  "UX Strategy": "راهبرد تجربهٔ کاربری",
  "UX Thinking": "تفکر مبتنی بر تجربهٔ کاربری",
  "Visual Hierarchy": "سلسله‌مراتب بصری",
  "Visual Identity": "هویت بصری",
  "Wireframing": "طرح اولیهٔ چیدمان صفحه"
};

export function commonLabels(locale: Locale) {
  return messages[locale].common;
}

export function formatSkills(skills: readonly string[], locale: Locale) {
  return locale === "fa"
    ? skills.map((skill) => persianSkills[skill] ?? skill).join("، ")
    : skills.join(" · ");
}
