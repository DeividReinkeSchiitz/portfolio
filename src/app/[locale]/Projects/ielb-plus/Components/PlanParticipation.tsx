"use client";

import { ArrowRight, CircleCheck, RefreshCw, TriangleAlert } from "lucide-react";
import { useState } from "react";
import type content from "../locales/pt.json";
import { participation, scenarios, type Scenario } from "../readingPlan";
import common from "../styles.module.css";
import styles from "./PlanParticipation.module.css";

type Copy = typeof content.plans.participation;

const Requests = ({ count }: { count: number }) => (
  <svg viewBox="0 0 196 144" fill="none" stroke="#201e54" strokeWidth="2.5" aria-hidden="true">
    {Array.from({ length: count }, (_, i) => {
      const offset = i - (count - 1) / 2;
      const y = 72 + offset * 35;
      return (
        <g key={i}>
          <path d={`M88 ${y}C136 ${y} 127 ${72 + offset * 10} 181 72`} stroke="#6861bf" />
          <rect x="5" y={y - 12} width="83" height="25" rx="6" fill="#fffbf1" />
          <circle cx="21" cy={y} r="5" fill="#ffbf6b" />
          <path d={`M36 ${y - 3}h38m-38 7h26`} strokeLinecap="round" stroke="#5f5aaa" />
        </g>
      );
    })}
    <path d="m177 64 11 8-11 8" strokeWidth="4" stroke="#6861bf" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Enrollment = ({ active }: { active: boolean }) => (
  <svg viewBox="0 0 196 144" fill="none" stroke="#201e54" strokeWidth="3" strokeLinejoin="round" aria-hidden="true">
    <ellipse cx="98" cy="130" rx="77" ry="8" fill="#d3d3f6" stroke="none" />
    <g transform="rotate(-6 100 70)">
      <rect x="25" y="23" width="145" height="97" rx="12" fill="#8379d5" />
      <rect x="25" y="17" width="145" height="96" rx="12" fill="#fffaf0" />
      <path d="M37 17h121q12 0 12 12v11H25V29q0-12 12-12Z" fill="#aaa4fa" />
      <path d="M132 17h20v39l-10-8-10 8Z" fill="#ffce82" />
      <circle cx="66" cy="75" r="23" fill="#dce1ff" />
      <circle cx="66" cy="68" r="8" fill="#ffc578" />
      <path d="M49 90q17-24 34 0-17 16-34 0Z" fill="#6f69cf" />
      <path d="M101 65h39m-39 11h31m-31 11h20" strokeLinecap="round" />
    </g>
    <circle cx="157" cy="106" r="23" fill={active ? "#87e7cb" : "#ffcf96"} />
    <path d={active ? "m146 106 7 7 14-16" : "M150 98v16m13-16v16"} strokeWidth="5" strokeLinecap="round" />
  </svg>
);

const PlanParticipation = ({ copy }: { copy: Copy }) => {
  const [scenario, setScenario] = useState<Scenario>("join");
  const { requests, active, before, after } = participation[scenario];
  const detail = copy[scenario];
  const failed = scenario === "failure";
  const showRecount = failed || scenario === "repaired";
  const Status = failed ? TriangleAlert : CircleCheck;

  return (
    <figure className={`${common.figure} ${common.light} ${styles.figure}`} data-scenario={scenario}>
      <figcaption className={common.caption}>
        <h3>{copy.title}</h3>
        <div className={common.options} role="group" aria-label={copy.label}>
          {scenarios.map((id) => (
            <button type="button" key={id} aria-pressed={id === scenario || (id === "failure" && showRecount)}
              onClick={() => setScenario(id)}>{copy[id].label}</button>
          ))}
        </div>
      </figcaption>
      <div className={styles.flow}>
        <div>
          <Requests count={requests} />
          <b>{detail.requests}</b>
          <span>{detail.action}</span>
        </div>
        <div className={styles.record}>
          <Enrollment active={active} />
          <b>{copy.record}</b>
          <span>{active ? copy.active : copy.inactive}</span>
        </div>
        <div>
          <div className={styles.counter}>
            <span>{before}</span>
            <ArrowRight size={24} aria-hidden />
            <strong>{after}</strong>
          </div>
          <b>{copy.count}</b>
          <span className={styles.delta}>{after > before ? "+1" : after < before ? "−1" : "0"}</span>
        </div>
      </div>
      <div className={common.outcome}>
        <Status aria-hidden />
        <div>
          <div role="status" aria-atomic="true">
            <b>{detail.title}</b>
            <p>{detail.body}</p>
          </div>
          {showRecount && (
            <button className={styles.recount} type="button"
              onClick={() => setScenario(failed ? "repaired" : "failure")}>
              <RefreshCw size={17} aria-hidden />{failed ? copy.recount : copy.repeat}
            </button>
          )}
        </div>
      </div>
    </figure>
  );
};

export default PlanParticipation;
