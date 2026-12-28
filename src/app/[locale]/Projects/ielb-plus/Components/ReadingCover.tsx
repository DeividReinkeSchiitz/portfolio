import type { Reading } from "../readingPlan";

const ReadingCover = ({ reading }: { reading: Reading }) => {
  const water = reading === "rest" || reading === "light";
  return (
    <svg viewBox="0 0 320 130" preserveAspectRatio="xMidYMid slice" fill="none" stroke="var(--ink)" strokeWidth="3"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="320" height="130" stroke="none" fill="var(--illustration-fill)" />
      <circle cx="237" cy="63" r="34" fill="var(--gold)" />
      <path d="M23 27h42m-23-7h42m184 20h32" stroke="var(--paper)" />
      {reading === "promise" && (
        <g strokeWidth="11">
          <path d="M29 100a76 76 0 0 1 152 0" stroke="var(--gold)" />
          <path d="M40 100a65 65 0 0 1 130 0" stroke="var(--paper)" />
          <path d="M51 100a54 54 0 0 1 108 0" stroke="var(--project-color)" />
        </g>
      )}
      <path d="M-5 81q56-44 117-7t121 9q55-31 96-15v70H-5Z" fill="var(--paper)" />
      <path d="M-5 83q62 29 156-2t175 10v48H-5Z" fill="var(--project-color)" />
      {water ? (
        <>
          <path d="M-2 91h324v46H-2Z" fill="var(--illustration-fill)" />
          <path d="M201 99h68m-50 8h35m-42 8h52m-37 8h15" stroke="var(--paper)" strokeWidth="4" />
          {reading === "rest" ? (
            <>
              <path d="M72 95h89l-15 16H89Z" fill="var(--project-color)" />
              <path d="M115 93V17M109 26v61H71Z" fill="var(--paper)" />
              <path d="M121 38v49h31Z" fill="var(--gold)" />
              <path d="M65 116h55m9 0h17" />
            </>
          ) : (
            <>
              <path d="M88 38 177 9v53Z" fill="var(--paper)" stroke="none" />
              <path d="m54 111 12-64h25l12 64Z" fill="var(--paper)" />
              <path d="M61 28h35v19H61Z" fill="var(--gold)" />
              <path d="m56 28 22-15 22 15ZM63 64h31l3 15H60Z" fill="var(--project-color)" />
              <path d="M78 29v18m0 48v12" />
            </>
          )}
          <path d="M-5 83q45-1 99 24l72 30H-5ZM327 101q-43-1-83 36h83Z" fill="var(--ink)" />
        </>
      ) : (
        <>
          <path d="M-5 102q72-23 141 0t190-7v44H-5Z" fill="var(--ink)" />
          {reading === "path" && (
            <path d="M190 77q-67 5-39 19t-96 40h107q56-18 15-37t30-22Z" fill="var(--gold)" />
          )}
          {reading === "seed" && (
            <>
              <path d="M139 109V47q5-29 48-31-3 36-48 41m0 21Q130 38 84 43q7 38 55 41" fill="var(--gold)" />
              <path d="m139 83-36-26m36 1 28-26" />
              <path d="M113 113h54" stroke="var(--paper)" />
            </>
          )}
        </>
      )}
    </svg>
  );
};

export default ReadingCover;
