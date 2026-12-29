import type { ReactNode } from "react";

interface ResearchFigureProps {
  title: string;
  caption?: string;
  children: ReactNode;
  controls?: {
    choices: [string, string];
    second: boolean;
    onChange: (second: boolean) => void;
  };
}

export default function ResearchFigure({ title, caption, controls, children }: ResearchFigureProps) {
  // Render
  return (
    <figure
      className="
        !my-4 min-w-0 rounded-xl border border-[var(--theme-border)] bg-[#fff9e9] p-2.5
        text-[13px] font-medium leading-normal text-[var(--theme-card-ink)] shadow-[2px_2px_0_currentColor]
        min-[400px]:p-4 sm:text-sm
      "
    >
      <figcaption className="flex flex-wrap items-center justify-between gap-3">
        <span className="grid gap-0.5">
          <strong className="text-sm sm:text-[15px]">{title}</strong>
          {caption && <span className="text-xs text-[var(--theme-card-muted)] sm:text-[13px]">{caption}</span>}
        </span>
        {controls && (
          <span role="group" aria-label={title} className="inline-flex flex-wrap gap-1 rounded-lg border border-current p-[3px]">
            {controls.choices.map((label, index) => (
              <button
                key={label}
                type="button"
                aria-pressed={controls.second === (index === 1)}
                onClick={() => controls.onChange(index === 1)}
                className="
                  min-h-11 rounded-md px-1.5 text-xs font-bold leading-tight underline-offset-4
                  hover:underline aria-pressed:bg-[var(--figure-ink,#23435b)] aria-pressed:text-[#fff9e9]
                  min-[400px]:px-2.5 sm:text-sm [@media(pointer:fine)]:min-h-8
                "
              >
                {label}
              </button>
            ))}
          </span>
        )}
      </figcaption>
      {children}
    </figure>
  );
}

interface ResultsTableProps {
  label: string;
  children: ReactNode;
}

export const ResultsTable = ({ label, children }: ResultsTableProps) => (
  <table
    aria-label={label}
    className="
      my-2 w-full border-collapse text-right text-[11.5px] tabular-nums min-[375px]:text-xs sm:text-sm
      [&_th]:font-bold [&_th:first-child]:text-left [&_thead]:text-[#0a5a78]
      [&_tr]:border-b [&_tr]:border-[color-mix(in_srgb,currentColor_20%,transparent)] [&_tbody_tr:last-child]:border-none
      [&_td]:p-1 [&_th]:p-1 [&_td:last-child]:pr-0 [&_th:first-child]:pl-0 [&_th:last-child]:pr-0
      min-[400px]:[&_th]:py-2
    "
  >
    {children}
  </table>
);

interface FindingProps {
  children: ReactNode;
}

export const Finding = ({ children }: FindingProps) => (
  <p role="status" className="border-t border-[color-mix(in_srgb,currentColor_20%,transparent)] pt-2.5">{children}</p>
);
