import type { ShowcaseProject } from "../../types";

export interface ProjectDetailsProps {
  project: ShowcaseProject;
  onClose: () => void;
}
