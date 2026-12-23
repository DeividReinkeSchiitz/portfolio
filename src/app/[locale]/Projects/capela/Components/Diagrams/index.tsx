"use client";

import {
  AlarmClock, ArrowRight, BellOff, BookOpen, CalendarDays, Check, ChevronRight, CircleCheck,
  Cross, FileText, GripVertical, Hand, LayoutGrid, List, PanelTop, TriangleAlert,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Api, Calendar, Processor, PublishedPage } from "./PublishingArt";
import type { ComparisonProps, DismissCopy, PreviewCopy, PublicationCopy, QueryCopy, QueueCopy } from "./types";
import styles from "./styles.module.css";

const Comparison = ({ labels, children, defaultSecond = true }: ComparisonProps) => {
  const [second, setSecond] = useState(defaultSecond);

  return (
    <figure className={styles.diagram}>
      <figcaption className={styles.controls}>
        <span>{labels.label}</span>
        <div role="group" aria-label={labels.label}>
          <button type="button" aria-pressed={!second} onClick={() => setSecond(false)}>{labels.first}</button>
          <button type="button" aria-pressed={second} onClick={() => setSecond(true)}>{labels.second}</button>
        </div>
      </figcaption>
      {children(second)}
    </figure>
  );
};

export const Liturgy = ({ copy, alt }: { copy: QueryCopy; alt: string }) => (
  <Comparison labels={copy}>
    {(after) => (
      <div className={styles.query}>
        <div className={styles.reading}>
          <Image src="/projects/capela-liturgy.webp" width={720} height={1448} unoptimized alt={alt} />
          <span>1</span>
          <span>{after ? 2 : 1}</span>
        </div>
        <div className={styles.explanation} aria-live="polite" aria-atomic="true">
          <div>
            <h4><span>1</span>{after ? copy.datesTitle : copy.combinedTitle}</h4>
            <p>{after ? copy.dates : copy.combined}</p>
          </div>
          {after && (
            <div>
              <h4><span>2</span>{copy.readingTitle}</h4>
              <p>{copy.reading}</p>
            </div>
          )}
          <strong><FileText size={18} aria-hidden />{after ? copy.currentLimit : copy.previousLimit}</strong>
        </div>
      </div>
    )}
  </Comparison>
);

export const Dismissal = ({ copy }: { copy: DismissCopy }) => (
  <Comparison labels={copy} defaultSecond={false}>
    {(timerFirst) => (
      <div className={styles.dismiss}>
        <div className={styles.toast}><CircleCheck size={22} aria-hidden />{copy.message}</div>
        <div className={styles.requests} aria-live="polite" aria-atomic="true">
          {(timerFirst ? [true, false] : [false, true]).map((timer, index) => (
            <div key={String(timer)}>
              {timer ? <AlarmClock aria-hidden /> : <Hand aria-hidden />}
              <strong>{timer ? copy.timer : copy.gesture}</strong>
              <span>{index === 0 ? copy.start : copy.ignore}</span>
            </div>
          ))}
        </div>
      </div>
    )}
  </Comparison>
);

const HolyWeek = () => (
  <svg aria-hidden viewBox="0 0 260 100" fill="none" preserveAspectRatio="xMidYMid slice">
    <path fill="#f6ba77" d="M0 0h260v100H0z" />
    <circle cx="196" cy="39" r="32" fill="#ffe1a2" />
    <path fill="#d57c45" d="M0 22Q42 27 91 58T190 60T260 36V100H0" />
    <path fill="#97442d" d="M0 65Q85 23 141 67Q184 93 260 53V100H0" />
    <path fill="#552e2a" d="M0 64Q66 88 148 71T260 74V100H0" />
    <path stroke="#552e2a" strokeWidth="5" d="M196 18v51m-15-37h30" />
  </svg>
);

export const PagePreview = ({ copy }: { copy: PreviewCopy }) => (
  <Comparison labels={copy}>
    {(current) => (
      <div className={styles.editor}>
        <div className={styles.workflow}>
          <div className={styles.groups}>
            <h4>{copy.editor}</h4>
            <ol>
              {[PanelTop, LayoutGrid, List].map((Icon, index) => (
                <li key={index} data-skip={!current && index === 1}>
                  <GripVertical size={16} aria-hidden />
                  <Icon size={20} aria-hidden />
                  {[copy.banner, copy.shortcuts, copy.list][index]}
                </li>
              ))}
            </ol>
          </div>
          <ArrowRight className={styles.transfer} aria-hidden />
          <div className={styles.preview}>
            <div className={styles.banner}><HolyWeek /><b>{copy.week}</b></div>
            {current && (
              <div className={styles.shortcuts}>
                <span><Cross size={18} aria-hidden />{copy.stations}</span>
                <span><BookOpen size={18} aria-hidden />{copy.meditations}</span>
              </div>
            )}
            <b>{copy.prayers}</b>
            {[copy.father, copy.mary].map((prayer) => (
              <span className={styles.prayer} key={prayer}>{prayer}<ChevronRight size={16} aria-hidden /></span>
            ))}
          </div>
        </div>
        <p aria-live="polite"><strong>{copy.example}</strong>{current ? copy.current : copy.old}</p>
      </div>
    )}
  </Comparison>
);

export const ScheduledUpdate = ({ copy }: { copy: PublicationCopy }) => (
  <Comparison labels={copy}>
    {(after) => (
      <div className={styles.editor} aria-live="polite" aria-atomic="true">
        <ol className={styles.publishing}>
          <li>
            <Calendar />
            <div><b>EventBridge Scheduler</b><span>{copy.trigger}</span></div>
          </li>
          <li>
            <Processor localService={after} />
            <div>
              <b>{after ? copy.dedicated : copy.worker}</b>
              <span>{after ? copy.execute : copy.read}</span>
            </div>
          </li>
          {!after && (
            <li>
              <Api />
              <div><b>{copy.api}</b><span>{copy.rules}</span></div>
            </li>
          )}
          <li>
            <PublishedPage />
            <div><b>{copy.published}</b><span>{copy.result}</span></div>
          </li>
        </ol>
        <p>
          <strong>{after ? copy.afterTitle : copy.beforeTitle}</strong>
          {after ? copy.after : copy.before}
        </p>
      </div>
    )}
  </Comparison>
);

export const Notifications = ({ copy }: { copy: QueueCopy }) => (
  <Comparison labels={copy}>
    {(reversed) => (
      <div className={styles.events}>
        <div className={styles.rows}>
          <div>
            <h4>{copy.sent}</h4>
            <span><CalendarDays aria-hidden />{copy.edit}</span>
            <span><Check aria-hidden />{copy.complete}</span>
          </div>
          <svg aria-hidden viewBox="0 0 140 120" preserveAspectRatio="none" fill="none" strokeWidth="3">
            <path stroke="var(--copper)" d={reversed ? "M0 30 C62 30 78 90 140 90" : "M0 30H140"} />
            <path stroke="var(--green)" d={reversed ? "M0 90 C62 90 78 30 140 30" : "M0 90H140"} />
          </svg>
          <div>
            <h4>{copy.received}</h4>
            {(reversed ? [true, false] : [false, true]).map((done) => (
              <span key={String(done)} data-done={done}>{done ? copy.completeEvent : copy.editEvent}</span>
            ))}
          </div>
        </div>
        <div className={styles.outcomes} aria-live="polite" aria-atomic="true">
          <div data-warning={reversed}>
            <small>{copy.previous}</small>
            {reversed ? <TriangleAlert aria-hidden /> : <BellOff aria-hidden />}
            {reversed ? copy.bug : copy.ok}
          </div>
          <div>
            <small>{copy.latest}</small>
            <BellOff aria-hidden />{copy.ok}
          </div>
        </div>
      </div>
    )}
  </Comparison>
);
