import { BookOpen, BriefcaseBusiness, CodeXml, GraduationCap, Languages } from "lucide-react";
import type { TimelineAnchor } from "../../types";

export const sections = ["professional", "education", "training"] as const;

export const sectionIcons = {
  professional: BriefcaseBusiness,
  education: GraduationCap,
  training: BookOpen,
};

export const markers = {
  fleye: { icon: BriefcaseBusiness, tint: "[--marker:var(--theme-accent)]" },
  brbyte: { icon: BriefcaseBusiness, tint: "[--marker:#90d4e7]" },
  azon: { icon: BriefcaseBusiness, tint: "[--marker:#94d6bb]" },
  ufms: { icon: GraduationCap, tint: "[--marker:#90d4e7]" },
  "ifmt-engineering": { icon: GraduationCap, tint: "[--marker:#ffc558]" },
  "ifmt-technician": { icon: GraduationCap, tint: "[--marker:#94d6bb]" },
  "santander-coders": { icon: CodeXml, tint: "[--marker:light-dark(#ffb09a,#f6a28e)]" },
  influx: { icon: Languages, tint: "[--marker:light-dark(#9ac7f2,#93bce0)]" },
} satisfies Record<TimelineAnchor, { icon: typeof BookOpen; tint: string }>;
