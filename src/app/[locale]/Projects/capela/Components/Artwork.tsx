import type { ReactNode } from "react";

const Drawing = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 80 80" fill="none" stroke="var(--ink)" strokeWidth="2.7"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

export const BellArt = ({ silent = false }: { silent?: boolean }) => (
  <Drawing>
    <circle cx="41" cy="42" r="34" fill="var(--ink)" />
    <circle cx="39" cy="39" r="34" fill="var(--gold)" />
    <path fill="var(--paper)" d="M22 50q5-4 5-13c0-20 24-20 24 0q0 9 5 13Z" />
    <path d="M35 54q4 7 8 0M39 19v4" />
    {silent ? <path d="m20 21 38 36" strokeWidth="4" /> : <path d="M23 26q-4 4-4 10m36-10q4 4 4 10" />}
  </Drawing>
);

export const CalendarArt = () => (
  <Drawing>
    <rect x="7" y="18" width="62" height="51" rx="6" fill="var(--ink)" />
    <rect x="5" y="14" width="62" height="51" rx="6" fill="var(--paper)" />
    <path d="M5 28v-8q0-6 6-6h50q6 0 6 6v8Z" fill="var(--project-color)" />
    <path d="M17 9v10M30 9v10M43 9v10M56 9v10" strokeWidth="4" />
    <path d="M12 36h47v21H12zm0 10h47M24 36v21M36 36v21M48 36v21" strokeWidth="1.6" />
    <path fill="var(--gold)" d="M24 36h12v10H24z" strokeWidth="1.6" />
    <circle cx="57" cy="56" r="17" fill="var(--paper)" />
    <path d="M57 45v11l-8 4" />
    <circle cx="57" cy="56" r="2.5" fill="var(--project-color)" stroke="none" />
  </Drawing>
);

export const BookArt = () => (
  <Drawing>
    <path fill="var(--project-color)" d="M5 21h70v45H47l-4 4h-6l-4-4H5Z" />
    <path fill="var(--paper)" d="M40 21Q27 11 10 15v44q16-4 30 5 14-9 30-5V15q-17-4-30 6Z" />
    <path d="M40 21v43M17 27q8-1 16 3m-16 5q8-1 16 3m-16 5q8-1 13 2m17-4q6-4 16-4m-16 12q6-4 13-4" strokeWidth="2.1" />
    <path fill="var(--gold)" d="M51 17v15l5-4 5 3V14q-5 0-10 3Z" strokeWidth="2" />
  </Drawing>
);

export const GestureArt = () => (
  <Drawing>
    <path d="M19 37V8m-9 10 9-10 9 10" strokeWidth="3.8" />
    <path fill="var(--paper)" d="M34 65q-5-6-7-12l-8-12c-3-6 3-10 8-6l7 7V17c0-7 10-7 10 0v17c0-7 10-7 10 0v3c0-6 9-6 9 0v4c0-5 9-5 9 1v6q0 8-9 17Z" />
    <path d="M44 31v9m10-6v8m9-4v6m-29-2q8 1 9 9" />
    <rect x="30" y="62" width="37" height="12" rx="3" fill="var(--project-color)" />
    <circle cx="59" cy="68" r="2" fill="var(--ink)" stroke="none" />
  </Drawing>
);

export const TimerArt = () => (
  <Drawing>
    <path d="M40 11v10M59 25l6-7m-4-3 8 7" strokeWidth="4" />
    <rect x="31" y="5" width="18" height="8" rx="2" fill="var(--gold)" />
    <circle cx="42" cy="47" r="28" fill="var(--ink)" />
    <circle cx="40" cy="45" r="28" fill="var(--project-color)" />
    <circle cx="40" cy="45" r="22" fill="var(--paper)" />
    <path d="M40 25a20 20 0 0 1 17 30L40 45Z" fill="var(--gold)" stroke="none" />
    <path d="M40 26v3m0 32v3M21 45h3m32 0h3M40 45l12-9" />
    <circle cx="40" cy="45" r="2.7" fill="var(--ink)" />
  </Drawing>
);

export const PhoneArt = () => (
  <Drawing>
    <rect x="18" y="6" width="39" height="67" rx="8" fill="var(--ink)" />
    <rect x="15" y="4" width="39" height="67" rx="8" fill="var(--paper)" />
    <path d="M30 10h9M29 65h11" />
    <rect x="23" y="20" width="30" height="28" rx="6" fill="var(--project-color)" />
    <path d="M36 42V26m-5 5h10" stroke="var(--paper)" />
    <path fill="var(--gold)" d="m40 51 23-23q2-2 5 1l3 3q3 3 1 5L49 60l-12 3Z" />
    <path d="m40 51 9 9m9-27 9 9" />
  </Drawing>
);

export const GatewayArt = () => (
  <Drawing>
    <rect x="8" y="16" width="63" height="51" rx="6" fill="var(--ink)" />
    <rect x="5" y="13" width="63" height="51" rx="6" fill="var(--paper)" />
    <path d="M5 26v-7q0-6 6-6h51q6 0 6 6v7Z" fill="var(--project-color)" />
    <path d="M13 20h1m6 0h1m6 0h1M23 37l-8 7 8 7m23-14 8 7-8 7M38 34l-7 20" strokeWidth="3.1" />
    <path d="M51 57h24m-8-8 8 8-8 8" stroke="var(--ink)" strokeWidth="5" />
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
    <path d="M9 31c0 16 56 16 56 0V18H9Z" fill="var(--mint)" />
    <ellipse cx="37" cy="18" rx="28" ry="11" fill="var(--paper)" />
    <path d="M9 44c0 16 56 16 56 0M17 34l1 .4M17 47l1 .4M17 59l1 .4" />
    <path d="M56 65c-16-17-2-28 6-38 6 16 15 29-6 38Z" fill="var(--mint)" />
    <path d="m55 70 5-28" strokeWidth="2" />
  </Drawing>
);

export const PublishArt = () => (
  <Drawing>
    <path d="m18 45 8 23q1 4 6 2l5-2-7-25Z" fill="var(--gold)" />
    <path d="M7 31h14v19H7Z" fill="var(--ink)" />
    <path d="M12 26h14q10 0 28-14v52Q36 51 26 51H12Z" fill="var(--paper)" />
    <path d="M12 26h15v25H12Z" fill="var(--project-color)" />
    <ellipse cx="54" cy="38" rx="7" ry="26" fill="var(--gold)" />
    <path d="m66 25 6-5m-5 18h8m-9 13 6 5" strokeWidth="3.5" />
  </Drawing>
);

export const QueueArt = () => (
  <Drawing>
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(${6 + 8 * i} ${8 + 12 * i})`}>
        <rect x="1" y="3" width="51" height="36" rx="5" fill="var(--ink)" />
        <rect width="51" height="36" rx="5" fill={["var(--project-color)", "var(--gold)", "var(--paper)"][i]} />
        <path d="m2 4 20 15q4 3 8 0L49 4M2 34l16-17m15 0 16 17" />
      </g>
    ))}
  </Drawing>
);

export const PublishedPageArt = () => (
  <Drawing>
    <rect x="12" y="8" width="51" height="64" rx="6" fill="var(--ink)" />
    <rect x="9" y="5" width="51" height="64" rx="6" fill="var(--paper)" />
    <rect x="16" y="12" width="37" height="25" rx="2" fill="var(--gold)" />
    <path d="M16 24q10 8 20 5l17-4v12H16Z" fill="var(--project-color)" />
    <path d="M38 17v15m-5-10h10M17 44h26m-26 8h18m-18 8h20" />
    <circle cx="58" cy="57" r="17" fill="var(--mint)" />
    <path d="m50 57 6 6 10-12" strokeWidth="3.8" />
  </Drawing>
);
