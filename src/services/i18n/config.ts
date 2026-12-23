import portuguese from "./locales/pt.json";
import english from "./locales/en.json";
import portugueseProjects from "@/app/[locale]/Projects/locales/pt.json";
import englishProjects from "@/app/[locale]/Projects/locales/en.json";
import portugueseTimeline from "@/app/[locale]/Timeline/locales/pt.json";
import englishTimeline from "@/app/[locale]/Timeline/locales/en.json";
import type { Locale, TranslationContent } from "./types";

export const TRANSLATION_RESOURCES = {
  pt: {
    translation: {
      ...portuguese,
      projects: portugueseProjects,
      timeline: portugueseTimeline,
    },
  },
  en: {
    translation: {
      ...english,
      projects: englishProjects,
      timeline: englishTimeline,
    },
  },
} satisfies Record<Locale, { translation: TranslationContent }>;
