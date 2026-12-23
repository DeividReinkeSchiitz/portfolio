import { TimelineEvent, TimelineEventCopy, TypeColors } from "./types";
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

export const getTypeColors = (
  type: "work" | "education" | "project" | "achievement",
): TypeColors => {
  switch (type) {
    case "work":
      return {
        solid: "var(--blue)",
        rgb: "var(--blue-RGB)",
        tailwind: "bg-[var(--blue)]",
        border: "border-[var(--blue)]",
      };
    case "education":
      return {
        solid: "var(--category-purple)",
        rgb: "var(--category-purple-RGB)",
        tailwind: "bg-purple-500",
        border: "border-purple-500",
      };
    case "project":
      return {
        solid: "var(--category-lime)",
        rgb: "var(--category-lime-RGB)",
        tailwind: "bg-green-500",
        border: "border-green-500",
      };
    case "achievement":
      return {
        solid: "var(--category-yellow)",
        rgb: "var(--category-yellow-RGB)",
        tailwind: "bg-yellow-500",
        border: "border-yellow-500",
      };
  }
};

export const hexToRgb = (hex: string): string => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(
        result[3],
        16,
      )}`
    : "255, 255, 255";
};
