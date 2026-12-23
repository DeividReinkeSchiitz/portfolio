type Subject = "csv" | "database" | "command";

const ImportArt = ({ subject }: { subject: Subject }) => (
  <svg viewBox="0 0 132 108" aria-hidden="true" fill="none"
    stroke="#191846" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx="66" cy="96" rx="51" ry="8" fill="#8583d8" opacity=".34" stroke="none" />
    {subject === "csv" && (
      <>
        <rect x="30" y="13" width="68" height="80" rx="5" fill="#aca8ff" transform="rotate(-12 64 53)" />
        <path d="M41 6h44l21 21v63q0 5-5 5H41q-5 0-5-5V11q0-5 5-5Z" fill="#fffbf1" />
        <path d="M85 6v21h21" fill="#ffd184" />
        <rect x="47" y="41" width="47" height="41" rx="3" fill="#c0eee3" />
        <path d="M47 53h47M47 67h47M65 41v41" />
        <rect x="20" y="14" width="55" height="23" rx="4" fill="#ffcc75" />
        <text x="47" y="31" textAnchor="middle" stroke="none" fill="#201e54" fontSize="16" fontWeight="850">CSV</text>
      </>
    )}
    {subject === "database" && (
      <>
        {[76, 53, 30].map((y) => (
          <g key={y} transform={`translate(0 ${y})`}>
            <path d="M21-10v15a45 15 0 0 0 90 0v-15Z" fill="#61c8b6" />
            <path d="M85-1v18l7-1V-1Z" fill="#36a79e" stroke="none" />
            <ellipse cy="-10" cx="66" rx="45" ry="15" fill="#b0f2de" />
            <path d="M34 7h.2m7 2h.2" strokeWidth="3.5" />
          </g>
        ))}
        <g transform="translate(81 56)">
          <path d="m23 24 16 17" strokeWidth="11" />
          <path d="m23 24 16 17" strokeWidth="6" stroke="#ffa65b" />
          <circle cx="13" cy="12" r="17" fill="#ffda94" />
          <circle cx="13" cy="12" r="12" fill="#fff9ec" />
          <path d="M6 11q0-6 7-6" stroke="#8080db" />
        </g>
      </>
    )}
    {subject === "command" && (
      <>
        <rect x="14" y="13" width="104" height="72" rx="7" fill="#aca8ff" />
        <rect x="21" y="20" width="90" height="58" rx="4" fill="#28255e" />
        <path d="M32 36l10 8-10 8m19 0h16" strokeWidth="4" stroke="#ffce82" />
        <path d="M33 65h23m6 0h18" stroke="#a8e4d6" strokeWidth="4" />
        <path d="M14 85h104l9 6q0 6-10 6H15Q5 97 5 91Z" fill="#d8d6ff" />
        <path d="M52 89h28" />
      </>
    )}
  </svg>
);

export default ImportArt;
