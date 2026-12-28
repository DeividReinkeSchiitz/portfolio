import { notFound } from "next/navigation";
import { getPageMetadata } from "@/services/i18n/metadata/utils";
import type { LocaleRouteProps } from "@/services/i18n/types";
import { isLocale } from "@/services/i18n/utils";
import TimelineContent from "./Components/TimelineContent";
import { getFleyeProjects } from "./fleye";

export const generateMetadata = async ({ params }: LocaleRouteProps) => {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return getPageMetadata(locale, "Timeline");
};

const Timeline = async ({ params }: LocaleRouteProps) => {
  // Derived/Memoized
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  // Render
  return <TimelineContent locale={locale} fleyeProjects={getFleyeProjects(locale)} />;
};

export default Timeline;
