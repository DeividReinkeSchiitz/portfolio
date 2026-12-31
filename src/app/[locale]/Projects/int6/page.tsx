import type { LocaleRouteProps } from "@/services/i18n/types";
import StudyIndex from "../Components/CaseStudy/StudyIndex";
import { getStudyIndex, studyMetadata } from "../studyRoutes";
import Cover from "./Components/Cover";
import styles from "./styles.module.css";

export const generateMetadata = studyMetadata("int6");

export default async function Int6(props: LocaleRouteProps) {
  const index = await getStudyIndex("int6", props);

  return (
    <StudyIndex
      {...index}
      className={styles.case}
      brand={index.copy.brand}
      openInNewTab
      cover={<Cover screen={index.project.images[0]} description={index.copy.coverAlt} />}
    />
  );
}
