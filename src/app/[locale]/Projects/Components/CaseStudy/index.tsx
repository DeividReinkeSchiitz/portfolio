import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { TRANSLATION_RESOURCES } from "@/services/i18n/config";
import { getLocalizedPath } from "@/services/i18n/utils";
import type { ProjectLocale, ShowcaseProject } from "../../types";
import styles from "./styles.module.css";

interface CaseStudyProps {
  project: ShowcaseProject;
  locale: ProjectLocale;
  copy: {
    back: string;
    caseStudy: string;
    intro: string;
    invitation: string;
    summary: { problem: string; decision: string; tradeoff: string };
    product: string;
    top: string;
  };
  brand: string;
  action: { href: string; label: string };
  className: string;
  cover: ReactNode;
  children: ReactNode;
  openInNewTab?: boolean;
}

const CaseStudy = ({
  project, locale, copy, brand, action, className, cover, children, openInNewTab,
}: CaseStudyProps) => {
  const back = getLocalizedPath("Projects#professional", locale);
  const labels = TRANSLATION_RESOURCES[locale].translation.projects.study;
  const product = project.links.find(({ kind }) => kind === "product");
  const theme = { "--project-color": project.color } as CSSProperties;

  return (
    <main id={project.id} className={`${styles.study} ${className}`} style={theme}>
      <div className={styles.breadcrumb}>
        <Link href={back}><ArrowLeft size={18} aria-hidden />{copy.back}</Link>
        <span>{copy.caseStudy}</span>
      </div>
      <article>
        <header className={`portfolio-card ${styles.hero}`}>
          <div className={styles.intro}>
            <div className={styles.brand}>
              {project.icon && <Image src={project.icon} width={40} height={40} unoptimized alt="" />}
              {brand}
            </div>
            <h1>{project.card?.title ?? project.name}</h1>
            <p>{copy.intro}</p>
            <strong>{project.role}</strong>
            <a className="portfolio-pressable portfolio-primary" href={action.href}>
              <span className="portfolio-pressable-face portfolio-primary-face">
                {action.label}<ArrowDown size={18} aria-hidden />
              </span>
            </a>
          </div>
          <div className={styles.cover}>{cover}</div>
        </header>
        <dl className={styles.summary}>
          {(["problem", "decision", "tradeoff"] as const).map((key) => (
            <div key={key}>
              <dt>{labels[key]}</dt>
              <dd>{copy.summary[key]}</dd>
            </div>
          ))}
        </dl>
        {children}
      </article>
      <footer className={styles.end}>
        <div className={styles.invitation}>
          <p>{copy.invitation}</p>
          <Link href={getLocalizedPath("Contact", locale)} className="portfolio-pressable portfolio-primary">
            <span className="portfolio-pressable-face portfolio-primary-face inline-flex items-center gap-2 px-5 py-3">
              {labels.contact}<ArrowRight size={18} aria-hidden />
            </span>
          </Link>
        </div>
        <Link href={back}><ArrowLeft size={18} aria-hidden />{copy.back}</Link>
        {product && (
          <a href={product.url} {...(openInNewTab && { target: "_blank", rel: "noopener noreferrer" })}>
            {copy.product}<ArrowUpRight size={18} aria-hidden />
          </a>
        )}
        <a href={`#${project.id}`}>{copy.top}<ArrowUp size={18} aria-hidden /></a>
      </footer>
    </main>
  );
};

export default CaseStudy;
