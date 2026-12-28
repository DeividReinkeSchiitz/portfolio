import { messages } from "../language";

const Bubble = ({ language }: { language: "pt-BR" | "en" }) => {
  const left = language === "pt-BR";
  const outline = left
    ? "M18 0h188q18 0 18 18v46q0 18-18 18h-8l6 23-34-23H18Q0 82 0 64V18Q0 0 18 0Z"
    : "M18 0h10l-6-23L56 0h132q18 0 18 18v46q0 18-18 18H18Q0 82 0 64V18Q0 0 18 0Z";

  return (
    <g transform={left ? "translate(18 139) rotate(-6)" : "translate(354 362) rotate(6)"}>
      <g lang={language}>
        <path d={outline} transform="translate(4 5)" fill="var(--outline)" />
        <path d={outline} stroke="var(--outline)" strokeWidth="3" fill={left ? "var(--paper)" : "var(--theme-accent)"} />
        <g fill="var(--theme-card-ink)" fontWeight="800">
          <text x="20" y="29" fontSize="18">{language}</text>
          <text x="20" y="62" fontSize="23">{messages[language].finished}</text>
        </g>
        <path transform={left ? "translate(174 23)" : "translate(156 23)"} d="m0 0 6 6 12-13m-5 9 4 4L29-7"
          stroke="var(--theme-card-ink)" strokeWidth="3" />
      </g>
    </g>
  );
};

const Cover = ({ screen, description }: { screen: string; description: string }) => (
  <svg viewBox="0 0 580 544" role="img" aria-label={description} fill="none" strokeLinejoin="round" strokeLinecap="round">
    <defs>
      <clipPath id="int6-screen"><rect width="480" height="940" rx="80" /></clipPath>
    </defs>
    <g transform="rotate(9 282 275) translate(162 40) scale(.5)">
      <rect x="-9" y="-6" width="496" height="966" rx="88" fill="var(--outline)" />
      <rect x="-7" y="-7" width="494" height="954" rx="87" fill="#7498b5" stroke="var(--outline)" strokeWidth="6" />
      <rect width="480" height="940" rx="80" fill="white" />
      {/* Frame the phone within the original 600 × 1299 store artwork. */}
      <image href={screen} x="-60" y="-393" width="600" height="1299" clipPath="url(#int6-screen)" />
      <rect x="177" y="918" width="126" height="8" rx="4" fill="var(--theme-card-ink)" />
    </g>
    <Bubble language="pt-BR" />
    <Bubble language="en" />
  </svg>
);

export default Cover;
