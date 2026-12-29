import { useState } from "react";
import { useTranslation } from "@/services/i18n";
import ResearchFigure, { Finding, ResultsTable } from "../ExperienceCard/ResearchFigure";
import { cheapestFeasible, retainLabels } from "./paths";

const routes = [
  { via: "B", cost: 8, minutes: 14 },
  { via: "C", cost: 12, minutes: 9 },
] as const;

export function RouteExample() {
  // Translation
  const { t } = useTranslation();

  // State Hooks
  const [moreTime, setMoreTime] = useState(false);

  // Derived/Memoized
  const limit = moreTime ? 15 : 10;
  const selected = cheapestFeasible(routes, limit);
  if (!selected) throw new Error("The UFMS route example must have a feasible path for each time limit.");

  // Render
  return (
    <ResearchFigure
      title={t("timeline.ufms.route.title")}
      caption={t("timeline.ufms.route.caption")}
      controls={{ choices: ["10 min", "15 min"], second: moreTime, onChange: setMoreTime }}
    >
      <svg
        role="img"
        aria-label={t("timeline.ufms.route.graph")}
        viewBox="0 0 302 154"
        textAnchor="middle"
        className="mx-auto my-2.5 block w-full max-w-[360px] fill-current text-base font-bold tabular-nums"
      >
        {routes.map(({ via, cost, minutes }) => {
          const active = selected.via === via;
          const upper = via === "B";
          const fill = active ? "#ffc558" : "#fff9e9";

          return (
            <g key={via}>
              <path
                d={upper ? "M24 77 108 27H194L278 77" : "M24 77 108 127H194L278 77"}
                fill="none"
                stroke={active ? "#087fa8" : "#405368"}
                strokeWidth={active ? 5.5 : 2}
                strokeDasharray={active ? undefined : "6 5"}
              />
              <circle cx="105" cy={upper ? 29 : 125} r="16" fill={fill} stroke="currentColor" strokeWidth="2" />
              <text x="105" y={upper ? 35 : 131} fontSize="18">{via}</text>
              <rect x="136" y={upper ? 12 : 110} width="125" height="32" rx="8" fill={fill} stroke="currentColor" strokeWidth="2" />
              <text x="198" y={upper ? 33 : 131}>{`R$ ${cost} · ${minutes} min`}</text>
            </g>
          );
        })}
        <g fill="#d8edf0" stroke="currentColor" strokeWidth="2">
          <circle cx="24" cy="77" r="19" />
          <circle cx="278" cy="77" r="19" />
        </g>
        <text x="24" y="83" fontSize="18">A</text>
        <text x="278" y="83" fontSize="18">D</text>
      </svg>
      <Finding>
        <strong className="mb-1 block">{`A → ${selected.via} → D · R$ ${selected.cost}`}</strong>
        {t(`timeline.ufms.route.via${selected.via}`)}
      </Finding>
    </ResearchFigure>
  );
}

const labels = [
  { name: "A", cost: 6, minutes: 10 },
  { name: "B", cost: 8, minutes: 7 },
  { name: "C", cost: 9, minutes: 6 },
  { name: "D", cost: 10, minutes: 9 },
];

export function LabelSelection() {
  // Translation
  const { t } = useTranslation();

  // State Hooks
  const [capped, setCapped] = useState(false);

  // Derived/Memoized
  const retained = retainLabels(labels, capped ? 2 : undefined);
  const title = t("timeline.ufms.labels.title");

  // Render
  return (
    <ResearchFigure
      title={title}
      caption={t("timeline.ufms.labels.caption")}
      controls={{
        choices: [t("timeline.ufms.labels.dominance"), t("timeline.ufms.labels.cap")],
        second: capped,
        onChange: setCapped,
      }}
    >
      <ResultsTable label={title}>
        <thead>
          <tr>
            <th scope="col">{t("timeline.ufms.labels.label")}</th>
            <th scope="col">{t("timeline.ufms.labels.cost")}</th>
            <th scope="col">{t("timeline.ufms.labels.time")}</th>
            <th scope="col">{t("timeline.ufms.labels.decision")}</th>
          </tr>
        </thead>
        <tbody>
          {labels.map((label) => {
            const keep = retained.includes(label);
            return (
              <tr key={label.name} className={keep ? "" : "text-[#405368]"}>
                <th scope="row" className={keep ? "" : "line-through"}>{label.name}</th>
                <td>R$ {label.cost}</td>
                <td>{label.minutes} min</td>
                <td className={keep ? "font-bold text-[#0a5a78]" : ""}>
                  {t(keep ? "timeline.ufms.labels.keep" : "timeline.ufms.labels.drop")}
                </td>
              </tr>
            );
          })}
        </tbody>
      </ResultsTable>
      <Finding>{t(capped ? "timeline.ufms.labels.cappedResult" : "timeline.ufms.labels.exactResult")}</Finding>
    </ResearchFigure>
  );
}
