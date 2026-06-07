import type {SkillGroup} from "@/types";

export const skillGroups: SkillGroup[] = [
  {
    title: {en: "Product & UX", fa: "محصول و UX", ar: "المنتج وتجربة المستخدم"},
    description: {
      en: "Structured discovery and product thinking for clear, usable flows.",
      fa: "کشف نیاز و تفکر محصول برای ساخت جریان‌های روشن و کاربردی.",
      ar: "اكتشاف منظم وتفكير منتجي لبناء تدفقات واضحة وقابلة للاستخدام."
    },
    skills: ["User Flows", "Information Architecture", "Wireframing", "Usability Principles", "UX Research", "Responsive Design"]
  },
  {
    title: {en: "UI & Visual Design", fa: "UI و طراحی بصری", ar: "واجهة المستخدم والتصميم البصري"},
    description: {
      en: "High-fidelity interfaces shaped by hierarchy, systems, and detail.",
      fa: "رابط‌های دقیق با تکیه بر سلسله‌مراتب، سیستم طراحی و جزئیات.",
      ar: "واجهات عالية الدقة مبنية على الهرمية والأنظمة والتفاصيل."
    },
    skills: ["Dashboard Design", "Design Systems", "Component-Based Design", "Typography", "Visual Hierarchy", "Mobile & Web Interface Design"]
  },
  {
    title: {en: "Tools & Workflow", fa: "ابزارها و گردش کار", ar: "الأدوات وسير العمل"},
    description: {
      en: "Practical design operations from ideation to delivery.",
      fa: "فرآیند طراحی کاربردی از ایده‌پردازی تا تحویل.",
      ar: "عمليات تصميم عملية من الفكرة حتى التسليم."
    },
    skills: ["Figma", "FigJam", "Auto Layout", "Prototyping", "Design Documentation", "Notion", "Canva"]
  },
  {
    title: {en: "Collaboration", fa: "همکاری", ar: "التعاون"},
    description: {
      en: "Product-minded communication with developers and stakeholders.",
      fa: "ارتباط محصول‌محور با توسعه‌دهندگان و ذی‌نفعان.",
      ar: "تواصل يركز على المنتج مع المطورين وأصحاب المصلحة."
    },
    skills: ["Developer Handoff", "Cross-functional Collaboration", "Product Thinking", "Agile/Scrum"]
  }
];
