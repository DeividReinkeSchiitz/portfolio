"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { HTML_LANGUAGES } from "@/services/i18n/constants";
import type { Locale } from "@/services/i18n/types";
import { EXAMPLE_LIMIT, LOOKUP_SIZE, lookupBatches } from "../batches";
import { DatabaseArt } from "../../Components/CaseStudy/Artwork";
import { Options } from "../../Components/CaseStudy/Diagram";
import type content from "../locales/pt.json";
import common from "../styles.module.css";
import { CsvArt } from "./Artwork";
import styles from "./BatchLookups.module.css";

type Lookups = typeof content.batches.lookups;
const presets = [LOOKUP_SIZE, LOOKUP_SIZE + 1, EXAMPLE_LIMIT];
const slots = lookupBatches(EXAMPLE_LIMIT);

// A single dot pattern per square keeps the DOM small even at 2,000 names.
const DotGrid = ({ groups }: { groups: number[] }) => (
  <div className={styles.grid} aria-hidden="true">
    {slots.map((_, index) => {
      const size = groups[index] ?? 0;
      const rows = Math.floor(size / 10) * 10;
      const tail = (size % 10) * 10;
      const mask = `batch-dots-${index}`;
      return (
        <svg key={mask} viewBox="0 0 100 100" data-last={index === groups.length - 1} data-empty={!size}>
          <defs>
            <pattern id={mask} width="10" height="10" patternUnits="userSpaceOnUse">
              <circle cx="5" cy="5" r="3.6" fill="currentColor" />
            </pattern>
          </defs>
          <path d={`M0 0H100V${rows}H${tail}v10H0Z`} fill={`url(#${mask})`} />
        </svg>
      );
    })}
  </div>
);

const BatchLookups = ({ copy, locale }: { copy: Lookups; locale: Locale }) => {
  const [names, setNames] = useState(EXAMPLE_LIMIT);
  const groups = lookupBatches(names);
  const last = groups[groups.length - 1];
  const format = (count: number) => count.toLocaleString(HTML_LANGUAGES[locale]);

  return (
    <figure id="consultas" className={common.figure}>
      <Options title={copy.title} label={copy.presets} choices={presets} selected={names}
        labelFor={format} onSelect={setNames} />
      <div className={styles.flow} role="status" aria-atomic="true">
        <div className={styles.metric}>
          <CsvArt />
          <div><b>{format(names)}</b>{names === 1 ? copy.name : copy.names}</div>
        </div>
        <div className={styles.route} aria-hidden="true">
          <code>$in</code>
          <span><ArrowRight /></span>
        </div>
        <div className={styles.metric}>
          <DatabaseArt />
          <div><b>{groups.length}</b>{groups.length === 1 ? copy.query : copy.queries}</div>
        </div>
      </div>
      <div className={styles.batches}>
        <input className={common.range} type="range" aria-label={copy.range}
          min={1} max={EXAMPLE_LIMIT} value={names} onChange={(event) => setNames(event.target.valueAsNumber)} />
        <DotGrid groups={groups} />
        <div className={styles.legend}>
          <p>{copy.key}</p>
          <strong>{copy.last} · {last} {last === 1 ? copy.single : copy.unit}</strong>
        </div>
      </div>
      <p className={common.note}>{copy.note}</p>
    </figure>
  );
};

export default BatchLookups;
