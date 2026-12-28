import { notFound } from "next/navigation";
import { getPageMetadata } from "@/services/i18n/metadata/utils";
import type { LocaleRouteProps } from "@/services/i18n/types";
import { isLocale } from "@/services/i18n/utils";
import CaseStudy from "../Components/CaseStudy";
import { getLocalizedProjects } from "../utils";
import Cover from "./Components/Cover";
import Execution from "./Components/Execution";
import LanguageFlow from "./Components/LanguageFlow";
import english from "./locales/en.json";
import portuguese from "./locales/pt.json";
import styles from "./styles.module.css";

export const generateMetadata = async ({ params }: LocaleRouteProps) => {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return getPageMetadata(locale, "Projects/int6");
};

const Int6 = async ({ params }: LocaleRouteProps) => {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const project = getLocalizedProjects(locale).find(({ id }) => id === "int6");
  if (!project) notFound();
  const copy = locale === "pt" ? portuguese : english;

  return (
    <CaseStudy
      className={styles.case}
      project={project}
      locale={locale}
      copy={copy}
      brand={copy.brand}
      action={{ href: "#idioma", label: copy.cta }}
      openInNewTab
      cover={<Cover screen={project.images[0]} description={copy.coverAlt} />}
    >
      <section className={styles.chapter} id="idioma">
        <h2><span>01</span>{copy.title}</h2>
        <p>{copy.lead}</p>
        <p>{copy.scope}</p>
        <LanguageFlow copy={copy.diagram} />
        <div className={styles.notes}>
          <div>
            <h3>{copy.persistenceTitle}</h3>
            <p>{copy.persistence}</p>
          </div>
          <div>
            <h3>{copy.executionTitle}</h3>
            <p>{copy.execution}</p>
          </div>
        </div>
        <h3 id="concorrencia" className={styles.subheading}>{copy.raceTitle}</h3>
        <p>{copy.raceLead}</p>
        <Execution copy={copy.race} />
        <h3>{copy.proofTitle}</h3>
        <p>{copy.proof}</p>
      </section>
    </CaseStudy>
  );
};

export default Int6;
