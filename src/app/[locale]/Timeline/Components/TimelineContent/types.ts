import type { Locale } from "@/services/i18n/types";
import type { FleyeProject } from "../../fleye";

export interface TimelineContentProps {
  locale: Locale;
  fleyeProjects: FleyeProject[];
}
