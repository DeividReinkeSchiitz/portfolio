"use client";

import { Minus, Plus } from "lucide-react";
import { useState } from "react";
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
        <rect width="1920" height="1080" fill="#fffaf2" />
        <rect x="128" y="90" width="460" height="56" rx="16" fill="#343272" />
        <rect x="128" y="204" width="1664" height="732" stroke="#cbcadb" strokeWidth="6" strokeDasharray="20 14" fill="none" />
        {Array.from({ length: count }, (_, offset) => {
          const line = start + offset;
          const y = 204 + font * (offset * 1.7 + 0.3);
          const color = line % 2 ? "#453bc0" : "#127369";
          return (
            <g key={line} fill={color}>
              <circle cx="200" cy={y + font * 0.375} r={font * 0.375} />
              <rect x="280" y={y} width={font * (10 + line * 7 % 11)} height={font * 0.75} rx="14" />
            </g>
          );
        })}
        <path d="M0 1020h1920v60H0z" fill="#fdbb65" />
      </svg>
    )}
  </div>
);

const Pagination = ({ copy }: { copy: Lab }) => {
  const [responses, setResponses] = useState(9);
  const { first, rest, font, state } = estimateDialogue(responses);

  return (
    <figure className={`${common.figure} ${styles.lab}`}>
      <figcaption className={common.caption}>
        <h3>{copy.title}</h3>
        <div className={styles.font}>{copy.font} <b>{font} px</b></div>
      </figcaption>
      <div className={styles.controls}>
        <label htmlFor="responses">{copy.label} <b>{responses}</b></label>
        <button type="button" aria-label={copy.less} disabled={responses === MIN_RESPONSES}
          onClick={() => setResponses(responses - 1)}><Minus size={20} aria-hidden /></button>
        <input type="range" id="responses" min={MIN_RESPONSES} max={MAX_RESPONSES}
          value={responses} onChange={(event) => setResponses(event.target.valueAsNumber)} />
        <button type="button" aria-label={copy.more} disabled={responses === MAX_RESPONSES}
          onClick={() => setResponses(responses + 1)}><Plus size={20} aria-hidden /></button>
      </div>
      <div role="status" aria-atomic="true">
        <div className={styles.slides}>
          <Slide start={1} count={first} font={font} copy={copy} />
          <Slide start={first + 1} count={rest} font={font} copy={copy} />
        </div>
        <p className={styles.result}>{copy[state]}</p>
      </div>
      <p className={common.note}>{copy.note}</p>
    </figure>
  );
};

export default Pagination;
