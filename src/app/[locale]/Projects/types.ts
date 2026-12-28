import type english from "./locales/en.json";
import type { Locale, LocalizedPage } from "@/services/i18n/types";

export type ProjectLocale = Locale;
export type ProjectId = string;
export type ProjectClassification = "professional" | "learning";
export type ProjectLinkKind = keyof typeof english.actions;

export interface ProjectLink {
  kind: ProjectLinkKind;
  url: string;
  isRestricted?: boolean;
}

export interface ProjectTechnology {
  name: string;
  icon?: string;
  color?: string;
  description?: string;
}

export interface ProjectImageCrop {
  sourceWidth: number;
  sourceHeight: number;
  left: number;
  top: number;
  width: number;
  height: number;
  topRadius: number;
}

export interface ProjectMetadata {
  id: ProjectId;
  caseStudy?: LocalizedPage;
  classification: ProjectClassification;
  cover?: string;
  coverCrop?: Pick<ProjectImageCrop, "sourceWidth" | "sourceHeight" | "left" | "top" | "width">;
  images: string[];
  imageCrops?: Readonly<Record<string, ProjectImageCrop>>;
  icon?: string;
  color?: string;
  technologies: ProjectTechnology[];
  links: ProjectLink[];
}

export interface ProjectCopy {
  name: string;
  card?: {
    title?: string;
    subtitle: string;
    coverAlt: string;
  };
  tagline: string;
  description: string;
  role: string;
  imageDescriptions?: Readonly<Record<string, string>>;
  context: string;
  fullDescription: string;
  highlights: string[];
  features: string[];
  challenges: string[];
  learnings: string[];
  stackDescriptions: string[];
}

export interface ShowcaseProject extends ProjectMetadata, ProjectCopy {}

export interface ProjectCatalogSource {
  metadata: readonly ProjectMetadata[];
  copy: Record<ProjectLocale, Readonly<Record<ProjectId, ProjectCopy | undefined>>>;
}
