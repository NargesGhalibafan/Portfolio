import type {Testimonial} from "@/types";

export const testimonials: Testimonial[] = [
  {
    name: "Product Lead",
    role: {en: "Fintech Platform", fa: "پلتفرم فین‌تک", ar: "منصة فنتك"},
    quote: {
      en: "Narges turns complex dashboard requirements into interfaces that feel structured, calm, and ready for development.",
      fa: "نرگس نیازهای پیچیده داشبورد را به رابط‌هایی ساختاریافته، آرام و آماده توسعه تبدیل می‌کند.",
      ar: "تحول نرجس متطلبات لوحات التحكم المعقدة إلى واجهات منظمة وهادئة وجاهزة للتطوير."
    }
  },
  {
    name: "Development Teammate",
    role: {en: "Product Team", fa: "تیم محصول", ar: "فريق المنتج"},
    quote: {
      en: "Her files are clear, her component thinking is practical, and her handoff reduces ambiguity.",
      fa: "فایل‌های او واضح است، نگاه کامپوننتی کاربردی دارد و تحویل طراحی او ابهام را کم می‌کند.",
      ar: "ملفاتها واضحة وتفكيرها بالمكونات عملي وتسليمها يقلل الغموض."
    }
  }
];
