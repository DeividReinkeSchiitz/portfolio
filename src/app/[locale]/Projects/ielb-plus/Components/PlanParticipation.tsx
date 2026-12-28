"use client";

import { ArrowRight, RefreshCw } from "lucide-react";
import { useState } from "react";
import { BookArt, Drawing } from "../../Components/CaseStudy/Artwork";
import { Options, Outcome } from "../../Components/CaseStudy/Diagram";
import type content from "../locales/pt.json";
import { participation, scenarios, type Scenario } from "../readingPlan";
import common from "../styles.module.css";
import { ReaderArt } from "./Artwork";
import styles from "./PlanParticipation.module.css";

type Copy = typeof content.plans.participation;

const Requests = ({ count }: { count: number }) => (
  <Drawing>
    {Array.from({ length: count }, (_, i) => {
      const y = 40 + (i - (count - 1) / 2) * 19;
      return (
        <g key={i}>
          <path d={`M51 ${y}C63 ${y} 59 40 74 40`} />
          <rect x="4" y={y - 7} width="47" height="14" rx="4" fill="var(--paper)" />
          <circle cx="13" cy={y} r="3" fill="var(--gold)" strokeWidth="2" />
          <path d={`M22 ${y}h21`} stroke="var(--project-color)" />
        </g>
      );
    })}
  </Drawing>
);

const PlanParticipation = ({ copy }: { copy: Copy }) => {
  const [scenario, setScenario] = useState<Scenario>("join");
  const { requests, active, before, after } = participation[scenario];
  const detail = copy[scenario];
  const failed = scenario === "failure";
  const showRecount = failed || scenario === "repaired";

  return (
    <figure id="participacao" className={`${common.figure} ${styles.figure}`}>
      <Options title={copy.title} label={copy.label} choices={scenarios} selected={showRecount ? "failure" : scenario}
        onSelect={setScenario} labelFor={(id) => copy[id].label} />
      <Outcome art={<BookArt />} result={detail}>
        {showRecount && (
          <button className={`${common.action} ${styles.recount}`} type="button"
            onClick={() => setScenario(failed ? "repaired" : "failure")}>
            <RefreshCw size={17} aria-hidden />{failed ? copy.recount : copy.repeat}
          </button>
        )}
      </Outcome>
      <ol className={common.flow}>
        <li>
          <div className={common.symbol}><Requests count={requests} /></div>
          <div><b>{detail.requests}</b>{detail.action}</div>
        </li>
        <li>
          <span className={common.arrow} aria-hidden />
          <div className={common.symbol}><ReaderArt active={active} /></div>
          <div><b>{copy.record}</b>{active ? copy.active : copy.inactive}</div>
        </li>
        <li>
          <span className={common.arrow} aria-hidden />
          <div className={styles.counter} data-failed={failed}>
            {before}<ArrowRight aria-hidden /><strong>{after}</strong>
          </div>
          <div>
            <b>{copy.count}</b>
            <span className={styles.delta}>{after > before ? "+1" : after < before ? "−1" : "0"}</span>
          </div>
        </li>
      </ol>
    </figure>
  );
};

export default PlanParticipation;
