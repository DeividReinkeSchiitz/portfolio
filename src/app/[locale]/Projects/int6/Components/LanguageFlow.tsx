"use client";

import { CheckCheck } from "lucide-react";
import { useState } from "react";
import { DatabaseArt } from "../../Components/CaseStudy/Artwork";
import { Options, Outcome } from "../../Components/CaseStudy/Diagram";
import { getTranslations, languages, scenarios, type Language, type Scenario } from "../language";
import type content from "../locales/pt.json";
import common from "../styles.module.css";
import { LegacyRecord, Request, Translator } from "./FlowArt";
import styles from "./LanguageFlow.module.css";

const LanguageFlow = ({ copy }: { copy: typeof content.diagram }) => {
  const [scenario, setScenario] = useState<Scenario>("concurrent");
  const [requested, setRequested] = useState<Language>("en");
  const { heading, text } = copy[scenario];
  const legacy = scenario === "legacy";

  return (
    <figure id="idioma-api" className={common.figure}>
      <Options title={copy.title} label={copy.label} choices={scenarios} selected={scenario}
        labelFor={(id) => copy[id].label} onSelect={setScenario} />
      <Outcome art={<Translator />} result={{ title: heading, body: text }} />
      {scenario === "concurrent" && (
        <div className={styles.input}>
          <span>{copy.input}</span>
          <div role="group" aria-label={copy.input}>
            {languages.map((code) => (
              <button key={code} type="button" aria-pressed={code === requested}
                onClick={() => setRequested(code)}>{code}</button>
            ))}
          </div>
        </div>
      )}
      <div className={styles.routes} aria-live="polite" aria-atomic="true">
        {getTranslations(scenario, requested).map(({ id, language, message, request, stored }) => (
          <ol className={styles.route} key={id} aria-label={`${copy.request} ${id}`}>
            <li>
              <Request />
              <b>{copy.request} {id}</b>
              <span>{request}</span>
            </li>
            <li>
              {legacy ? <LegacyRecord missing={!stored} /> : <DatabaseArt />}
              <b>{legacy ? copy.previous : copy.stored}</b>
              <span>{stored ?? copy.missing}</span>
            </li>
            <li>
              <div className={styles.bubble}>
                <span>{copy.response} · {language}</span>
                <b lang={language}>{message}</b>
                {scenario !== "start" && <CheckCheck size={19} strokeWidth={2.5} aria-hidden />}
              </div>
            </li>
          </ol>
        ))}
      </div>
    </figure>
  );
};

export default LanguageFlow;
