import type { ReactNode } from "react";

export const Drawing = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 80 80" fill="none" stroke="var(--ink)" strokeWidth="2.7"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

export const BookArt = () => (
  <Drawing>
    <path fill="var(--project-color)" d="M5 21h70v45H47l-4 4h-6l-4-4H5Z" />
    <path fill="var(--paper)" d="M40 21Q27 11 10 15v44q16-4 30 5 14-9 30-5V15q-17-4-30 6Z" />
    <path d="M40 21v43M17 27q8-1 16 3m-16 5q8-1 16 3m-16 5q8-1 13 2m17-4q6-4 16-4m-16 12q6-4 13-4" strokeWidth="2.1" />
    <path fill="var(--gold)" d="M51 17v15l5-4 5 3V14q-5 0-10 3Z" strokeWidth="2" />
  </Drawing>
);

export const LambdaArt = ({ localService = false }: { localService?: boolean }) => (
  <Drawing>
    <path d="M19 6v68M33 6v68M47 6v68M61 6v68M6 19h68M6 33h68M6 47h68M6 61h68" strokeWidth="3.8" />
    <rect x="13" y="14" width="56" height="56" rx="8" fill="var(--ink)" />
    <rect x="11" y="10" width="56" height="56" rx="8" fill="var(--gold)" />
    <rect x="17" y="16" width="44" height="44" rx="5" fill="var(--paper)" strokeWidth="2" />
    <path d="M29 24h9l13 28h4m-14-20-15 20" strokeWidth="5.2" />
    {localService && (
      <g transform="translate(42 50)">
        <rect width="35" height="24" rx="4" fill="var(--project-color)" />
        <path d="M10 8l-5 4 5 4m15-8 5 4-5 4M20 5l-5 14" strokeWidth="2" />
      </g>
    )}
  </Drawing>
);

export const DatabaseArt = () => (
  <Drawing>
    <path d="M11 20h57v41c0 16-57 16-57 0Z" fill="var(--ink)" />
    <path d="M9 18h56v40c0 16-56 16-56 0Z" fill="var(--paper)" />
    <path d="M9 31c0 16 56 16 56 0V18H9Z" fill="var(--illustration-fill)" />
    <ellipse cx="37" cy="18" rx="28" ry="11" fill="var(--paper)" />
    <path d="M9 44c0 16 56 16 56 0M17 34l1 .4M17 47l1 .4M17 59l1 .4" />
    <path d="M56 65c-16-17-2-28 6-38 6 16 15 29-6 38Z" fill="var(--illustration-fill)" />
    <path d="m55 70 5-28" strokeWidth="2" />
  </Drawing>
);
