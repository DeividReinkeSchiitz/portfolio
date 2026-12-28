import { Drawing } from "../../Components/CaseStudy/Artwork";

const Mark = ({ interrupted }: { interrupted: boolean }) => (
  <g transform="translate(59 57)">
    <circle r="16" fill={interrupted ? "var(--gold)" : "var(--paper)"} />
    <path d={interrupted ? "M-5-5 5 5M-5 5 5-5" : "m-7 0 5 5L8-6"} strokeWidth="3.6" />
  </g>
);

export const PdfArt = ({ failed = false }: { failed?: boolean }) => (
  <Drawing>
    <path d="M19 10h32l14 15v49H19Z" fill="var(--ink)" />
    <path d="M16 6h32l14 15v49H16Z" fill="var(--paper)" />
    <path d="M48 6v15h14" fill="var(--illustration-fill)" />
    <rect x="6" y="24" width="43" height="21" rx="4" fill="var(--project-color)" />
    <text x="27.5" y="39" fontSize="13" fontWeight="850" textAnchor="middle" stroke="none" fill="white">PDF</text>
    <path d="M23 53h13M23 60h10" />
    <Mark interrupted={failed} />
  </Drawing>
);

export const MonitorArt = ({ document = false }: { document?: boolean }) => (
  <Drawing>
    <path d="M31 58h18l2 11h8v3H21v-3h8Z" fill="var(--illustration-fill)" />
    <rect x="7" y="12" width="68" height="49" rx="6" fill="var(--ink)" />
    <rect x="5" y="9" width="68" height="49" rx="6" fill="var(--paper)" />
    <path d="M5 21v-6q0-6 6-6h56q6 0 6 6v6Z" fill="var(--illustration-fill)" />
    <path d="M12 15h.2m6 0h.2m6 0h.2" strokeWidth="3.4" />
    {document ? (
      <>
        <path d="M29 26h16l6 6v21H29Z" fill="var(--gold)" />
        <path d="M44 26v7h7M34 39h12m-12 7h9" strokeWidth="2" />
      </>
    ) : (
      <>
        <rect x="12" y="28" width="15" height="23" rx="2" fill="var(--gold)" />
        <path d="M34 30h29M34 37h21" />
        <rect x="46" y="44" width="19" height="7" rx="2" fill="var(--project-color)" />
      </>
    )}
  </Drawing>
);

export const ApiArt = () => (
  <Drawing>
    {[46, 26, 6].map((y, i) => (
      <g key={y} transform={`translate(8 ${y})`}>
        <rect x="3" y="4" width="61" height="22" rx="5" fill="var(--ink)" />
        <rect width="61" height="22" rx="5" fill={i === 2 ? "var(--illustration-fill)" : "var(--paper)"} />
        <circle cx="11" cy="11" r="3.6" fill="var(--gold)" />
        <path d="M39 11h14" />
      </g>
    ))}
    <rect x="32" y="47" width="43" height="26" rx="5" fill="var(--project-color)" />
    <path d="m44 55-6 5 6 5m19-10 6 5-6 5m-7-13-5 16" stroke="white" />
  </Drawing>
);

export const StorageArt = () => (
  <Drawing>
    <path d="M9 19h62l-7 44c-3 12-45 12-48 0Z" fill="var(--illustration-fill)" />
    <ellipse cx="40" cy="19" rx="31" ry="11" fill="var(--paper)" />
    <ellipse cx="40" cy="19" rx="23" ry="5" fill="var(--project-color)" />
    <path d="M29 36h15l8 8v18H29Z" fill="var(--paper)" />
    <path d="M44 36v8h8M34 49h13m-13 6h9" strokeWidth="2" />
  </Drawing>
);

export const NetworkArt = () => (
  <Drawing>
    <circle cx="42" cy="43" r="32" fill="var(--ink)" />
    <circle cx="39" cy="39" r="32" fill="var(--illustration-fill)" />
    <ellipse cx="39" cy="39" rx="15" ry="32" />
    <path d="M7 39h64M14 20q25 13 50 0M14 58q25-13 50 0" strokeWidth="2" />
    <path d="m11 57 27-18 27-19" stroke="var(--project-color)" strokeWidth="4" />
    <g fill="var(--gold)"><circle cx="11" cy="57" r="6" /><circle cx="38" cy="39" r="6" /><circle cx="65" cy="20" r="6" /></g>
  </Drawing>
);

export const CsvArt = () => (
  <Drawing>
    <path d="M17 9h34l15 15v50H17Z" fill="var(--ink)" />
    <path d="M14 5h34l15 15v50H14Z" fill="var(--paper)" />
    <path d="M48 5v15h15" fill="var(--gold)" />
    <rect x="22" y="35" width="33" height="27" rx="2" fill="var(--illustration-fill)" />
    <path d="M22 44h33M22 53h33M34 35v27" strokeWidth="2" />
    <rect x="5" y="11" width="39" height="18" rx="4" fill="var(--project-color)" />
    <text x="24.5" y="24" fill="white" stroke="none" textAnchor="middle" fontSize="12" fontWeight="850">CSV</text>
  </Drawing>
);

export const CommandArt = () => (
  <Drawing>
    <rect x="7" y="16" width="68" height="52" rx="7" fill="var(--ink)" />
    <rect x="5" y="12" width="68" height="52" rx="7" fill="var(--project-color)" />
    <path d="M5 26v-7q0-7 7-7h54q7 0 7 7v7Z" fill="var(--paper)" />
    <path d="M12 19h.5m6 0h.5m6 0h.5" strokeWidth="3.4" />
    <path d="m17 36 11 9-11 9m18 0h16" stroke="white" strokeWidth="4" />
  </Drawing>
);

export const ReceiptArt = ({ blocked = false }: { blocked?: boolean }) => (
  <Drawing>
    <path d="M9 18h61v45H9Z" fill="var(--ink)" />
    <rect x="6" y="15" width="62" height="45" rx="5" fill="var(--paper)" />
    <path d="m8 17 25 20q4 3 8 0l25-20M8 58l22-21m36 21L44 37" />
    <Mark interrupted={blocked} />
  </Drawing>
);

export const ReaderArt = ({ active }: { active: boolean }) => (
  <Drawing>
    <rect x="7" y="16" width="64" height="49" rx="6" fill="var(--ink)" />
    <rect x="5" y="13" width="64" height="49" rx="6" fill="var(--paper)" />
    <path d="M5 25v-6q0-6 6-6h52q6 0 6 6v6Z" fill="var(--illustration-fill)" />
    <path d="M49 13v19l6-4 6 4V13Z" fill="var(--gold)" />
    <circle cx="23" cy="43" r="12" fill="var(--illustration-fill)" />
    <circle cx="23" cy="40" r="4" fill="var(--paper)" strokeWidth="2" />
    <path d="M15 51q8-12 16 0-8 8-16 0Z" fill="var(--project-color)" strokeWidth="2" />
    <path d="M41 38h14m-14 7h9" />
    <circle cx="59" cy="58" r="15" fill={active ? "var(--gold)" : "var(--paper)"} />
    <path d={active ? "m52 58 5 5 9-11" : "M55 52v12m8-12v12"} strokeWidth="3.6" />
  </Drawing>
);
