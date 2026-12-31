import { ArrowLeft, ArrowRight, ArrowUp, LayoutList } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { TRANSLATION_RESOURCES } from "@/services/i18n/config";
import { getLocalizedPath } from "@/services/i18n/utils";
import type { StudyTopic } from "../../studies";
import type { ProjectLocale, ShowcaseProject } from "../../types";
import styles from "./styles.module.css";

interface CaseStudyProps {
  project: ShowcaseProject;
  path: string;
  locale: ProjectLocale;
  topics: StudyTopic[];
  current: StudyTopic;
  className: string;
  children: ReactNode;
}

const CaseStudy = ({ project, path, locale, topics, current, className, children }: CaseStudyProps) => {
  const labels = TRANSLATION_RESOURCES[locale].translation.projects.study;
  const index = getLocalizedPath(path, locale);
  const theme = { "--project-color": project.color } as CSSProperties;
  const position = topics.indexOf(current);
  const previous = topics[position - 1];
  const next = topics[position + 1];
  const { summary } = current;

  return (
    <main id={current.slug} className={`${styles.study} ${styles.reader}`} style={theme}>
      <div className={styles.breadcrumb}>
        <Link href={index}>
          <ArrowLeft size={18} aria-hidden />
          {project.icon && <Image src={project.icon} width={28} height={28} unoptimized alt="" />}
          {project.card?.title ?? project.name} · {labels.index}
        </Link>
        <span>{String(position + 1).padStart(2, "0")} / {String(topics.length).padStart(2, "0")}</span>
      </div>
      <article className={className}>
        <h1 className={styles.title}>{current.title}</h1>
        {children}
        {summary && (
          <dl className={styles.summary}>
            {(["problem", "decision", "tradeoff"] as const).map((key) => (
              <div key={key}>
                <dt>{labels[key]}</dt>
                <dd>{summary[key]}</dd>
              </div>
            ))}
          </dl>
        )}
      </article>

      <nav className={styles.pager} aria-label={labels.index}>
        {previous && (
          <Link href={`${index}/${previous.slug}`} rel="prev">
            <span><ArrowLeft size={17} aria-hidden />{labels.previous}</span>
            {previous.nav}
          </Link>
        )}
        {next && (
          <Link href={`${index}/${next.slug}`} rel="next">
            <span>{labels.next}<ArrowRight size={17} aria-hidden /></span>
            {next.nav}
          </Link>
        )}
      </nav>
      <footer className={styles.end}>
        <Link href={index}><LayoutList size={18} aria-hidden />{labels.index}</Link>
        <Link href={getLocalizedPath("Contact", locale)}>{labels.contact}<ArrowRight size={18} aria-hidden /></Link>
        <a href={`#${current.slug}`} title={labels.top}>
          <span className="sr-only sm:not-sr-only">{labels.top}</span><ArrowUp size={18} aria-hidden />
        </a>
      </footer>
    </main>
  );
};

export default CaseStudy;
