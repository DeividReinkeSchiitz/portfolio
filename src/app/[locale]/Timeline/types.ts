import type pt from "./locales/pt.json";

export type TimelineAnchor = keyof typeof pt.page.entries;

export interface TimelineEvent {
  id: number;
  anchor: TimelineAnchor;
  section: "professional" | "education" | "training";
  year: string;
  title: string;
  company: string;
  description: string;
  type: "work" | "education" | "project" | "achievement";
  technologies?: string[];
  location?: string;
  image?: string;
  details?: {
    fullDescription?: string;
    responsibilities?: string[];
    achievements?: string[];
    links?: {
      label: string;
      url: string;
      linkType?: "internal" | "external";
    }[];
  };
}

export interface TimelineEventCopy {
  year: string;
  title: string;
  company: string;
  description: string;
  location?: string;
  details?: {
    fullDescription?: string;
    responsibilities?: string[];
    achievements?: string[];
    linkLabels?: string[];
  };
}
