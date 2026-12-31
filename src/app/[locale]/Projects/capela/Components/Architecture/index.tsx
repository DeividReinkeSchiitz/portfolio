"use client";

import { TriangleAlert } from "lucide-react";
import { useState, type ReactNode } from "react";
import DemoTitle from "../../../Components/CaseStudy/DemoTitle";
import { DatabaseArt, LambdaArt } from "../../../Components/CaseStudy/Artwork";
import {
  BellArt, CalendarArt, GatewayArt, PhoneArt, PublishArt, QueueArt,
} from "../Artwork";
import type { ArchitectureCopy, NodeProps, Scenario } from "./types";
import styles from "./styles.module.css";

const scenarios: Scenario[] = ["send", "done", "failure"];

const Phase = ({ step, title, children }: { step: number; title: string; children: ReactNode }) => (
  <div className={styles.phase}>
    <h4><span>0{step}</span>{title}</h4>
    <ol className={styles.row} aria-label={title}>{children}</ol>
  </div>
);

const Node = ({ icon, service, action, state = "normal", skipped, incoming, retry }: NodeProps) => (
  <li className={styles.node} data-state={skipped ? "skipped" : state}>
    {incoming && <i className={styles.arrow} data-line={incoming} aria-hidden />}
    <span className={styles.symbol}>{icon}</span>
    <div>
      <b>{service}</b>
      {action}
      {skipped && <span className="sr-only"> ({skipped})</span>}
    </div>
    {retry && (
      <aside className={styles.deadLetter}>
        <b><TriangleAlert size={15} aria-hidden />SQS · DLQ</b>
        {retry}
      </aside>
    )}
  </li>
);

const Architecture = ({ copy }: { copy: ArchitectureCopy }) => {
  const [scenario, setScenario] = useState<Scenario>("send");
  const failed = scenario === "failure";
  const done = scenario === "done";
  const outcome = copy[scenario];
  const skipSchedule = failed ? copy.off : undefined;
  const skipPush = failed || done ? copy.off : undefined;

  return (
    <figure id="lembrete" className={styles.figure} data-scenario={scenario}>
      <figcaption>
        <DemoTitle title={copy.title} />
        <div role="group" aria-label={copy.label}>
          {scenarios.map((id) => (
            <button key={id} type="button" aria-pressed={id === scenario} onClick={() => setScenario(id)}>
              {copy[id].label}
            </button>
          ))}
        </div>
      </figcaption>
      <div className={styles.outcome} aria-live="polite" aria-atomic="true">
        <BellArt silent={done || failed} />
        <div>
          <strong>{outcome.title}</strong>
          <p>{outcome.text}</p>
        </div>
      </div>
      <div className={styles.canvas}>
        <Phase step={1} title={copy.saved}>
          <Node service={copy.app} action={copy.change} icon={<PhoneArt />} />
          <Node service="API Gateway" action={copy.endpoint} icon={<GatewayArt />} incoming="sync" />
          <Node service="AWS Lambda" action={copy.api} icon={<LambdaArt />} incoming="sync" />
          <Node service="MongoDB Atlas" action={copy.storage} icon={<DatabaseArt />} incoming="sync" />
        </Phase>
        <Phase step={2} title={copy.published}>
          <Node service="Amazon SNS" action={copy.event} icon={<PublishArt />} />
          <Node service="Amazon SQS" action={copy.activityQueue} icon={<QueueArt />} incoming="async" retry={copy.retry} />
          <Node service="AWS Lambda" action={failed ? copy.error : copy.read} icon={<LambdaArt />}
            incoming="async" state={failed ? "failure" : "normal"} />
          <Node service={copy.scheduler} action={copy.time} icon={<CalendarArt />} incoming="sync" skipped={skipSchedule} />
        </Phase>
        <Phase step={3} title={copy.trigger}>
          <Node service="AWS Lambda" action={done ? copy.stop : copy.check} icon={<LambdaArt />}
            state={done ? "halt" : "normal"} skipped={skipSchedule} />
          <Node service="Amazon SNS" action={copy.route} icon={<PublishArt />} incoming="async" skipped={skipPush} />
          <Node service="Amazon SQS" action={copy.pushQueue} icon={<QueueArt />} incoming="async" skipped={skipPush} />
          <Node service="AWS Lambda" action={copy.push} icon={<LambdaArt />} incoming="async" skipped={skipPush} />
        </Phase>
        <div className={styles.key}>
          <span>{copy.sync}</span>
          <span>{copy.async}</span>
          {skipPush && <span>{copy.off}</span>}
        </div>
      </div>
      <p className={styles.note}>{copy.caption}</p>
    </figure>
  );
};

export default Architecture;
