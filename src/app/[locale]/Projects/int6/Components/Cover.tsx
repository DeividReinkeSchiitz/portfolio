import { messages } from "../language";

const Cover = ({ language }: { language: "pt-BR" | "en" }) => (
  <svg viewBox="0 0 590 480" aria-hidden="true" fill="none" strokeLinejoin="round" strokeLinecap="round">
    <circle cx="316" cy="238" r="224" fill="#103e80" />
    <circle cx="316" cy="238" r="200" stroke="#3576c5" strokeDasharray="3 8" />
    <circle cx="431" cy="138" r="81" fill="#ffcf70" />
    <path stroke="#fff0b6" strokeWidth="5" d="M491 94h64m-44 12h19m-95 32h111" />
    <path fill="#2159a4" d="M70 320v-79h30v-26h53v48h37v-87h42v46h38v43l96-37 38 21 31-38h24v-55h41v85h30v-38h24v117Z" />
    <path d="M164 320h398" stroke="#65c3ff" strokeWidth="2" />
    <g stroke="#061e44" strokeWidth="4">
      <path d="M21 83q61 51 135 29t225-89M25 108q48 34 131 14t197-91" />
      <path d="M123 100q218 131 448 41M123 105q211 142 447 54" />
      <path d="M102 353 112 60h16l4 293" fill="#558bcd" />
      <path d="M66 87h111v13H66zm24-13v13m63-13v13" fill="#9acff8" />
      <path d="m78 101 39 38 41-38M97 225h43m-43 12h43M89 323h60" />
      <path d="M112 211q-1 66 53 55 44-9 3-75" />
      <path d="M95 140h56l13 12v53l-13 10H95Z" fill="#2b69ba" />
      <rect x="85" y="140" width="68" height="75" rx="8" fill="#ccedff" />
      <rect x="96" y="151" width="46" height="44" rx="5" fill="#0c3d78" />
      <circle cx="119" cy="173" r="14" stroke="#45e2d1" />
      <path stroke="#45e2d1" d="M120 165a8 8 0 1 1-8 8m8-8h12" />
      <path d="M99 204h9m7 0h8m6 0h8M102 216v7m16-7v7m16-7v7" />
      <path d="M443 260h67l24 29v61h-91Z" fill="#a6dcff" />
      <path d="m500 256-43 32v62h76v-62Z" fill="#fff6d8" />
      <path d="m447 289 51-43 48 43" strokeWidth="11" />
      <path d="m447 289 51-43 48 43" stroke="#529bf3" strokeWidth="4" />
      <path d="M472 342v-34h17v34m12-38h18v15h-18Z" fill="#3366bb" />
      <path d="M443 349h117" />
    </g>
    <path d="M118 221v56q0 15 17 15h58q17 0 17 16v31h287v-31" stroke="#65ecdc" strokeWidth="4" />
    <path d="M486 295q11-11 22 0m-28-7q17-17 34 0" stroke="#1360b6" strokeWidth="4" />
    <circle cx="497" cy="300" r="3" fill="#1360b6" />
    <g transform="rotate(9 319 228)">
      <rect x="209" y="48" width="212" height="366" rx="34" fill="#071f46" />
      <rect x="216" y="38" width="212" height="366" rx="34" fill="#438be9" stroke="#061e44" strokeWidth="4" />
      <rect x="222" y="38" width="206" height="360" rx="32" fill="#f5fcff" stroke="#061e44" strokeWidth="4" />
      <rect x="297" y="48" width="56" height="10" rx="5" fill="#061e44" />
      <g fill="#1e569d">
        <rect x="242" y="76" width="73" height="10" rx="5" />
        <rect x="242" y="94" width="114" height="5" rx="2" fill="#9bc3eb" />
        <circle cx="395" cy="86" r="13" fill="#245ebe" />
      </g>
      <path d="m389 86 4 4 8-9" stroke="white" strokeWidth="3" />
      <rect x="239" y="115" width="172" height="167" rx="14" fill="#c7e4f7" />
      <path fill="#8de0ce" d="m239 202 65-32 32 63-97 34Zm114-87h41q17 0 17 17v23l-36 18Z" />
      <path d="m243 201 158-80m-127-6 82 164m-115-30 167-85m-157 110 54-36m49-120 55 108" stroke="#f8ffff" strokeWidth="10" />
      <path d="m262 252 64-33-14-26 39-19" stroke="#154cbe" strokeWidth="5" />
      <circle cx="262" cy="252" r="8" fill="#154cbe" stroke="white" strokeWidth="3" />
      <path d="M350 192q-29-30-29-46a29 29 0 1 1 58 0q0 16-29 46Z" fill="#ffbf55" stroke="#113673" strokeWidth="3" />
      <circle cx="350" cy="146" r="10" fill="#fff7d8" stroke="#113673" strokeWidth="3" />
      <rect x="297" y="382" width="55" height="5" rx="2" fill="#0c2d5b" />
    </g>
    <g transform="rotate(-5 257 346)">
      <rect x="88" y="308" width="327" height="100" rx="17" fill="#051c42" />
      <rect x="88" y="300" width="327" height="100" rx="17" fill="#f6fcff" stroke="#061e44" strokeWidth="3" />
      <circle cx="136" cy="350" r="27" fill="#63e7cd" />
      <path d="m124 349 9 10 16-19" stroke="#0b3760" strokeWidth="5" />
      <g fill="#0c2e5d" fontWeight="800">
        <text x="180" y="338" fontSize="17" fill="#2057ad">{language}</text>
        <text x="180" y="372" fontSize="24">{messages[language].finished}</text>
      </g>
      <path d="M346 327h42m-28 8h28" stroke="#95c5ee" strokeWidth="4" />
    </g>
    <path d="M48 178v22m-11-11h22m418 209v19m-10-10h20m-27-386v18m-9-9h18" stroke="#8edffe" strokeWidth="3" />
    <path d="M44 303h33m341 134h71m-55 10h25" stroke="#3876bb" strokeWidth="3" />
  </svg>
);

export default Cover;
