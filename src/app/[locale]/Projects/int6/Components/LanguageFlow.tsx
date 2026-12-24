"use client";

import { CircleCheck } from "lucide-react";
import { useState } from "react";
import { getTranslations, languages, scenarios, type Language, type Scenario } from "../language";
import type content from "../locales/pt.json";
import styles from "../styles.module.css";
import { Connector, Record, Reply, Request } from "./FlowArt";

const LanguageFlow = ({ copy }: { copy: typeof content.diagram }) => {
  const [scenario, setScenario] = useState<Scenario>("concurrent");
  const [requested, setRequested] = useState<Language>("en");
  const rows = getTranslations(scenario, requested);
  const summary = copy[scenario];

  return (
    <figure className={`portfolio-card ${styles.figure} ${styles.light}`}>
      <figcaption className={styles.caption}>
        <h3>{copy.title}</h3>
        <div className={styles.options} role="group" aria-label={copy.label}>
          {scenarios.map((key) => (
            <button key={key} className="portfolio-option" type="button" aria-pressed={key === scenario}
              onClick={() => setScenario(key)}>{copy[key].label}</button>
          ))}
        </div>
      </figcaption>
      {scenario === "concurrent" && (
        <div className={styles.input}>
          <span>{copy.input}</span>
          <div className={styles.options} role="group" aria-label={copy.input}>
            {languages.map((code) => (
              <button key={code} className="portfolio-option" type="button" aria-pressed={requested === code}
                onClick={() => setRequested(code)}>{code}</button>
            ))}
          </div>
        </div>
      )}
      <div aria-live="polite" aria-atomic="true">
        {rows.map(({ id, language, message, request, stored }) => (
          <div key={id} className={styles.path} data-flow={id}>
            <div>
              <Request />
              <span>{copy.request} {id}</span>
              <b key={request}>{request}</b>
            </div>
            <Connector key={`in-${scenario}-${request}`} />
            <div>
              <Record legacy={scenario === "legacy"} />
              <span>{scenario === "legacy" ? copy.previous : copy.stored}</span>
              <b key={stored}>{stored ?? copy.missing}</b>
            </div>
            <Connector key={`out-${scenario}-${request}`} />
            <div>
              <Reply active={scenario === "start"} />
              <span>{copy.response} · <span className={styles.code}>{language}</span></span>
              <b key={message} lang={language}>{message}</b>
            </div>
          </div>
        ))}
        <div className={styles.outcome}>
          <CircleCheck aria-hidden />
          <div>
            <strong>{summary.heading}</strong>
            <p>{summary.text}</p>
          </div>
        </div>
      </div>
    </figure>
  );
};

export default LanguageFlow;
