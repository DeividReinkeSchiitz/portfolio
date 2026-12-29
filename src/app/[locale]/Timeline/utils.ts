import { TimelineEvent, TimelineEventCopy } from "./types";
import type { Locale } from "@/services/i18n/types";
import { getLocalizedPath } from "@/services/i18n/utils";
import { timelineData } from "./constants";
import en from "./locales/en.json";
import pt from "./locales/pt.json";

export const getTimelineTechnologyLabel = (
  technology: string,
  locale: Locale,
): string => {
  const labels: Record<string, string> = { pt, en }[locale].technologyLabels;
  return labels[technology] ?? technology;
};

export const getLocalizedTimelineEvents = (locale: Locale): TimelineEvent[] => {
  const eventCopies: Record<string, TimelineEventCopy> = { pt, en }[locale].events;

  return timelineData.map((event) => {
    const { details: detailCopy, ...copy } = eventCopies[event.id];
    const localizedEvent: TimelineEvent = {
      ...event,
      ...copy,
      details: undefined,
    };

    if (!event.details || !detailCopy) return localizedEvent;

    localizedEvent.details = {
      fullDescription: detailCopy.fullDescription,
      responsibilities: detailCopy.responsibilities,
      achievements: detailCopy.achievements,
      links: event.details.links?.map((link, index) => ({
        ...link,
        label: detailCopy.linkLabels?.[index] ?? link.label,
        url:
          link.linkType === "internal"
            ? getLocalizedPath(link.url, locale)
            : link.url,
      })),
    };

    return localizedEvent;
  });
};
