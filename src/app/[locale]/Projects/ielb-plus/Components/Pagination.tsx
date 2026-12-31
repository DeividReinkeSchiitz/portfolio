"use client";

import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import DemoTitle from "../../Components/CaseStudy/DemoTitle";
import { estimateDialogue, MAX_RESPONSES, MIN_RESPONSES } from "../dialogue";
import type content from "../locales/pt.json";
import common from "../styles.module.css";
import styles from "./Pagination.module.css";

type Lab = typeof content.pagination.lab;

const Slide = ({ start, count, font, copy }: { start: number; count: number; font: number; copy: Lab }) => (
  <div className={styles.page}>
    <div className={styles.label}>
      <b>{copy.slide} {start === 1 ? 1 : 2}</b>
      {count > 0 && <span>{copy.lines} {start}{count > 1 && `–${start + count - 1}`}</span>}
    </div>
    {count === 0 ? <div className={styles.empty}>{copy.empty}</div> : (
      <svg viewBox="0 0 1920 1080" aria-hidden="true">
        <rect width="1920" height="1080" fill="var(--paper)" />
        <path d="M150 55v101m-39-67h78" stroke="var(--project-color)" strokeWidth="18" />
        <path d="M230 83h380m-380 48h200" stroke="var(--ink)" strokeWidth="24" strokeLinecap="round" />
        <path d="M1650 0v136l49-29 49 29V0" fill="var(--gold)" stroke="var(--ink)" strokeWidth="9" />
        <rect x="128" y="204" width="1664" height="732" stroke="var(--line)" strokeWidth="6" strokeDasharray="20 14" fill="none" />
        {Array.from({ length: count }, (_, offset) => {
          const line = start + offset;
          const y = 204 + font * (offset * 1.7 + 0.3);
          const color = line % 2 ? "var(--project-color)" : "var(--ink)";
          return (
            <g key={line} fill={color}>
              <text x="216" y={y + font * .78} textAnchor="end" fontWeight="800" fontSize={font}>{line}</text>
              <rect x="280" y={y} width={font * (10 + line * 7 % 11)} height={font * 0.75} rx="9" />
            </g>
          );
        })}
        <path d="M128 1002h1664" stroke="var(--ink)" strokeWidth="5" />
      </svg>
    )}
  </div>
);

const Pagination = ({ copy }: { copy: Lab }) => {
  const [responses, setResponses] = useState(9);
  const { first, rest, font, state } = estimateDialogue(responses);

  return (
    <figure id="quebra-de-slide" className={common.figure}>
      <figcaption>
        <DemoTitle title={copy.title} />
        <div className={styles.font}>{copy.font} <b>{font} px</b></div>
      </figcaption>
      <div className={styles.controls}>
        <label htmlFor="responses">{copy.label} <b>{responses}</b></label>
        <button className={common.action} type="button" aria-label={copy.less} disabled={responses === MIN_RESPONSES}
          onClick={() => setResponses(responses - 1)}><Minus size={20} aria-hidden /></button>
        <input className={common.range} type="range" id="responses" min={MIN_RESPONSES} max={MAX_RESPONSES}
          value={responses} onChange={(event) => setResponses(event.target.valueAsNumber)} />
        <button className={common.action} type="button" aria-label={copy.more} disabled={responses === MAX_RESPONSES}
          onClick={() => setResponses(responses + 1)}><Plus size={20} aria-hidden /></button>
      </div>
      <div role="status" aria-atomic="true">
        <div className={styles.slides}>
          <Slide start={1} count={first} font={font} copy={copy} />
          <Slide start={first + 1} count={rest} font={font} copy={copy} />
        </div>
        <div className={common.note}>
          <b>{copy[state]}</b>
          <p>{copy.note}</p>
        </div>
      </div>
    </figure>
  );
};

export default Pagination;
