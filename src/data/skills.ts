import type {SkillGroup} from "@/types";

export const skillGroups: SkillGroup[] = [
  {
    title: {en: "Product & UX", fa: "طراحی محصول و تجربهٔ کاربری", ar: "المنتج وتجربة المستخدم"},
    description: {
      en: "Structured discovery and product thinking for clear, usable flows.",
      fa: "شناخت نیاز کاربر و طراحی مسیرهای روشن برای انجام کارها.",
      ar: "اكتشاف منظم وتفكير منتجي لبناء تدفقات واضحة وقابلة للاستخدام."
    },
    skills: ["User Flows", "Information Architecture", "Wireframing", "Usability Principles", "UX Research", "Responsive Design"]
  },
  {
    title: {en: "UI & Visual Design", fa: "رابط کاربری و طراحی بصری", ar: "واجهة المستخدم والتصميم البصري"},
    description: {
      en: "High-fidelity interfaces shaped by hierarchy, systems, and detail.",
      fa: "طراحی رابط‌های دقیق با اولویت‌بندی اطلاعات و اجزای هماهنگ.",
      ar: "واجهات عالية الدقة مبنية على الهرمية والأنظمة والتفاصيل."
    },
    skills: ["Dashboard Design", "Design Systems", "Component-Based Design", "Typography", "Visual Hierarchy", "Mobile & Web Interface Design"]
  },
  {
    title: {en: "Tools & Workflow", fa: "ابزارها و فرایند طراحی", ar: "الأدوات وسير العمل"},
    description: {
      en: "Practical design operations from ideation to delivery.",
      fa: "از شکل‌گیری ایده و ساخت نمونهٔ تعاملی تا مستندسازی و تحویل طرح.",
      ar: "عمليات تصميم عملية من الفكرة حتى التسليم."
    },
    skills: ["Figma", "FigJam", "Auto Layout", "Prototyping", "Design Documentation", "Notion", "Canva"]
  },
  {
    title: {en: "Collaboration", fa: "همکاری", ar: "التعاون"},
    description: {
      en: "Product-minded communication with developers and stakeholders.",
      fa: "همکاری با تیم توسعه و افراد درگیر در تصمیم‌گیری محصول.",
      ar: "تواصل يركز على المنتج مع المطورين وأصحاب المصلحة."
    },
    skills: ["Developer Handoff", "Cross-functional Collaboration", "Product Thinking", "Agile/Scrum"]
  }
];
