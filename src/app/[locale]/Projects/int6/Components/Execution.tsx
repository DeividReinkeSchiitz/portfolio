"use client";

import { CircleCheck, RotateCcw, TriangleAlert } from "lucide-react";
import { useState } from "react";
import { getExecution } from "../language";
import type content from "../locales/pt.json";
import styles from "../styles.module.css";

const Execution = ({ copy }: { copy: typeof content.race }) => {
  const [isolated, setIsolated] = useState(true);
  const [replay, setReplay] = useState(0);
  const Icon = isolated ? CircleCheck : TriangleAlert;

  return (
    <figure className={`portfolio-card ${styles.figure}`}>
      <figcaption className={styles.caption}>
        <h3>{copy.title}</h3>
        <div className={styles.options} role="group" aria-label={copy.label}>
          <button className="portfolio-option" type="button" aria-pressed={isolated}
            onClick={() => setIsolated(true)}>{copy.isolated}</button>
          <button className="portfolio-option" type="button" aria-pressed={!isolated}
            onClick={() => setIsolated(false)}>{copy.global}</button>
        </div>
      </figcaption>
      <div className={styles.timeline} key={`${isolated}-${replay}`} data-replayed={replay > 0}>
        {getExecution(isolated).map(({ id, initial, response }) => {
          const changed = initial !== response;
          return (
            <div key={id} data-flow={id} className={styles.row}>
              <b>{copy.flow} {id}</b>
              <div className={styles.span}>
                <div className={styles.event}><span>{copy.begin}</span><strong>{initial}</strong></div>
                <div className={styles.wait} aria-hidden><i /></div>
                <div className={styles.event} data-error={changed}>
                  <span>{copy.finish}</span>
                  <strong>{response}</strong>
                  {changed ? <TriangleAlert aria-label={copy.wrong} /> : <CircleCheck aria-label={copy.correct} />}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className={styles.playback}>
        <button type="button" className={`portfolio-control ${styles.replay}`} onClick={() => setReplay(n => n + 1)}>
          <RotateCcw size={16} aria-hidden />{copy.replay}
        </button>
        <p>{copy.note}</p>
      </div>
      <div className={styles.outcome} data-error={!isolated} aria-live="polite" aria-atomic="true">
        <Icon aria-hidden />
        <div>
          <strong>{isolated ? copy.isolatedHeading : copy.sharedHeading}</strong>
          <p>{isolated ? copy.isolatedText : copy.sharedText}</p>
        </div>
      </div>
    </figure>
  );
};

export default Execution;
