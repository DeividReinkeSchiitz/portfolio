import { ArrowDown, ArrowLeft, ArrowUp, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { getLocalizedPath } from "@/services/i18n/utils";
import type { ProjectLocale, ShowcaseProject } from "../../types";
import styles from "./styles.module.css";

interface CaseStudyProps {
  project: ShowcaseProject;
  locale: ProjectLocale;
  copy: { back: string; caseStudy: string; intro: string; product: string; top: string };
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
        {children}
      </article>
      <footer className={styles.end}>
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
