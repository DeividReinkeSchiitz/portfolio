"use client";

import { ArrowRight, CircleCheck, CircleX, TriangleAlert } from "lucide-react";
import { useState } from "react";
import type content from "../locales/pt.json";
import common from "../styles.module.css";
import styles from "./Architecture.module.css";

const scenarios = ["generate", "read", "failure"] as const;
type Diagram = typeof content.architecture.diagram;
type Service = "panel" | "api" | "lambda" | "storage" | "browser" | "cdn";

const Illustration = ({ service }: { service: Service }) => (
  <svg viewBox="0 0 138 110" fill="none" stroke="#212054" strokeWidth="2.3"
    strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    <ellipse cx="69" cy="97" rx="51" ry="7" fill="#cdccef" stroke="none" />
    {service === "api" && [52, 33, 14].map((y) => (
      <g key={y} transform={`translate(0 ${y})`}>
        <path fill="#9795ef" d="m22 18 47-17 47 17v10L69 45 22 28z" />
        <path fill="#d9daff" d="m22 18 47-17 47 17-47 17z" />
        <path fill="#5553c2" d="m69 35 47-17v10L69 45z" />
        <path d="m31 26 9 3" />
      </g>
    ))}
    {service === "api" && <path strokeWidth="3" d="m58 27-9 5 9 5m22-10 9 5-9 5m-7-12-8 14" />}
    {service === "lambda" && (
      <>
        <path fill="#ffb252" d="M25 29 69 6l44 23v46L69 98 25 75Z" />
        <path fill="#ffe0a6" d="M25 29 69 6l44 23-44 24Z" />
        <path fill="#f38537" d="M69 53 113 29v46L69 98Z" />
        <path fill="#fffdf4" d="M53 26h18l20 45h9v10H83L65 36H53zM64 46l6 13-11 22H46z" />
      </>
    )}
    {service === "storage" && (
      <>
        <path fill="#69c7b7" d="M26 26h86l-8 59c-3 16-67 16-70 0Z" />
        <path fill="#388f94" stroke="none" d="m94 32-6 60q13-2 15-7l7-53z" />
        <ellipse cx="69" cy="26" rx="43" ry="14" fill="#a1ede0" />
        <ellipse cx="69" cy="26" rx="33" ry="8" fill="#3e838d" />
        <path fill="#fffdf4" d="M55 50h20l10 10v23H55z" />
        <path d="M74 51v10h10M62 68h15m-15 7h10" />
      </>
    )}
    {service === "cdn" && (
      <>
        <circle cx="69" cy="53" r="43" fill="#bdb1fc" />
        <ellipse cx="69" cy="53" rx="19" ry="43" />
        <path d="M26 53h86M35 28q34 13 68 0M35 78q34-13 68 0" />
        <path d="M25 75 59 52l43-24" />
        <circle cx="25" cy="75" r="7" fill="#ffcc74" />
        <circle cx="59" cy="52" r="7" fill="#ffcc74" />
        <circle cx="102" cy="28" r="7" fill="#ffcc74" />
      </>
    )}
    {(service === "panel" || service === "browser") && (
      <>
        <path fill="#9393cf" d="M57 76h24l2 18h9v4H46v-4h9z" />
        <rect x="15" y="14" width="108" height="69" rx="7" fill="#fffdf7" />
        <path fill="#aca8ff" d="M15 27v-6q0-7 7-7h94q7 0 7 7v6z" />
        <path strokeWidth="3.5" d="M23 21h.1m7 0h.1m7 0h.1" />
        {service === "panel" ? (
          <>
            <rect x="25" y="36" width="22" height="36" rx="2" fill="#ffd18a" />
            <path d="M57 38h28M57 48h49M57 58h42" />
            <path fill="#8edacb" d="M80 66h30v8H80z" />
          </>
        ) : (
          <>
            <path fill="#ffe1ab" d="M51 33h26l10 10v34H51z" />
            <path d="M77 33v10h10M59 49h12m-12 8h20m-20 8h16" />
          </>
        )}
      </>
    )}
  </svg>
);

const Architecture = ({ copy }: { copy: Diagram }) => {
  const [scenario, setScenario] = useState<typeof scenarios[number]>("generate");
  const failed = scenario === "failure";
  const result = copy[scenario];
  const Status = failed ? TriangleAlert : CircleCheck;
  const nodes: [Service, string, string][] = scenario === "read" ? [
    ["browser", copy.browser, copy.open],
    ["cdn", "CloudFront", copy.cdn],
    ["storage", "Amazon S3", copy.origin],
  ] : [
    ["panel", copy.panel, copy.choose],
    ["api", "NestJS", copy.prepare],
    ["lambda", "AWS Lambda", failed ? copy.error : copy.render],
    ["storage", "Amazon S3", failed ? copy.skip : copy.store],
  ];

  return (
    <figure className={`${common.figure} ${common.light} ${styles.architecture}`} data-scenario={scenario}>
      <figcaption className={common.caption}>
        <h3>{copy.title}</h3>
        <div role="group" aria-label={copy.label} className={common.options}>
          {scenarios.map((id) => (
            <button key={id} type="button" aria-pressed={id === scenario} onClick={() => setScenario(id)}>
              {copy[id].label}
            </button>
          ))}
        </div>
      </figcaption>
      <ol className={styles.path}>
        {nodes.map(([service, name, action], index) => (
          <li key={service} data-service={service}>
            {index > 0 && (
              <span className={styles.connection} aria-hidden>
                {failed && service === "storage" ? <CircleX /> : <ArrowRight />}
              </span>
            )}
            <Illustration service={service} />
            <div><b>{name}</b>{action}</div>
          </li>
        ))}
      </ol>
      <div className={common.outcome} role="status" aria-atomic="true">
        <Status aria-hidden />
        <div><b>{result.title}</b><p>{result.body}</p></div>
      </div>
    </figure>
  );
};

export default Architecture;
