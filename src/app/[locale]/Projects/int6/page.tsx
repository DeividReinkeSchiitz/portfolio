import { ArrowDown, ArrowLeft, ArrowUp, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPageMetadata } from "@/services/i18n/metadata/utils";
import type { LocaleRouteProps } from "@/services/i18n/types";
import { getLocalizedPath, isLocale } from "@/services/i18n/utils";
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
  const back = getLocalizedPath("Projects#professional", locale);
  const product = project.links.find(({ kind }) => kind === "product");

  return (
    <main className={styles.case} id="int6">
      <div className={styles.breadcrumb}>
        <Link href={back}><ArrowLeft size={18} aria-hidden />{copy.back}</Link>
        <span>{copy.caseStudy}</span>
      </div>
      <article>
        <header className={styles.hero}>
          <div className={styles.intro}>
            <div className={styles.brand}>
              {project.icon && <Image src={project.icon} width={40} height={40} unoptimized alt="" />}
              {copy.brand}
            </div>
            <h1>INT6</h1>
            <p>{copy.intro}</p>
            <strong>{project.role}</strong>
            <a href="#idioma" className="portfolio-pressable portfolio-primary">
              <span className="portfolio-pressable-face portfolio-primary-face">
                {copy.cta}<ArrowDown size={18} aria-hidden />
              </span>
            </a>
          </div>
          <Cover screen={project.images[0]} description={copy.coverAlt} />
        </header>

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
      </article>
      <footer className={styles.end}>
        <Link href={back}><ArrowLeft size={18} aria-hidden />{copy.back}</Link>
        {product && (
          <a href={product.url} target="_blank" rel="noopener noreferrer">
            {copy.product}<ArrowUpRight size={18} aria-hidden />
          </a>
        )}
        <a href="#int6">{copy.top}<ArrowUp size={18} aria-hidden /></a>
      </footer>
    </main>
  );
};

export default Int6;
