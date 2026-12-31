import { notFound } from "next/navigation";
import { DEFAULT_LOCALE } from "@/services/i18n/constants";
import { getPageMetadata } from "@/services/i18n/metadata/utils";
import type { LocaleRouteProps } from "@/services/i18n/types";
import { isLocale } from "@/services/i18n/utils";
import { getStudyCatalog, type StudyProject } from "./studies";
import { getLocalizedProjects } from "./utils";

export interface TopicRouteProps {
  params: Promise<{ locale: string; topic: string }>;
}

export const getTopicParams = (id: StudyProject) =>
  getStudyCatalog(DEFAULT_LOCALE)[id].topics.map(({ slug }) => ({ topic: slug }));

export async function getStudyIndex<Id extends StudyProject>(id: Id, { params }: LocaleRouteProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const project = getLocalizedProjects(locale).find((entry) => entry.id === id);
  if (!project?.caseStudy) notFound();

  const catalog = getStudyCatalog(locale)[id];
  return { ...catalog, locale, project, path: project.caseStudy };
}

export async function getTopicPage<Id extends StudyProject>(id: Id, props: TopicRouteProps) {
  const index = await getStudyIndex(id, props);
  const { topic } = await props.params;
  const current = index.topics.find(({ slug }) => slug === topic);
  if (!current) notFound();
  return { ...index, current };
}

export const studyMetadata = (id: StudyProject) => async (props: LocaleRouteProps) => {
  const { locale, path } = await getStudyIndex(id, props);
  return getPageMetadata(locale, path);
};

export const topicMetadata = (id: StudyProject) => async (props: TopicRouteProps) => {
  const { locale, path, current } = await getTopicPage(id, props);
  return getPageMetadata(locale, path, current);
};
