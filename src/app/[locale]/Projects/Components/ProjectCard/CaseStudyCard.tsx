import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "@/services/i18n";
import type { ShowcaseProject } from "../../types";
import { getProjectDetailsButtonId } from "../../utils";
import CaseStudyCover from "./CaseStudyCover";

interface CaseStudyCardProps {
  project: ShowcaseProject;
  href: string;
  onOpenDetails: () => void;
}

const CaseStudyCard = ({ project, href, onOpenDetails }: CaseStudyCardProps) => {
  const { t } = useTranslation();
  const title = project.card?.title ?? project.name;
  const detailsLabel = t("projects.labels.detailsFor", { name: title });

  return (
    <article
      data-project-id={project.id}
      className="portfolio-card relative flex min-w-0 flex-col overflow-hidden [container-type:inline-size] min-[512px]:max-md:flex-row"
    >
      <CaseStudyCover project={project} />
      <div className="flex min-w-0 flex-1 flex-col gap-4 p-[clamp(14px,6.5cqw,24px)] min-[512px]:max-lg:gap-3 min-[512px]:max-md:p-4">
        <header className="relative z-10 flex items-center gap-4 self-start min-[512px]:max-lg:gap-2.5">
          {project.icon && (
            <Image
              src={project.icon}
              alt=""
              width={44}
              height={44}
              unoptimized
              className="shrink-0 rounded-[20%] min-[512px]:max-lg:w-9"
            />
          )}
          <div>
            <h3 className="text-2xl font-bold leading-tight tracking-tight min-[512px]:max-lg:text-xl">
              <button
                id={getProjectDetailsButtonId(project.id)}
                type="button"
                onClick={onOpenDetails}
                aria-label={detailsLabel}
                title={detailsLabel}
                aria-haspopup="dialog"
                className="scroll-mt-32 text-left underline-offset-4 after:absolute after:inset-0 hover:underline"
              >
                {title}
              </button>
            </h3>
            {project.card && (
              <p className="mt-0.5 text-sm font-medium leading-tight text-[var(--theme-card-muted)] min-[512px]:max-lg:text-xs">
                {project.card.subtitle}
              </p>
            )}
          </div>
        </header>
        <p className="text-pretty text-base text-[var(--theme-card-muted)] min-[512px]:max-lg:text-sm">
          {project.tagline}
        </p>
        <div className="mt-auto space-y-4 min-[512px]:max-lg:space-y-3">
          {project.technologies.length > 0 && (
            <p className="text-sm font-medium text-[var(--theme-card-muted)] min-[512px]:max-lg:text-xs">
              {project.technologies.map(({ name }) => name).join(" · ")}
            </p>
          )}
          <Link
            href={href}
            aria-label={t("projects.labels.caseStudyFor", { name: title })}
            className="
              portfolio-control flex min-h-12 items-center justify-between gap-2 px-4 py-3 text-sm font-bold
              bg-[var(--theme-accent)] after:absolute after:inset-0 hover:bg-[var(--theme-accent-hover)]
              min-[512px]:max-lg:min-h-11 min-[512px]:max-lg:px-3 min-[512px]:max-lg:text-[13px]
            "
          >
            {t("projects.labels.caseStudy")}
            <ArrowUpRight aria-hidden size={18} className="shrink-0" />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default CaseStudyCard;
