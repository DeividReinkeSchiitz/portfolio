import styles from "../styles.module.css";

export const Connector = () => (
  <span className={styles.connector} aria-hidden><i /></span>
);

export const Request = () => (
  <svg viewBox="0 0 124 92" aria-hidden="true" fill="none" stroke="var(--theme-card-ink)" strokeWidth="2.5" strokeLinejoin="round">
    <ellipse cx="62" cy="85" rx="50" ry="5" fill="var(--shade)" stroke="none" />
    <g transform="rotate(-7 61 46)">
      <path d="M17 34 61 9l47 25v44H17Z" fill="var(--tint)" />
      <rect x="26" y="9" width="72" height="58" rx="6" fill="var(--paper)" />
      <path d="M36 21h25m-25 8h52m-52 8h42" stroke="var(--lane)" strokeWidth="3" strokeLinecap="round" />
      <path d="m17 34 45 23 46-23v39q0 5-5 5H22q-5 0-5-5Z" fill="var(--tint)" />
      <path d="M19 76 56 53q6-4 12 0l37 23" fill="var(--paper)" />
      <circle cx="101" cy="68" r="16" fill="var(--lane)" />
      <path d="M93 68h16m-7-7 7 7-7 7" stroke="#fff" strokeLinecap="round" />
    </g>
  </svg>
);

export const Record = ({ legacy }: { legacy: boolean }) => (
  <svg viewBox="0 0 124 92" aria-hidden="true" fill="none" stroke="var(--theme-card-ink)" strokeWidth="2.5" strokeLinejoin="round">
    <ellipse cx="62" cy="81" rx="50" ry="6" fill="var(--shade)" stroke="none" />
    <path d="M18 18v48a39 13 0 0 0 78 0V18" fill="var(--tint)" />
    <ellipse cx="57" cy="18" rx="39" ry="13" fill="var(--paper)" />
    <path d="M18 32a39 13 0 0 0 78 0v17a39 13 0 0 1-78 0Z" fill="var(--paper)" />
    <path d="m28 44 7 2m-7 15 7 2" stroke="var(--lane)" strokeWidth="4" strokeLinecap="round" />
    {legacy ? (
      <g>
        <circle cx="92" cy="57" r="22" fill="var(--theme-accent-hover)" />
        <path d="M92 43v14l10 6" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    ) : (
      <g>
        <path d="M80 50V40a12 12 0 0 1 24 0v11" strokeWidth="5" />
        <rect x="72" y="47" width="40" height="31" rx="6" fill="var(--lane)" />
        <path d="M92 59v8" stroke="white" strokeWidth="5" strokeLinecap="round" />
      </g>
    )}
  </svg>
);

export const Reply = ({ active }: { active: boolean }) => (
  <svg viewBox="0 0 124 92" aria-hidden="true" fill="none" stroke="var(--theme-card-ink)" strokeWidth="2.5" strokeLinejoin="round">
    <ellipse cx="62" cy="85" rx="50" ry="5" fill="var(--shade)" stroke="none" />
    <g transform="rotate(5 64 42)">
      <rect x="12" y="14" width="96" height="62" rx="9" fill="var(--tint)" />
      <rect x="12" y="9" width="96" height="62" rx="9" fill="var(--paper)" />
      <path d="M12 28V18q0-9 9-9h78q9 0 9 9v10Z" fill="var(--tint)" />
      <path d="M23 19h1m7 0h1m7 0h1M24 42h45m-45 8h37m-37 8h23" strokeLinecap="round" stroke="var(--lane)" strokeWidth="3" />
      <circle cx="95" cy="58" r="21" fill="var(--lane)" />
      <path d={active ? "M85 58h20m-8-8 8 8-8 8" : "m85 58 7 7 13-15"} stroke="white" strokeWidth="4" strokeLinecap="round" />
    </g>
  </svg>
);
