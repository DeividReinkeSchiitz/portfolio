import { messages } from "../language";
import { RouterShape } from "./FlowArt";

const Bubble = ({ language }: { language: "pt-BR" | "en" }) => {
  const english = language === "en";
  const shape = "M12 0h206q12 0 12 12v64q0 12-12 12H47l-24 18V88H12Q0 88 0 76V12Q0 0 12 0Z";
  return (
    <g lang={language} transform={english ? "translate(320 337) rotate(5)" : "translate(282 222) rotate(-4)"}>
      <path d={shape} transform="translate(4 5)" fill="var(--ink)" />
      <path d={shape} fill={english ? "var(--illustration-fill)" : "var(--paper)"} />
      <path d="M17 20h9m-9 8h16m-16 8h9" strokeWidth="3" />
      <path d="m180 27 7 7 14-15m-12 10 6 6 14-15" stroke="var(--project-color)" strokeWidth="3.5" />
      <g stroke="none" fill="var(--ink)" fontWeight="800">
        <text x="43" y="34" fontSize="19">{language}</text>
        <text x="16" y="69" fontSize="24">{messages[language].finished}</text>
      </g>
    </g>
  );
};

const Cover = ({ screen, description }: { screen: string; description: string }) => (
  <svg viewBox="0 0 580 494" role="img" aria-label={description} overflow="visible"
    fill="none" stroke="var(--ink)" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
    <clipPath id="int6-screen"><rect width="480" height="940" rx="80" /></clipPath>
    <g transform="translate(58 52) rotate(-7 145 276) scale(.59)">
      <rect x="1" y="5" width="496" height="966" rx="88" fill="var(--ink)" />
      <rect x="-7" y="-7" width="494" height="954" rx="87" fill="var(--illustration-fill)" strokeWidth="6" />
      <rect width="480" height="940" rx="80" fill="white" stroke="none" />
      <image href={screen} x="-60" y="-393" width="600" height="1299" clipPath="url(#int6-screen)" />
      <rect x="177" y="918" width="126" height="8" rx="4" fill="var(--ink)" />
    </g>
    <g transform="translate(356 35) rotate(6 82 82) scale(2.15)" strokeWidth="2.4">
      <path d="M21 18q18-16 36 0M27 25q12-11 24 0M33 32q6-6 12 0" stroke="var(--paper)" strokeWidth="6" />
      <RouterShape />
    </g>
    <Bubble language="pt-BR" />
    <Bubble language="en" />
  </svg>
);

export default Cover;
