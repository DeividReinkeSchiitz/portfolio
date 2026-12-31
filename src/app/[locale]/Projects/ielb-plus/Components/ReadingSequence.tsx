"use client";

import { Check, RotateCcw } from "lucide-react";
import { useState } from "react";
import DemoTitle from "../../Components/CaseStudy/DemoTitle";
import { BookArt } from "../../Components/CaseStudy/Artwork";
import type content from "../locales/pt.json";
import { getReadingProgress, initiallyPublished, readingOrder, type Reading } from "../readingPlan";
import common from "../styles.module.css";
import ReadingCover from "./ReadingCover";
import styles from "./ReadingSequence.module.css";

type Sequence = typeof content.plans.sequence;

const ReadingSequence = ({ copy }: { copy: Sequence }) => {
  const [published, setPublished] = useState(initiallyPublished);
  const { available, completed, position, target, complete } = getReadingProgress(published);
  const toggle = (id: Reading) => setPublished((previous) => previous.includes(id)
    ? previous.filter((item) => item !== id)
    : [...previous, id]);

  return (
    <figure id="sequencia" className={common.figure}>
      <figcaption>
        <DemoTitle title={copy.title} />
        <button type="button" className={common.action} onClick={() => setPublished(initiallyPublished)}>
          <RotateCcw size={17} aria-hidden />{copy.reset}
        </button>
      </figcaption>
      <p className={styles.caption}>{copy.caption}</p>
      <div className={styles.compare}>
        <div>
          <h4>{copy.editor}</h4>
          <ol className={styles.editor}>
            {readingOrder.map((id, i) => {
              const visible = published.includes(id);
              return (
                <li key={id}>
                  <button type="button" role="switch" aria-checked={visible} onClick={() => toggle(id)}
                    aria-label={`${i + 1} · ${copy.names[id]} · ${copy.published}`}>
                    <span>{i + 1}</span>
                    <b>{copy.names[id]}</b>
                    <span>{visible ? copy.published : copy.draft}</span>
                    <i aria-hidden />
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
        <div>
          <h4>{copy.preview}</h4>
          <div className={styles.reader} role="status" aria-atomic="true">
            {target ? <ReadingCover reading={target} /> : (
              <div className={styles.empty}><BookArt /></div>
            )}
            <div className={styles.details}>
              {target && <span>{copy.continue}</span>}
              <strong>{target ? `${readingOrder.indexOf(target) + 1} · ${copy.names[target]}` : copy.empty}</strong>
              <div className={styles.progress}>
                <span>{complete ? copy.complete : copy.progress}</span>
                <b>{completed.length} / {available.length}</b>
              </div>
              <ol className={styles.segments} aria-hidden="true">
                {available.map((id) => (
                  <li key={id} data-done={completed.includes(id)}>
                    {readingOrder.indexOf(id) + 1}
                    {completed.includes(id) && <Check strokeWidth={3} size={15} />}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
      <p role="status" className={common.note}><b>{copy[position]}</b></p>
    </figure>
  );
};

export default ReadingSequence;
