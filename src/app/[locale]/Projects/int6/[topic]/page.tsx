import CaseStudy from "../../Components/CaseStudy";
import { getTopicPage, getTopicParams, topicMetadata, type TopicRouteProps } from "../../studyRoutes";
import Execution from "../Components/Execution";
import LanguageFlow from "../Components/LanguageFlow";
import styles from "../styles.module.css";

export const dynamicParams = false;
export const generateStaticParams = () => getTopicParams("int6");
export const generateMetadata = topicMetadata("int6");

export default async function Int6Topic(props: TopicRouteProps) {
  const page = await getTopicPage("int6", props);
  const { copy, current } = page;

  return (
    <CaseStudy {...page} className={`${styles.case} ${styles.chapter}`}>
      {current.slug === "idioma" && (
        <>
          <p>{copy.lead}</p>
          <p>{copy.scope}</p>
          <LanguageFlow copy={copy.diagram} />
          <h2>{copy.persistenceTitle}</h2>
          <p>{copy.persistence}</p>
        </>
      )}
      {current.slug === "concorrencia" && (
        <>
          <p>{copy.raceLead}</p>
          <Execution copy={copy.race} />
          <div className={styles.notes}>
            <div>
              <h2>{copy.executionTitle}</h2>
              <p>{copy.execution}</p>
            </div>
            <div>
              <h2>{copy.proofTitle}</h2>
              <p>{copy.proof}</p>
            </div>
          </div>
        </>
      )}
    </CaseStudy>
  );
}
