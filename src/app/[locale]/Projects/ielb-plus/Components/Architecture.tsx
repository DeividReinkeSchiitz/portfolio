"use client";

import { CircleX } from "lucide-react";
import { useState, type ReactNode } from "react";
import { LambdaArt } from "../../Components/CaseStudy/Artwork";
import { Options, Outcome } from "../../Components/CaseStudy/Diagram";
import type content from "../locales/pt.json";
import common from "../styles.module.css";
import { ApiArt, MonitorArt, NetworkArt, PdfArt, StorageArt } from "./Artwork";
import styles from "./Architecture.module.css";

const scenarios = ["generate", "read", "failure"] as const;
type Diagram = typeof content.architecture.diagram;

type Node = { art: ReactNode; service: string; action: string; failed?: boolean; skipped?: boolean };

const Architecture = ({ copy }: { copy: Diagram }) => {
  const [scenario, setScenario] = useState<typeof scenarios[number]>("generate");
  const failed = scenario === "failure";
  const nodes: Node[] = scenario === "read" ? [
    { art: <MonitorArt document />, service: copy.browser, action: copy.open },
    { art: <NetworkArt />, service: "CloudFront", action: copy.cdn },
    { art: <StorageArt />, service: "Amazon S3", action: copy.origin },
  ] : [
    { art: <MonitorArt />, service: copy.panel, action: copy.choose },
    { art: <ApiArt />, service: "NestJS", action: copy.prepare },
    { art: <LambdaArt />, service: "AWS Lambda", action: failed ? copy.error : copy.render, failed },
    { art: <StorageArt />, service: "Amazon S3", action: failed ? copy.skip : copy.store, skipped: failed },
  ];

  return (
    <figure id="fluxo-pdf" className={`${common.figure} ${styles.architecture}`}>
      <Options title={copy.title} label={copy.label} choices={scenarios} selected={scenario}
        onSelect={setScenario} labelFor={(id) => copy[id].label} />
      <Outcome art={<PdfArt failed={failed} />} result={copy[scenario]} />
      <ol className={common.flow}>
        {nodes.map((node, i) => (
          <li key={node.service} data-skipped={node.skipped} data-failed={node.failed}>
            {i > 0 && <span className={common.arrow} aria-hidden>{node.skipped && <CircleX size={20} />}</span>}
            <div className={common.symbol}>{node.art}</div>
            <div><b>{node.service}</b>{node.action}</div>
          </li>
        ))}
      </ol>
    </figure>
  );
};

export default Architecture;
