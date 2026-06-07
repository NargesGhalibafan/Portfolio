import type {Locale} from "@/i18n/routing";

export type LocalizedText = Record<Locale, string>;

export interface Profile {
  name: string;
  role: LocalizedText;
  tagline: LocalizedText;
  summary: LocalizedText;
  location: LocalizedText;
  email: string;
  phone: string;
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
  title: LocalizedText;
  category: LocalizedText;
  description: LocalizedText;
  overview: LocalizedText;
  problem: LocalizedText;
  role: LocalizedText;
  responsibilities: LocalizedText[];
  userActivities: LocalizedText[];
  userFlow: LocalizedText[];
  uxProcess: LocalizedText[];
  informationArchitecture: LocalizedText;
  designSystem: LocalizedText;
  designSystemItems: LocalizedText[];
  visualIdentity: LocalizedText;
  visualIdentityItems: LocalizedText[];
  websiteDesign: LocalizedText;
  websiteStructure: LocalizedText[];
  dashboardDesign: LocalizedText;
  dashboardSections: LocalizedText[];
  responsiveVersions: LocalizedText[];
  keyUxDecisions: LocalizedText[];
  outcome: LocalizedText;
  outcomeAchievements: LocalizedText[];
  skills: string[];
  images: string[];
  showcaseImages: ShowcaseImage[];
  desktopScreenshots: string[];
  mobileScreenshots: string[];
  logo: string;
  tags: string[];
}

export interface ShowcaseImage {
  src: string;
  alt: LocalizedText;
  width: number;
  height: number;
  device: "macbook" | "iphone";
}

export interface LogoItem {
  image: string;
  brandName: string;
  industry: LocalizedText;
  description: LocalizedText;
  concept: LocalizedText;
  designGoal: LocalizedText;
  colorPalette: string[];
  tags: string[];
}

export interface PrintDesign {
  title: LocalizedText;
  type: LocalizedText;
  image: string;
  description: LocalizedText;
  tags: string[];
}

export interface Testimonial {
  name: string;
  role: LocalizedText;
  quote: LocalizedText;
}

export interface NavigationItem {
  labelKey: string;
  href: string;
}
