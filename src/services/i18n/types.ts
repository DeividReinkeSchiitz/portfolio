import type portuguese from "./locales/pt.json";
import type projects from "@/app/[locale]/Projects/locales/pt.json";
import type timeline from "@/app/[locale]/Timeline/locales/pt.json";

export type Locale = "pt" | "en";

export type LocalizedPage = "Home" | "Projects" | "Projects/capela" | "Projects/ielb-plus" | "Projects/int6" | "Timeline" | "Contact";

export type TranslationTree =
  | string
  | TranslationTree[]
  | { [key: string]: TranslationTree };

export type TranslationContent = typeof portuguese & {
  // Domain records are localized by their typed data utilities, outside the UI-key API.
  projects: Omit<typeof projects, "entries">;
  timeline: Omit<typeof timeline, "events">;
};

export interface LocaleRouteProps {
  params: Promise<{ locale: string }>;
}

declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: "translation";
    returnNull: false;
    resources: { translation: TranslationContent };
  }
}
