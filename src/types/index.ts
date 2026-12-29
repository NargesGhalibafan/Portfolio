import type {Locale} from "@/i18n/routing";

export type LocalizedText = Record<Locale, string>;

export interface Profile {
  name: LocalizedText;
  role: LocalizedText;
  tagline: LocalizedText;
  summary: LocalizedText;
  location: LocalizedText;
  languages: LocalizedText;
  image: string;
  resumeUrl: string;
  socials: SocialLink[];
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface Experience {
  company: string;
  location: LocalizedText;
  role: LocalizedText;
  period: LocalizedText;
  highlights: LocalizedText[];
}

export interface SkillGroup {
  title: LocalizedText;
  description: LocalizedText;
  skills: string[];
}

export interface CaseStudy {
  slug: string;
  name: string;
  title: LocalizedText;
  category: LocalizedText;
  summary: LocalizedText;
  context: LocalizedText;
  role: LocalizedText;
  scope: LocalizedText[];
  skills: string[];
  tint: string;
  cover: CaseMedia;
  art?: {backdrop: string; companion?: CaseMedia};
  chapters: CaseChapter[];
}

export interface CaseChapter {
  heading?: LocalizedText;
  comparison?: {before: CaseMedia; after: CaseMedia; mobile?: CaseMedia};
  id: "challenge" | "approach" | "solution" | "business" | "promoters" | "operations" | "identity" | "outcome";
  body?: LocalizedText;
  details?: CaseDetail[];
  media?: CaseMedia[];
  brand?: CaseBrand;
  deliverables?: LocalizedText[];
}

export interface CaseDetail {
  title: "userActivities" | "userFlow" | "uxProcess" | "decisions" | "designSystem" |
    "websiteDesign" | "dashboardDesign" | "responsiveVersions" | "visualIdentity";
  body?: LocalizedText;
  items: LocalizedText[];
  ordered?: boolean;
}

export interface CaseMedia {
  anchor?: string;
  src: string;
  alt: LocalizedText;
  width: number;
  height: number;
  kind: "screen" | "mobile" | "brand" | "print";
  background?: "light" | "dark";
  original?: string;
  download?: string;
}

export interface CaseBrand {
  name: string;
  industry: LocalizedText;
  description: LocalizedText;
  concept: LocalizedText;
  designGoal: LocalizedText;
  colorPalette: string[];
  mark: CaseMedia;
}

export interface Testimonial {
  name: LocalizedText;
  role: LocalizedText;
  quote: LocalizedText;
}
