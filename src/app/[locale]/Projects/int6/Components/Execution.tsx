"use client";

import { Hourglass, Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { Options, Outcome } from "../../Components/CaseStudy/Diagram";
import { getExecutionSteps } from "../language";
import type content from "../locales/pt.json";
import common from "../styles.module.css";
import { Contexts, Reply, Router } from "./FlowArt";
import styles from "./Execution.module.css";

const strategies = ["isolated", "global"] as const;
type Strategy = typeof strategies[number];

const Execution = ({ copy }: { copy: typeof content.race }) => {
  const [strategy, setStrategy] = useState<Strategy>("isolated");
  const isolated = strategy === "isolated";
  const steps = getExecutionSteps(isolated);
  const last = steps.length - 1;
  const [step, setStep] = useState(last);
  const [playing, setPlaying] = useState(false);

  const PlaybackIcon = playing ? Pause : step === last ? RotateCcw : Play;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      setStep(step + 1);
      if (step + 1 === last) setPlaying(false);
    }, 2500);
    return () => window.clearTimeout(timer);
  }, [playing, step, last]);

  const selectStep = (index: number) => {
    setPlaying(false);
    setStep(index);
  };

  const selectStrategy = (value: Strategy) => {
    setStrategy(value);
    selectStep(last);
  };

  return (
    <figure id="ordem-de-execucao" className={common.figure}>
      <Options title={copy.title} label={copy.label} choices={strategies} selected={strategy}
        labelFor={(id) => copy[id]} onSelect={selectStrategy} />
      <Outcome art={<Contexts isolated={isolated} />} result={{
        title: isolated ? copy.isolatedHeading : copy.sharedHeading,
        body: isolated ? copy.isolatedText : copy.sharedText,
      }} />
      <div className={styles.timeline} role="group" aria-label={copy.title}>
        {steps.map(({ event, flow: { id, initial, response } }, index) => {
          const begin = event === "begin";
          const changed = !begin && response !== initial;
          return (
            <button key={`${id}-${event}`} type="button" className={styles.step}
              aria-pressed={step === index} onClick={() => selectStep(index)}>
              <span className={styles.icon}>
                <span>{index + 1}</span>
                {begin ? <Router /> : <Reply changed={changed} />}
              </span>
              <b>{copy.flow} {id}<span> · </span><span>{copy[event]}</span></b>
              <strong data-changed={changed}>{begin ? initial : response}</strong>
              {!begin && <span className="sr-only">{changed ? copy.wrong : copy.correct}</span>}
            </button>
          );
        })}
        <span className={styles.wait} aria-hidden>
          <span><Hourglass size={16} />{copy.wait}</span>
        </span>
        <span className={styles.short} aria-hidden />
      </div>
      <div className={styles.playback}>
        <button type="button" onClick={() => {
          if (step === last) setStep(0);
          setPlaying(!playing);
        }}>
          <PlaybackIcon size={17} aria-hidden />
          {playing ? copy.pause : step === last ? copy.replay : copy.resume}
        </button>
        <p role="status" aria-atomic="true">
          <b>{step + 1}/{steps.length}</b> {copy.steps[steps[step].description]}
        </p>
      </div>
      <p className={styles.note}>{copy.note}</p>
    </figure>
  );
};

export default Execution;
