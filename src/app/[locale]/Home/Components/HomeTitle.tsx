import { ArrowRight } from "lucide-react";
import DownResume from "@/app/components/DownResume";
import { TRANSLATION_RESOURCES } from "@/services/i18n/config";
import { getLocalizedPath } from "@/services/i18n/utils";
import type { HomeTitleProps } from "../types";
import PrimaryStack from "./PrimaryStack";

const HomeTitle = ({ locale }: HomeTitleProps) => {
  // Translation
  const { home } = TRANSLATION_RESOURCES[locale].translation;

  // Render
  return (
    <section aria-labelledby="home-title" className="w-full max-w-6xl space-y-6 text-center sm:space-y-8">
      <div className="space-y-4 sm:space-y-5">
        <h1
          id="home-title"
          className="text-balance text-[clamp(2.5rem,7vw,4rem)] leading-[1.05] tracking-tight [font-family:var(--font-righteous)] after:mx-auto after:mt-5 after:block after:h-1 after:w-16 after:rounded-full after:bg-[var(--theme-page-accent)] sm:after:mt-6"
        >
          {home.name}
        </h1>
        <p>
          <strong className="block text-xl font-semibold sm:text-2xl">{home.role}</strong>
          <span className="mt-1 block text-balance text-base font-medium text-[var(--theme-page-accent)] sm:text-lg">{home.specialty}</span>
        </p>
        <p className="mx-auto max-w-2xl text-balance text-base leading-6 text-[var(--theme-muted)] sm:text-lg sm:leading-7">
          {home.description}
        </p>
      </div>
      <div className="mx-auto flex max-w-xs flex-col gap-4 sm:max-w-none sm:flex-row sm:justify-center">
        <a
          href={getLocalizedPath("/Projects#professional", locale)}
          className="portfolio-pressable portfolio-primary inline-flex"
        >
          <span className="portfolio-pressable-face portfolio-primary-face flex min-h-12 flex-1 items-center justify-center gap-2 px-6 py-3 font-semibold">
            {home.projectsCta}
            <ArrowRight aria-hidden size={20} />
          </span>
        </a>
        <DownResume />
      </div>
      <PrimaryStack label={home.stackLabel} />
    </section>
  );
};

export default HomeTitle;
