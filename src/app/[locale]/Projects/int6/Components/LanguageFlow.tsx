"use client";

import { ArrowRight, CircleCheck } from "lucide-react";
import { useState } from "react";
import { getTranslations, languages, scenarios, type Language, type Scenario } from "../language";
import type content from "../locales/pt.json";
import styles from "../styles.module.css";
import { Record, Reply, Request } from "./FlowArt";

const LanguageFlow = ({ copy }: { copy: typeof content.diagram }) => {
  const [scenario, setScenario] = useState<Scenario>("concurrent");
  const [requested, setRequested] = useState<Language>("en");
  const rows = getTranslations(scenario, requested);
  const summary = copy[scenario];

  return (
    <figure className={`${styles.figure} ${styles.light}`}>
      <figcaption className={styles.caption}>
        <h3>{copy.title}</h3>
        <div className={styles.options} role="group" aria-label={copy.label}>
          {scenarios.map((key) => (
            <button key={key} type="button" aria-pressed={key === scenario}
              onClick={() => setScenario(key)}>{copy[key].label}</button>
          ))}
        </div>
      </figcaption>
      {scenario === "concurrent" && (
        <div className={styles.input}>
          <span>{copy.input}</span>
          <div className={styles.options} role="group" aria-label={copy.input}>
            {languages.map((code) => (
              <button key={code} type="button" aria-pressed={requested === code}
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
              <b>{request}</b>
            </div>
            <ArrowRight aria-hidden />
            <div>
              <Record legacy={scenario === "legacy"} />
              <span>{scenario === "legacy" ? copy.previous : copy.stored}</span>
              <b>{stored ?? copy.missing}</b>
            </div>
            <ArrowRight aria-hidden />
            <div>
              <Reply active={scenario === "start"} />
              <span>{copy.response} · <span className={styles.code}>{language}</span></span>
              <b lang={language}>{message}</b>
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
