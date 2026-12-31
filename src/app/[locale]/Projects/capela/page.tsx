import Image from "next/image";
import type { LocaleRouteProps } from "@/services/i18n/types";
import StudyIndex from "../Components/CaseStudy/StudyIndex";
import { getStudyIndex, studyMetadata } from "../studyRoutes";
import { BellArt } from "./Components/Artwork";
import styles from "./styles.module.css";

export const generateMetadata = studyMetadata("capela");

export default async function Capela(props: LocaleRouteProps) {
  const index = await getStudyIndex("capela", props);
  const descriptions = index.project.imageDescriptions ?? {};

  return (
    <StudyIndex
      {...index}
      className={styles.case}
      brand="Minha Biblioteca Católica"
      cover={(
        <div className={styles.phones}>
          {["/projects/capela-novenas.webp", "/projects/capela-prayers.webp"].map((image) => (
            <Image key={image} src={image} alt={descriptions[image]} unoptimized loading="eager" width={720} height={1448} />
          ))}
          <BellArt />
        </div>
      )}
    />
  );
}
