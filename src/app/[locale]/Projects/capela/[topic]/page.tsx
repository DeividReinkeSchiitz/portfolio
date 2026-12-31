import { Archive, ArrowDown, ArrowRight, ArrowUpRight, Bell, BellOff, CalendarClock, Check, FilePenLine } from "lucide-react";
import Link from "next/link";
import { getLocalizedPath } from "@/services/i18n/utils";
import CaseStudy from "../../Components/CaseStudy";
import ProjectImage from "../../Components/ProjectImage";
import { getTopicPage, getTopicParams, topicMetadata, type TopicRouteProps } from "../../studyRoutes";
import Architecture from "../Components/Architecture";
import { Dismissal, Liturgy, Notifications, PagePreview, ScheduledUpdate } from "../Components/Diagrams";
import { CalendarArt } from "../Components/Artwork";
import { FLEYE_NOTIFICATIONS, FLEYE_STORY, MOBILE_RESULTS } from "../constants";
import styles from "../styles.module.css";

export const dynamicParams = false;
export const generateStaticParams = () => getTopicParams("capela");
export const generateMetadata = topicMetadata("capela");

export default async function CapelaTopic(props: TopicRouteProps) {
  const page = await getTopicPage("capela", props);
  const { copy, project, current, locale } = page;
  const { performance, architecture, pages, plan } = copy;
  const { publication } = architecture;
  const descriptions = project.imageDescriptions ?? {};
  const appStore = project.links.find(({ kind }) => kind === "appStore");
  const lifePlan = "/projects/capela-life-plan.webp";

  return (
    <CaseStudy {...page} className={`${styles.case} ${styles.chapter}`}>
      {current.slug === "performance" && (
        <>
          <p className={styles.lead}>{performance.lead}</p>
          <dl className={styles.metrics}>
            {MOBILE_RESULTS.map(({ metric, reduction }) => (
              <div key={metric}>
                <dt>{performance.metrics[metric]}</dt>
                <dd>−{reduction}%</dd>
              </div>
            ))}
          </dl>
          <p className={styles.note}>{performance.scope}</p>
          <div className={styles.prose}>
            <h2>{performance.scrollTitle}</h2>
            <p>{performance.scroll}</p>
          </div>
          <div className={styles.prose}>
            <h2>{performance.liturgyTitle}</h2>
            <p>{performance.liturgy}</p>
          </div>
          <Liturgy copy={performance.query} alt={descriptions["/projects/capela-liturgy.webp"]} />
          <div className={styles.split}>
            <div className={styles.prose}>
              <h2>{performance.toastTitle}</h2>
              <p>{performance.toast}</p>
              <p>{performance.dismiss.result}</p>
            </div>
            <Dismissal copy={performance.dismiss} />
          </div>
          {appStore && <a className={styles.source} href={appStore.url}>{performance.release}<ArrowUpRight aria-hidden /></a>}
        </>
      )}
      {current.slug === "arquitetura" && (
        <>
          <div className={styles.architectureIntro}>
            <div>
              <p className={styles.lead}>{architecture.intro}</p>
              <a href="#scheduled-update" className={styles.publicationLink}>
                {publication.link}<ArrowDown size={16} aria-hidden />
              </a>
            </div>
            <aside className={styles.volume}>
              <strong>{plan.over} <span>{plan.volume}</span></strong>
              <p>{plan.scale}</p>
              <a href={FLEYE_NOTIFICATIONS}>{plan.source}<ArrowUpRight size={16} aria-hidden /></a>
            </aside>
          </div>
          <Architecture copy={architecture.map} />
          <div className={styles.decisions}>
            <div className={styles.prose}>
              <h2>{architecture.handoffTitle}</h2>
              <p>{architecture.handoff}</p>
            </div>
            <div className={styles.prose}>
              <h2>{architecture.capacityTitle}</h2>
              <p>{architecture.capacity}</p>
            </div>
          </div>
          <div id="scheduled-update" className={styles.publication}>
            <div className={styles.prose}>
              <h2>{publication.title}</h2>
              <p>{publication.example}</p>
              <p>{publication.answer}</p>
            </div>
            <ScheduledUpdate copy={publication.flow} />
            <p className={styles.resolution}>{publication.conflict}</p>
          </div>
        </>
      )}
      {current.slug === "plano" && (
        <>
          <p className={styles.lead}>{plan.lead}</p>
          <div className={styles.series}>
            <div className={styles.planImage}>
              <CalendarArt />
              <ProjectImage src={lifePlan} crop={project.imageCrops?.[lifePlan]} sizes="290px" alt={descriptions[lifePlan]} />
            </div>
            <div className={styles.prose}>
              <h2>{plan.seriesTitle}</h2>
              <p>{plan.series}</p>
              <p>{plan.rule}</p>
              <ol className={styles.days}>
                <li>{plan.past}<Check aria-hidden /><b>{plan.done}</b></li>
                <li>{plan.today}<BellOff aria-hidden /><b>{plan.silent}</b></li>
                <li>{plan.next}<Bell aria-hidden /><b>{plan.reminder}</b></li>
              </ol>
            </div>
          </div>
          <div className={styles.prose}>
            <h2>{plan.orderTitle}</h2>
            <p>{plan.order}</p>
          </div>
          <Notifications copy={plan.queue} />
          <p className={styles.resolution}>{plan.resolution}</p>
        </>
      )}
      {current.slug === "paginas" && (
        <>
          <p className={styles.lead}>{pages.lead}</p>
          <p className={styles.context}>{copy.role}</p>
          <div className={styles.prose}>
            <h2>{pages.gridTitle}</h2>
            <p>{pages.grid}</p>
          </div>
          <PagePreview copy={pages.preview} />
          <h2 className={styles.publish}>{pages.publish}</h2>
          <ol className={styles.steps}>
            {pages.steps.map(({ title, detail, link }, index) => {
              const Icon = [FilePenLine, Archive, CalendarClock][index];
              return (
                <li key={title}>
                  <Icon size={30} aria-hidden />
                  <h3>{title}</h3>
                  <p>{detail}</p>
                  {link && (
                    <Link href={getLocalizedPath(`${page.path}/arquitetura#scheduled-update`, locale)} className={styles.publicationLink}>
                      {link}<ArrowRight size={16} aria-hidden />
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
          <a className={styles.source} href={FLEYE_STORY}>{pages.source}<ArrowUpRight aria-hidden /></a>
        </>
      )}
    </CaseStudy>
  );
}
