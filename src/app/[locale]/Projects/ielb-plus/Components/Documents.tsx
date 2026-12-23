"use client";

import { BookOpen, Presentation, QrCode } from "lucide-react";
import { useState } from "react";
import type content from "../locales/pt.json";
import common from "../styles.module.css";
import styles from "./Documents.module.css";

type Preview = typeof content.documents.preview;

const Greeting = ({ copy }: { copy: Preview }) => (
  <div className={styles.greeting}>
    <p><b>P.</b> {copy.greeting}</p>
    <p><b>C.</b> {copy.reply}</p>
  </div>
);

const Documents = ({ copy }: { copy: Preview }) => {
  const [audience, setAudience] = useState<"pastor" | "congregation">("pastor");
  const [index, setIndex] = useState(0);
  const pastor = audience === "pastor";
  const slides = [
    ...(pastor ? [{ title: copy.opening, type: "private", text: copy.privateText }] : []),
    { title: copy.opening, type: "shared", text: copy.sharedText },
    { title: copy.dialogue, type: "dialogue", text: "" },
  ];
  const current = slides[index];

  return (
    <figure className={`${common.figure} ${styles.preview}`}>
      <figcaption className={common.caption}>
        <h3>{copy.title}</h3>
        <div className={common.options} role="group" aria-label={copy.title}>
          {(["pastor", "congregation"] as const).map((id) => (
            <button type="button" key={id} aria-pressed={audience === id} onClick={() => {
              setAudience(id);
              setIndex(0);
            }}>{copy[id]}</button>
          ))}
        </div>
      </figcaption>

      <div className={styles.comparison}>
        <div>
          <h4><Presentation aria-hidden size={20} />{copy.slides}<span>16:9</span></h4>
          <div className={styles.screen} aria-live="polite" aria-atomic="true">
            <div className={styles.strip}>
              <b>{current.title}</b>
              <span>{index + 1} / {slides.length}</span>
            </div>
            {current.text ? (
              <div className={styles.cue} data-type={current.type}>
                <strong>{current.type === "private" ? copy.private : copy.shared}</strong>
                {current.text}
              </div>
            ) : <Greeting copy={copy} />}
          </div>
          <div className={styles.thumbnails} role="group" aria-label={copy.pages}>
            {slides.map(({ type, text }, i) => (
              <button key={type} type="button" aria-pressed={i === index} data-type={type}
                aria-label={`${copy.slide} ${i + 1} · ${text || copy.dialogue}`} onClick={() => setIndex(i)}>
                {i + 1}<span aria-hidden />
              </button>
            ))}
          </div>
        </div>

        <div>
          <h4><BookOpen aria-hidden size={20} />{copy.leaflet}<span>A5</span></h4>
          <div className={styles.leaflet}>
            <div className={styles.masthead}>
              <div><b>{copy.service}</b><span>IELB+ · {copy[audience]}</span></div>
              <QrCode aria-hidden />
            </div>
            <div className={styles.columns}>
              <div>
                <b>{copy.opening}</b>
                {pastor && <p data-type="private">{copy.privateText}</p>}
                <p data-type="shared">{copy.sharedText}</p>
              </div>
              <div>
                <b>{copy.dialogue}</b>
                <Greeting copy={copy} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <p role="status" className={styles.result}>{pastor ? copy.pastorResult : copy.congregationResult}</p>
      <p className={common.note}>{copy.note}</p>
    </figure>
  );
};

export default Documents;
