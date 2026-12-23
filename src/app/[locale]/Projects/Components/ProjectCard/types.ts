import type { ProjectId, ShowcaseProject } from "../../types";

export interface ProjectCardProps {
  project: ShowcaseProject;
  onOpenDetails: (id: ProjectId) => void;
}
