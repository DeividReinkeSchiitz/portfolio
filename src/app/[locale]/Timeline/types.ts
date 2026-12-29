export interface TimelineEvent {
  id: number;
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

export interface TimelineCardProps {
  event: TimelineEvent;
  onOpenDetails?: (event: TimelineEvent) => void;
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

export interface TypeColors {
  solid: string;
  rgb: string;
  tailwind: string;
  border: string;
}
