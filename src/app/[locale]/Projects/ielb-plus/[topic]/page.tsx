import CaseStudy from "../../Components/CaseStudy";
import { getTopicPage, getTopicParams, topicMetadata, type TopicRouteProps } from "../../studyRoutes";
import Architecture from "../Components/Architecture";
import BatchLookups from "../Components/BatchLookups";
import Documents from "../Components/Documents";
import ImportRecovery from "../Components/ImportRecovery";
import Pagination from "../Components/Pagination";
import PlanParticipation from "../Components/PlanParticipation";
import ReadingSequence from "../Components/ReadingSequence";
import styles from "../styles.module.css";

export const dynamicParams = false;
export const generateStaticParams = () => getTopicParams("ielb-plus");
export const generateMetadata = topicMetadata("ielb-plus");

export default async function IelbPlusTopic(props: TopicRouteProps) {
  const page = await getTopicPage("ielb-plus", props);
  const { copy, current, locale } = page;
  const { documents, architecture, pagination, batches, plans } = copy;

  return (
    <CaseStudy {...page} className={`${styles.case} ${styles.chapter}`}>
      {current.slug === "documentos" && (
        <>
          <p>{documents.lead}</p>
          <Documents copy={documents.preview} />
          <p>{documents.rule}</p>
        </>
      )}
      {current.slug === "arquitetura" && (
        <>
          <p>{architecture.lead}</p>
          <Architecture copy={architecture.diagram} />
          <div className={styles.notes}>
            <div>
              <h2>{architecture.isolationTitle}</h2>
              <p>{architecture.isolation}</p>
            </div>
            <div>
              <h2>{architecture.waitTitle}</h2>
              <p>{architecture.wait}</p>
            </div>
          </div>
        </>
      )}
      {current.slug === "paginacao" && (
        <>
          <p>{pagination.lead}</p>
          <Pagination copy={pagination.lab} />
          <h2>{pagination.measureTitle}</h2>
          <p>{pagination.measure}</p>
          <p>{pagination.check}</p>
        </>
      )}
      {current.slug === "lotes" && (
        <>
          <p>{batches.lead}</p>
          <BatchLookups copy={batches.lookups} locale={locale} />
          <div className={styles.notes}>
            <div>
              <h2>{batches.readTitle}</h2>
              <p>{batches.read}</p>
            </div>
            <div>
              <h2>{batches.writeTitle}</h2>
              <p>{batches.write}</p>
            </div>
          </div>
          <h2 id="retomada" className={styles.subheading}>{batches.resumeTitle}</h2>
          <p>{batches.resume}</p>
          <ImportRecovery copy={batches.recovery} />
          <p>{batches.result}</p>
        </>
      )}
      {current.slug === "planos" && (
        <>
          <p>{plans.lead}</p>
          <PlanParticipation copy={plans.participation} />
          <div className={styles.notes}>
            <div>
              <h2>{plans.uniqueTitle}</h2>
              <p>{plans.unique}</p>
            </div>
            <div>
              <h2>{plans.countTitle}</h2>
              <p>{plans.count}</p>
            </div>
          </div>
          <h2 id="continuar" className={styles.subheading}>{plans.resumeTitle}</h2>
          <p>{plans.resume}</p>
          <ReadingSequence copy={plans.sequence} />
          <p>{plans.completion}</p>
        </>
      )}
    </CaseStudy>
  );
}
