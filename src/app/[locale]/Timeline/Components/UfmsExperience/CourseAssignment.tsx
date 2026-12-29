import { useState } from "react";
import { Trans } from "react-i18next";
import { useTranslation, type Locale } from "@/services/i18n";
import ResearchFigure, { Finding, ResultsTable } from "../ExperienceCard/ResearchFigure";

interface CourseAssignmentProps {
  locale: Locale;
}

const numberLocale = { pt: "pt-BR", en: "en-US" };

// Integra UFMS 2025, p. 829. These are node counts, not elapsed times.
const treeSamples = [
  { name: "synthetic", before: 30, after: 11, percentage: 63 },
  { name: "real", before: 7059, after: 7053, percentage: 0.09 },
] as const;

export function SearchTreeResults({ locale }: CourseAssignmentProps) {
  // Translation
  const { t } = useTranslation();

  // Derived/Memoized
  const numbers = new Intl.NumberFormat(numberLocale[locale]);

  // Render
  return (
    <ResearchFigure title={t("timeline.ufms.tree.title")} caption={t("timeline.ufms.tree.caption")}>
      <div className="grid divide-y divide-[color-mix(in_srgb,currentColor_20%,transparent)] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
        {treeSamples.map(({ name, before, after, percentage }) => (
          <div key={name} className="py-3 sm:even:pl-4">
            <p className="font-bold">{t(`timeline.ufms.tree.${name}`)}</p>
            <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1 font-semibold tabular-nums">
              <strong className="text-lg">{`${numbers.format(before)} → ${numbers.format(after)}`}</strong>
              <span>{t("timeline.ufms.tree.reduction", { percentage: numbers.format(percentage) })}</span>
            </div>
          </div>
        ))}
      </div>
      <Finding>{t("timeline.ufms.tree.finding")}</Finding>
    </ResearchFigure>
  );
}

// UFMS thesis, chapter 4. The real instance is included in the 43-instance aggregate.
const methods = [
  { name: "baseline", real: { time: 396.31, gap: 0 }, mean: { time: 121.69, gap: 0.3473 }, optimal: 32 },
  { name: "LNS", real: { time: 393.38, gap: 0 }, mean: { time: 141.93, gap: 0.4682 }, optimal: 32 },
  { name: "GRASP", real: { time: 400.14, gap: 3.3528 }, mean: { time: 162.55, gap: 0.7099 }, optimal: 28 },
  { name: "GRASP|LNS", real: { time: 400.12, gap: 3.4147 }, mean: { time: 143.64, gap: 0.5420 }, optimal: 31 },
];

export function ThesisComparison({ locale }: CourseAssignmentProps) {
  // Translation
  const { t } = useTranslation();

  // State Hooks
  const [all, setAll] = useState(false);

  // Derived/Memoized
  const sample = t(all ? "timeline.ufms.comparison.allSamples" : "timeline.ufms.comparison.realSample");
  const metric = all ? "mean" : "real";
  const fastest = Math.min(...methods.map((method) => method[metric].time));
  const lowestGap = Math.min(...methods.map((method) => method[metric].gap));
  const seconds = new Intl.NumberFormat(numberLocale[locale], { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const gap = new Intl.NumberFormat(numberLocale[locale], { minimumFractionDigits: 4, maximumFractionDigits: 4 });

  // Render
  return (
    <ResearchFigure
      title={t("timeline.ufms.comparison.title")}
      caption={t("timeline.ufms.comparison.caption")}
      controls={{
        choices: [t("timeline.ufms.comparison.real"), t("timeline.ufms.comparison.all")],
        second: all,
        onChange: setAll,
      }}
    >
      <p className="mt-3 font-bold">{sample}</p>
      <ResultsTable label={sample}>
        <thead>
          <tr>
            <th scope="col">{t("timeline.ufms.comparison.method")}</th>
            <th scope="col">{t(all ? "timeline.ufms.comparison.meanTime" : "timeline.ufms.comparison.time")}</th>
            <th scope="col">{t(all ? "timeline.ufms.comparison.meanGap" : "timeline.ufms.comparison.gap")}</th>
            {all && <th scope="col">{t("timeline.ufms.comparison.optimal")}</th>}
          </tr>
        </thead>
        <tbody>
          {methods.map((method) => {
            const values = method[metric];
            return (
              <tr key={method.name}>
                <th scope="row">{method.name === "baseline" ? t("timeline.ufms.comparison.baseline") : method.name}</th>
                <td className={values.time === fastest ? "font-bold" : ""}>{seconds.format(values.time)}</td>
                <td className={values.gap === lowestGap ? "font-bold" : ""}>{gap.format(values.gap)}</td>
                {all && <td>{method.optimal}/43</td>}
              </tr>
            );
          })}
        </tbody>
      </ResultsTable>
      <Finding>
        <Trans i18nKey={all ? "timeline.ufms.comparison.allFinding" : "timeline.ufms.comparison.realFinding"} />
      </Finding>
    </ResearchFigure>
  );
}
