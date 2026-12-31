import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { TRANSLATION_RESOURCES } from "@/services/i18n/config";
import { getLocalizedPath } from "@/services/i18n/utils";
import type { StudyTopic } from "../../studies";
import type { ProjectLocale, ShowcaseProject } from "../../types";
import LegacyFragment from "./LegacyFragment";
import styles from "./styles.module.css";

interface StudyIndexProps {
  project: ShowcaseProject;
  path: string;
  locale: ProjectLocale;
  copy: { intro: string; invitation: string; product: string };
  topics: StudyTopic[];
  brand: string;
  className: string;
  cover: ReactNode;
  openInNewTab?: boolean;
}

export default function StudyIndex({
  project, path, locale, copy, topics, brand, className, cover, openInNewTab,
}: StudyIndexProps) {
  const index = getLocalizedPath(path, locale);
  const labels = TRANSLATION_RESOURCES[locale].translation.projects.study;
  const product = project.links.find(({ kind }) => kind === "product");
  const theme = { "--project-color": project.color } as CSSProperties;

  return (
    <main id={project.id} className={`${styles.study} ${className}`} style={theme}>
      <LegacyFragment index={index} topics={topics.map(({ slug, anchors }) => ({ slug, anchors }))} />
      <div className={styles.breadcrumb}>
        <Link href={getLocalizedPath("Projects#professional", locale)}>
          <ArrowLeft size={18} aria-hidden />{labels.back}
        </Link>
        {product && (
          <a href={product.url} {...(openInNewTab && { target: "_blank", rel: "noopener noreferrer" })}>
            {copy.product}<ArrowUpRight size={18} aria-hidden />
          </a>
        )}
      </div>
      <div className={styles.overview}>
        <header className={`portfolio-card ${styles.hero}`}>
          <div className={styles.cover}>{cover}</div>
          <div className={styles.brand}>
            <h1>
              {project.icon && <Image src={project.icon} width={42} height={42} unoptimized alt="" />}
              {project.card?.title ?? project.name}
            </h1>
            <p>{brand}</p>
          </div>
          <div className={styles.intro}>
            <p>{copy.intro}</p>
            <strong>{project.role}</strong>
          </div>
        </header>
        <div>
          <nav aria-labelledby="studies" className={styles.topics}>
            <h2 id="studies">{labels.index}</h2>
            <ol>
              {topics.map(({ slug, nav, description }, position) => (
                <li key={slug}>
                  <Link href={`${index}/${slug}`} prefetch={false}>
                    <span aria-hidden>{String(position + 1).padStart(2, "0")}</span>
                    <div>
                      <strong>{nav}</strong>
                      <p>{description}</p>
                    </div>
                    <ArrowRight size={22} aria-hidden />
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
          <footer className={styles.invitation}>
            <p>{copy.invitation}</p>
            <Link href={getLocalizedPath("Contact", locale)} className="portfolio-pressable portfolio-primary">
              <span className="portfolio-pressable-face portfolio-primary-face inline-flex items-center gap-2 px-5 py-3">
                {labels.contact}<ArrowRight size={18} aria-hidden />
              </span>
            </Link>
          </footer>
        </div>
      </div>
    </main>
  );
}
