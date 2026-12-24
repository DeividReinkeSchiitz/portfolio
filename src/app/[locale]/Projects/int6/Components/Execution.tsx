"use client";

import { CircleCheck, TriangleAlert } from "lucide-react";
import { useState } from "react";
import { getExecution } from "../language";
import type content from "../locales/pt.json";
import styles from "../styles.module.css";

const Execution = ({ copy }: { copy: typeof content.race }) => {
  const [isolated, setIsolated] = useState(true);
  const Icon = isolated ? CircleCheck : TriangleAlert;

  return (
    <figure className={styles.figure}>
      <figcaption className={styles.caption}>
        <h3>{copy.title}</h3>
        <div className={styles.options} role="group" aria-label={copy.label}>
          <button type="button" aria-pressed={isolated} onClick={() => setIsolated(true)}>{copy.isolated}</button>
          <button type="button" aria-pressed={!isolated} onClick={() => setIsolated(false)}>{copy.global}</button>
        </div>
      </figcaption>
      <div aria-live="polite" aria-atomic="true">
        <div className={styles.timeline}>
          {getExecution(isolated).map(({ id, initial, response }) => {
            const changed = initial !== response;
            return (
              <div key={id} data-flow={id} className={styles.row}>
                <b>{copy.flow} {id}</b>
                <div className={styles.span}>
                  <div><span>{copy.begin}</span><strong>{initial}</strong></div>
                  <div className={styles.wait} aria-hidden><i /><i /><i /></div>
                  <div data-error={changed}>
                    <span>{copy.finish}</span>
                    <strong>{response}</strong>
                    {changed ? <TriangleAlert aria-label={copy.wrong} /> : <CircleCheck aria-label={copy.correct} />}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className={styles.outcome} data-error={!isolated}>
          <Icon aria-hidden />
          <div>
            <strong>{isolated ? copy.isolatedHeading : copy.sharedHeading}</strong>
            <p>{isolated ? copy.isolatedText : copy.sharedText}</p>
          </div>
        </div>
      </div>
      <p className={styles.note}>{copy.note}</p>
    </figure>
  );
};

export default Execution;
