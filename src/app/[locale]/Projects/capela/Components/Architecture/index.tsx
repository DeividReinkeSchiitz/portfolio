"use client";

import {
  BellOff, CalendarClock, CircleCheck, Database, Lambda, Layers,
  Network, Smartphone, TriangleAlert, Workflow,
} from "lucide-react";
import { useState } from "react";
import type { ArchitectureCopy, NodeProps, Scenario } from "./types";
import styles from "./styles.module.css";

const scenarios: Scenario[] = ["send", "done", "failure"];

const Node = ({ icon: Icon, service, action, kind, state = "normal", incoming, retry }: NodeProps) => (
  <li className={styles.node} data-kind={kind} data-state={state}>
    {incoming && <i className={styles.arrow} data-line={incoming} aria-hidden />}
    <span className={styles.symbol}><Icon size={23} aria-hidden /></span>
    <div>
      <b>{service}</b>
      <span>{action}</span>
    </div>
    {retry && (
      <aside className={styles.deadLetter}>
        <TriangleAlert size={16} aria-hidden />
        <b>SQS · DLQ</b> {retry}
      </aside>
    )}
  </li>
);

const Architecture = ({ copy }: { copy: ArchitectureCopy }) => {
  const [scenario, setScenario] = useState<Scenario>("send");

  const failed = scenario === "failure";
  const done = scenario === "done";
  const outcome = copy[scenario];
  const Status = failed ? TriangleAlert : done ? BellOff : CircleCheck;
  const deliveryState = scenario === "send" ? "normal" : "skipped";

  return (
    <figure className={styles.figure} data-scenario={scenario}>
      <figcaption className={styles.caption}>
        <h3>{copy.title}</h3>
        <div role="group" aria-label={copy.label} className={styles.options}>
          {scenarios.map((id) => (
            <button key={id} type="button" aria-pressed={id === scenario} onClick={() => setScenario(id)}>
              {copy[id].label}
            </button>
          ))}
        </div>
      </figcaption>
      <div className={styles.outcome} aria-live="polite" aria-atomic="true">
        <Status size={24} aria-hidden />
        <div>
          <strong>{outcome.title}</strong>
          <p>{outcome.text}</p>
        </div>
      </div>

      <div className={styles.canvas}>
        <ol className={styles.row}>
          <Node service={copy.app} action={copy.change} kind="client" icon={Smartphone} />
          <Node service="API Gateway" action={copy.endpoint} kind="api" icon={Network} incoming="sync" />
          <Node service="AWS Lambda" action={copy.api} kind="compute" icon={Lambda} incoming="sync" />
          <Node service="MongoDB Atlas" action={copy.storage} kind="data" icon={Database} incoming="sync" />
        </ol>
        <div className={styles.publish}>
          <span>{copy.published}</span>
          <i aria-hidden />
        </div>
        <ol className={`${styles.row} ${styles.schedule}`} start={5}>
          <Node service="Amazon SNS" action={copy.event} kind="message" icon={Workflow} />
          <Node service="Amazon SQS" action={copy.activityQueue} kind="message" icon={Layers} incoming="async" retry={copy.retry} />
          <Node service="AWS Lambda" action={failed ? copy.error : copy.read} kind="compute" icon={Lambda}
            incoming="async" state={failed ? "failure" : "normal"} />
          <Node service={copy.scheduler} action={copy.time} kind="clock" icon={CalendarClock}
            incoming="sync" state={failed ? "skipped" : "normal"} />
        </ol>
        <div className={styles.trigger}>
          <span>{copy.trigger}</span>
        </div>
        <ol className={styles.row} start={9}>
          <Node service="AWS Lambda" action={done ? copy.stop : copy.check} kind="compute" icon={Lambda}
            state={failed ? "skipped" : done ? "halt" : "normal"} />
          <Node service="Amazon SNS" action={copy.route} kind="message" icon={Workflow} incoming="async" state={deliveryState} />
          <Node service="Amazon SQS" action={copy.pushQueue} kind="message" icon={Layers} incoming="async" state={deliveryState} />
          <Node service="AWS Lambda" action={copy.push} kind="compute" icon={Lambda} incoming="async" state={deliveryState} />
        </ol>
        <div className={styles.key} aria-hidden>
          <span>{copy.sync}</span>
          <span>{copy.async}</span>
          {scenario !== "send" && <span>{copy.off}</span>}
        </div>
      </div>
      <p className={styles.note}>{copy.caption}</p>
    </figure>
  );
};

export default Architecture;
