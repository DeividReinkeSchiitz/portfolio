import type { ReactNode } from "react";
import DemoTitle from "./DemoTitle";
import styles from "./Diagram.module.css";

interface OptionsProps<T extends string | number> {
  title: string;
  label?: string;
  choices: readonly T[];
  selected: T;
  labelFor: (value: T) => string;
  onSelect: (value: T) => void;
}

export function Options<T extends string | number>({
  title, label, choices, selected, labelFor, onSelect,
}: OptionsProps<T>) {
  return (
    <figcaption>
      <DemoTitle title={title} />
      <div role="group" aria-label={label ?? title}>
        {choices.map((value) => (
          <button key={value} type="button" aria-pressed={selected === value} onClick={() => onSelect(value)}>
            {labelFor(value)}
          </button>
        ))}
      </div>
    </figcaption>
  );
}

interface OutcomeProps {
  art: ReactNode;
  result: { title: string; body: string };
  children?: ReactNode;
}

export const Outcome = ({ art, result, children }: OutcomeProps) => (
  <div className={styles.outcome}>
    {art}
    <div>
      <div role="status" aria-atomic="true">
        <b>{result.title}</b>
        <p>{result.body}</p>
      </div>
      {children}
    </div>
  </div>
);
