import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Trans } from "react-i18next";
import { useTranslation, type Locale } from "@/services/i18n";
import Contribution from "../ExperienceCard/Contribution";
import ResearchFigure, { Finding } from "../ExperienceCard/ResearchFigure";
import { ProceedingsIllustration, TestRigIllustration } from "./Illustrations";

const paperTitle = "Controlador de velocidade de drone multirrotor embarcado em uma plataforma de simulação em hardware";
const doi = "10.29327/aconemi.401069";

function CongressHeading() {
  // Translation
  const { t } = useTranslation();

  // Render
  return (
    <header className="mb-5 grid grid-cols-[42px_minmax(0,1fr)] items-center gap-x-3 gap-y-2 sm:mb-6 sm:grid-cols-[64px_minmax(0,1fr)] sm:gap-x-5 lg:grid-cols-[72px_minmax(0,1fr)]">
      <div className="self-start min-[480px]:self-center md:row-span-2">
        <ProceedingsIllustration />
      </div>
      <h3
        className="
          text-balance text-[17px] font-extrabold leading-tight tracking-tight min-[400px]:text-xl sm:text-[23px] lg:text-[26px]
          [&_strong]:font-extrabold [&_strong]:shadow-[inset_0_-0.32em_#ffd18a]
        "
      >
        <Trans i18nKey="timeline.ifmt.conemi.congress" />
      </h3>
      <p className="col-span-full flex flex-wrap items-baseline gap-x-2 gap-y-1 text-[13px] font-medium text-[var(--theme-card-muted)] sm:text-sm md:col-start-2">
        <strong className="font-extrabold text-[#864118]">CONEMI 21</strong>
        <span className="inline-flex items-center gap-2 before:size-1 before:rounded-full before:bg-current">
          {t("timeline.ifmt.conemi.place")}
        </span>
        <span className="inline-flex basis-full items-center gap-2 min-[500px]:basis-auto min-[500px]:before:size-1 min-[500px]:before:rounded-full min-[500px]:before:bg-current">
          {t("timeline.ifmt.conemi.dates")}
        </span>
      </p>
    </header>
  );
}

// CONEMI 21, pp. 16–17. The second set is the tuning used on the physical rig.
const gains = [
  { symbol: "p", name: "proportional", model: 8.085, rig: 12.032 },
  { symbol: "i", name: "integral", model: 0.008, rig: 0.008 },
  { symbol: "d", name: "derivative", model: 7, rig: 8.08 },
] as const;

interface ControllerGainsProps {
  locale: Locale;
}

function ControllerGains({ locale }: ControllerGainsProps) {
  // Translation
  const { t } = useTranslation();

  // State Hooks
  const [onRig, setOnRig] = useState(false);

  // Derived/Memoized
  const format = new Intl.NumberFormat(locale === "pt" ? "pt-BR" : "en-US", { maximumFractionDigits: 3 });

  // Render
  return (
    <ResearchFigure
      title={t("timeline.ifmt.conemi.gains")}
      controls={{
        choices: [t("timeline.ifmt.conemi.model"), t("timeline.ifmt.conemi.bench")],
        second: onRig,
        onChange: setOnRig,
      }}
    >
      <dl className="my-4 grid grid-cols-3 divide-x divide-[color-mix(in_srgb,currentColor_20%,transparent)] text-center">
        {gains.map(({ symbol, name, model, rig }) => (
          <div key={symbol}>
            <dt className="font-semibold">
              K<sub>{symbol}</sub>
              <span className="sr-only sm:not-sr-only"> · {t(`timeline.ifmt.conemi.${name}`)}</span>
            </dt>
            <dd className="mt-1 text-lg font-extrabold tabular-nums text-[#864118] sm:text-2xl">
              {format.format(onRig ? rig : model)}
            </dd>
          </div>
        ))}
      </dl>
      <Finding>
        <Trans i18nKey={onRig ? "timeline.ifmt.conemi.benchFinding" : "timeline.ifmt.conemi.modelFinding"} />
      </Finding>
    </ResearchFigure>
  );
}

interface PaperReferenceProps {
  course: string;
}

function PaperReference({ course }: PaperReferenceProps) {
  // Translation
  const { t } = useTranslation();

  // Render
  return (
    <dl
      aria-label={t("timeline.ifmt.conemi.reference")}
      className="
        !mt-4 grid gap-x-4 border-t border-[color-mix(in_srgb,currentColor_20%,transparent)] pt-3 text-sm
        sm:grid-cols-[max-content_minmax(0,1fr)] sm:gap-y-2 [&_dt]:font-bold [&_dt]:text-[var(--theme-card-ink)]
        max-sm:[&_dt:not(:first-child)]:mt-2
      "
    >
      <dt>{t("timeline.ifmt.conemi.development")}</dt>
      <dd>2021 · {course}</dd>
      <dt>{t("timeline.ifmt.conemi.institutions")}</dt>
      <dd>{t("timeline.ifmt.conemi.affiliations")}</dd>
      <dt>{t("timeline.ifmt.conemi.publication")}</dt>
      <dd>{t("timeline.ifmt.conemi.published")}</dd>
      <dt>ISSN</dt>
      <dd>2764-4294</dd>
      <dt>DOI</dt>
      <dd>
        <a
          href={`https://doi.org/${doi}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-bold text-[#864118] underline underline-offset-4 hover:decoration-2 [@media(pointer:coarse)]:min-h-11"
        >
          {doi} <ArrowUpRight size={16} aria-hidden />
        </a>
      </dd>
    </dl>
  );
}

interface ConemiProps {
  locale: Locale;
  course: string;
}

export default function Conemi({ locale, course }: ConemiProps) {
  // Translation
  const { t } = useTranslation();

  // Render
  return (
    <Contribution
      heading={<CongressHeading />}
      detailsId="ifmt-conemi"
      name={t("timeline.ifmt.conemi.name")}
      venue={t("timeline.ifmt.conemi.venue")}
      context={t("timeline.ifmt.conemi.date")}
      color="#bc6b28"
      ink="#864118"
      cover={<TestRigIllustration />}
      summary={<Trans i18nKey="timeline.ifmt.conemi.summary" />}
      links={[
        { href: "https://static.even3.com/anais/401069.pdf", label: t("timeline.ifmt.conemi.pdf"), external: true, pdf: true },
        { href: "https://www.even3.com.br/Anais/aconemi/401069", label: t("timeline.ifmt.conemi.proceedings"), external: true },
      ]}
      detailTitle={paperTitle}
    >
      <p className="font-semibold text-[#864118]">{t("timeline.ifmt.conemi.byline")}</p>
      <p><Trans i18nKey="timeline.ifmt.conemi.setup" /></p>
      <ControllerGains locale={locale} />
      <p><Trans i18nKey="timeline.ifmt.conemi.result" /></p>
      <PaperReference course={course} />
    </Contribution>
  );
}
