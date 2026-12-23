export const Calendar = () => (
  <svg viewBox="0 0 168 124" aria-hidden>
    <g transform="matrix(1 .24 -.5 .72 51 14)">
      <path d="M0 88H106V0l5 9v88H5Z" fill="#85b1a2" />
      <rect width="106" height="88" rx="7" fill="var(--paper)" />
      <path d="M0 21V7Q0 0 7 0H99Q106 0 106 7V21Z" fill="var(--green)" />
      <path d="M19 -6V10M42 -6V10M65 -6V10M88 -6V10" stroke="var(--gold)" strokeWidth="5" />
      <path d="M11 30H95V78H11Z M11 46H95M11 62H95M32 30V78M53 30V78M74 30V78" stroke="#85b1a2" />
      <rect x="33" y="47" width="19" height="14" rx="2" fill="var(--gold)" stroke="var(--copper)" />
    </g>
    <circle cx="128" cy="85" r="26" fill="var(--paper)" strokeWidth="3" />
    <path d="M128 64V66M107 85H109M147 85H149M128 104V106" />
    <path d="M128 70V85L116 92" strokeWidth="3.5" />
    <circle cx="128" cy="85" r="3" fill="var(--copper)" stroke="none" />
  </svg>
);

export const Processor = ({ localService }: { localService: boolean }) => (
  <svg viewBox="0 0 168 124" aria-hidden>
    <g transform="matrix(1 .24 -.5 .72 55 12)">
      <path d="M0 94H100V0l5 9v94H5Z" fill="#d88b5b" />
      <rect width="100" height="94" rx="8" fill="var(--paper)" />
      <path d="M4 23H24M4 39H24M4 55H24M4 71H24M76 23H96M76 39H96M76 55H96M76 71H96M26 4V17M42 4V17M58 4V17M74 4V17M26 77V90M42 77V90M58 77V90M74 77V90" stroke="var(--copper)" strokeWidth="3" />
      <rect x="16" y="13" width="68" height="68" rx="8" fill="var(--gold)" />
      <path d="M34 25H44L65 69H71M51 40L31 69" strokeWidth="7" />
    </g>
    {localService && (
      <g transform="translate(91 63)">
        <rect width="66" height="46" rx="7" fill="var(--green)" />
        <path d="M20 15L10 23L20 31M46 15L56 23L46 31M37 10L29 36" stroke="var(--paper)" strokeWidth="3.5" />
      </g>
    )}
  </svg>
);

export const Api = () => (
  <svg viewBox="0 0 168 124" aria-hidden>
    <g transform="matrix(1 .24 -.5 .72 45 13)">
      <path d="M0 80H106V0l12 20v80H12Z" fill="#d88b5b" />
      <path d="M6 90H112V10M32 84H45M32 94H45" />
      <rect width="106" height="80" rx="6" fill="var(--paper)" />
      <path d="M52 40H64V18H79M64 40V62H79" />
      <rect x="10" y="15" width="42" height="50" rx="6" fill="var(--gold)" />
      <path d="M20 25H26L40 55H44M31 36L19 55" strokeWidth="4" />
      <path d="M76 8H96V28H76ZM76 52H96V72H76Z" fill="#85b1a2" />
    </g>
  </svg>
);

export const PublishedPage = () => (
  <svg viewBox="0 0 168 124" aria-hidden>
    <g transform="matrix(1 .24 -.5 .72 65 9)">
      <path d="M0 105H91V0l4 7v105H4Z" fill="#85b1a2" />
      <rect width="91" height="105" rx="5" fill="var(--paper)" />
      <g stroke="none">
        <rect x="9" y="10" width="73" height="36" rx="3" fill="var(--gold)" />
        <circle cx="62" cy="24" r="10" fill="#fff0b6" />
        <path d="M9 23Q35 40 50 33T82 24V46H9Z" fill="#d88b5b" />
        <path d="M9 39Q38 42 59 34T82 32V46H9Z" fill="var(--copper)" />
      </g>
      <path d="M60 15V37M54 22H66M11 58H67" strokeWidth="3.5" />
      <path d="M11 70H78M11 79H68M11 88H57" stroke="#85b1a2" />
    </g>
    <circle cx="126" cy="82" r="24" fill="var(--green)" />
    <path d="M115 82L123 90L138 73" stroke="var(--paper)" strokeWidth="4.5" />
  </svg>
);
