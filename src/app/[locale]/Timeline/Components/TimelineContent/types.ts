import type { Locale } from "@/services/i18n/types";
import type { TimelineProjects } from "../../projects";

export interface TimelineContentProps extends TimelineProjects {
  locale: Locale;
}
