"use client";

import { ArrowLeft, ArrowRight, CircleCheck, CircleX, Info, TriangleAlert } from "lucide-react";
import { useState } from "react";
import type content from "../locales/pt.json";
import common from "../styles.module.css";
import ImportArt from "./ImportArt";
import styles from "./ImportRecovery.module.css";

type Recovery = typeof content.batches.recovery;
const scenarios = ["preview", "lost", "resume", "conflict"] as const;
type Scenario = typeof scenarios[number];
const templates = ["opening", "greeting", "prayer"] as const;
type Row = ["absent" | "saved" | "different", keyof Recovery["statuses"]];

// The two outcomes after the lost reply use the original file or an edited copy.
const rows: Record<Scenario, [Row, Row, Row]> = {
  preview: [["absent", "planned"], ["absent", "planned"], ["absent", "planned"]],
  lost: [["saved", "confirmed"], ["saved", "unknown"], ["absent", "pending"]],
  resume: [["saved", "skipped"], ["saved", "skipped"], ["saved", "created"]],
  conflict: [["saved", "blocked"], ["different", "conflict"], ["absent", "blocked"]],
};

const ImportRecovery = ({ copy }: { copy: Recovery }) => {
  const [scenario, setScenario] = useState<Scenario>("lost");
  const state = copy[scenario];
  const Status = { preview: Info, lost: TriangleAlert, resume: CircleCheck, conflict: CircleX }[scenario];

  return (
    <figure className={`${common.figure} ${common.light} ${styles.diagram}`} data-scenario={scenario}>
      <figcaption className={common.caption}>
        <h3>{copy.title}</h3>
        <div role="group" aria-label={copy.label} className={common.options}>
          {scenarios.map((id) => (
            <button key={id} type="button" aria-pressed={scenario === id} onClick={() => setScenario(id)}>
              {copy[id].label}
            </button>
          ))}
        </div>
      </figcaption>

      <div className={styles.exchange}>
        <div className={styles.node}><ImportArt subject="command" />{copy.command}</div>
        <div className={styles.messages}>
          <span>{state.request}</span>
          <div className={styles.request} aria-hidden><ArrowRight /></div>
          <div className={styles.reply} aria-hidden>
            {scenario === "lost" ? <CircleX /> : <ArrowLeft />}
          </div>
          <span>{state.response}</span>
        </div>
        <div className={styles.node}><ImportArt subject="database" />MongoDB</div>
      </div>

      <table className={styles.records}>
        <thead>
          <tr>
            <th scope="col">{copy.template}</th>
            <th scope="col">{copy.database}</th>
            <th scope="col">{copy.action}</th>
          </tr>
        </thead>
        <tbody>
          {templates.map((name, i) => {
            const [database, action] = rows[scenario][i];
            return (
              <tr key={name}>
                <th scope="row">{copy[name]}</th>
                <td data-state={database}>{copy.statuses[database]}</td>
                <td data-state={action}>{copy.statuses[action]}</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div role="status" className={common.outcome} aria-atomic="true">
        <Status aria-hidden />
        <div><b>{state.title}</b><p>{state.body}</p></div>
      </div>
    </figure>
  );
};

export default ImportRecovery;
