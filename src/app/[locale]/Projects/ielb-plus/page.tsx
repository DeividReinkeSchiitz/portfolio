import type { LocaleRouteProps } from "@/services/i18n/types";
import StudyIndex from "../Components/CaseStudy/StudyIndex";
import { getStudyIndex, studyMetadata } from "../studyRoutes";
import Cover from "./Components/Cover";
import styles from "./styles.module.css";

export const generateMetadata = studyMetadata("ielb-plus");

export default async function IelbPlus(props: LocaleRouteProps) {
  const index = await getStudyIndex("ielb-plus", props);
  const { service, opening } = index.copy.documents.preview;

  return (
    <StudyIndex
      {...index}
      className={styles.case}
      brand="Igreja Evangélica Luterana do Brasil"
      openInNewTab
      cover={<Cover project={index.project} service={service} opening={opening} />}
    />
  );
}
