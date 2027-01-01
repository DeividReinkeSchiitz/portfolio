import type { ProjectId } from "../types";

interface LearningProjectStack {
  name: string;
  description: string;
  icon: string;
  color: string;
}

interface LearningApplication {
  id: ProjectId;
  name: string;
  tagline: string;
  description: string;
  live?: string;
  github: string;
  icon: string;
  stacks: LearningProjectStack[];
  role: string;
  highlights: string[];
  color: string;
}

export interface LearningWebsiteProject extends LearningApplication {
  image: string;
  live: string;
}

export interface LearningMobileProject extends LearningApplication {
  cover?: string;
  images: string[];
}

export interface LearningOtherProject {
  id: number;
  name: string;
  description: string;
  category: "backend" | "template" | "tool" | "library" | "other";
  image: string;
  icon: string;
  color: string;
  stacks: string[];
  github?: string;
  live?: string;
  details?: {
    fullDescription?: string;
    features?: string[];
    challenges?: string[];
    learnings?: string[];
    links?: { label: string; url: string }[];
  };
}
