import { Drawing } from "../../Components/CaseStudy/Artwork";

export const RouterShape = () => (
  <>
    <rect x="10" y="19" width="6" height="36" rx="3" fill="var(--paper)" />
    <rect x="63" y="19" width="6" height="36" rx="3" fill="var(--paper)" />
    <rect x="7" y="49" width="68" height="22" rx="6" fill="var(--ink)" />
    <rect x="5" y="45" width="68" height="22" rx="6" fill="var(--paper)" />
    <circle cx="15" cy="56" r="3" fill="var(--lime)" />
    <circle cx="26" cy="56" r="3" fill="var(--illustration-fill)" />
    <path d="M48 56h4m5 0h7" strokeWidth="3.5" />
    <path d="M21 18q18-16 36 0M27 25q12-11 24 0M33 32q6-6 12 0" strokeWidth="4" />
    <circle cx="39" cy="38" r="2.4" fill="var(--ink)" stroke="none" />
  </>
);

export const Router = () => <Drawing><RouterShape /></Drawing>;

export const Request = () => (
  <Drawing>
    <rect x="15" y="8" width="40" height="66" rx="7" fill="var(--ink)" />
    <rect x="12" y="5" width="40" height="66" rx="7" fill="var(--paper)" />
    <path d="M12 17v-5q0-7 7-7h26q7 0 7 7v5Z" fill="var(--project-color)" />
    <path d="M28 11h8" stroke="white" strokeWidth="2.2" />
    <path d="M26 65h12M21 30q11-10 22 0M26 36q6-6 12 0" />
    <circle cx="32" cy="42" r="2" fill="var(--ink)" stroke="none" />
    <circle cx="57" cy="54" r="17" fill="var(--lime)" />
    <path d="M49 54h16m-7-7 7 7-7 7" strokeWidth="3.4" />
  </Drawing>
);

export const LegacyRecord = ({ missing }: { missing: boolean }) => (
  <Drawing>
    <path d="M14 10h36l13 13v51H14Z" fill="var(--ink)" />
    <path d="M11 6h36l13 13v51H11Z" fill="var(--paper)" />
    <path d="M47 6v14h13" fill="var(--illustration-fill)" />
    <path d="M20 18h16m-16 9h29m-29 9h18" />
    <rect x="20" y="46" width="19" height="10" rx="2" fill={missing ? "none" : "var(--lime)"}
      strokeDasharray={missing ? "3 4" : undefined} strokeWidth="2" />
    <circle cx="55" cy="55" r="18" fill="var(--illustration-fill)" />
    <path d="M55 44v11l8 5" />
  </Drawing>
);

export const Translator = () => (
  <Drawing>
    <path d="M5 11h43v35H26L14 56V46H5Z" fill="var(--ink)" />
    <path d="M4 8h42v34H23L12 51v-9H4Z" fill="var(--paper)" />
    <path d="m13 34 8-19h2l8 19m-15-6h12" strokeWidth="3.3" />
    <path d="M32 30h43v34h-9v10L54 64H32Z" fill="var(--project-color)" />
    <path d="M47 50h15c0-12-15-12-15 0 0 9 10 10 15 6" stroke="white" strokeWidth="3.4" />
    <path d="m53 37 5-3" stroke="var(--lime)" strokeWidth="3.3" />
  </Drawing>
);

export const Contexts = ({ isolated }: { isolated: boolean }) => (
  <Drawing>
    <path d={isolated ? "M15 24h50M15 56h50" : "M15 24h12v32H15m12-16h25m13-16H52v32h13"} strokeWidth="3.5" />
    {[24, 56].map((y) => (
      <g key={y} transform={`translate(0 ${y})`}>
        <rect x="4" y="-10" width="19" height="20" rx="4" fill="var(--paper)" />
        <path d="M10-3v6m7-6v6" />
        <rect x="58" y="-10" width="18" height="20" rx="4" fill="var(--illustration-fill)" />
      </g>
    ))}
    {isolated ? (
      <>
        <circle cx="40" cy="24" r="8" fill="var(--lime)" />
        <circle cx="40" cy="56" r="8" fill="var(--project-color)" />
      </>
    ) : <circle cx="40" cy="40" r="10" fill="var(--lime)" />}
  </Drawing>
);

export const Reply = ({ changed }: { changed: boolean }) => (
  <Drawing>
    <path d="M11 16h60v42H40L23 71V58H11Z" fill="var(--ink)" />
    <path d="M7 12h60v42H35L19 66V54H7Z" fill="var(--paper)" />
    <path d="M17 24h31m-31 9h38m-38 9h18" />
    <circle cx="58" cy="54" r="17" fill={changed ? "var(--lime)" : "var(--project-color)"} />
    <path d={changed ? "M58 45v10m0 7v.2" : "m50 54 6 6 10-12"}
      stroke={changed ? "var(--ink)" : "white"} strokeWidth="3.8" />
  </Drawing>
);
