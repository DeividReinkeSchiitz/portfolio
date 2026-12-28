import {
  Archive, ArrowDown, ArrowLeft, ArrowUp, ArrowUpRight, Bell, BellOff,
  CalendarClock, Check, FilePenLine,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPageMetadata } from "@/services/i18n/metadata/utils";
import type { LocaleRouteProps } from "@/services/i18n/types";
import { getLocalizedPath, isLocale } from "@/services/i18n/utils";
import ProjectImage from "../Components/ProjectImage";
import { getLocalizedProjects } from "../utils";
import Architecture from "./Components/Architecture";
import { Dismissal, Liturgy, Notifications, PagePreview, ScheduledUpdate } from "./Components/Diagrams";
import Halo from "./Components/Halo";
import { FLEYE_NOTIFICATIONS, FLEYE_STORY, MOBILE_RESULTS } from "./constants";
import english from "./locales/en.json";
import portuguese from "./locales/pt.json";
import styles from "./styles.module.css";

export const generateMetadata = async ({ params }: LocaleRouteProps) => {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return getPageMetadata(locale, "Projects/capela");
};

const Capela = async ({ params }: LocaleRouteProps) => {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const project = getLocalizedProjects(locale).find(({ id }) => id === "capela");
  if (!project) notFound();

  const copy = locale === "pt" ? portuguese : english;
  const { performance, architecture, pages, plan } = copy;
  const { publication } = architecture;
  const descriptions = project.imageDescriptions ?? {};
  const back = getLocalizedPath("Projects#professional", locale);
  const product = project.links.find(({ kind }) => kind === "product");
  const appStore = project.links.find(({ kind }) => kind === "appStore");
  const lifePlan = "/projects/capela-life-plan.webp";
  const chapters = [
    { id: "performance", label: performance.nav },
    { id: "arquitetura", label: architecture.nav },
    { id: "plano", label: plan.nav },
    { id: "paginas", label: pages.nav },
  ];

  return (
    <main className={styles.case} id="capela">
      <div className={styles.breadcrumb}>
        <Link href={back}><ArrowLeft size={18} aria-hidden />{copy.back}</Link>
        <span>{copy.caseStudy}</span>
      </div>
      <article>
        <header className={styles.hero}>
          <div className={styles.intro}>
            <div className={styles.brand}>
              {project.icon && <Image src={project.icon} width={40} height={40} unoptimized alt="" />}
              Minha Biblioteca Católica
            </div>
            <h1>{project.name}</h1>
            <p>{copy.intro}</p>
            <strong>{project.role}</strong>
            <a href="#arquitetura" className={`portfolio-pressable ${styles.architectureLink}`}>
              <span className="portfolio-pressable-face flex min-h-11 items-center justify-center gap-2">
                {architecture.cta}<ArrowDown size={18} aria-hidden />
              </span>
            </a>
          </div>
          <div className={styles.phones}>
            <Halo />
            {["/projects/capela-novenas.webp", "/projects/capela-prayers.webp"].map((image) => (
              <Image key={image} src={image} alt={descriptions[image]} unoptimized loading="eager" width={720} height={1448} />
            ))}
          </div>
        </header>
        <nav aria-label={copy.chapters} className={styles.toc}>
          {chapters.map(({ id, label }, index) => (
            <a href={`#${id}`} key={id}>
              <span>0{index + 1}</span>{label}<ArrowDown size={18} aria-hidden />
            </a>
          ))}
        </nav>

        <section id="performance" className={styles.chapter}>
          <h2><span>01</span>{performance.title}</h2>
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
            <h3>{performance.scrollTitle}</h3>
            <p>{performance.scroll}</p>
          </div>
          <div className={styles.prose}>
            <h3>{performance.liturgyTitle}</h3>
            <p>{performance.liturgy}</p>
          </div>
          <Liturgy copy={performance.query} alt={descriptions["/projects/capela-liturgy.webp"]} />
          <div className={styles.split}>
            <div className={styles.prose}>
              <h3>{performance.toastTitle}</h3>
              <p>{performance.toast}</p>
              <p>{performance.dismiss.result}</p>
            </div>
            <Dismissal copy={performance.dismiss} />
          </div>
          {appStore && <a className={styles.source} href={appStore.url}>{performance.release}<ArrowUpRight aria-hidden /></a>}
        </section>

        <section id="arquitetura" className={styles.chapter}>
          <h2><span>02</span>{architecture.title}</h2>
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
              <h3>{architecture.handoffTitle}</h3>
              <p>{architecture.handoff}</p>
            </div>
            <div className={styles.prose}>
              <h3>{architecture.capacityTitle}</h3>
              <p>{architecture.capacity}</p>
            </div>
          </div>
          <div id="scheduled-update" className={styles.publication}>
            <div className={styles.prose}>
              <h3>{publication.title}</h3>
              <p>{publication.example}</p>
              <p>{publication.answer}</p>
            </div>
            <ScheduledUpdate copy={publication.flow} />
            <p className={styles.resolution}>{publication.conflict}</p>
          </div>
        </section>

        <section id="plano" className={styles.chapter}>
          <h2><span>03</span>{plan.title}</h2>
          <p className={styles.lead}>{plan.lead}</p>
          <div className={styles.series}>
            <div className={styles.planImage}>
              <Halo />
              <ProjectImage src={lifePlan} crop={project.imageCrops?.[lifePlan]} sizes="290px" alt={descriptions[lifePlan]} />
            </div>
            <div className={styles.prose}>
              <h3>{plan.seriesTitle}</h3>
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
            <h3>{plan.orderTitle}</h3>
            <p>{plan.order}</p>
          </div>
          <Notifications copy={plan.queue} />
          <p className={styles.resolution}>{plan.resolution}</p>
        </section>

        <section id="paginas" className={styles.chapter}>
          <h2><span>04</span>{pages.title}</h2>
          <p className={styles.lead}>{pages.lead}</p>
          <p className={styles.context}>{copy.role}</p>
          <div className={styles.prose}>
            <h3>{pages.gridTitle}</h3>
            <p>{pages.grid}</p>
          </div>
          <PagePreview copy={pages.preview} />
          <h3 className={styles.publish}>{pages.publish}</h3>
          <ol className={styles.steps}>
            {pages.steps.map(({ title, detail, link }, index) => {
              const Icon = [FilePenLine, Archive, CalendarClock][index];
              return (
                <li key={title}>
                  <Icon size={30} aria-hidden />
                  <h4>{title}</h4>
                  <p>{detail}</p>
                  {link && (
                    <a href="#scheduled-update" className={styles.publicationLink}>
                      {link}<ArrowUp size={16} aria-hidden />
                    </a>
                  )}
                </li>
              );
            })}
          </ol>
          <a className={styles.source} href={FLEYE_STORY}>{pages.source}<ArrowUpRight aria-hidden /></a>
        </section>
      </article>

      <footer className={styles.end}>
        <Link href={back}><ArrowLeft size={18} aria-hidden />{copy.back}</Link>
        {product && <a href={product.url}>{copy.product}<ArrowUpRight size={18} aria-hidden /></a>}
        <a href="#capela">{copy.top}<ArrowUp size={18} aria-hidden /></a>
      </footer>
    </main>
  );
};

export default Capela;
