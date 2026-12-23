const Cover = ({ service, opening }: { service: string; opening: string }) => (
  <svg viewBox="0 0 580 504" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="sky" x2=".35" y2="1">
        <stop stopColor="#6961d9" />
        <stop offset=".65" stopColor="#f6a687" />
        <stop offset="1" stopColor="#ffe29f" />
      </linearGradient>
      <linearGradient id="fold">
        <stop stopColor="#fff9ec" />
        <stop offset=".45" stopColor="#fffdfa" />
        <stop offset=".5" stopColor="#d9cfc6" />
        <stop offset=".505" stopColor="#f2e8d9" />
        <stop offset=".66" stopColor="#fff9ec" />
      </linearGradient>
      <path id="spark" d="M0-17Q2-2 14 0Q2 2 0 17Q-2 2-14 0Q-2-2 0-17" fill="#ffdc8e" />
      <clipPath id="projection"><rect width="432" height="243" rx="9" /></clipPath>
    </defs>
    <g stroke="#d6c9ff" opacity=".32" transform="translate(286 250)">
      {[191, 211, 232, 255, 280].map((r) => <circle key={r} r={r} />)}
      <circle r="300" strokeDasharray="2 9" strokeWidth="3" />
    </g>
    <use href="#spark" x="74" y="65" />
    <use href="#spark" x="514" y="160" />
    <use href="#spark" x="146" y="404" />
    <g transform="translate(44 76) rotate(-8 216 122)">
      <rect x="-10" y="3" width="456" height="267" rx="19" fill="#100f54" opacity=".52" />
      <rect x="-12" y="-12" width="456" height="267" rx="19" fill="#e3e3ff" />
      <rect x="-12" y="-12" width="456" height="261" rx="19" fill="#fffaf1" />
      <g clipPath="url(#projection)">
        <rect width="432" height="243" fill="url(#sky)" />
        <circle cx="292" cy="119" r="61" fill="#ffe291" />
        <g stroke="#ffe8bd" opacity=".6">
          <circle cx="292" cy="119" r="72" />
          <circle cx="292" cy="119" r="84" />
          <circle cx="292" cy="119" r="99" />
        </g>
        <path fill="#b57099" d="M0 138Q44 88 125 148T277 149T432 112V243H0Z" />
        <path fill="#6756ac" d="M0 186Q115 108 243 165T432 149V243H0Z" />
        <path fill="#41369a" d="M0 190Q90 205 231 164T432 194V243H0Z" />
        <path fill="#fff1bc" d="M299 170v-49h25v49M302 177v-34l32-27 33 27v34" />
        <path fill="#302967" d="m294 121 17-49 18 49zm22 22 30-30h35l30 30z" />
        <path fill="#a86778" d="M314 121h10v47h-10zm20 0 30 24v26h-30z" />
        <path fill="#f6b77d" d="M334 121v50h-12v-26zM364 143h41v34h-41z" />
        <path stroke="#332862" strokeWidth="4" d="M311 82V57m-9 10h18m-2 79 28-30 30 30" />
        <path fill="#302967" d="M306 138v-7a3 3 0 0 1 6 0v7zm33 32v-16a7 7 0 0 1 14 0v16zm41-8v-10a4 4 0 0 1 8 0v10z" />
        <path fill="#201d62" d="M0 173Q119 117 241 166Q270 173 281 171l5-46 6 44Q379 150 432 174V243H0Z" />
        <path fill="#faad76" d="M349 164q-48 14-15 25t-50 54h-55q128-40 94-51t26-28" />
        <path d="M13 116h84m-37-10h73M360 60h61" stroke="#ffdeb0" strokeLinecap="round" strokeWidth="3" />
        <text x="29" y="199" fontSize="24" fontWeight="700" fill="#fffae7">{opening}</text>
        <path stroke="#ffcd79" strokeWidth="3" d="M30 213h42" />
      </g>
    </g>
    <g transform="translate(214 250) rotate(10 140 100)">
      <rect x="9" y="14" width="292" height="205" rx="5" fill="#11104d" opacity=".46" />
      <rect x="4" y="6" width="292" height="205" rx="4" fill="#c9c4ec" />
      <rect width="292" height="205" rx="4" fill="url(#fold)" />
      <path d="M17 55H275M17 187H275" stroke="#c6bac8" />
      <path stroke="#343299" strokeWidth="4" d="M27 17v26M17 25h20" />
      <text x="48" y="36" fill="#201e62" fontSize="15" fontWeight="700">{service}</text>
      <g transform="translate(247 17)" fill="#33305e">
        <path d="M0 0h12v12H0zm16 0h12v12H16zM0 16h12v12H0zm16 0h5v7h-5zm9 0h3v12h-8v-3h5z" />
        <path fill="white" d="M4 4h4v4H4zm16 0h4v4h-4zM4 20h4v4H4z" />
      </g>
      {[18, 163].map((x) => (
        <g key={x} transform={`translate(${x} 70)`}>
          <rect width="67" height="6" rx="2" fill="#373397" />
          <rect y="18" width="110" height="12" fill={x === 18 ? "#fee293" : "#c5e0ff"} />
          {[84, 104, 93, 62, 100, 110, 75].map((w, i) => (
            <rect key={i} y={22 + i * 11 + (i > 0 ? 6 : 0) + (i > 3 ? 8 : 0)} x={i === 0 ? 4 : 0}
              width={w} height="3.5" rx="1.5" fill="#6b6892" />
          ))}
        </g>
      ))}
    </g>
  </svg>
);

export default Cover;
