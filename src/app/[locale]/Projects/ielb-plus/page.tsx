import { ArrowDown, ArrowLeft, ArrowUp, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPageMetadata } from "@/services/i18n/metadata/utils";
import type { LocaleRouteProps } from "@/services/i18n/types";
import { getLocalizedPath, isLocale } from "@/services/i18n/utils";
import { getLocalizedProjects } from "../utils";
import Architecture from "./Components/Architecture";
import BatchLookups from "./Components/BatchLookups";
import Cover from "./Components/Cover";
import Documents from "./Components/Documents";
import ImportRecovery from "./Components/ImportRecovery";
import Pagination from "./Components/Pagination";
import PlanParticipation from "./Components/PlanParticipation";
import ReadingSequence from "./Components/ReadingSequence";
import english from "./locales/en.json";
import portuguese from "./locales/pt.json";
import styles from "./styles.module.css";

export const generateMetadata = async ({ params }: LocaleRouteProps) => {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return getPageMetadata(locale, "Projects/ielb-plus");
};

const IelbPlus = async ({ params }: LocaleRouteProps) => {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const project = getLocalizedProjects(locale).find(({ id }) => id === "ielb-plus");
  if (!project) notFound();

  const copy = locale === "pt" ? portuguese : english;
  const { documents, architecture, pagination, batches, plans } = copy;
  const back = getLocalizedPath("Projects#professional", locale);
  const story = project.links.find(({ kind }) => kind === "product");
  const chapters = [
    { id: "documentos", label: documents.nav },
    { id: "arquitetura", label: architecture.nav },
    { id: "paginacao", label: pagination.nav },
    { id: "lotes", label: batches.nav },
    { id: "planos", label: plans.title },
  ];

  return (
    <main className={styles.case} id="ielb-plus">
      <div className={styles.breadcrumb}>
        <Link href={back}><ArrowLeft size={18} aria-hidden />{copy.back}</Link>
        <span>{copy.caseStudy}</span>
      </div>
      <article>
        <header className={styles.hero}>
          <div className={styles.intro}>
            <div className={styles.brand}>
              {project.icon && <Image src={project.icon} width={40} height={40} unoptimized alt="" />}
              Igreja Evangélica Luterana do Brasil
            </div>
            <h1>{project.name}</h1>
            <p>{copy.intro}</p>
            <strong>{project.role}</strong>
            <a href="#arquitetura" className="portfolio-pressable">
              <span className="portfolio-pressable-face flex min-h-11 items-center justify-center gap-2">
                {architecture.cta}<ArrowDown size={18} aria-hidden />
              </span>
            </a>
          </div>
          <Cover service={documents.preview.service} opening={documents.preview.opening} />
        </header>
        <nav aria-label={copy.chapters} className={styles.toc}>
          {chapters.map(({ id, label }, index) => (
            <a href={`#${id}`} key={id}>
              <span>0{index + 1}</span>{label}<ArrowDown size={18} aria-hidden />
            </a>
          ))}
        </nav>

        <section className={styles.chapter} id="documentos">
          <h2><span>01</span>{documents.title}</h2>
          <p>{documents.lead}</p>
          <Documents copy={documents.preview} />
          <p>{documents.rule}</p>
        </section>

        <section className={styles.chapter} id="arquitetura">
          <h2><span>02</span>{architecture.title}</h2>
          <p>{architecture.lead}</p>
          <Architecture copy={architecture.diagram} />
          <div className={styles.notes}>
            <div>
              <h3>{architecture.isolationTitle}</h3>
              <p>{architecture.isolation}</p>
            </div>
            <div>
              <h3>{architecture.waitTitle}</h3>
              <p>{architecture.wait}</p>
            </div>
          </div>
        </section>

        <section className={styles.chapter} id="paginacao">
          <h2><span>03</span>{pagination.title}</h2>
          <p>{pagination.lead}</p>
          <Pagination copy={pagination.lab} />
          <h3>{pagination.measureTitle}</h3>
          <p>{pagination.measure}</p>
          <p>{pagination.check}</p>
        </section>

        <section className={styles.chapter} id="lotes">
          <h2><span>04</span>{batches.title}</h2>
          <p>{batches.lead}</p>
          <BatchLookups copy={batches.lookups} locale={locale} />
          <div className={styles.notes}>
            <div>
              <h3>{batches.readTitle}</h3>
              <p>{batches.read}</p>
            </div>
            <div>
              <h3>{batches.writeTitle}</h3>
              <p>{batches.write}</p>
            </div>
          </div>
          <h3 id="retomada" className={styles.subheading}>{batches.resumeTitle}</h3>
          <p>{batches.resume}</p>
          <ImportRecovery copy={batches.recovery} />
          <p>{batches.result}</p>
        </section>

        <section className={styles.chapter} id="planos">
          <h2><span>05</span>{plans.title}</h2>
          <p>{plans.lead}</p>
          <PlanParticipation copy={plans.participation} />
          <div className={styles.notes}>
            <div>
              <h3>{plans.uniqueTitle}</h3>
              <p>{plans.unique}</p>
            </div>
            <div>
              <h3>{plans.countTitle}</h3>
              <p>{plans.count}</p>
            </div>
          </div>
          <h3 id="continuar" className={styles.subheading}>{plans.resumeTitle}</h3>
          <p>{plans.resume}</p>
          <ReadingSequence copy={plans.sequence} />
          <p>{plans.completion}</p>
        </section>
      </article>
      <footer className={styles.end}>
        <Link href={back}><ArrowLeft size={18} aria-hidden />{copy.back}</Link>
        {story && (
          <a href={story.url} target="_blank" rel="noopener noreferrer">
            {copy.product}<ArrowUpRight size={18} aria-hidden />
          </a>
        )}
        <a href="#ielb-plus">{copy.top}<ArrowUp size={18} aria-hidden /></a>
      </footer>
    </main>
  );
};

export default IelbPlus;
