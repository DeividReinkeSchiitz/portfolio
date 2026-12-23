import type { ReactNode } from "react";
import type { Locale } from "@/services/i18n/types";

export interface I18nProviderProps {
  children: ReactNode;
  locale: Locale;
}
