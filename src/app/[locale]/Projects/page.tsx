import { notFound } from "next/navigation";
import { getPageMetadata } from "@/services/i18n/metadata/utils";
import type { LocaleRouteProps } from "@/services/i18n/types";
import { isLocale } from "@/services/i18n/utils";
import ProjectCatalog from "./Components/ProjectCatalog";
import { getLocalizedProjects } from "./utils";

export const generateMetadata = async ({ params }: LocaleRouteProps) => {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return getPageMetadata(locale, "Projects");
};

const Projects = async ({ params }: LocaleRouteProps) => {
  // Derived/Memoized
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  // Render
  return <ProjectCatalog projects={getLocalizedProjects(locale)} />;
};

export default Projects;
